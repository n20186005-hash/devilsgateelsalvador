import { SITE, SITE_LOCALES, type SiteLocale } from './site';
import placesData from './nearby-places.json';
import expansion from './nearby-expansion.json';
import type { Metadata } from 'next';

type Localized = Record<SiteLocale, string>;
export type Place = {
  slug: string;
  localName: string;
  name: Localized;
  area: string;
  mapQuery?: string;
  group: 'panchimalco' | 'historic' | 'metro' | 'daytrip';
  kind: 'park' | 'square' | 'church' | 'museum' | 'outdoor' | 'town' | 'culture' | 'market';
  source: string;
  photo?: string;
  photoSource?: string;
  gallery?: { src: string; source: string; caption: Localized }[];
  observation?: Localized;
  walk?: Localized;
  historySource?: string;
  description: Localized;
  arrival: Localized;
  highlight: Localized;
  nextStop: Localized;
  hours?: Localized;
  fees?: Localized;
  background: Localized;
  photoTip: Localized;
  entrance: Localized;
  minutes: string;
  visitTip: Localized;
  visitDetail?: Localized;
  practicalSource?: string;
  management?: Localized;
  managementSource?: string;
  relatedSlugs?: string[];
  extraFaq?: Record<SiteLocale, { question: string; answer: string }[]>;
  visitFaq: Record<SiteLocale, { question: string; answer: string }>;
};
export const places: Place[] = [...placesData, ...expansion] as Place[];

export function mapUrl(place: Place) {
  const query = place.mapQuery ?? `${place.localName}, ${place.area}, El Salvador`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function nearbyMetadata(locale: SiteLocale, path: string, title: string, description: string, photo?: string): Metadata {
  const url = `${SITE.url}/${locale}${path}`;
  return {
    title: `${title} | ${{ en: 'Devil’s Gate', es: 'Puerta del Diablo', zh: '魔鬼之门' }[locale]}`,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(SITE_LOCALES.map(lang => [lang, `${SITE.url}/${lang}${path}`])),
        'x-default': `${SITE.url}/es${path}`,
      },
    },
    openGraph: { title, description, url, type: 'website', images: photo ? [{ url: photo, alt: title }] : [] },
    twitter: { card: photo ? 'summary_large_image' : 'summary', title, description, images: photo ? [photo] : [] },
  };
}
