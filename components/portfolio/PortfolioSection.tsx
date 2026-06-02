'use client';

import PortfolioCard from './PortfolioCard';
import { useInView } from '@/hooks/useInView';

const portfolioItems = [
  {
    title: 'Lumina App',
    category: 'Mobile UI',
    image: 'https://picsum.photos/seed/lumina/600/400',
  },
  {
    title: 'NovaBrand Identity',
    category: 'Branding',
    image: 'https://picsum.photos/seed/nova/600/400',
  },
  {
    title: 'Shopwave Redesign',
    category: 'Web Dev',
    image: 'https://picsum.photos/seed/shopwave/600/400',
  },
  {
    title: 'PulseMarketing Campaign',
    category: 'Digital Marketing',
    image: 'https://picsum.photos/seed/pulse/600/400',
  },
  {
    title: 'ArcDashboard',
    category: 'UI/UX Design',
    image: 'https://picsum.photos/seed/arc/600/400',
  },
  {
    title: 'ZenPortfolio',
    category: 'Branding',
    image: 'https://picsum.photos/seed/zen/600/400',
  },
];

export default function PortfolioSection() {
  const [ref, inView] = useInView(0.05);

  return (
    <section
      id="portfolio"
      className="py-24 bg-white dark:bg-gray-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Work
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            A glimpse into the projects we&apos;re proud of.
          </p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {portfolioItems.map((item, index) => (
            <PortfolioCard
              key={item.title}
              image={item.image}
              title={item.title}
              category={item.category}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
