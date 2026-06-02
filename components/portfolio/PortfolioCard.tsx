import Image from 'next/image';

interface PortfolioCardProps {
  image: string;
  title: string;
  category: string;
  index: number;
  inView: boolean;
}

export default function PortfolioCard({
  image,
  title,
  category,
  index,
  inView,
}: PortfolioCardProps) {
  return (
    <div
      className="group relative h-56 rounded-2xl overflow-hidden shadow-md"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.5s ease ${index * 100}ms, transform 0.5s ease ${index * 100}ms`,
      }}
    >
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-indigo-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 p-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
          {category}
        </span>
        <h3 className="text-lg font-bold text-white text-center">{title}</h3>
      </div>
    </div>
  );
}
