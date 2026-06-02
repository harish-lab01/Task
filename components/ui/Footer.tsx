import { GitFork, AtSign, Link, Globe } from 'lucide-react';

const socialLinks = [
  { label: 'GitHub', href: '#', icon: GitFork },
  { label: 'Twitter', href: '#', icon: AtSign },
  { label: 'LinkedIn', href: '#', icon: Link },
  { label: 'Instagram', href: '#', icon: Globe },
];

export default function Footer() {
  return (
    <footer className="relative bg-dark-bg overflow-hidden">
      {/* Watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-heading font-extrabold text-white whitespace-nowrap"
          style={{ fontSize: 'clamp(60px, 12vw, 120px)', opacity: 0.03, letterSpacing: '-0.02em' }}
        >
          PixelForge
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Top row: logo + tagline */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-2xl font-heading font-extrabold">
              <span className="text-white">Pixel</span>
              <span className="gradient-text-static">Forge</span>
            </span>
            <p className="text-gray-500 text-sm font-body mt-1">
              Crafting digital experiences that inspire.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center
                  text-gray-500 hover:text-white hover:bg-brand-primary hover:border-brand-primary
                  hover:scale-110 transition-all duration-200"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Gradient divider */}
        <div
          className="w-full h-px mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, #6C3AE8, #E83A8C, transparent)' }}
        />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 font-body">
            © 2025 PixelForge. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm text-gray-500 hover:text-gray-300 transition-colors duration-200 font-body"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-gray-500 hover:text-gray-300 transition-colors duration-200 font-body"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
