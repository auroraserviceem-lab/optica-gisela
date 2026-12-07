import React, { useState } from 'react';
import { ImagePlus } from 'lucide-react';

const ACCENT = '#E87008';
const WHATSAPP_NUMBER = '5493426487738';
const DEFAULT_WHATSAPP_MESSAGE = 'Hola! Quiero consultar por este modelo';
const NEW_CARDS_WHATSAPP_MESSAGE = 'Hola! Vi un modelo en su web y quiero consultar.';

const ultimosModelos = [
  {
    id: 'ultimo-modelo-1',
    image: 'https://res.cloudinary.com/dkc39tw6r/image/upload/v1796607975/2_vgoblm.jpg',
    whatsappMessage: DEFAULT_WHATSAPP_MESSAGE,
  },
  {
    id: 'ultimo-modelo-2',
    image: 'https://res.cloudinary.com/dkc39tw6r/image/upload/v1796607975/4_eyvyxu.jpg',
    whatsappMessage: DEFAULT_WHATSAPP_MESSAGE,
  },
  {
    id: 'ultimo-modelo-3',
    image: 'https://res.cloudinary.com/dkc39tw6r/image/upload/v1796607974/25_kxq0ep.jpg',
    whatsappMessage: DEFAULT_WHATSAPP_MESSAGE,
  },
  {
    id: 'ultimo-modelo-4',
    image: 'https://res.cloudinary.com/dkc39tw6r/image/upload/v1796608672/optica_gisela_1_tztfqp.png',
    whatsappMessage: NEW_CARDS_WHATSAPP_MESSAGE,
  },
  {
    id: 'ultimo-modelo-5',
    image: 'https://res.cloudinary.com/dkc39tw6r/image/upload/v1796608908/OTRA_ckemsj.png',
    whatsappMessage: NEW_CARDS_WHATSAPP_MESSAGE,
  },
  {
    id: 'ultimo-modelo-6',
    image: 'https://res.cloudinary.com/dkc39tw6r/image/upload/v1796609229/33_llhboy.png',
    whatsappMessage: NEW_CARDS_WHATSAPP_MESSAGE,
  },
];

function ModeloCard({ item }) {
  const [hovered, setHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    item.whatsappMessage || DEFAULT_WHATSAPP_MESSAGE
  )}`;

  return (
    <div
      className="ultimos-modelos-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#181F25',
        borderRadius: '18px',
        overflow: 'hidden',
        border: `1.5px solid ${ACCENT}`,
        transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 20px 50px rgba(232,112,8,0.18), 0 0 0 1px rgba(232,112,8,0.4)'
          : '0 4px 20px rgba(0,0,0,0.35)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Contenedor de foto */}
      <div
        className="ultimos-modelos-photo"
        style={{
          width: '100%',
          aspectRatio: '1 / 1',
          background: '#12161A',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {item.image && !imageError ? (
          <img
            src={item.image}
            alt="Modelo de lentes de Óptica Gisela"
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
            }}
          />
        ) : imageError ? (
          <div
            aria-label="Imagen no disponible"
            style={{
              width: '100%',
              height: '100%',
              background: '#2D333B',
            }}
          />
        ) : (
          <div
            aria-label="Espacio reservado para foto"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              color: 'rgba(255,255,255,0.22)',
              padding: '1rem',
              textAlign: 'center',
            }}
          >
            <ImagePlus size={28} strokeWidth={1.5} />
          </div>
        )}
      </div>

      {/* Botón Consultar al final */}
      <div
        className="ultimos-modelos-footer"
        style={{
          background: '#181F25',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: '1rem 1.2rem',
          marginTop: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: hovered ? '#D06000' : ACCENT,
            border: 'none',
            color: '#ffffff',
            borderRadius: '8px',
            padding: '0.55rem 1rem',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'background 0.2s ease, transform 0.2s ease',
            width: '100%',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
          }}
        >
          Consultar
        </a>
      </div>
    </div>
  );
}

export default function UltimosModelos() {
  return (
    <section
      id="ultimos-modelos"
      style={{
        background: '#0F1316',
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
            ❖ NUEVOS INGRESOS ❖
          </p>
          <h2
            className="section-title gold-underline"
            style={{ display: 'inline-block', paddingBottom: '0.9rem', marginBottom: '1.2rem' }}
          >
            Últimos modelos
          </h2>
          <p
            className="section-subtitle"
            style={{
              color: '#FFFFFF',
              maxWidth: '680px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Descubrí los armazones y anteojos recién ingresados a nuestra óptica.
          </p>
        </div>

        {/* Grilla: 3 columnas en escritorio, 2 columnas en celular */}
        <div className="ultimos-modelos-grid">
          {ultimosModelos.map((item, idx) => (
            <ModeloCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>

      <style>{`
        .ultimos-modelos-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.6rem;
        }

        @media (max-width: 767px) {
          .ultimos-modelos-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.9rem;
          }
          .ultimos-modelos-footer {
            padding: 0.75rem !important;
          }
        }
      `}</style>
    </section>
  );
}
