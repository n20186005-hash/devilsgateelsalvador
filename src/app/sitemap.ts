import { MetadataRoute } from 'next';
import { places } from '@/lib/nearby';
import { SITE, SITE_LOCALES } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url;
  const locales = SITE_LOCALES;
  const routes = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings', '/nearby', ...places.map(place => `/nearby/${place.slug}`)];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
      });
    }
  }

  return sitemap;
}
