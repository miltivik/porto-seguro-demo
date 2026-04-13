"use client";

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/Button';
import { ArrowDown, Search, ChevronDown, MessageCircle } from 'lucide-react';
import type { FiltroState } from '@/components/sections/Catalogo';

type HeroProps = {
  filtros: FiltroState;
  setFiltros: React.Dispatch<React.SetStateAction<FiltroState>>;
};

export const Hero = ({ filtros, setFiltros }: HeroProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title lines stagger
      gsap.fromTo('.hero-title-line', 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out" }
      );
      
      // Subtitle and CTAs
      gsap.fromTo('.hero-fade-in',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.4, stagger: 0.2, ease: "power2.out" }
      );

      // Search bar
      gsap.fromTo('.hero-search',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.8, ease: "power2.out" }
      );

      // Background subtle zoom
      gsap.fromTo('.hero-bg',
        { scale: 1.05 },
        { scale: 1, duration: 10, ease: "power1.out" }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  const handleBuscar = () => {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="hero-bg absolute inset-0 z-0 h-full w-full origin-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-[#2A8FC4]/55 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#5BB8E8]/40 to-transparent" />
      </div>

      {/* Navbar */}
      <header className="absolute top-0 left-0 right-0 z-20 py-6 px-4 md:px-8">
        <div className="max-w-[1200px] mx-auto flex justify-between items-center">
          <div className="font-jakarta font-bold text-2xl text-white tracking-tight">
            Porto Seguro.
          </div>
          <nav className="hidden md:flex items-center gap-8 text-white/90 font-medium">
            <a href="#about" className="hover:text-white transition-colors">Nosotros</a>
            <a href="#servicios" className="hover:text-white transition-colors">Servicios</a>
            <a href="#beneficios" className="hover:text-white transition-colors">Beneficios</a>
          </nav>
          <Button 
            variant="ghost" 
            className="hidden sm:inline-flex border-white/30 backdrop-blur-sm gap-2" 
            asChild
          >
            <a href="https://wa.me/5491112345678" target="_blank" rel="noreferrer">
              <MessageCircle className="w-4 h-4" />
              Contactanos
            </a>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 md:px-8 pt-20">
        <div className="max-w-3xl">
          <h1 className="font-jakarta font-extrabold text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6 drop-shadow-sm">
            <div className="overflow-hidden pb-4 -mb-4">
              <span className="hero-title-line block">Tu próximo hogar,</span>
            </div>
            <div className="overflow-hidden pb-2 -mb-2">
              <span className="hero-title-line block">más cerca de lo que creés.</span>
            </div>
          </h1>
          
          <p className="hero-fade-in text-white/85 text-lg md:text-xl font-normal max-w-2xl mb-10 drop-shadow-sm">
            Casas y departamentos en alquiler y venta. Asesoramiento personalizado para cada familia.
          </p>
          
          <div className="hero-fade-in flex flex-col sm:flex-row gap-4 mb-12">
            <Button variant="primary" className="text-base px-8 py-4" onClick={() => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })}>
              Ver propiedades
            </Button>
            <Button variant="ghost" className="text-base px-8 py-4 border-white/20 bg-white/10 backdrop-blur-sm hover:border-white hover:bg-white hover:text-text gap-2" asChild>
              <a href="https://wa.me/5491112345678" target="_blank" rel="noreferrer">
                <MessageCircle className="w-5 h-5" />
                Hablanos por WhatsApp
              </a>
            </Button>
          </div>
        </div>

        {/* ── Buscador funcional en el Hero ──────────────────────── */}
        {/* Estos selects modifican el estado compartido de filtros con el Catálogo */}
        <div className="hero-search max-w-4xl">
          <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl shadow-black/15 p-3 sm:p-4 border border-white/50">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
              {/* Operación */}
              <div className="relative">
                <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-wider mb-1 px-1">
                  Operación
                </label>
                <div className="relative">
                  <select
                    value={filtros.operacion}
                    onChange={(e) =>
                      setFiltros((prev) => ({
                        ...prev,
                        operacion: e.target.value as FiltroState["operacion"],
                      }))
                    }
                    className="w-full appearance-none bg-[#F8F6F2] border border-[#E8E4DD] rounded-xl px-4 py-3 text-[#1A1A1A] font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96E]/40 focus:border-[#C8A96E] transition-all cursor-pointer"
                  >
                    <option value="">Todas</option>
                    <option value="Venta">Venta</option>
                    <option value="Alquiler">Alquiler</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/30 pointer-events-none" />
                </div>
              </div>

              {/* Tipo */}
              <div className="relative">
                <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-wider mb-1 px-1">
                  Tipo
                </label>
                <div className="relative">
                  <select
                    value={filtros.tipo}
                    onChange={(e) =>
                      setFiltros((prev) => ({ ...prev, tipo: e.target.value }))
                    }
                    className="w-full appearance-none bg-[#F8F6F2] border border-[#E8E4DD] rounded-xl px-4 py-3 text-[#1A1A1A] font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96E]/40 focus:border-[#C8A96E] transition-all cursor-pointer"
                  >
                    <option value="">Todos</option>
                    <option value="Departamento">Departamento</option>
                    <option value="Casa">Casa</option>
                    <option value="PH">PH</option>
                    <option value="Local">Local</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/30 pointer-events-none" />
                </div>
              </div>

              {/* Precio */}
              <div className="relative">
                <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-wider mb-1 px-1">
                  Precio máx.
                </label>
                <div className="relative">
                  <select
                    value={filtros.precioMax ?? ""}
                    onChange={(e) =>
                      setFiltros((prev) => ({
                        ...prev,
                        precioMax: e.target.value ? Number(e.target.value) : null,
                      }))
                    }
                    className="w-full appearance-none bg-[#F8F6F2] border border-[#E8E4DD] rounded-xl px-4 py-3 text-[#1A1A1A] font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96E]/40 focus:border-[#C8A96E] transition-all cursor-pointer"
                  >
                    <option value="">Sin límite</option>
                    <option value="100000">USD 100.000</option>
                    <option value="200000">USD 200.000</option>
                    <option value="300000">USD 300.000</option>
                    <option value="500000">USD 500.000</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/30 pointer-events-none" />
                </div>
              </div>

              {/* Botón Buscar */}
              <button
                onClick={handleBuscar}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-[#1B3A5C] text-white font-bold rounded-xl hover:bg-[#1B3A5C]/90 transition-all duration-300 active:scale-[0.97] transform text-sm h-[46px]"
              >
                <Search className="w-4 h-4" />
                Buscar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ArrowDown className="text-white/70 w-6 h-6" />
      </div>
    </section>
  );
};
