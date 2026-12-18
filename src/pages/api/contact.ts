import type { APIRoute } from 'astro';
import { env as cfEnv } from 'cloudflare:workers';

/**
 * POST /api/contact — the single dynamic route on damt.xyz.
 *
 * Static-first: every page is prerendered; only this endpoint opts out
 * (`prerender = false`) and runs on the Cloudflare Worker emitted by
 * @astrojs/cloudflare. Static assets are served by Workers Static Assets;
 * only this path costs Worker invocations.
 *
 * Flow: validate input -> verify Cloudflare Turnstile token (when
 * configured) -> deliver natively via Cloudflare Email Service `send_email`
 * binding (`env.CONTACT_EMAIL`) to verified destination addresses
 * (`support@damt.xyz` or `contact@damt.xyz`).
 *
 * Graceful degradation:
 *   - TURNSTILE_SECRET_KEY unset  -> one clear console warning, verification
 *     skipped (local dev).
 *   - CONTACT_EMAIL binding unset -> one clear console warning and an honest
 *     503 response instead of a fake success.
 */
export const prerender = false;

const str = (val: unknown): string | undefined =>
  typeof val === 'string' && val.trim().length > 0 ? val.trim() : undefined;

export const POST: APIRoute = async ({ request }) => {
  const emailBinding = cfEnv.CONTACT_EMAIL;
  const turnstileSecret = str(cfEnv.TURNSTILE_SECRET_KEY) ?? str(import.meta.env.TURNSTILE_SECRET_KEY);
  const fromEmail =
    str(cfEnv.CONTACT_FROM_EMAIL) ?? str(import.meta.env.CONTACT_FROM_EMAIL) ?? 'no-reply@damt.xyz';
  const fromName =
    str(cfEnv.CONTACT_FROM_NAME) ?? str(import.meta.env.CONTACT_FROM_NAME) ?? 'damt.xyz';
  const toOverride = str(cfEnv.CONTACT_TO_EMAIL) ?? str(import.meta.env.CONTACT_TO_EMAIL);

  const json = (body: unknown, status: number) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });

  // --- Parse + validate -------------------------------------------------
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'Request body must be valid JSON.' }, 400);
  }

  const errors: Record<string, string> = {};
  const name = String(payload.name ?? '').trim();
  const email = String(payload.email ?? '').trim();
  const message = String(payload.message ?? '').trim();
  const token = String(payload['cf-turnstile-response'] ?? '').trim();

  const TOPICS = ['support', 'community', 'project', 'hello'] as const;
  type Topic = (typeof TOPICS)[number];
  const topicRaw = String(payload.topic ?? '') as Topic;
  const topic: Topic = TOPICS.includes(topicRaw) ? topicRaw : 'support';

  const TOPIC_LABELS: Record<Topic, string> = {
    support: 'App Support & Feedback',
    community: 'Contributing / Building Together',
    project: 'Project / Service Inquiry',
    hello: 'Say Hello',
  };

  if (name.length < 2 || name.length > 120) errors.name = 'Please give me a name to reply to (2-120 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'That email address does not look right.';
  if (message.length < 10 || message.length > 4000)
    errors.message = 'A few words or more, please (10-4000 characters).';

  if (Object.keys(errors).length > 0) {
    return json({ ok: false, error: 'Some fields need a second look.', fieldErrors: errors }, 422);
  }

  // --- Turnstile verification (graceful in dev) ------------------------
  if (!turnstileSecret) {
    console.warn(
      '[api/contact] TURNSTILE_SECRET_KEY is not set: skipping Cloudflare Turnstile verification. Fine for local development; must be set in production.'
    );
  } else {
    if (!token) {
      return json(
        { ok: false, error: 'Spam check is still loading or did not complete. Wait a moment and try again.' },
        403
      );
    }
    const ip = request.headers.get('CF-Connecting-IP') ?? undefined;
    const turnstileBody = new URLSearchParams({
      secret: turnstileSecret,
      response: token,
      ...(ip ? { remoteip: ip } : {}),
    });
    try {
      const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: turnstileBody.toString(),
      });
      const outcome = (await verify.json()) as { success?: boolean };
      if (!outcome.success) {
        return json(
          { ok: false, error: 'Spam check did not pass. Refresh the page and try once more.' },
          403
        );
      }
    } catch {
      return json({ ok: false, error: 'Spam check is unreachable right now. Try again shortly.' }, 502);
    }
  }

  // --- Delivery via Cloudflare native `send_email` binding -------------
  const defaultRecipient = topic === 'support' ? 'support@damt.xyz' : 'contact@damt.xyz';
  const to = toOverride ?? defaultRecipient;

  if (!emailBinding || typeof emailBinding.send !== 'function') {
    console.warn(
      '[api/contact] CONTACT_EMAIL send_email binding is not configured: dropping the message instead of sending.'
    );
    console.info(
      `[api/contact] (dev log) message from ${email} to ${to} re: ${TOPIC_LABELS[topic]}: ${message.slice(0, 280)}${message.length > 280 ? '…' : ''}`
    );
    return json(
      {
        ok: false,
        error: `Email delivery is not configured on this deployment yet. Write to ${to} in the meantime.`,
      },
      503
    );
  }

  const escaped = (value: string) =>
    value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const siteReply = `<!doctype html>
<html><body style="font-family:Segoe UI,system-ui,sans-serif;line-height:1.6;color:#161618">
<h2 style="margin:0 0 4px">New contact: ${escaped(TOPIC_LABELS[topic])}</h2>
<p style="margin:0 0 18px;color:#6C6C75">damt.xyz contact form</p>
<p><strong>From:</strong> ${escaped(name)} &lt;${escaped(email)}&gt;</p>
<p><strong>Topic:</strong> ${escaped(TOPIC_LABELS[topic])}</p>
<hr style="border:none;border-top:1px solid #e7e5de;margin:16px 0" />
<p style="white-space:pre-wrap">${escaped(message)}</p>
</body></html>`;

  try {
    await emailBinding.send({
      from: { email: fromEmail, name: fromName },
      to,
      replyTo: { email, name },
      subject: `[damt.xyz] ${TOPIC_LABELS[topic]} - ${name}`,
      html: siteReply,
      text: `From: ${name} <${email}>\nTopic: ${TOPIC_LABELS[topic]}\n\n${message}`,
    });
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error('[api/contact] Cloudflare Email delivery failed:', detail.slice(0, 400));
    const isSetupError =
      /not verified|not a verified|E_SENDER_NOT_VERIFIED|E_RECIPIENT_NOT_ALLOWED/i.test(detail);
    return json(
      {
        ok: false,
        error: isSetupError
          ? `Email delivery is still finishing domain/address verification. Write to ${to} directly in the meantime.`
          : `Delivery stumbled on the way out. Please try again in a minute, or email ${to} directly.`,
      },
      isSetupError ? 503 : 502
    );
  }

  return json({ ok: true }, 200);
};

/** Everything that is not POST gets a plain 405 with Allow. */
export const ALL: APIRoute = async () =>
  new Response(JSON.stringify({ ok: false, error: 'Use POST.' }), {
    status: 405,
    headers: { 'content-type': 'application/json; charset=utf-8', allow: 'POST' },
  });
