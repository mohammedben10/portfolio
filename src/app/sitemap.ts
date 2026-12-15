import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { absoluteUrl } from '@/lib/utils';

export const dynamic = 'force-static';

const LAST_MODIFIED = new Date('2026-12-15T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl(''),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...projects.map((project) => ({
      url: absoluteUrl(`projects/${project.slug}/`),
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
