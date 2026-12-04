import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { labels } from '@/lib/nearby-labels';
import { nearbyMetadata, places } from '@/lib/nearby';
import type { SiteLocale } from '@/lib/site';

type Props = { params: Promise<{ locale: SiteLocale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = labels[locale];
  return nearbyMetadata(locale, '/nearby', t.title, t.intro);
}

export default async function NearbyDirectory({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = labels[locale];
  return (
    <>
      <Header />
      <main>
        <div className="bg-[#234d5c] text-white pt-28 pb-14 px-5">
          <div className="max-w-4xl mx-auto">
            <a href={`/${locale}`} className="underline">{t.home}</a>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-4">{t.title}</h1>
            <p className="mt-4 text-lg">{t.intro}</p>
          </div>
        </div>
        {(['panchimalco', 'historic', 'metro', 'daytrip'] as const).map(group => (
          <section key={group} className="section-padding">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-3xl font-semibold mb-5">{t[group]}</h2>
              <ul className="grid sm:grid-cols-2 gap-4">
                {places.filter(place => place.group === group).map(place => (
                  <li key={place.slug} className="rounded-xl border p-5" style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }}>
                    <h3 className="font-display text-xl font-semibold">
                      <a className="underline underline-offset-4" href={`/${locale}/nearby/${place.slug}`}>{place.name[locale]}</a>
                    </h3>
                    <p className="mt-2" style={{ color: 'var(--text-secondary)' }}>{place.description[locale]}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
