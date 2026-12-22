// Official public affiliate link; a valid explicit build-time override may be supplied.
const defaultAffiliateUrl = 'https://www.viator.com/es-ES/tours/San-Salvador/Colonial-Towns-Ruta-de-los-Panchos/d5585-15237P12?pid=P00339361&mcid=42383&medium=link&campaign=devils-gate-panchimalco';

function affiliateUrl(): string | null {
  const value = process.env.NEXT_PUBLIC_VIATOR_DEVILS_GATE_URL?.trim() || defaultAffiliateUrl;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export default function OptionalTour() {
  const href = affiliateUrl();
  if (!href) return null;

  return (
    <section className="section-padding" aria-labelledby="optional-tour-title">
      <div className="max-w-4xl mx-auto rounded-2xl p-6 sm:p-8"
        style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}>
        <h2 id="optional-tour-title" className="font-display text-2xl sm:text-3xl font-semibold mb-4"
          style={{ color: 'var(--text-primary)' }}>
          Excursión opcional a Panchimalco y Puerta del Diablo
        </h2>
        <p className="mb-3" style={{ color: 'var(--text-secondary)' }}>
          Este recorrido incluye una parada de aproximadamente una hora en Puerta del Diablo.
          Las entradas no están incluidas; consulte el itinerario, el precio y las condiciones en Viator.
        </p>
        <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
          También puede visitar el parque por su cuenta: la entrada básica es gratuita y algunas zonas o servicios pueden tener un costo.
          Esta excursión es opcional y no es una entrada al parque.
        </p>
        <a href={href} target="_blank" rel="sponsored noopener noreferrer"
          className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center rounded-lg px-6 py-3 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ background: 'var(--accent)', color: '#fff' }}>
          Ver excursión en Viator
        </a>
        <p className="mt-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
          Enlace de afiliado: si reserva a través de este enlace, podemos recibir una comisión.
        </p>
      </div>
    </section>
  );
}
