"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

export const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create ScrollTrigger for this specific timeline
      gsap.fromTo('.about-text', 
        { x: -40, opacity: 0 },
        { 
          x: 0, opacity: 1, duration: 1, ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );

      gsap.fromTo('.about-image',
        { x: 40, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <SectionWrapper id="about" className="bg-background relative overflow-hidden">
      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left: Text */}
        <div className="about-text order-2 md:order-1">
          <span className="inline-block text-primary font-medium tracking-wider uppercase text-sm mb-4">
            Quiénes somos
          </span>
          <h2 className="font-jakarta font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight text-text mb-6">
            Más de 10 años ayudando familias a encontrar su lugar.
          </h2>
          <div className="space-y-4 text-text-muted text-lg leading-relaxed">
            <p>
              En Porto Seguro, entendemos que comprar o alquilar una casa no es solo 
              una transacción inmobiliaria, es uno de los pasos más importantes de tu vida.
            </p>
            <p>
              Por eso, trabajamos con calidez y transparencia, acompañándote en cada paso del proceso. 
              Nos enfocamos en tus necesidades reales para que el camino hacia tu nuevo hogar 
              sea seguro, tranquilo y, sobre todo, humano.
            </p>
          </div>
        </div>

        {/* Right: Image */}
        <div className="about-image order-1 md:order-2 relative px-4 md:px-0">
          {/* Decorative block */}
          <div className="absolute -inset-4 bg-accent/20 rounded-[24px] translate-x-4 md:translate-x-6 translate-y-4 -z-10" />
          
          <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1000" 
              alt="Familia feliz" 
              className="object-cover w-full h-full"
            />
            {/* Subtle Overlay */}
            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay transition-opacity hover:opacity-0" />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
