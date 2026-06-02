'use client';

import { useState, useEffect, useCallback } from 'react';
import { X, Menu } from 'lucide-react';
import DarkModeToggle from './DarkModeToggle';

const navLinks = [
  { label: 'Hero', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section via IntersectionObserver
  useEffect(() => {
    const sections = navLinks.map((l) => l.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = useCallback((href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'dark:bg-dark-bg/80 bg-white/80 backdrop-blur-xl border-b dark:border-white/10 border-gray-200/50 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('#hero')}
              className="text-xl font-heading font-extrabold tracking-tight select-none"
            >
              <span className="dark:text-white text-gray-900">Pixel</span>
              <span className="gradient-text-static">Forge</span>
            </button>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`nav-link-underline text-sm font-medium transition-colors duration-200 ${
                    activeSection === link.href.slice(1)
                      ? 'nav-active'
                      : 'dark:text-gray-300 text-gray-600 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <DarkModeToggle />
            </div>

            {/* Mobile controls */}
            <div className="flex md:hidden items-center gap-3">
              <DarkModeToggle />
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="p-2 rounded-lg dark:text-gray-300 text-gray-700 hover:bg-white/10 transition-colors"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      {menuOpen && (
        <div className="mobile-menu-overlay">
          {/* Close */}
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="absolute top-5 right-5 p-2 text-white/70 hover:text-white transition-colors"
          >
            <X size={28} />
          </button>

          {/* Logo in overlay */}
          <div className="mb-12 text-3xl font-heading font-extrabold">
            <span className="text-white">Pixel</span>
            <span className="gradient-text-static">Forge</span>
          </div>

          {/* Nav links staggered */}
          <nav className="flex flex-col items-center gap-6">
            {navLinks.map((link, i) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="mobile-nav-item text-4xl font-heading font-bold text-white/80 hover:text-white transition-colors"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
