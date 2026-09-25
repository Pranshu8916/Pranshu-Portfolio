import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'Resume', path: '/resume' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F8FBFF]/95 backdrop-blur-md border-b border-[#D9ECFF] shadow-xs py-4'
          : 'bg-[#F8FBFF]/90 backdrop-blur-sm py-5 border-b border-[#D9ECFF]/60'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link 
          to="/" 
          className="text-xl md:text-2xl font-black tracking-tight text-[#1A2340] hover:text-[#3B78C8] transition-colors uppercase"
        >
          PRANSHU BODARA<span className="text-[#3B78C8]">.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors duration-200 tracking-wide ${
                  isActive
                    ? 'text-[#1A2340] border-b-2 border-[#3B78C8] pb-1'
                    : 'text-[#3B78C8]/80 hover:text-[#1A2340]'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <a
            href="/resume.pdf"
            download="Pranshu_Bodara_CV.pdf"
            className="text-xs font-bold uppercase tracking-wider bg-[#1A2340] text-white hover:bg-[#3B78C8] border border-[#1A2340] px-4 py-2 rounded-xl transition-colors duration-200 shadow-xs"
          >
            Resume PDF
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#1A2340] p-2 rounded-lg hover:bg-[#D9ECFF] focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#F8FBFF] border-b border-[#D9ECFF] px-6 py-6 shadow-xl"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `text-base font-semibold py-1 border-b border-[#D9ECFF] transition-colors ${
                      isActive ? 'text-[#1A2340] font-bold' : 'text-[#3B78C8] hover:text-[#1A2340]'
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
                className="text-center text-sm font-bold uppercase tracking-wider bg-[#1A2340] text-white py-3 rounded-xl shadow-xs mt-2"
              >
                Download Resume PDF
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
