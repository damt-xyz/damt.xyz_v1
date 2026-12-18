import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import type { Loader, LoaderContext } from 'astro/loaders';
import { basename, extname } from 'node:path';

/**
 * toolsJsonLoader — one JSON file per tool in src/content/tools/ (spec §5:
 * "src/content/tools/*.json (Data collection)"). Astro 6's built-in `file`
 * loader no longer accepts glob patterns, so this tiny loader reads every
 * *.json in the folder and stores each file's object as an entry whose
 * `id` is the file name (e.g. unio.json -> id "unio").
 */
function toolsJsonLoader(): Loader {
  const modules = import.meta.glob<Record<string, unknown>>('/src/content/tools/*.json', {
    import: 'default',
    eager: true,
  });

  return {
    name: 'tools-json-loader',
    async load(context: LoaderContext) {
      const { store, parseData, logger, watcher } = context;

      for (const [filePath, raw] of Object.entries(modules)) {
        // import.meta.glob keys are root-absolute ("/src/..."); parseData
        // expects paths relative to the site root ("src/...").
        const relPath = filePath.replace(/^\//, '');
        const id = basename(filePath, extname(filePath));
        try {
          const data = await parseData({ id, data: raw, filePath: relPath });
          store.set({ id, data, filePath: relPath });
        } catch (error) {
          logger.error(`Failed to parse ${relPath}: ${(error as Error).message}`);
        }
      }

      // Dev niceness: keep the store fresh when a tool JSON is edited.
      watcher?.on('change', async (changedPath) => {
        if (!Object.prototype.hasOwnProperty.call(modules, changedPath)) return;
        logger.info(`Reloading tools data from ${changedPath}`);
        const fresh = (await import(/* @vite-ignore */ changedPath)) as { default: Record<string, unknown> };
        const id = basename(changedPath, extname(changedPath));
        try {
          const data = await parseData({ id, data: fresh.default ?? fresh, filePath: changedPath });
          store.set({ id, data, filePath: changedPath });
        } catch (error) {
          logger.error(`Failed to parse ${changedPath}: ${(error as Error).message}`);
        }
      });
    },
  };
}

/**
 * Tools — hub-and-spoke catalog entries. Structured data only: the cards on
 * damt.xyz exist to route visitors straight out to each app's own website,
 * Microsoft Store listing, and GitHub repository. No /tools/[slug] pages.
 * (Source of truth: docs/damt_site_architecture_and_spec.md §1, §3, §5.)
 */
const tools = defineCollection({
  loader: toolsJsonLoader(),
  schema: z.object({
    name: z.string(),
    version: z.string(),
    stage: z.string().optional(),
    emoji: z.string().optional(),
    logo: z.string(),
    tagline: z.string(),
    description: z.string(),
    accentColor: z.enum(['blue', 'coral', 'emerald', 'amber']),
    availability: z.enum(['available', 'active-dev', 'early-access']),
    openSource: z.boolean().default(true),
    platforms: z.array(
      z.enum(['windows', 'linux', 'macos', 'macos-dev', 'android-planned', 'cli', 'web'])
    ),
    featured: z.boolean().default(false),
    order: z.number(),
    // Number of languages the tool's own website is offered in; the card
    // shows a quiet "Website in N languages" line only when > 1.
    siteLanguages: z.number().int().positive().optional(),
    // llms.txt catalog wording (src/pages/llms.txt.ts). Summary is required
    // there; platforms/store override the generated lines when set.
    llmsSummary: z.string().optional(),
    llmsPlatforms: z.string().optional(),
    llmsStore: z.string().optional(),
    links: z.object({
      website: z.url(),
      github: z.url(),
      microsoftStore: z.url().optional(),
    }),
  }),
});

/**
 * Blog — devlogs, design craft, releases, essays. MDX so posts can use
 * shared prose components (Callout); Shiki code blocks come from Astro's
 * markdown pipeline with dual light/dark themes.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['Build Logs', 'Design & Craft', 'Releases', 'Open Source']),
    accentColor: z.enum(['blue', 'coral', 'emerald', 'amber']),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    // Optional reference: the id of a src/content/tools entry shown as the
    // related-tool outbound card at the bottom of the article.
    relatedToolId: z.string().optional(),
  }),
});

export const collections = { tools, blog };
