import { useTheme } from '../../hooks/useTheme';

export default function About() {
  const { dark } = useTheme();

  return (
    <section
      id="about"
      className={`py-[100px] ${dark ? 'bg-[#1E293B]' : 'bg-white'}`}
    >
      <div className="max-w-[1200px] mx-auto px-7">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          {/* ── LEFT: IMAGE ── */}
          <div className="relative">
            {/* Main image box */}
            <div
              className="w-full rounded-3xl overflow-hidden flex items-center justify-center"
              style={{
                aspectRatio: '4/5',
                background: dark
                  ? 'linear-gradient(160deg, #334155, rgba(59,130,246,0.18))'
                  : 'linear-gradient(160deg, #E2E8F0, rgba(59,130,246,0.12))',
              }}
            >
              <img
                src="/images/pr.png"
                alt="About Hygue"
                className="w-full h-full object-cover"
                style={{ display: 'block' }}
              />
            </div>

            {/* ── Experience badge ── */}
            <div
              className="absolute bottom-7 right-[-16px] rounded-[20px] px-6 py-5 text-center shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
                boxShadow: '0 8px 32px rgba(59,130,246,0.45)',
              }}
            >
              <span className="text-[34px] font-extrabold text-white block">
                1+
              </span>
              <span className="text-[12px] text-white/80">
                Years Experience
              </span>
            </div>

            {/* ── Decorative corner dots ── */}
            <div
              className="absolute top-[-16px] left-[-16px] w-[80px] h-[80px] rounded-2xl opacity-20"
              style={{
                backgroundImage: `radial-gradient(circle, #3B82F6 1.5px, transparent 1.5px)`,
                backgroundSize: '12px 12px',
              }}
            />
          </div>

          {/* ── RIGHT: TEXT CONTENT ── */}
          <div className="flex flex-col gap-6">
            {/* Label + Title */}
            <div>
              <p className="text-[12px] font-bold tracking-[3px] uppercase text-[#3B82F6] mb-3">
                About Me
              </p>
              <h2
                className={`text-[clamp(26px,3.5vw,40px)] font-extrabold leading-tight mb-3 ${
                  dark ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                Passionate Developer
                <br />& Creative Thinker
              </h2>
              {/* Divider */}
              <div
                className="w-[52px] h-[4px] rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #3B82F6, #22C55E)',
                }}
              />
            </div>

            {/* Description */}
            <p
              className={`text-[15px] leading-[1.9] ${
                dark ? 'text-[#94A3B8]' : 'text-[#475569]'
              }`}
            >
              I am a front-end developer passionate about using technology to
              empower communities and expand opportunities. I develop
              responsive, user-focused web applications with HTML, CSS,
              JavaScript, and React, turning ideas into impactful digital
              experiences.
            </p>

            {/* ── Info Grid ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                ['Name', 'Ndanyuzwe Hygue'],
                ['Location', 'Nairobi, Kenya 🇰🇪'],
                ['Email', 'ndanyuzwehygue@gmail.com'],
                ['Availability', '● Open to Work'],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[11px] uppercase tracking-[1px] mb-1 text-[#94A3B8]">
                    {label}
                  </p>
                  <p
                    className={`font-semibold ${
                      label === 'Availability'
                        ? 'text-[#22C55E]'
                        : dark
                          ? 'text-white'
                          : 'text-[#0F172A]'
                    }`}
                    style={{
                      fontSize: label === 'Email' ? 12 : 14,
                      wordBreak: 'break-all',
                    }}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* ── Stats Row ── */}
            <div className="grid grid-cols-3 gap-4">
              {[
                ['1+', 'Years Exp.'],
                ['20+', 'Projects'],
                ['10+', 'Clients'],
              ].map(([num, label]) => (
                <div
                  key={label}
                  className={`rounded-2xl p-5 text-center border ${
                    dark
                      ? 'bg-[#0F172A] border-[#334155]'
                      : 'bg-[#F8FAFC] border-gray-200'
                  }`}
                >
                  <div className="text-[26px] font-extrabold text-[#3B82F6]">
                    {num}
                  </div>
                  <div
                    className={`text-[12px] mt-1 ${
                      dark ? 'text-[#94A3B8]' : 'text-[#475569]'
                    }`}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* ── Buttons ── */}
            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el)
                    window.scrollTo({
                      top: el.offsetTop - 68,
                      behavior: 'smooth',
                    });
                }}
                className={`flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-[15px] border-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6] hover:text-[#3B82F6] ${
                  dark
                    ? 'border-[#334155] text-white'
                    : 'border-gray-200 text-[#0F172A]'
                }`}
              >
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
