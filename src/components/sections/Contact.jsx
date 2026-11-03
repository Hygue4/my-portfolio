import { useState, useEffect } from 'react';
import { useTheme } from '../../hooks/useTheme';

export default function Contact() {
  const { dark } = useTheme();

  // 1. Add state to detect mobile view for responsive inline styles
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  const inputStyle = {
    width: '100%',
    background: dark ? '#0F172A' : '#F8FAFC',
    border: dark ? '1px solid #334155' : '1px solid #E2E8F0',
    borderRadius: 12,
    padding: '13px 17px',
    fontSize: 14,
    color: dark ? '#F1F5F9' : '#0F172A',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  const labelStyle = {
    fontSize: 12,
    fontWeight: 600,
    color: dark ? '#94A3B8' : '#475569',
    marginBottom: 7,
    display: 'block',
  };

  const socialLinks = [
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
  ];

  return (
    <section
      id="contact"
      style={{
        padding: isMobile ? '60px 0' : '100px 0', // Reduced padding for mobile
        background: dark ? '#1E293B' : '#FFFFFF',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: isMobile ? '0 20px' : '0 28px',
        }}
      >
        {/* HEADER */}
        <div style={{ textAlign: 'center', marginBottom: isMobile ? 40 : 64 }}>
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
            Contact
          </p>
          <h2
            style={{
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              fontWeight: 800,
              marginBottom: 12,
              color: dark ? '#F1F5F9' : '#0F172A',
            }}
          >
            Get In Touch
          </h2>
          <div
            style={{
              width: 52,
              height: 4,
              borderRadius: 2,
              background: 'linear-gradient(90deg, #3B82F6, #22C55E)',
              margin: '0 auto 20px',
            }}
          />
          <p
            style={{
              fontSize: 15,
              maxWidth: 480,
              margin: '0 auto',
              color: dark ? '#94A3B8' : '#475569',
              lineHeight: 1.6,
            }}
          >
            Have a project in mind? I'd love to hear from you. Let's build
            something great together.
          </p>
        </div>

        {/* CONTENT GRID - Fixed for mobile */}
        <div
          style={{
            display: 'grid',
            // Change to 1 column on mobile, 2 columns on desktop
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1.5fr',
            gap: isMobile ? 40 : 56,
            alignItems: 'start',
          }}
        >
          {/* LEFT — CONTACT INFO */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {[
              {
                icon: '📧',
                label: 'Email',
                value: 'ndanyuzwehygue@gmail.com',
                color: 'rgba(59,130,246,0.14)',
              },
              {
                icon: '📍',
                label: 'Location',
                value: 'Kigali, Rwanda',
                color: 'rgba(34,197,94,0.14)',
              },
              {
                icon: '🕐',
                label: 'Availability',
                value: 'Open to Opportunities',
                color: 'rgba(168,85,247,0.14)',
                green: true,
              },
            ].map((item) => (
              <div
                key={item.label}
                style={{ display: 'flex', alignItems: 'center', gap: 16 }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: item.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      color: dark ? '#94A3B8' : '#475569',
                      textTransform: 'uppercase',
                      tracking: '1px',
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: item.green
                        ? '#22C55E'
                        : dark
                          ? '#F1F5F9'
                          : '#0F172A',
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              </div>
            ))}

            <div
              style={{
                height: 1,
                background: dark ? '#334155' : '#E2E8F0',
                margin: '8px 0',
              }}
            />

            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: dark ? '#94A3B8' : '#475569',
                  marginBottom: 12,
                }}
              >
                Find me on
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      border: dark ? '1px solid #334155' : '1px solid #E2E8F0',
                      background: dark ? 'rgba(30, 41, 59, 0.5)' : 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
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
                          dark && s.label === 'GitHub' ? 'invert(1)' : 'none',
                      }}
                    />
                  </a>
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
                borderRadius: 20,
                padding: '24px',
                boxShadow: '0 8px 32px rgba(59,130,246,0.2)',
              }}
            >
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  marginBottom: 6,
                }}
              >
                Let's work together!
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.85)',
                  lineHeight: 1.6,
                }}
              >
                Currently available for freelance projects and full-time
                opportunities.
              </div>
            </div>
          </div>

          {/* RIGHT — FORM */}
          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
          >
            {submitted && (
              <div
                style={{
                  background: 'rgba(34,197,94,0.15)',
                  border: '1px solid rgba(34,197,94,0.4)',
                  borderRadius: 12,
                  padding: '12px',
                  color: '#22C55E',
                  fontSize: 13,
                  fontWeight: 600,
                  textAlign: 'center',
                }}
              >
                ✅ Message sent! I'll get back to you soon.
              </div>
            )}

            {/* Name Row - Stack on mobile */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                gap: 16,
              }}
            >
              <div>
                <label style={labelStyle}>First Name</label>
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Ndanyuzwe"
                  required
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Last Name</label>
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Hygue"
                  required
                  style={inputStyle}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Email Address</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Subject</label>
              <input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Inquiry"
                required
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                rows={5}
                style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: isMobile ? '100%' : 'auto', // Full width button on mobile
                background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
                color: '#FFFFFF',
                padding: '14px 32px',
                borderRadius: 50,
                fontWeight: 600,
                fontSize: 15,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 18px rgba(59,130,246,0.3)',
                fontFamily: 'inherit',
              }}
            >
              🚀 Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
