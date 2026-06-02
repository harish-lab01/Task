import { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index: number;
  inView: boolean;
  gradient: string;
  number: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
  index,
  inView,
  gradient,
  number,
}: ServiceCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl p-6
        dark:bg-white/5 dark:border dark:border-white/10 dark:backdrop-blur-sm
        bg-white border border-gray-100 shadow-xl
        hover:-translate-y-2 transition-all duration-300
        hover:shadow-2xl hover:dark:shadow-brand/30`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.6s ease ${index * 120}ms, transform 0.6s ease ${index * 120}ms, box-shadow 0.3s ease, translate 0.3s ease`,
      }}
    >
      {/* Faded number */}
      <span
        className="absolute top-3 right-4 text-6xl font-heading font-extrabold select-none pointer-events-none
          dark:text-white/[0.06] text-gray-900/[0.06]"
      >
        {number}
      </span>

      {/* Icon */}
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-5
          bg-gradient-to-br ${gradient}
          group-hover:rotate-6 transition-transform duration-300 shadow-lg`}
      >
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-lg font-heading font-bold dark:text-white text-gray-900 mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm dark:text-gray-400 text-gray-500 font-body leading-relaxed mb-4">
        {description}
      </p>

      {/* Arrow — appears on hover */}
      <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-1 group-hover:translate-x-0">
        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md`}>
          <ArrowUpRight size={14} className="text-white" />
        </div>
      </div>

      {/* Hover gradient border glow */}
      <div
        className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
        style={{
          boxShadow: `inset 0 0 0 1px rgba(108,58,232,0.3)`,
        }}
      />
    </div>
  );
}
