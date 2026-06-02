'use client';

import { useEffect, useState, useRef } from 'react';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import HeroSection from '@/components/hero/HeroSection';
import ServicesSection from '@/components/services/ServicesSection';
import PortfolioSection from '@/components/portfolio/PortfolioSection';
import ContactSection from '@/components/contact/ContactSection';

export default function Home() {
  const [introVisible, setIntroVisible] = useState(true);
  const [introHide, setIntroHide] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const ringPos = useRef({ x: 0, y: 0 });
  const mousePos = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef<number | null>(null);

  // Page intro
  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroHide(true);
      setTimeout(() => setIntroVisible(false), 900);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom cursor — desktop only
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 768) return;

    const moveDot = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${e.clientX}px`;
        cursorDotRef.current.style.top = `${e.clientY}px`;
      }
    };

    const animateRing = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.12;
      if (cursorRingRef.current) {
        cursorRingRef.current.style.left = `${ringPos.current.x}px`;
        cursorRingRef.current.style.top = `${ringPos.current.y}px`;
      }
      animFrameRef.current = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', moveDot);
    animFrameRef.current = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', moveDot);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Ripple on buttons
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const btn = target.closest('.btn-ripple') as HTMLElement | null;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const span = document.createElement('span');
      const size = Math.max(rect.width, rect.height) * 2;
      span.className = 'ripple-span';
      span.style.cssText = `
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
      `;
      btn.appendChild(span);
      setTimeout(() => span.remove(), 700);
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <div
        id="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Custom cursor — hidden on mobile via CSS */}
      <div id="cursor-dot" ref={cursorDotRef} className="hidden md:block" />
      <div id="cursor-ring" ref={cursorRingRef} className="hidden md:block" />

      {/* Page intro */}
      {introVisible && (
        <div id="page-intro" className={introHide ? 'hide' : ''}>
          <div className="pf-logo text-center select-none">
            <span className="text-5xl font-heading font-extrabold gradient-text">PF</span>
            <p className="text-white/40 text-sm mt-2 tracking-[0.3em] uppercase">PixelForge</p>
          </div>
        </div>
      )}

      <main>
        <Navbar />
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
