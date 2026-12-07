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
        alternates: {
          languages: {
            ...Object.fromEntries(locales.map(language => [language, `${baseUrl}/${language}${route}`])),
            'x-default': `${baseUrl}/es${route}`,
          },
        },
      });
    }
  }

  return sitemap;
}
