import React, { useState, useEffect, useRef } from 'react';
import { Star, MapPin, Search, X } from 'lucide-react';

const ACCENT = '#E87008';
const BG_COLOR = '#12161A';
const INACTIVE_COLOR = '#9CA3AF';

/* ── Glasses Icon (Anteojos) ── */
function GlassesIcon({ size = 20, color = 'currentColor', strokeWidth = 2 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block' }}
    >
      <circle cx="6" cy="14" r="4" />
      <circle cx="18" cy="14" r="4" />
      <path d="M10 14a2.5 2.5 0 0 1 4 0" />
      <path d="M2.5 12.5L5 8.5" />
      <path d="M21.5 12.5L19 8.5" />
    </svg>
  );
}

export default function BottomNav({ searchQuery = '', setSearchQuery = () => {} }) {
  const [activeItem, setActiveItem] = useState('productos');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef(null);

  // Smooth scroll helper
  const scrollToSection = (targetId) => {
    const el = document.querySelector(targetId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  // Scroll spy to highlight active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isSearchOpen) return;

      const windowHeight = window.innerHeight;
      const sections = [
        { id: 'ubicacion', selector: '#ubicacion, #contacto' },
        { id: 'nosotros', selector: '#experiencia, #marcas' },
        { id: 'productos', selector: '#productos, #menu' },
      ];

      for (const sec of sections) {
        const el = document.querySelector(sec.selector);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= windowHeight * 0.45 && rect.bottom >= windowHeight * 0.15) {
            setActiveItem(sec.id);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isSearchOpen]);

  const handleItemClick = (e, item) => {
    e.preventDefault();

    if (item.id === 'buscar') {
      const nextOpen = !isSearchOpen;
      setIsSearchOpen(nextOpen);
      setActiveItem('buscar');

      if (nextOpen) {
        scrollToSection('#productos');
        setTimeout(() => {
          searchInputRef.current?.focus();
        }, 150);
      }
      return;
    }

    // Normal nav item
    setIsSearchOpen(false);
    setActiveItem(item.id);
    scrollToSection(item.href);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    if (activeItem === 'buscar') {
      setActiveItem('productos');
    }
  };

  const navItems = [
    {
      id: 'productos',
      label: 'Productos',
      href: '#productos',
      icon: (color) => <GlassesIcon size={20} color={color} />,
    },
    {
      id: 'nosotros',
      label: 'Nosotros',
      href: '#experiencia',
      icon: (color) => <Star size={20} color={color} strokeWidth={2} />,
    },
    {
      id: 'ubicacion',
      label: 'Ubicación',
      href: '#ubicacion',
      icon: (color) => <MapPin size={20} color={color} strokeWidth={2} />,
    },
    {
      id: 'buscar',
      label: 'Buscar',
      href: '#productos',
      icon: (color) => <Search size={20} color={color} strokeWidth={2} />,
    },
  ];

  return (
    <>
      {/* Mobile Search Drawer (slides above bottom nav) */}
      <div
        className="mobile-bottom-search-drawer"
        style={{
          position: 'fixed',
          bottom: '64px',
          left: 0,
          right: 0,
          zIndex: 998,
          background: '#0F1316',
          borderTop: `1px solid rgba(232,112,8,0.3)`,
          borderBottom: `1px solid rgba(255,255,255,0.08)`,
          padding: '0.7rem 1rem',
          boxShadow: '0 -8px 24px rgba(0,0,0,0.7)',
          transform: isSearchOpen ? 'translateY(0)' : 'translateY(110%)',
          opacity: isSearchOpen ? 1 : 0,
          pointerEvents: isSearchOpen ? 'auto' : 'none',
          transition: 'transform 0.28s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
            <Search
              size={16}
              color={ACCENT}
              style={{ position: 'absolute', left: '14px', pointerEvents: 'none' }}
            />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por marca o modelo..."
              aria-label="Buscar productos por marca o modelo"
              style={{
                width: '100%',
                backgroundColor: '#181F25',
                border: `1.5px solid ${ACCENT}`,
                borderRadius: '9999px',
                color: '#ffffff',
                fontSize: '0.82rem',
                fontFamily: "'Inter', sans-serif",
                padding: '0.5rem 2.4rem 0.5rem 2.4rem',
                outline: 'none',
                boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
                boxSizing: 'border-box',
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') closeSearch();
                if (e.key === 'Enter') scrollToSection('#productos');
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  searchInputRef.current?.focus();
                }}
                aria-label="Borrar texto de búsqueda"
                style={{
                  position: 'absolute',
                  right: '10px',
                  background: 'none',
                  border: 'none',
                  color: 'rgba(255,255,255,0.65)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '4px',
                }}
              >
                <X size={15} />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={closeSearch}
            aria-label="Cerrar barra de búsqueda"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#ffffff',
              borderRadius: '9999px',
              padding: '0.45rem 0.75rem',
              fontSize: '0.72rem',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              cursor: 'pointer',
              flexShrink: 0,
              whiteSpace: 'nowrap',
            }}
          >
            Cerrar
          </button>
        </div>
      </div>

      {/* Fixed Bottom Navigation Bar (< 768px only) */}
      <nav
        className="mobile-bottom-nav"
        aria-label="Navegación inferior mobile"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: '64px',
          zIndex: 999,
          background: BG_COLOR,
          borderTop: `1px solid rgba(255,255,255,0.12)`,
          boxShadow: '0 -4px 20px rgba(0,0,0,0.45)',
          backdropFilter: 'blur(12px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          alignItems: 'center',
          boxSizing: 'border-box',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        {navItems.map((item) => {
          const isActive = activeItem === item.id || (item.id === 'buscar' && isSearchOpen);
          const color = isActive ? ACCENT : INACTIVE_COLOR;

          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleItemClick(e, item)}
              aria-label={item.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                textDecoration: 'none',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                gap: '3px',
                position: 'relative',
                color: color,
                padding: '4px 0',
                outline: 'none',
                WebkitTapHighlightColor: 'transparent',
                userSelect: 'none',
              }}
            >
              {/* Icon */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {item.icon(color)}
              </div>

              {/* Label */}
              <span
                style={{
                  fontSize: '0.66rem',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: isActive ? 700 : 500,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  lineHeight: 1.1,
                }}
              >
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>

      <style>{`
        .mobile-bottom-nav a,
        .mobile-bottom-nav a:hover,
        .mobile-bottom-nav a:focus,
        .mobile-bottom-nav a:focus-visible,
        .mobile-bottom-nav a:active {
          outline: none !important;
          border: none !important;
          box-shadow: none !important;
          -webkit-tap-highlight-color: transparent !important;
          background: transparent !important;
        }
        .mobile-bottom-nav a::before,
        .mobile-bottom-nav a::after {
          display: none !important;
          content: none !important;
        }
      `}</style>
    </>
  );
}