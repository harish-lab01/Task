'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface PortfolioCardProps {
  image: string;
  title: string;
  category: string;
  index: number;
  inView: boolean;
  tall?: boolean;
}

export default function PortfolioCard({
  image,
  title,
  category,
  index,
  inView,
  tall = false,
}: PortfolioCardProps) {
  return (
    <div
      className={`portfolio-card group relative overflow-hidden rounded-3xl ${
        tall ? 'row-span-2' : ''
      }`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.6s ease ${index * 100}ms, transform 0.6s ease ${index * 100}ms`,
        aspectRatio: tall ? '3/4' : '4/3',
      }}
    >
      {/* Glint overlay */}
      <div className="portfolio-glint absolute inset-0 z-20 pointer-events-none" />

      {/* Image */}
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 scale-100 group-hover:scale-110"
      />

      {/* Always-visible bottom gradient + info */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />

      <div className="absolute bottom-0 left-0 right-0 p-5 z-30 transform translate-y-0">
        <span className="inline-block px-3 py-1 text-xs font-heading font-semibold rounded-full bg-brand-primary/20 text-brand-primary border border-brand-primary/30 mb-2 backdrop-blur-sm">
          {category}
        </span>
        <h3 className="text-white font-heading font-bold text-lg leading-tight">{title}</h3>
      </div>

      {/* Hover overlay with CTA */}
      <div className="absolute inset-0 bg-black/60 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
        <div
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white font-heading font-semibold text-sm
            translate-y-4 group-hover:translate-y-0 transition-transform duration-400"
        >
          View Project
          <ArrowRight size={14} />
        </div>
      </div>
    </div>
  );
}
