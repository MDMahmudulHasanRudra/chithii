// Reading time of each guide, counted from its own page at 200 words a minute.
const pages = import.meta.glob<string>('../pages/guides/*.astro', { query: '?raw', import: 'default', eager: true });

export const guideMinutes = (slug: string) => {
  const raw = pages[`../pages/guides/${slug}.astro`] ?? '';
  const words = raw.replace(/^---[\s\S]*?\n---/, '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};
export const guideDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
