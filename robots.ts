import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots {
 return { rules: { userAgent: '*', allow: '/' }, sitemap: 'https://gamezone-x-new.gayakwadatul07.workers.dev/sitemap.xml' };
}
