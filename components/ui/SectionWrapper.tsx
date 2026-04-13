"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { fadeUpConfig } from '@/lib/animations';

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const SectionWrapper = ({ children, className = '', id }: SectionWrapperProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Wait briefly to ensure ScrollTrigger is registered before using it
    let ctx = gsap.context(() => {
      gsap.fromTo(
        section,
        { ...fadeUpConfig, opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: fadeUpConfig.duration,
          ease: fadeUpConfig.ease,
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none reverse",
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id={id} className={`py-16 md:py-24 ${className}`}>
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        {children}
      </div>
    </section>
  );
};
