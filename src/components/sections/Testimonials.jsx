import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { testimonialsData } from '../../data/testimonials';

function Stars({ count }) {
  return (
    <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            fontSize: 16,
            color: star <= count ? '#FBBF24' : '#334155',
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { dark } = useTheme();
  const [active, setActive] = useState(0);

  const prev = () =>
    setActive((i) => (i === 0 ? testimonialsData.length - 1 : i - 1));
  const next = () =>
    setActive((i) => (i === testimonialsData.length - 1 ? 0 : i + 1));

  const current = testimonialsData[active];

  return (
    <section
      id="testimonials"
      style={{
        padding: '100px 0',
        background: dark ? '#0F172A' : '#F8FAFC',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 28px' }}>
        {/* HEADER */}
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: '#3B82F6',
              marginBottom: 12,
            }}
          >
            Testimonials
          </p>
          <h2
            style={{
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              fontWeight: 800,
              marginBottom: 12,
              color: dark ? '#F1F5F9' : '#0F172A',
            }}
          >
            What Clients Say
          </h2>
          <div
            style={{
              width: 52,
              height: 4,
              borderRadius: 2,
              background: 'linear-gradient(90deg, #3B82F6, #22C55E)',
              margin: '0 auto',
            }}
          />
        </div>

        {/* MAIN CARD */}
        <div
          style={{
            maxWidth: 800,
            margin: '0 auto',
            position: 'relative',
          }}
        >
          {/* Big quote mark */}
          <div
            style={{
              position: 'absolute',
              top: -20,
              left: 40,
              fontSize: 120,
              fontFamily: 'Georgia, serif',
              color: 'rgba(59,130,246,0.12)',
              lineHeight: 1,
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          >
            "
          </div>

          {/* Card */}
          <div
            style={{
              background: dark ? '#1E293B' : '#FFFFFF',
              border: dark ? '1px solid #334155' : '1px solid #E2E8F0',
              borderRadius: 24,
              padding: '48px 52px',
              boxShadow: dark
                ? '0 8px 40px rgba(0,0,0,0.3)'
                : '0 8px 40px rgba(0,0,0,0.08)',
              transition: 'all 0.4s ease',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <Stars count={current.stars} />

            {/* Testimonial text */}
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.9,
                color: dark ? '#CBD5E1' : '#334155',
                marginBottom: 36,
                fontStyle: 'italic',
              }}
            >
              "{current.text}"
            </p>

            {/* Author */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  background: current.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  flexShrink: 0,
                }}
              >
                {current.initial}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: dark ? '#F1F5F9' : '#0F172A',
                    marginBottom: 2,
                  }}
                >
                  {current.name}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: dark ? '#94A3B8' : '#475569',
                  }}
                >
                  {current.role}
                </div>
              </div>
            </div>
          </div>

          {/* NAVIGATION ARROWS */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 16,
              marginTop: 40,
            }}
          >
            {/* Prev */}
            <button
              onClick={prev}
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                border: dark ? '2px solid #334155' : '2px solid #E2E8F0',
                background: 'transparent',
                color: dark ? '#94A3B8' : '#475569',
                fontSize: 20,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
                fontFamily: 'inherit',
              }}
            >
              &#8592;
            </button>

            {/* Dots */}
            <div style={{ display: 'flex', gap: 8 }}>
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  style={{
                    width: i === active ? 24 : 10,
                    height: 10,
                    borderRadius: 5,
                    border: 'none',
                    background:
                      i === active ? '#3B82F6' : dark ? '#334155' : '#E2E8F0',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    padding: 0,
                  }}
                />
              ))}
            </div>

            {/* Next */}
            <button
              onClick={next}
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                border: dark ? '2px solid #334155' : '2px solid #E2E8F0',
                background: 'transparent',
                color: dark ? '#94A3B8' : '#475569',
                fontSize: 20,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
                fontFamily: 'inherit',
              }}
            >
              &#8594;
            </button>
          </div>

          {/* ALL TESTIMONIALS ROW (mini previews) */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 16,
              marginTop: 40,
              flexWrap: 'wrap',
            }}
          >
            {testimonialsData.map((t, i) => (
              <div
                key={i}
                onClick={() => setActive(i)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 16px',
                  borderRadius: 50,
                  border:
                    i === active
                      ? '2px solid #3B82F6'
                      : dark
                        ? '2px solid #334155'
                        : '2px solid #E2E8F0',
                  background:
                    i === active ? 'rgba(59,130,246,0.1)' : 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: t.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    flexShrink: 0,
                  }}
                >
                  {t.initial}
                </div>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color:
                      i === active ? '#3B82F6' : dark ? '#94A3B8' : '#475569',
                  }}
                >
                  {t.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
