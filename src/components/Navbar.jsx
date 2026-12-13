import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import Container from './Container';
import { SunIcon, MoonIcon, MenuIcon, CloseIcon, DownloadIcon } from './Icons';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'Resume', path: '/resume' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = ({ theme, onToggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-50 h-16 w-full bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border)] transition-colors duration-200">
      <Container className="h-full flex items-center justify-between gap-2 sm:gap-3">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex items-center min-h-[44px] whitespace-nowrap shrink-0 font-display text-lg lg:text-2xl font-semibold tracking-tight text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200"
        >
          <span>Pranshu Bodara<span className="text-[var(--accent)]">.</span></span>
        </Link>

        {/* Desktop & Tablet Navigation (>= 640px) */}
        <nav className="hidden sm:flex items-center gap-1 lg:gap-4 shrink-0" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `inline-flex items-center min-h-[44px] px-1.5 md:px-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-200 relative ${
                  isActive
                    ? 'text-[var(--accent)] font-semibold'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.name}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-2 left-1.5 right-1.5 md:left-2.5 md:right-2.5 h-0.5 bg-[var(--accent)] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200 shadow-sm cursor-pointer"
          >
            {isDark ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
          </button>

          <a
            href="/resume.pdf"
            download="Pranshu_Bodara_CV.pdf"
            className="inline-flex items-center justify-center min-h-[44px] px-3 lg:px-4 py-2 rounded-xl text-xs lg:text-sm font-medium bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 transition-all duration-200 shadow-sm whitespace-nowrap"
          >
            <DownloadIcon className="w-4 h-4 mr-1.5 shrink-0" />
            Resume PDF
          </a>
        </nav>

        {/* Mobile Controls (< 640px) */}
        <div className="flex sm:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--text)] hover:border-[var(--accent)] transition-all duration-200 cursor-pointer"
          >
            {isDark ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--text)] hover:border-[var(--accent)] transition-all duration-200 cursor-pointer"
          >
            {mobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Slide-Down Panel (< 640px) */}
      <div
        className={`sm:hidden grid transition-[grid-template-rows,opacity] duration-200 ease-out bg-[var(--bg)] border-b border-[var(--border)] shadow-lg ${
          mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none border-b-0'
        }`}
      >
        <div className="overflow-hidden">
          <Container className="py-4 flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-[var(--surface-alt)] text-[var(--accent)] font-semibold'
                      : 'text-[var(--text)] hover:bg-[var(--surface-alt)]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <a
              href="/resume.pdf"
              download="Pranshu_Bodara_CV.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 transition-all duration-200 shadow-sm"
            >
              <DownloadIcon className="w-4 h-4 mr-2" />
              Resume PDF
            </a>
          </Container>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
