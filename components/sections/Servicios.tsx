"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Home, Key, ClipboardList } from 'lucide-react';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { staggerConfig } from '@/lib/animations';

export const Servicios = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.stagger-service',
        { y: 40, opacity: 0 },
        { 
          y: 0, opacity: 1, 
          duration: staggerConfig.duration, 
          stagger: staggerConfig.stagger, 
          ease: staggerConfig.ease,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      title: "Venta",
      description: "Encontrá la propiedad ideal para invertir o vivir. Te acompañamos desde la búsqueda hasta la firma.",
      icon: Home,
    },
    {
      title: "Alquiler",
      description: "Te ayudamos a encontrar el espacio perfecto que se adapte a tu estilo de vida y presupuesto.",
      icon: Key,
    },
    {
      title: "Asesoramiento",
      description: "Tasaciones, gestión de contratos y orientación legal para que tomes la mejor decisión sin riesgos.",
      icon: ClipboardList,
    }
  ];

  return (
    <SectionWrapper id="servicios" className="bg-background-alt overflow-hidden">
      <div ref={containerRef} className="flex flex-col items-center">
        <div className="text-center max-w-2xl mb-12 lg:mb-16">
          <span className="inline-block text-primary font-medium tracking-wider uppercase text-sm mb-4">
            Nuestros Servicios
          </span>
          <h2 className="font-jakarta font-bold text-3xl md:text-4xl text-text mb-4">
            Soluciones inmobiliarias integrales
          </h2>
          <p className="text-text-muted text-lg">
            Hacemos que el proceso de encontrar tu lugar ideal sea simple, 
            claro y completamente a tu medida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full">
          {services.map((service, index) => (
            <PropertyCard 
              key={index}
              title={service.title}
              description={service.description}
              Icon={service.icon}
              className="stagger-service bg-white"
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
