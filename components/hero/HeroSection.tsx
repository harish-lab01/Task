'use client';

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-violet-900 to-pink-900"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500 opacity-20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[450px] h-[450px] rounded-full bg-pink-500 opacity-20 blur-3xl pointer-events-none" />
      <div className="absolute top-[40%] left-[50%] w-[350px] h-[350px] rounded-full bg-violet-500 opacity-20 blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fadeSlideUp">
        <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-medium backdrop-blur-sm border border-white/20">
          Digital Design Agency
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
          We Craft Digital Experiences{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-pink-300">
            That Inspire.
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          PixelForge is a full-service design agency helping brands grow through
          stunning design and technology.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => handleScroll('#portfolio')}
            className="px-8 py-3.5 rounded-xl bg-white text-indigo-700 font-semibold text-sm hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            View Our Work
          </button>
          <button
            onClick={() => handleScroll('#contact')}
            className="px-8 py-3.5 rounded-xl bg-white/10 text-white font-semibold text-sm border border-white/30 hover:bg-white/20 transition-all duration-200 backdrop-blur-sm hover:-translate-y-0.5"
          >
            Get In Touch
          </button>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-gray-950 to-transparent pointer-events-none" />
    </section>
  );
}
