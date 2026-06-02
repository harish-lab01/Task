'use client';

import { Palette, Code2, Layers, TrendingUp } from 'lucide-react';
import ServiceCard from './ServiceCard';
import { useInView } from '@/hooks/useInView';

const services = [
  {
    icon: <Palette size={22} />,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces that users love.',
    gradient: 'from-brand-primary to-violet-400',
    number: '01',
  },
  {
    icon: <Code2 size={22} />,
    title: 'Web Development',
    description: 'Fast, scalable apps built with modern technology.',
    gradient: 'from-brand-accent to-cyan-400',
    number: '02',
  },
  {
    icon: <Layers size={22} />,
    title: 'Branding',
    description: 'Visual identities that leave a lasting impression.',
    gradient: 'from-brand-secondary to-pink-400',
    number: '03',
  },
  {
    icon: <TrendingUp size={22} />,
    title: 'Digital Marketing',
    description: 'Data-driven campaigns that grow your reach.',
    gradient: 'from-orange-500 to-amber-400',
    number: '04',
  },
];

export default function ServicesSection() {
  const [ref, inView] = useInView(0.1);

  return (
    <section id="services" className="py-28 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="text-center mb-4">
          <span className="text-xs font-heading font-semibold tracking-[0.25em] uppercase text-brand-primary">
            Our Services
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-16">
          <h2
            className="font-heading font-extrabold dark:text-white text-gray-900 mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            What We Do
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto font-body text-lg">
            End-to-end digital solutions tailored to your brand.
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              gradient={service.gradient}
              number={service.number}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
