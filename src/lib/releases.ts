/**
 * releases — resolve each tool's shown version from its latest GitHub release
 * at build time, so the catalog never goes stale. One request per repo per
 * build (memoized). On any failure (network, rate limit, non-200, odd tag)
 * it falls back to the tool JSON's `version` and logs one warning line; the
 * build never fails because of it.
 *
 * Env: GITHUB_TOKEN (optional, sent as Bearer) · DAMT_OFFLINE_VERSIONS=1
 * skips the network entirely (tests / offline builds).
 */
import type { CollectionEntry } from 'astro:content';

// Shared on globalThis: prerendered pages can load this module more than once
// per build, and each repo should still be asked only once.
const g = globalThis as typeof globalThis & { __damtReleases?: Map<string, Promise<string | null>> };
// Prerendering may run outside Node (Cloudflare adapter), so read the build
// environment through Astro's import.meta.env first, then process.env.
function env(name: string): string | undefined {
  const fromAstro = (import.meta.env as Record<string, string | undefined>)[name];
  if (fromAstro) return fromAstro;
  return typeof process !== 'undefined' ? process.env?.[name] : undefined;
}

const cache = (g.__damtReleases ??= new Map<string, Promise<string | null>>());

// Strict: only plain github.com/<owner>/<repo> URLs reach the API request.
function repoPath(url: string): string | null {
  const m = /^https:\/\/github\.com\/([A-Za-z0-9-]+)\/([A-Za-z0-9._-]+?)(?:\.git)?\/?$/.exec(url);
  return m ? `${encodeURIComponent(m[1])}/${encodeURIComponent(m[2])}` : null;
}

function normalise(tag: unknown): string | null {
  if (typeof tag !== 'string') return null;
  const m = /^v?(\d+\.\d+\.\d+)$/.exec(tag.trim());
  return m ? `v${m[1]}` : null;
}

async function fetchLatest(repo: string): Promise<string | null> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'damt-xyz-site-build',
  };
  const token = env('GITHUB_TOKEN');
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers,
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const tag = normalise(((await res.json()) as { tag_name?: unknown }).tag_name);
    if (!tag) throw new Error('unexpected tag format');
    console.info(`[releases] ${repo}: ${tag} from GitHub`);
    return tag;
  } catch (error) {
    console.warn(`[releases] ${repo}: ${(error as Error).message}; using the tool JSON version`);
    return null;
  }
}

/** The version to show for a tool: latest GitHub release, else the JSON fallback. */
export async function resolveVersion(tool: CollectionEntry<'tools'>): Promise<string> {
  const fallback = tool.data.version;
  if (env('DAMT_OFFLINE_VERSIONS') === '1') return fallback;
  const repo = repoPath(tool.data.links.github);
  if (!repo) {
    console.warn(`[releases] ${tool.id}: unrecognised GitHub URL; using the tool JSON version`);
    return fallback;
  }
  if (!cache.has(repo)) cache.set(repo, fetchLatest(repo));
  return (await cache.get(repo)) ?? fallback;
}

/** Map of tool id → resolved version, for pages that list every tool. */
export async function resolveVersions(
  tools: CollectionEntry<'tools'>[]
): Promise<Record<string, string>> {
  const entries = await Promise.all(tools.map(async (t) => [t.id, await resolveVersion(t)] as const));
  return Object.fromEntries(entries);
}
