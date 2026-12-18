/**
 * /llms.txt — prerendered plain text. Everything outside the catalog is the
 * fixed hand-written text; the catalog is built from src/content/tools with
 * versions resolved from GitHub releases (src/lib/releases.ts).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { resolveVersions } from '../lib/releases';

export const prerender = true;

const HEAD = `# damt.xyz

> Independent software studio building practical, local-first desktop and command-line applications for Windows, Linux, and macOS.

## Site Map
- Home & Software Catalog: https://damt.xyz/
- Blog (Notes & Releases): https://damt.xyz/blog/
- About: https://damt.xyz/about/
- Contact: https://damt.xyz/contact/
- Services (Collaborations): https://damt.xyz/services/
- RSS Feed: https://damt.xyz/rss.xml
- XML Sitemap: https://damt.xyz/sitemap-index.xml

## Software Catalog

`;

const TAIL = `## How the apps are made
- Every damt.xyz app is designed, directed and maintained by damt.xyz with extensive use of generative AI tools, from start to finish: code and tests, documentation, translations, websites, store listings and marketing materials, and maintenance. A real person steers the work and decides what is released.
- At runtime: Ocy, Vecto and Laydown run no AI model; Eqho runs OpenAI Whisper speech recognition locally (whisper.cpp) and calls no cloud AI; Unio orchestrates AI coding agents by design.
- Details per app: the "Development & generative AI disclosure" section on each app's privacy page.

## Recent Blog Posts
- Software that is open for everybody: https://damt.xyz/blog/why-damt-xyz-exists/
- The Launch Catalog: Five Tools, One Shelf: https://damt.xyz/blog/the-launch-catalog-five-tools-one-shelf/
- Building Local-First Tools in the Open: Notes from Unio, Ocy, and Eqho: https://damt.xyz/blog/building-local-first-tools-in-the-open/

## Contact & Ecosystem
- App Support Email: support@damt.xyz
- General Inquiries Email: contact@damt.xyz
- GitHub (damt.xyz, source code of all apps): https://github.com/damt-xyz
- Founder GitHub: https://github.com/danielmevit/
- Microsoft Store Publisher Page: https://apps.microsoft.com/search/publisher?name=damt.xyz&hl=en-US
`;

const platformLabels: Record<string, string> = {
  windows: 'Windows',
  linux: 'Linux',
  macos: 'macOS',
  'macos-dev': 'macOS (in development)',
  'android-planned': 'Android (planned)',
  cli: 'CLI',
  web: 'Web',
};

export const GET: APIRoute = async () => {
  const tools = (await getCollection('tools')).sort((a, b) => a.data.order - b.data.order);
  const versions = await resolveVersions(tools);

  const catalog = tools
    .map((tool) => {
      const t = tool.data;
      const lines = [
        `### ${t.name} (${versions[tool.id]}${t.stage ? ` · ${t.stage}` : ''})`,
        `- Summary: ${t.llmsSummary ?? t.description}`,
        `- Platforms: ${t.llmsPlatforms ?? t.platforms.map((p) => platformLabels[p]).join(', ')}`,
      ];
      const store = t.llmsStore ?? t.links.microsoftStore;
      if (store) lines.push(`- Microsoft Store: ${store}`);
      const langs = t.siteLanguages && t.siteLanguages > 1 ? ` (${t.siteLanguages} languages)` : '';
      lines.push(`- Website: ${t.links.website}${langs}`);
      lines.push(`- Source: ${t.links.github}`);
      return lines.join('\n') + '\n\n';
    })
    .join('');

  return new Response(HEAD + catalog + TAIL, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
