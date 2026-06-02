import { GitFork, AtSign, Globe, Link } from 'lucide-react';

const socialLinks = [
  { label: 'GitHub', href: '#', icon: GitFork },
  { label: 'Twitter', href: '#', icon: AtSign },
  { label: 'LinkedIn', href: '#', icon: Link },
  { label: 'Instagram', href: '#', icon: Globe },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left: brand + copyright */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-xl font-bold text-white">PixelForge</span>
            <p className="text-sm text-gray-400">
              © 2025 PixelForge. All rights reserved.
            </p>
          </div>

          {/* Right: social icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 transition-colors duration-200"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="#"
            className="text-sm text-gray-500 hover:text-gray-300 transition-colors duration-200"
          >
            Privacy Policy
          </a>
          <span className="hidden sm:inline text-gray-600">|</span>
          <a
            href="#"
            className="text-sm text-gray-500 hover:text-gray-300 transition-colors duration-200"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
