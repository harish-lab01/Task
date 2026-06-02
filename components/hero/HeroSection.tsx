'use client';

import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden
        bg-dark-bg dark:bg-dark-bg
        transition-colors duration-300"
    >
      {/* ── Light mode background ── */}
      <div className="absolute inset-0 dark:hidden bg-gradient-to-br from-[#F8F7FF] via-[#ede9ff] to-[#fce7f3]" />

      {/* ── Dark mode blobs ── */}
      <div
        className="absolute top-[-10%] left-[-8%] w-[500px] h-[500px] rounded-full pointer-events-none dark:block hidden"
        style={{
          background: 'radial-gradient(circle, rgba(108,58,232,0.3) 0%, transparent 70%)',
          animation: 'blobMove 8s ease-in-out infinite alternate',
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[-8%] w-[480px] h-[480px] rounded-full pointer-events-none dark:block hidden"
        style={{
          background: 'radial-gradient(circle, rgba(232,58,140,0.25) 0%, transparent 70%)',
          animation: 'blobMove 10s ease-in-out infinite alternate-reverse',
        }}
      />

      {/* ── Light mode soft blobs ── */}
      <div
        className="absolute top-[-10%] left-[-8%] w-[500px] h-[500px] rounded-full pointer-events-none dark:hidden"
        style={{
          background: 'radial-gradient(circle, rgba(108,58,232,0.12) 0%, transparent 70%)',
          animation: 'blobMove 8s ease-in-out infinite alternate',
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[-8%] w-[480px] h-[480px] rounded-full pointer-events-none dark:hidden"
        style={{
          background: 'radial-gradient(circle, rgba(232,58,140,0.1) 0%, transparent 70%)',
          animation: 'blobMove 10s ease-in-out infinite alternate-reverse',
        }}
      />

      {/* Dot grid */}
      <div className="absolute inset-0 dot-pattern pointer-events-none dark:opacity-30 opacity-20" />

      {/* Noise grain */}
      <div className="noise-overlay" />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8
            dark:border-white/15 border-brand-primary/20
            dark:bg-white/5 bg-brand-primary/5
            backdrop-blur-sm border
            animate-fadeSlideUp"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary inline-block" />
          <span className="text-xs font-heading font-semibold dark:text-white/60 text-brand-primary tracking-widest uppercase">
            Award-Winning Design Agency
          </span>
        </div>

        {/* Heading — strictly 2 rows */}
        <h1
          className="font-heading font-extrabold leading-[1.1] tracking-tight mb-6 animate-fadeSlideUp"
          style={{ animationDelay: '0.2s' }}
        >
          {/* Row 1 — fixed on one line */}
          <span
            className="block dark:text-white text-gray-900 whitespace-nowrap"
            style={{ fontSize: 'clamp(1.8rem, 4.8vw, 4.25rem)' }}
          >
            We Craft Digital Experiences
          </span>
          {/* Row 2 — gradient */}
          <span
            className="block gradient-text"
            style={{ fontSize: 'clamp(1.8rem, 4.8vw, 4.25rem)' }}
          >
            That Inspire.
          </span>
        </h1>

        {/* Subtext */}
        <p
          className="max-w-xl mx-auto mb-10 font-body leading-relaxed animate-fadeSlideUp
            dark:text-gray-400 text-gray-500"
          style={{
            fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)',
            animationDelay: '0.35s',
          }}
        >
          PixelForge is a full-service design agency helping brands grow through
          stunning design and technology.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeSlideUp"
          style={{ animationDelay: '0.5s' }}
        >
          <button
            onClick={() => handleScroll('#portfolio')}
            className="btn-ripple px-8 py-3.5 rounded-full font-heading font-semibold text-white text-sm
              bg-gradient-to-r from-brand-primary to-brand-secondary
              shadow-lg shadow-brand-primary/25
              hover:scale-105 hover:shadow-xl hover:shadow-brand-primary/35
              transition-all duration-300"
          >
            View Our Work
          </button>
          <button
            onClick={() => handleScroll('#contact')}
            className="btn-ripple px-8 py-3.5 rounded-full font-heading font-semibold text-sm
              dark:text-white/80 text-gray-700
              dark:border-white/20 border-gray-300
              border bg-transparent
              dark:hover:bg-white/10 hover:bg-gray-100
              dark:hover:text-white hover:text-gray-900
              dark:hover:border-white/40 hover:border-gray-400
              transition-all duration-300"
          >
            Get In Touch
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce-y">
        <ChevronDown
          size={18}
          className="dark:text-white/40 text-gray-400"
        />
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none
        dark:bg-gradient-to-t dark:from-dark-bg dark:to-transparent
        bg-gradient-to-t from-light-bg to-transparent" />
    </section>
  );
}
