import { useTheme } from '../../hooks/useTheme';
import { skillsData } from '../../data/skills';

export default function Skills() {
  const { dark } = useTheme();

  return (
    <section
      id="skills"
      className={`py-[100px] ${dark ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}
    >
      <div className="max-w-[1200px] mx-auto px-7">
        {/* ── HEADER ── */}
        <div className="text-center mb-16">
          <p className="text-[12px] font-bold tracking-[3px] uppercase text-[#3B82F6] mb-3">
            My Skills
          </p>
          <h2
            className={`text-[clamp(26px,3.5vw,40px)] font-extrabold mb-3 ${
              dark ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            Technologies I Work With
          </h2>
          {/* Divider */}
          <div
            className="w-[52px] h-[4px] rounded-full mx-auto mb-5"
            style={{ background: 'linear-gradient(90deg, #3B82F6, #22C55E)' }}
          />
          <p
            className={`text-[15px] max-w-[500px] mx-auto ${
              dark ? 'text-[#94A3B8]' : 'text-[#475569]'
            }`}
          >
            Across front-end and tooling — always learning what's new in the
            ecosystem.
          </p>
        </div>

        {/* ── SKILLS GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillsData.map((skill) => (
            <div
              key={skill.label}
              className={`group rounded-[20px] p-8 border transition-all duration-300 hover:-translate-y-1 ${
                dark
                  ? 'bg-[#1E293B] border-[#334155] hover:border-[#3B82F6]/50'
                  : 'bg-white border-gray-200 hover:border-[#3B82F6]/50'
              }`}
              style={{
                boxShadow: dark
                  ? '0 4px 24px rgba(0,0,0,0.2)'
                  : '0 4px 24px rgba(0,0,0,0.06)',
              }}
            >
              {/* Icon */}
              <div
                className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center text-[24px] mb-5"
                style={{ background: skill.bg }}
              >
                {skill.icon}
              </div>

              {/* Title */}
              <h3
                className={`text-[17px] font-bold mb-5 ${
                  dark ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                {skill.label}
              </h3>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-[12px] font-medium px-3 py-1.5 rounded-[8px] border transition-all duration-200 cursor-default
                      hover:text-[#3B82F6] hover:border-[#3B82F6]/40
                      ${
                        dark
                          ? 'bg-[#334155] text-[#CBD5E1] border-[#334155]'
                          : 'bg-[#F1F5F9] text-[#334155] border-gray-200'
                      }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
