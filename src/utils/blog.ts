import type { CollectionEntry } from 'astro:content';

export const SITE_TITLE = 'Shree Maa Durga Blog';
export const SITE_URL = 'https://blog.shreemaadurga.online';
export const SITE_DESCRIPTION =
  'Devotional stories, Maa Durga bhakti, Navratri wisdom, spiritual reflections, and cultural traditions from Shree Maa Durga Blog.';
export const CONTACT_EMAIL = 'maadurgatamplepv@gmail.com';

export function getPostSlug(entry: CollectionEntry<'blog'>): string {
  return entry.id.replace(/\.md$/i, '');
}

export function formatPostDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function calculateReadingTime(body?: string): string {
  if (!body) return '1 min read';
  const plainText = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_\-\r\n]+/g, ' ')
    .trim();

  const words = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export function getExcerpt(entry: CollectionEntry<'blog'>, maxLength = 155): string {
  if (entry.data.description && entry.data.description.trim().length > 0) {
    return entry.data.description.trim();
  }
  const plain = (entry.body ?? '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, maxLength).trimEnd()}...`;
}
