'use client';

import { useState } from 'react';
import PortfolioCard from './PortfolioCard';
import { useInView } from '@/hooks/useInView';

const portfolioItems = [
  {
    title: 'Lumina App',
    category: 'Mobile UI',
    image: 'https://picsum.photos/seed/lumina/600/400',
    tall: true,
  },
  {
    title: 'NovaBrand Identity',
    category: 'Branding',
    image: 'https://picsum.photos/seed/nova/600/400',
    tall: false,
  },
  {
    title: 'Shopwave Redesign',
    category: 'Web Dev',
    image: 'https://picsum.photos/seed/shopwave/600/400',
    tall: false,
  },
  {
    title: 'PulseMarketing Campaign',
    category: 'Digital Marketing',
    image: 'https://picsum.photos/seed/pulse/600/400',
    tall: true,
  },
  {
    title: 'ArcDashboard',
    category: 'UI/UX Design',
    image: 'https://picsum.photos/seed/arc/600/400',
    tall: false,
  },
  {
    title: 'ZenPortfolio',
    category: 'Branding',
    image: 'https://picsum.photos/seed/zen/600/400',
    tall: false,
  },
];

const filters = ['All', 'Mobile UI', 'Branding', 'Web Dev', 'Digital Marketing', 'UI/UX Design'];

export default function PortfolioSection() {
  const [ref, inView] = useInView(0.05);
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-28 bg-light-card dark:bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="text-center mb-4">
          <span className="text-xs font-heading font-semibold tracking-[0.25em] uppercase text-brand-primary">
            Our Work
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2
            className="font-heading font-extrabold dark:text-white text-gray-900 mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Our Work
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto font-body text-lg">
            A glimpse into the projects we&apos;re proud of.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`btn-ripple px-4 py-2 rounded-full text-sm font-heading font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-lg shadow-brand-primary/20'
                  : 'dark:bg-white/5 bg-gray-100 dark:text-gray-300 text-gray-600 dark:hover:bg-white/10 hover:bg-gray-200 dark:border dark:border-white/10 border border-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filtered.map((item, index) => (
            <PortfolioCard
              key={item.title}
              image={item.image}
              title={item.title}
              category={item.category}
              tall={item.tall}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
