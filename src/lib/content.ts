import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Project = CollectionEntry<'projects'> & { slug: string };
export type Publication = CollectionEntry<'publications'> & { slug: string };

const sections = ['projects', 'games'] as const;

/** "de/splidz" → "splidz" */
const slugOf = (id: string) => id.split('/').slice(1).join('/');

/** Alle Projekte, nach Bereich und darin nach `order` sortiert */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection('projects', (e) => e.id.startsWith(`${lang}/`));
  return all
    .map((e) => ({ ...e, slug: slugOf(e.id) }))
    .sort((a, b) =>
      sections.indexOf(a.data.section) - sections.indexOf(b.data.section) || a.data.order - b.data.order);
}

export async function getPublications(lang: Lang): Promise<Publication[]> {
  const all = await getCollection('publications', (e) => e.id.startsWith(`${lang}/`));
  return all
    .map((e) => ({ ...e, slug: slugOf(e.id) }))
    .sort((a, b) => b.data.year - a.data.year);
}
