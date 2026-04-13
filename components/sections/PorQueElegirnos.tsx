"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ShieldCheck, FileText, Zap, DollarSign } from 'lucide-react';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { staggerConfig } from '@/lib/animations';

export const PorQueElegirnos = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Benefits stagger
      gsap.fromTo('.stagger-benefit',
        { x: -30, opacity: 0 },
        { 
          x: 0, opacity: 1, 
          duration: staggerConfig.duration, 
          stagger: 0.12, 
          ease: staggerConfig.ease,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );

      // Numbers animation
      const stats = gsap.utils.toArray('.stat-number');
      stats.forEach((stat: any) => {
        const endValue = stat.getAttribute('data-value') || "0";
        gsap.fromTo(stat,
          { textContent: 0 },
          {
            textContent: endValue,
            duration: 2,
            ease: "power2.out",
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 85%",
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const benefits = [
    { title: "Atención personalizada", icon: ShieldCheck, desc: "Trato directo y cálido. Tu necesidad es nuestra prioridad." },
    { title: "Gestión completa", icon: FileText, desc: "Nos encargamos de toda la documentación legal y administrativa." },
    { title: "Respuesta rápida", icon: Zap, desc: "Agilidad en las muestras y comunicación fluida siempre." },
    { title: "Sin costos ocultos", icon: DollarSign, desc: "Transparencia total desde el primer momento hasta la firma." }
  ];

  return (
    <SectionWrapper id="beneficios" className="bg-background overflow-hidden relative">
      <div ref={containerRef} className="flex flex-col">
        <div className="mb-12 lg:mb-16">
          <span className="inline-block text-primary font-medium tracking-wider uppercase text-sm mb-4">
            Por qué elegirnos
          </span>
          <h2 className="font-jakarta font-bold text-3xl md:text-4xl text-text mb-4">
            Tu tranquilidad es nuestra prioridad
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {benefits.map((ben, idx) => (
            <div key={idx} className="stagger-benefit flex flex-col items-start">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <ben.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-jakarta font-bold text-lg text-text mb-2">{ben.title}</h4>
              <p className="text-text-muted">{ben.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-t border-border mt-auto">
          <div className="text-center">
            <div className="font-jakarta font-extrabold text-5xl md:text-6xl text-primary mb-2">
              <span className="stat-number" data-value="500">0</span>+
            </div>
            <div className="text-text-muted font-medium uppercase tracking-wider text-sm">Familias asesoradas</div>
          </div>
          <div className="text-center">
            <div className="font-jakarta font-extrabold text-5xl md:text-6xl text-primary mb-2">
              <span className="stat-number" data-value="10">0</span>+
            </div>
            <div className="text-text-muted font-medium uppercase tracking-wider text-sm">Años de experiencia</div>
          </div>
          <div className="text-center">
            <div className="font-jakarta font-extrabold text-5xl md:text-6xl text-primary mb-2">
              <span className="stat-number" data-value="98">0</span>%
            </div>
            <div className="text-text-muted font-medium uppercase tracking-wider text-sm">Satisfacción</div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
