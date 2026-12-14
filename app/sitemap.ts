import { MetadataRoute } from 'next';
import { products } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://dripway-7wyx.vercel.app';
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/shop`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/brands`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/shipping`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    ...products.map((p) => ({
      url: `${base}/shop/${p.id}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}