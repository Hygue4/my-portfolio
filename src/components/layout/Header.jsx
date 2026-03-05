import { useState, useEffect } from 'react';
import { useTheme } from '../../hooks/useTheme';

const navLinks = [
  'Home',
  'About',
  'Skills',
  'Projects',
  'Testimonials',
  'Contact',
];

export default function Header() {
  const { dark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);

  // Add shadow/blur when user scrolls down
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth scroll to section
  const scrollTo = (section) => {
    const el = document.getElementById(section.toLowerCase());
    if (el) {
      window.scrollTo({ top: el.offsetTop - 68, behavior: 'smooth' });
    }
    setActive(section);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? dark
            ? 'bg-[#0F172A]/90 backdrop-blur-lg border-b border-[#334155]'
            : 'bg-white/90 backdrop-blur-lg border-b border-gray-200'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-[1200px] mx-auto px-7 h-[68px] flex items-center justify-between">
        {/* ── LOGO ── */}
        <div
          onClick={() => scrollTo('Home')}
          className="text-[22px] font-extrabold cursor-pointer tracking-tight"
        >
          <span className={dark ? 'text-white' : 'text-[#0F172A]'}>Hygue</span>
          <span className="text-[#3B82F6]">.</span>
        </div>

        {/* ── DESKTOP NAV LINKS ── */}
        <ul className="hidden md:flex items-center gap-7 list-none">
          {navLinks.map((link) => (
            <li
              key={link}
              onClick={() => scrollTo(link)}
              className={`text-[14px] font-medium cursor-pointer transition-colors duration-200 pb-[2px] border-b-2 ${
                active === link
                  ? 'text-[#3B82F6] border-[#3B82F6]'
                  : dark
                    ? 'text-[#94A3B8] border-transparent hover:text-[#3B82F6]'
                    : 'text-[#475569] border-transparent hover:text-[#3B82F6]'
              }`}
            >
              {link}
            </li>
          ))}
        </ul>

        {/* ── RIGHT SIDE: THEME TOGGLE + HIRE ME ── */}
        <div className="flex items-center gap-3">
          {/* Theme toggle button */}
          <button
            onClick={toggleTheme}
            className={`w-[38px] h-[38px] rounded-full border-2 flex items-center justify-center text-[16px] transition-all duration-200 ${
              dark
                ? 'border-[#334155] text-white hover:border-[#3B82F6]'
                : 'border-gray-200 text-[#0F172A] hover:border-[#3B82F6]'
            }`}
          >
            {dark ? '☀️' : '🌙'}
          </button>

          {/* Hire Me button */}
          <button
            onClick={() => scrollTo('Contact')}
            className="hidden md:block bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white px-5 py-2 rounded-full text-[14px] font-semibold shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 transition-transform duration-200"
          >
            Hire Me
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden flex flex-col gap-[5px] p-1 ${
              dark ? 'text-white' : 'text-[#0F172A]'
            }`}
          >
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${dark ? 'bg-white' : 'bg-[#0F172A]'} ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${dark ? 'bg-white' : 'bg-[#0F172A]'} ${menuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 transition-all duration-300 ${dark ? 'bg-white' : 'bg-[#0F172A]'} ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
            />
          </button>
        </div>
      </nav>

      {/* ── MOBILE MENU ── */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        } ${dark ? 'bg-[#1E293B] border-t border-[#334155]' : 'bg-white border-t border-gray-200'}`}
      >
        <ul className="flex flex-col px-7 py-4 gap-4 list-none">
          {navLinks.map((link) => (
            <li
              key={link}
              onClick={() => scrollTo(link)}
              className={`text-[15px] font-medium cursor-pointer transition-colors duration-200 ${
                active === link
                  ? 'text-[#3B82F6]'
                  : dark
                    ? 'text-[#94A3B8] hover:text-[#3B82F6]'
                    : 'text-[#475569] hover:text-[#3B82F6]'
              }`}
            >
              {link}
            </li>
          ))}
          <li>
            <button
              onClick={() => scrollTo('Contact')}
              className="bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white px-5 py-2 rounded-full text-[14px] font-semibold w-full"
            >
              Hire Me
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
