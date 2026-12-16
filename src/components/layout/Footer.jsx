import { useTheme } from '../../hooks/useTheme';

export default function Footer() {
  const { dark } = useTheme();

  const scrollTo = (section) => {
    const el = document.getElementById(section.toLowerCase());
    if (el) window.scrollTo({ top: el.offsetTop - 68, behavior: 'smooth' });
  };

  const links = [
    'Home',
    'About',
    'Skills',
    'Projects',
    'Testimonials',
    'Contact',
  ];

  // Updated Social Links Data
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
      href: 'mailto:ndanyuzwehygue@gmail.com',
    },
  ];

  return (
    <footer
      style={{
        background: dark ? '#0F172A' : '#F8FAFC',
        borderTop: dark ? '1px solid #334155' : '1px solid #E2E8F0',
        padding: '60px 0 0 0',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 28px' }}>
        {/* TOP ROW */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 48,
            paddingBottom: 48,
            borderBottom: dark ? '1px solid #334155' : '1px solid #E2E8F0',
          }}
        >
          {/* Brand column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              onClick={() => scrollTo('home')}
              style={{
                fontSize: 24,
                fontWeight: 800,
                cursor: 'pointer',
                letterSpacing: '-0.5px',
              }}
            >
              <span style={{ color: dark ? '#F1F5F9' : '#0F172A' }}>Hygue</span>
              <span style={{ color: '#3B82F6' }}>.</span>
            </div>

            <p
              style={{
                fontSize: 14,
                color: dark ? '#94A3B8' : '#475569',
                lineHeight: 1.8,
                maxWidth: 280,
              }}
            >
              Building beautiful, responsive, and high-performance web
              applications. Let's create something amazing together.
            </p>

            {/* --- SOCIAL IMAGE ICONS --- */}
            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.label}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    border: dark ? '1px solid #334155' : '1px solid #E2E8F0',
                    background: dark ? 'rgba(30, 41, 59, 0.5)' : 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '8px',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.borderColor = '#3B82F6';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = dark
                      ? '#334155'
                      : '#E2E8F0';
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
                        dark && s.label === 'GitHub' ? 'invert(1)' : 'none',
                    }}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links column */}
          <div>
            <h4
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: dark ? '#F1F5F9' : '#0F172A',
                marginBottom: 20,
                letterSpacing: '0.5px',
              }}
            >
              Quick Links
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {links.map((link) => (
                <span
                  key={link}
                  onClick={() => scrollTo(link)}
                  style={{
                    fontSize: 14,
                    color: dark ? '#94A3B8' : '#475569',
                    cursor: 'pointer',
                    transition: 'color 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                  onMouseEnter={(e) => (e.target.style.color = '#3B82F6')}
                  onMouseLeave={(e) =>
                    (e.target.style.color = dark ? '#94A3B8' : '#475569')
                  }
                >
                  <span style={{ color: '#3B82F6', fontSize: 12 }}>
                    &#8250;
                  </span>
                  {link}
                </span>
              ))}
            </div>
          </div>

          {/* Contact Info column */}
          <div>
            <h4
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: dark ? '#F1F5F9' : '#0F172A',
                marginBottom: 20,
                letterSpacing: '0.5px',
              }}
            >
              Contact Info
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { icon: '📧', text: 'ndanyuzwehygue@gmail.com' },
                { icon: '📍', text: 'Kigali, Rwanda' },
                { icon: '💼', text: 'Available for Freelance' },
              ].map((item) => (
                <div
                  key={item.text}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}
                >
                  <span style={{ fontSize: 16, flexShrink: 0 }}>
                    {item.icon}
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      color: dark ? '#94A3B8' : '#475569',
                      lineHeight: 1.5,
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM ROW */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px 0',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <p
            style={{
              fontSize: 14,
              color: dark ? '#94A3B8' : '#475569',
            }}
          >
            © 2026 Ndanyuzwe Hygue . All rights reserved.
          </p>

          <p
            style={{
              fontSize: 14,
              color: dark ? '#94A3B8' : '#475569',
            }}
          >
            Built with <span style={{ color: '#e11d48' }}>♥</span> using React &
            Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
