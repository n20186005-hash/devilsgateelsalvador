import { useTranslations, useMessages, useLocale } from 'next-intl';
import { places } from '@/lib/nearby';
import { labels } from '@/lib/nearby-labels';
import type { SiteLocale } from '@/lib/site';

const routeSlugs = [
  'casa-del-escritor-salarrue',
  'santuario-de-fatima-planes-de-renderos',
  'parque-natural-balboa',
  'iglesia-santa-cruz-de-roma',
  'mercado-municipal-panchimalco',
  'casa-cultura-panchimalco',
  'casa-taller-encuentros',
  'parque-acuatico-jorge-mejia-vides',
];
const localStops = routeSlugs.flatMap(slug => places.filter(place => place.slug === slug));
const landmarkSlugs = ['volcan-de-san-vicente-chinchontepec', 'lago-de-ilopango'];

export default function NearbySection() {
  const locale = useLocale() as SiteLocale;
  const t = useTranslations('nearby');
  const messages = useMessages() as any;
  const items = (messages?.nearby?.items || []) as Array<{
    name: string;
    note: string;
  }>;

  return (
    <section id="nearby" className="section-padding" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-4xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        <p className="text-lg leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }}>
          {t('description')}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-xl p-6"
              style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
            >
              <div className="flex items-center gap-3 mb-3">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  className="flex-shrink-0"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {landmarkSlugs[i] ? (
                    <a className="hover:underline" href={`/${locale}/nearby/${landmarkSlugs[i]}`}>{item.name}</a>
                  ) : item.name}
                </h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {item.note}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
            {labels[locale].localRoute}
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
            {localStops.map(place => (
              <li key={place.slug}>
                <a className="underline underline-offset-4" href={`/${locale}/nearby/${place.slug}`}>
                  {place.name[locale]}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <a href={`/${locale}/nearby`} className="inline-block mt-6 font-semibold underline underline-offset-4" style={{ color: 'var(--accent)' }}>
          {t('directory')}
        </a>
      </div>
    </section>
  );
}
