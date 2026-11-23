import React from 'react';

const ACCENT = '#E87008';

const novedadesImages = [
  {
    id: 1,
    url: 'https://res.cloudinary.com/dkc39tw6r/image/upload/v1795415885/773338972_18426345136197629_898781192590856258_n_ipjspg.jpg',
    alt: 'Novedades Óptica Gisela - Consejos de salud visual 1',
  },
  {
    id: 2,
    url: 'https://res.cloudinary.com/dkc39tw6r/image/upload/v1795415891/778624908_18427807696197629_7283409787979992105_n_sjiaqa.jpg',
    alt: 'Novedades Óptica Gisela - Consejos de salud visual 2',
  },
  {
    id: 3,
    url: 'https://res.cloudinary.com/dkc39tw6r/image/upload/v1795415897/778486047_18427709572197629_7752777372110061245_n_sbfeap.jpg',
    alt: 'Novedades Óptica Gisela - Consejos de salud visual 3',
  },
  {
    id: 4,
    url: 'https://res.cloudinary.com/dkc39tw6r/image/upload/v1795415895/749714274_18421692847197629_2491825865196964421_n_oamnoc.jpg',
    alt: 'Novedades Óptica Gisela - Consejos de salud visual 4',
  },
  {
    id: 5,
    url: 'https://res.cloudinary.com/dkc39tw6r/image/upload/v1795415894/750598596_18421692856197629_4746371772840388285_n_feogld.jpg',
    alt: 'Novedades Óptica Gisela - Consejos de salud visual 5',
  },
];

export default function Novedades() {
  return (
    <section
      id="novedades"
      style={{
        background: '#12161A',
        padding: '6rem 1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <p
            style={{
              color: ACCENT,
              fontSize: '0.75rem',
              letterSpacing: '0.3em',
              fontWeight: 600,
              textTransform: 'uppercase',
              marginBottom: '0.8rem',
            }}
          >
            ❖ SALUD VISUAL & CONSEJOS ❖
          </p>
          <h2
            className="section-title gold-underline"
            style={{ display: 'inline-block', paddingBottom: '0.9rem', marginBottom: '1.2rem' }}
          >
            Novedades para tu visión
          </h2>
          <p
            className="section-subtitle"
            style={{
              color: '#FFFFFF',
              maxWidth: '780px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Consejos y novedades de Óptica Gisela para cuidar tus ojos. Cómo funcionan los lentes polarizados, qué señales de alerta tener en cuenta en los chicos y cómo prevenir la miopía. Pasá por la óptica y consultá sin compromiso
          </p>
        </div>

        {/* Single column stack (una debajo de la otra, orden 1 a 5) */}
        <div className="novedades-single-column">
          {novedadesImages.map((item) => (
            <div
              key={item.id}
              className="novedades-card-item"
            >
              <img
                src={item.url}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="novedades-full-img"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Scoped Styles for Single Column Flow */}
      <style>{`
        .novedades-single-column {
          display: flex;
          flex-direction: column;
          gap: 2.2rem;
          max-width: 680px;
          margin: 0 auto;
          width: 100%;
        }

        .novedades-card-item {
          position: relative;
          width: 100%;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
          outline: none;
          background: transparent;
          line-height: 0;
        }

        .novedades-full-img {
          width: 100% !important;
          height: auto !important;
          display: block !important;
          margin: 0 !important;
          padding: 0 !important;
          object-fit: unset !important;
        }

        @media (max-width: 640px) {
          .novedades-single-column {
            gap: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
