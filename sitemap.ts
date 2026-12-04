import type { MetadataRoute } from 'next';
import { GAMES } from '@/data/gamesData';
const base = 'https://gamezone-x-new.gayakwadatul07.workers.dev';
export default function sitemap(): MetadataRoute.Sitemap {
 return [{ url: base, lastModified: new Date() }, ...GAMES.map(g => ({ url: `${base}/games/${g.slug}/`, lastModified: new Date() }))];
}
