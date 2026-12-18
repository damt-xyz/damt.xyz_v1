/**
 * Ambient typing for the `cloudflare:workers` runtime module that the
 * @astrojs/cloudflare / @cloudflare/vite-plugin stack provides both in
 * `astro dev` (via the Wrangler dev bindings in wrangler.dev.jsonc) and in
 * the deployed Worker (bindings + vars + `wrangler secret put` values).
 */
declare module 'cloudflare:workers' {
  interface CloudflareEmailAddress {
    email: string;
    name?: string;
  }

  interface CloudflareEmailMessageBuilder {
    from: string | CloudflareEmailAddress;
    to: string | CloudflareEmailAddress | (string | CloudflareEmailAddress)[];
    cc?: string | CloudflareEmailAddress | (string | CloudflareEmailAddress)[];
    bcc?: string | CloudflareEmailAddress | (string | CloudflareEmailAddress)[];
    replyTo?: string | CloudflareEmailAddress;
    subject: string;
    text?: string;
    html?: string;
    headers?: Record<string, string>;
  }

  interface SendEmailBinding {
    send(message: CloudflareEmailMessageBuilder): Promise<{ messageId?: string } | void>;
  }

  export const env: {
    /** Native Cloudflare Email Service binding (`send_email` in wrangler.dev.jsonc). */
    CONTACT_EMAIL?: SendEmailBinding;
    /** Public Turnstile site key (client widget, rendered on /contact). */
    PUBLIC_TURNSTILE_SITE_KEY?: string;
    /** Turnstile secret (server-side siteverify, POST /api/contact). */
    TURNSTILE_SECRET_KEY?: string;
    /** Sender email on damt.xyz, e.g. "no-reply@damt.xyz". */
    CONTACT_FROM_EMAIL?: string;
    /** Display name shown on outgoing contact notifications, e.g. "damt.xyz". */
    CONTACT_FROM_NAME?: string;
    /** Optional single-inbox override; defaults to support@damt.xyz or contact@damt.xyz by topic. */
    CONTACT_TO_EMAIL?: string;
    [key: string]: unknown;
  };
}
