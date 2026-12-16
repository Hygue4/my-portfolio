import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { supabase } from '../../supabaseClient';

export default function Contact() {
  const { dark } = useTheme();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);

    const { error: dbError } = await supabase.from('messages').insert([
      {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      },
    ]);

    setSending(false);

    if (dbError) {
      console.error(dbError);
      setError(true);
      setTimeout(() => setError(false), 5000);
      return;
    }

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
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
      href: 'https://linkedin.com/in/YOUR_USERNAME',
    },
    {
      label: 'WhatsApp',
      img: '/images/whatsapp.jpeg',
      href: 'https://wa.me/YOUR_PHONE_NUMBER',
    },
  ];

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
  };

  const labelStyle = {
    fontSize: 12,
    fontWeight: 600,
    color: dark ? '#94A3B8' : '#475569',
    marginBottom: 7,
    display: 'block',
  };

  return (
    <section
      id="contact"
      style={{
        padding: '100px 0',
        background: dark ? '#1E293B' : '#FFFFFF',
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
            }}
          >
            Have a project in mind? I'd love to hear from you. Let's build
            something great together.
          </p>
        </div>

        {/* CONTENT GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 56,
            alignItems: 'start',
          }}
        >
          {/* LEFT: CONTACT INFO */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {[
              {
                icon: '📧',
                label: 'Email',
                value: 'ndanyuzwehygue@gmail.com',
                bg: 'rgba(59,130,246,0.14)',
                green: false,
              },
              {
                icon: '📍',
                label: 'Location',
                value: 'Kigali, Rwanda',
                bg: 'rgba(34,197,94,0.14)',
                green: false,
              },
              {
                icon: '🕐',
                label: 'Availability',
                value: 'Open to Opportunities',
                bg: 'rgba(168,85,247,0.14)',
                green: true,
              },
            ].map((item) => (
              <div
                key={item.label}
                style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: item.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 12,
                      color: dark ? '#94A3B8' : '#475569',
                      marginBottom: 4,
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      wordBreak: 'break-word',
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
              style={{ height: 1, background: dark ? '#334155' : '#E2E8F0' }}
            />

            {/* Social links */}
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: dark ? '#94A3B8' : '#475569',
                  marginBottom: 16,
                }}
              >
                Find me on
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    title={s.label}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      border: dark ? '2px solid #334155' : '2px solid #E2E8F0',
                      background: dark ? '#1E293B' : '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      padding: 7,
                      textDecoration: 'none',
                    }}
                  >
                    <img
                      src={s.img}
                      alt={s.label}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                      }}
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Blue card */}
            <div
              style={{
                background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
                borderRadius: 20,
                padding: '28px 24px',
                boxShadow: '0 8px 32px rgba(59,130,246,0.35)',
              }}
            >
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  marginBottom: 8,
                }}
              >
                Let's work together!
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: 'rgba(255,255,255,0.8)',
                  lineHeight: 1.7,
                }}
              >
                I'm currently available for freelance projects and full-time
                opportunities. Let's create something amazing!
              </div>
            </div>
          </div>

          {/* RIGHT: FORM */}
          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            {submitted && (
              <div
                style={{
                  background: 'rgba(34,197,94,0.15)',
                  border: '1px solid rgba(34,197,94,0.4)',
                  borderRadius: 12,
                  padding: '14px 20px',
                  color: '#22C55E',
                  fontSize: 14,
                  fontWeight: 600,
                  textAlign: 'center',
                }}
              >
                Message sent! I will get back to you soon.
              </div>
            )}

            {error && (
              <div
                style={{
                  background: 'rgba(239,68,68,0.15)',
                  border: '1px solid rgba(239,68,68,0.4)',
                  borderRadius: 12,
                  padding: '14px 20px',
                  color: '#EF4444',
                  fontSize: 14,
                  fontWeight: 600,
                  textAlign: 'center',
                }}
              >
                Something went wrong. Please try again.
              </div>
            )}

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: 16,
              }}
            >
              <div>
                <label style={labelStyle}>First Name</label>
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Hygue"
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
                  placeholder="Ndanyuzwe"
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
              <label style={labelStyle}>Phone Number</label>
              <input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+250 788 000 000"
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
                rows={6}
                style={{ ...inputStyle, resize: 'vertical', minHeight: 140 }}
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              style={{
                alignSelf: 'flex-start',
                background: sending
                  ? '#334155'
                  : 'linear-gradient(135deg, #3B82F6, #2563EB)',
                color: '#FFFFFF',
                padding: '14px 32px',
                borderRadius: 50,
                fontWeight: 600,
                fontSize: 15,
                border: 'none',
                cursor: sending ? 'not-allowed' : 'pointer',
                boxShadow: sending
                  ? 'none'
                  : '0 4px 18px rgba(59,130,246,0.35)',
                fontFamily: 'inherit',
              }}
            >
              {sending ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
