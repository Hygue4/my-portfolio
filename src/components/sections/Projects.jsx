import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { projectsData } from '../../data/projects';

export default function Projects() {
  const { dark } = useTheme();
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="projects"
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
            My Work
          </p>
          <h2
            style={{
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              fontWeight: 800,
              marginBottom: 12,
              color: dark ? '#F1F5F9' : '#0F172A',
            }}
          >
            Featured Projects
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
              maxWidth: 500,
              margin: '0 auto',
              color: dark ? '#94A3B8' : '#475569',
            }}
          >
            A selection of projects that showcase my skills, creativity, and
            problem-solving ability.
          </p>
        </div>

        {/* GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 24,
          }}
        >
          {projectsData.map((project, index) => {
            const isHovered = hovered === index;
            return (
              <div
                key={project.title}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  borderRadius: 20,
                  overflow: 'hidden',
                  border: isHovered
                    ? '1px solid rgba(59,130,246,0.5)'
                    : dark
                      ? '1px solid #334155'
                      : '1px solid #E2E8F0',
                  background: dark ? '#0F172A' : '#F8FAFC',
                  transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  boxShadow: isHovered
                    ? '0 16px 48px rgba(59,130,246,0.18)'
                    : dark
                      ? '0 4px 24px rgba(0,0,0,0.2)'
                      : '0 4px 24px rgba(0,0,0,0.06)',
                }}
              >
                {/* Thumbnail */}
                <div
                  style={{
                    aspectRatio: '16/9',
                    background: project.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 44,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <span
                    style={{
                      transform: isHovered ? 'scale(1.2)' : 'scale(1)',
                      transition: 'transform 0.3s ease',
                      display: 'block',
                    }}
                  >
                    {project.emoji}
                  </span>

                  {/* Hover overlay */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(0,0,0,0.55)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 16,
                      opacity: isHovered ? 1 : 0,
                      transition: 'opacity 0.3s ease',
                    }}
                  >
                    <a
                      href={project.github}
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        background: '#FFFFFF',
                        color: '#0F172A',
                        fontSize: 13,
                        fontWeight: 700,
                        padding: '8px 18px',
                        borderRadius: 50,
                        textDecoration: 'none',
                      }}
                    >
                      GitHub
                    </a>

                    <a
                      href={project.live}
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        background: '#3B82F6',
                        color: '#FFFFFF',
                        fontSize: 13,
                        fontWeight: 700,
                        padding: '8px 18px',
                        borderRadius: 50,
                        textDecoration: 'none',
                      }}
                    >
                      Live
                    </a>
                  </div>
                </div>

                {/* Card Body */}
                <div style={{ padding: 24 }}>
                  {/* Tags */}
                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      flexWrap: 'wrap',
                      marginBottom: 12,
                    }}
                  >
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          padding: '4px 12px',
                          borderRadius: 50,
                          background: 'rgba(59,130,246,0.14)',
                          color: '#3B82F6',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: 17,
                      fontWeight: 700,
                      marginBottom: 8,
                      color: dark ? '#F1F5F9' : '#0F172A',
                    }}
                  >
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: 13,
                      lineHeight: 1.7,
                      marginBottom: 20,
                      color: dark ? '#94A3B8' : '#475569',
                    }}
                  >
                    {project.desc}
                  </p>

                  {/* Bottom Links */}
                  <div style={{ display: 'flex', gap: 12 }}>
                    <a
                      href={project.github}
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        padding: '7px 16px',
                        borderRadius: 8,
                        border: dark
                          ? '1px solid #334155'
                          : '1px solid #E2E8F0',
                        color: dark ? '#94A3B8' : '#475569',
                        textDecoration: 'none',
                        transition: 'all 0.2s',
                      }}
                    >
                      GitHub
                    </a>

                    <a
                      href={project.live}
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        padding: '7px 16px',
                        borderRadius: 8,
                        border: dark
                          ? '1px solid #334155'
                          : '1px solid #E2E8F0',
                        color: dark ? '#94A3B8' : '#475569',
                        textDecoration: 'none',
                        transition: 'all 0.2s',
                      }}
                    >
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* VIEW ALL BUTTON */}
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <button
            style={{
              padding: '12px 32px',
              borderRadius: 50,
              fontWeight: 600,
              fontSize: 15,
              border: dark ? '2px solid #334155' : '2px solid #E2E8F0',
              color: dark ? '#F1F5F9' : '#0F172A',
              background: 'transparent',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontFamily: 'inherit',
            }}
          >
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
