import { useState, useEffect } from 'react';
import { useTheme } from '../../hooks/useTheme';

function useTypewriter(words) {
  const [display, setDisplay] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setBlink((b) => !b), 530);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const word = words[wordIndex];
    const delay = deleting ? 55 : 105;
    const timer = setTimeout(() => {
      if (!deleting) {
        const next = charIndex + 1;
        setDisplay(word.substring(0, next));
        setCharIndex(next);
        if (next === word.length) {
          setTimeout(() => setDeleting(true), 1600);
        }
      } else {
        const next = charIndex - 1;
        setDisplay(word.substring(0, next));
        setCharIndex(next);
        if (next === 0) {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        }
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [charIndex, deleting, wordIndex, words]);

  return { display, blink };
}

export default function Hero() {
  const { dark } = useTheme();
  const { display, blink } = useTypewriter([
    'Web Developer',
    'React Specialist',
    'UI/UX Enthusiast',
    'Freelancer',
  ]);

  const scrollTo = (section) => {
    const el = document.getElementById(section);
    if (el) window.scrollTo({ top: el.offsetTop - 68, behavior: 'smooth' });
  };

  const socials = [
    {
      label: 'GitHub',
      img: '/images/github.jpeg',
      href: 'https://github.com/Hygue4',
    },
    {
      label: 'LinkedIn',
      img: '/images/linkedin.jpeg',
      href: 'https://linkedin.com/in/ndanyuzwe-hygue-21a2a2347',
    },
    {
      label: 'WhatsApp',
      img: '/images/whatsapp.jpeg',
      href: 'https://wa.me/254105245150',
    },
    {
      label: 'Gmail',
      img: '/images/gmail.jpeg',
      href: 'mailto:ndanyuzwe.hygue@gmail.com',
    },
  ];

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center pt-[68px] overflow-hidden ${
        dark ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'
      }`}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: dark
            ? 'radial-gradient(ellipse 80% 50% at 50% -5%, rgba(59,130,246,0.18) 0%, transparent 65%)'
            : 'radial-gradient(ellipse 80% 50% at 50% -5%, rgba(59,130,246,0.10) 0%, transparent 65%)',
        }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, ${
            dark ? 'rgba(59,130,246,0.07)' : 'rgba(59,130,246,0.05)'
          } 1px, transparent 1px)`,
          backgroundSize: '42px 42px',
        }}
      />

      <div className="max-w-[1200px] mx-auto px-7 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* ── LEFT: TEXT ── */}
          <div>
            {/* Greeting */}
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-9 h-[2px] bg-[#22C55E]" />
              <span className="text-[#22C55E] text-[15px] font-semibold">
                Hello, I'm
              </span>
            </div>

            {/* Name */}
            <h1 className="text-[clamp(36px,5vw,58px)] font-extrabold leading-[1.1] mb-4">
              <span className={dark ? 'text-white' : 'text-[#0F172A]'}>
                Hygue{' '}
              </span>
              <span
                style={{
                  background: 'linear-gradient(135deg, #3B82F6, #22C55E)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Ndanyuzwe
              </span>
            </h1>

            {/* Typewriter */}
            <div
              className={`text-[clamp(15px,2vw,22px)] mb-6 min-h-[32px] ${
                dark ? 'text-[#94A3B8]' : 'text-[#475569]'
              }`}
            >
              I'm a <span className="text-[#3B82F6] font-bold">{display}</span>
              <span
                className="text-[#3B82F6] font-light"
                style={{ opacity: blink ? 1 : 0, transition: 'opacity 0.1s' }}
              >
                |
              </span>
            </div>

            {/* Description */}
            <p
              className={`text-[16px] max-w-[460px] mb-9 leading-[1.9] ${
                dark ? 'text-[#94A3B8]' : 'text-[#475569]'
              }`}
            >
              I build beautiful, responsive, and high-performance web
              applications using modern technologies. Let's create something
              amazing together.
            </p>

            {/* Buttons - REMOVED DOWNLOAD CV */}
            <div className="flex gap-4 flex-wrap mb-10">
              <button
                onClick={() => scrollTo('contact')}
                className="flex items-center gap-2 bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white px-8 py-3.5 rounded-full font-semibold text-[15px] shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 transition-transform duration-200"
              >
                Hire Me
              </button>
            </div>

            {/* Social Icons — UPDATED BLENDING & DEPTH */}
            <div style={{ display: 'flex', gap: 16 }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.label}
                  className="social-icon-btn"
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '12px', // Slightly rounded square for a modern "box" feel
                    border: dark ? '1px solid #334155' : '1px solid #E2E8F0',
                    background: dark
                      ? 'rgba(30, 41, 59, 0.7)'
                      : 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(8px)', // Blending technique
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: dark
                      ? '0 4px 12px rgba(0,0,0,0.3)'
                      : '0 4px 12px rgba(0,0,0,0.05)',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                    padding: '10px',
                  }}
                >
                  <img
                    src={s.img}
                    alt={s.label}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      filter:
                        dark && s.label === 'GitHub' ? 'invert(1)' : 'none', // Makes GitHub visible on dark
                    }}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT: PROFILE PHOTO ── */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Spinning ring */}
            <div
              style={{
                position: 'relative',
                width: 360,
                height: 360,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Animated gradient border */}
              <div
                style={{
                  position: 'absolute',
                  inset: -4,
                  borderRadius: '50%',
                  background: 'conic-gradient(#3B82F6, #22C55E, #3B82F6)',
                  animation: 'spin 7s linear infinite',
                }}
              />

              {/* Gap ring */}
              <div
                style={{
                  position: 'absolute',
                  inset: -1,
                  borderRadius: '50%',
                  background: dark ? '#0F172A' : '#F8FAFC',
                }}
              />

              {/* Profile photo */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 10,
                  width: 352,
                  height: 352,
                  borderRadius: '50%',
                  overflow: 'hidden',
                }}
              >
                <img
                  src="/images/pr.png"
                  alt="Profile"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top',
                  }}
                />
              </div>
            </div>

            {/* Float badge — Available */}
            <div
              style={{
                position: 'absolute',
                bottom: 20,
                left: -10,
                background: dark ? '#1E293B' : '#FFFFFF',
                border: dark ? '1px solid #334155' : '1px solid #E2E8F0',
                borderRadius: 14,
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: '0 8px 28px rgba(0,0,0,0.22)',
                zIndex: 20,
                animation: 'floatY 3s ease-in-out infinite',
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: '#22C55E',
                  animation: 'pulse 2s infinite',
                  flexShrink: 0,
                }}
              />
              <div>
                <div
                  style={{ fontSize: 11, color: dark ? '#94A3B8' : '#475569' }}
                >
                  Status
                </div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: dark ? '#FFFFFF' : '#0F172A',
                  }}
                >
                  Available for Work
                </div>
              </div>
            </div>

            {/* Float badge — Experience */}
            <div
              style={{
                position: 'absolute',
                top: 36,
                right: -20,
                background: dark ? '#1E293B' : '#FFFFFF',
                border: dark ? '1px solid #334155' : '1px solid #E2E8F0',
                borderRadius: 14,
                padding: '12px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: '0 8px 28px rgba(0,0,0,0.22)',
                zIndex: 20,
                animation: 'floatY 3.5s ease-in-out infinite 0.5s',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: '#3B82F6' }}>
                1+
              </div>
              <div>
                <div
                  style={{ fontSize: 11, color: dark ? '#94A3B8' : '#475569' }}
                >
                  Years of
                </div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: dark ? '#FFFFFF' : '#0F172A',
                  }}
                >
                  Experience
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Keyframe animations & Hover Styles */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.4); }
        }
        .social-icon-btn:hover {
          transform: translateY(-5px);
          border-color: #3B82F6 !important;
          box-shadow: 0 10px 20px rgba(59, 130, 246, 0.2) !important;
        }
      `}</style>
    </section>
  );
}
