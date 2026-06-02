'use client';

import { Palette, Code2, Layers, TrendingUp } from 'lucide-react';
import ServiceCard from './ServiceCard';
import { useInView } from '@/hooks/useInView';

const services = [
  {
    icon: <Palette size={22} />,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces that users love.',
  },
  {
    icon: <Code2 size={22} />,
    title: 'Web Development',
    description: 'Fast, scalable apps built with modern technology.',
  },
  {
    icon: <Layers size={22} />,
    title: 'Branding',
    description: 'Visual identities that leave a lasting impression.',
  },
  {
    icon: <TrendingUp size={22} />,
    title: 'Digital Marketing',
    description: 'Data-driven campaigns that grow your reach.',
  },
];

export default function ServicesSection() {
  const [ref, inView] = useInView(0.1);

  return (
    <section
      id="services"
      className="py-24 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            What We Do
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            End-to-end digital solutions tailored to your brand.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
