import { getCollection } from 'astro:content';

type Lang = 'en' | 'pt';

export async function versions(lang: Lang): Promise<string[]> {
  const all = await getCollection('privacy');
  return all
    .filter((e) => e.data.lang === lang)
    .map((e) => e.data.version)
    .sort();
}

export async function latest(lang: Lang): Promise<string> {
  const v = await versions(lang);
  return v[v.length - 1]!;
}
