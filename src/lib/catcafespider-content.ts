import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { parseFeatureMarkdown } from './pacelab-content';
import { catCafeSpiderFeatures } from './site';

export const catCafeSpiderFeatureSlugs = catCafeSpiderFeatures.ko.map((feature) =>
  feature.href.replace(/^\/catcafespider\/|\/$/g, ''),
);

const contentRoot = join(process.cwd(), 'src/content/site/catcafespider');

export async function loadCatCafeSpiderFeaturePage(lang: 'ko' | 'en' | 'ja', slug: string) {
  const markdown = await readFile(join(contentRoot, lang, slug, 'index.md'), 'utf8');
  return parseFeatureMarkdown(markdown);
}
