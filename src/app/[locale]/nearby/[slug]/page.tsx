import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { labels } from '@/lib/nearby-labels';
import { mapUrl, nearbyMetadata, places } from '@/lib/nearby';
import { SITE, type SiteLocale } from '@/lib/site';

type Props = { params: Promise<{ locale: SiteLocale; slug: string }> };

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

function getPlace(slug: string) {
  const place = places.find(item => item.slug === slug);
  if (!place) notFound();
  return place;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-display text-2xl sm:text-3xl font-semibold">{title}</h2>
      <div className="space-y-3 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{children}</div>
    </section>
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const place = getPlace(slug);
  return nearbyMetadata(locale, `/nearby/${slug}`, place.name[locale], place.description[locale], place.photo);
}

export default async function NearbyPlacePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = getPlace(slug);
  const t = labels[locale];
  const name = place.name[locale];
  const description = place.description[locale];
  const map = mapUrl(place);
  const mapLabel = t.namedMap.replace('{name}', () => name);
  const photos = [
    ...(place.photo ? [{ src: place.photo, caption: name, source: place.photoSource }] : []),
    ...(place.gallery ?? []).map(photo => ({ ...photo, caption: photo.caption[locale] })),
  ];
  const hours = place.hours?.[locale] ?? (place.kind === 'square' ? t.squareHours : place.kind === 'town' ? t.townHours : t.scheduleLink);
  const fees = place.fees?.[locale] ?? (place.kind === 'square' ? t.squareFees : place.kind === 'town' ? t.townFees : t.eventLink);
  const duration = `${place.minutes}${locale === 'zh' ? '' : ' '}${t.minuteUnit}`;
  const nearby = `/${locale}/nearby`;
  const groupPlaces = places.filter(item => item.group === place.group);
  const position = groupPlaces.indexOf(place);
  const fallbackRelated = [...groupPlaces.slice(position + 1), ...groupPlaces.slice(0, position)];
  const related = [...new Set([
    ...(place.relatedSlugs ?? []).flatMap(id => places.filter(item => item.slug === id)),
    ...fallbackRelated,
  ])].slice(0, 5);
  const management = place.management?.[locale];
  const observation = place.observation?.[locale] ?? place.background[locale];
  const visitDetail = place.visitDetail?.[locale];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${SITE.url}/es/nearby/${slug}#attraction`,
    name,
    alternateName: place.localName,
    description,
    url: `${SITE.url}${nearby}/${slug}`,
    image: photos.length ? photos.map(photo => `${SITE.url}${photo.src}`) : undefined,
    address: { '@type': 'PostalAddress', addressLocality: place.area, addressCountry: 'SV' },
    hasMap: map,
  };
  const faq = [
    ...(place.hours || place.kind === 'square' || place.kind === 'town' ? [[t.when, hours]] : []),
    ...(place.fees || place.kind === 'square' || place.kind === 'town' ? [[t.cost, fees]] : []),
    [t.where, place.entrance[locale]],
    [t.what, place.highlight[locale]],
    [t.next, place.nextStop[locale]],
    [place.visitFaq[locale].question, place.visitFaq[locale].answer],
    [t.howLong, duration],
    [t.howToPlan, place.visitTip[locale]],
    ...(place.walk ? [[t.routeQuestion, place.walk[locale]]] : []),
    ...(place.extraFaq?.[locale] ?? []).map(({ question, answer }) => [question, answer]),
  ];

  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <div className="bg-[#234d5c] text-white pt-28 pb-12 px-5">
          <div className="max-w-4xl mx-auto">
            <a href={nearby} className="underline">{t.directory}</a>
            <p className="mt-5">{t[place.group]}</p>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold mt-2">{name}</h1>
            <p className="mt-4 text-xl max-w-2xl">{description}</p>
            <p className="mt-4">{hours}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
              <a href={map} className="underline">{mapLabel}</a>
              <a href={map} className="underline">{t.ratings}</a>
            </div>
          </div>
        </div>
        <article className="section-padding">
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="space-y-6">
              <Section title={t.explore}><p>{description}</p></Section>
              <Section title={t.tips}>
                <p>{place.visitTip[locale]}</p>
                {visitDetail && <p>{visitDetail}</p>}
              </Section>
              <Section title={t.highlights}><p>{place.highlight[locale]}</p></Section>
              <div className="rounded-2xl border border-[var(--border-color)] px-5 py-6 sm:px-8" style={{ background: 'var(--bg-tertiary)' }}>
                <Section title={`${t.about}${locale === 'zh' ? '' : ' '}${name}`}>
                  <p>{management ?? t.operatorDetails}</p>
                  {place.background[locale] !== observation && place.background[locale] !== description && <p>{place.background[locale]}</p>}
                  <p><a className="underline" href={place.managementSource ?? place.source}>{t.operator}</a></p>
                </Section>
              </div>
            </div>
            <Section title={t.basics}>
              <dl className="divide-y divide-[var(--border-color)] rounded-xl border border-[var(--border-color)] px-5">
                {[
                  [t.localName, place.localName],
                  [t.type, t[place.kind]],
                  [t.area, place.area],
                  [t.country, locale === 'zh' ? '萨尔瓦多' : 'El Salvador'],
                  [t.location, place.entrance[locale]],
                  ...(management ? [[t.operator, management]] : []),
                  [t.duration, duration],
                  [t.hours, hours],
                  [t.admission, fees],
                ].map(([key, value]) => (
                  <div key={key} className="grid sm:grid-cols-[1fr_2fr] gap-1 sm:gap-4 py-3">
                    <dt className="font-semibold">{key}</dt><dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p><a href={place.source} className="underline">{t.source}</a></p>
            </Section>
            <Section title={t.hours}>
              <p>{hours}</p>
              <p><a href={place.practicalSource ?? place.source} className="underline">{t.source}</a></p>
            </Section>
            <Section title={t.admission}>
              <p>{fees}</p>
              <p><a href={place.practicalSource ?? place.source} className="underline">{t.source}</a></p>
            </Section>
            <Section title={t.transport}><p>{place.arrival[locale]}</p><p><a href={map} className="underline">{mapLabel}</a></p></Section>
            <Section title={t.background}>
              <p>{observation}</p>
              {place.historySource && <p><a href={place.historySource} className="underline">{t.source}</a></p>}
            </Section>
            <Section title={t.route}>
              <ol className="list-decimal pl-6 space-y-2">
                <li>{place.arrival[locale]}</li>
                <li>{place.walk?.[locale] ?? place.highlight[locale]}</li>
                <li>{place.nextStop[locale]}</li>
              </ol>
            </Section>
            <Section title={t.notices}><p>{place.visitFaq[locale].answer}</p></Section>
            <Section title={t.photo}><p>{place.photoTip[locale]}</p></Section>
            {photos.length > 0 && (
              <Section title={t.gallery}>
                <div className={photos.length > 1 ? 'grid gap-5 sm:grid-cols-2' : undefined}>
                  {photos.map(photo => (
                    <figure key={photo.src}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img loading="lazy" decoding="async" src={photo.src} alt={photo.caption} width="1200" height="750" className="w-full max-h-[30rem] rounded-xl object-contain" />
                      <figcaption className="text-sm mt-2">
                        {photo.caption} · {place.area}
                        {photo.source && <> · <a className="underline" href={photo.source}>{t.photoSource}</a></>}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </Section>
            )}
            <Section title={t.lodging}><p>{t.stay[place.group]}</p></Section>
            <div id="visitor-reviews" className="scroll-mt-24">
              <Section title={t.reviews}><p><a href={map} className="underline">{t.readReviews}</a></p></Section>
            </div>
            <Section title={t.directions}>
              <p>{place.entrance[locale]}</p>
              <p>{place.area}</p>
              <p><a href={map} className="underline">{mapLabel}</a></p>
            </Section>
            <Section title={t.faq}>
              <dl className="space-y-4">
                {faq.map(([question, answer]) => <div key={question}><dt className="font-semibold">{question}</dt><dd>{answer}</dd></div>)}
              </dl>
            </Section>
            <Section title={t.related}>
              <ul className="list-disc pl-5">
                {related.map(item => <li key={item.slug}><a href={`${nearby}/${item.slug}`} className="underline">{item.name[locale]}</a></li>)}
              </ul>
              <p><a className="underline" href={nearby}>{t.directory}</a></p>
            </Section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
