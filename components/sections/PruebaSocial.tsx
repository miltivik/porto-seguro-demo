"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Star, Quote, BadgeCheck } from "lucide-react";

// ─── A) CONTADORES ANIMADOS ────────────────────────────────────────────────────
// Los números se animan contando desde 0 cuando entran en viewport.
// Usa Intersection Observer para detectar visibilidad y requestAnimationFrame
// para una animación fluida sin librerías externas.

type Metrica = {
  valor: number;
  sufijo: string;
  prefijo: string;
  label: string;
};

const metricas: Metrica[] = [
  { valor: 320, prefijo: "+", sufijo: "", label: "propiedades vendidas" },
  { valor: 12, prefijo: "+", sufijo: "", label: "años en el mercado" },
  { valor: 850, prefijo: "+", sufijo: "", label: "familias asesoradas" },
  { valor: 98, prefijo: "+", sufijo: "%", label: "clientes satisfechos" },
];

function ContadorAnimado({
  metrica,
  enViewport,
}: {
  metrica: Metrica;
  enViewport: boolean;
}) {
  const [valorActual, setValorActual] = useState(0);
  const frameRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  // Animación con requestAnimationFrame para fluidez nativa
  // La duración es proporcional al valor para que se sienta natural
  const animar = useCallback(() => {
    const duracion = 2000; // 2 segundos de animación
    const paso = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progreso = Math.min(
        (timestamp - startTimeRef.current) / duracion,
        1
      );
      // Easing: ease-out cubic para que desacelere al final
      const easeOut = 1 - Math.pow(1 - progreso, 3);
      setValorActual(Math.floor(easeOut * metrica.valor));

      if (progreso < 1) {
        frameRef.current = requestAnimationFrame(paso);
      }
    };
    frameRef.current = requestAnimationFrame(paso);
  }, [metrica.valor]);

  useEffect(() => {
    if (enViewport) {
      animar();
    }
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [enViewport, animar]);

  return (
    <div className="text-center">
      <p className="font-jakarta font-extrabold text-4xl sm:text-5xl text-[#1B3A5C] mb-2">
        {metrica.prefijo}
        {valorActual.toLocaleString("es-UY")}
        {metrica.sufijo}
      </p>
      <p className="text-[#1A1A1A]/50 text-sm font-medium">{metrica.label}</p>
    </div>
  );
}

function ContadoresMetricas() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [enViewport, setEnViewport] = useState(false);

  // Intersection Observer: detecta cuando la sección entra en viewport
  // Se activa una sola vez para evitar re-animaciones al scrollear
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEnViewport(true);
          observer.disconnect(); // Solo se anima una vez
        }
      },
      { threshold: 0.3 } // Se activa cuando el 30% es visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-20"
    >
      {metricas.map((metrica) => (
        <ContadorAnimado
          key={metrica.label}
          metrica={metrica}
          enViewport={enViewport}
        />
      ))}
    </div>
  );
}

// ─── B) RESEÑAS ────────────────────────────────────────────────────────────────
// 3 reseñas ficticias con avatar generado desde iniciales, calificación,
// fecha relativa, texto detallado y badge de verificación.

type Resena = {
  nombre: string;
  iniciales: string;
  colorAvatar: string;
  calificacion: number;
  fecha: string;
  texto: string;
  badge: string;
};

const resenas: Resena[] = [
  {
    nombre: "Carolina M.",
    iniciales: "CM",
    colorAvatar: "#1B3A5C",
    calificacion: 5,
    fecha: "hace 2 semanas",
    texto:
      "Buscamos departamento durante meses por nuestra cuenta sin éxito. Desde que contactamos a Porto Seguro, en menos de tres semanas nos mostraron opciones que se ajustaban exactamente a lo que necesitábamos. Laura, nuestra asesora, nos acompañó en todo el proceso de escrituración y nos explicó cada paso con una paciencia increíble. El departamento en Pocitos superó nuestras expectativas.",
    badge: "Comprador verificado",
  },
  {
    nombre: "Martín R.",
    iniciales: "MR",
    colorAvatar: "#C8A96E",
    calificacion: 4,
    fecha: "hace 1 mes",
    texto:
      "Alquilé un PH en Cordón con la ayuda de Porto Seguro. Me gustó la transparencia con las condiciones del contrato y que me explicaron bien el tema de la garantía. Lo único que podría mejorar es la rapidez en las respuestas por email, a veces tardaron un poco. Pero en general, muy conforme con la propiedad que encontré y la gestión del equipo.",
    badge: "Inquilino verificado",
  },
  {
    nombre: "Alejandra P.",
    iniciales: "AP",
    colorAvatar: "#5B8A72",
    calificacion: 5,
    fecha: "hace 3 semanas",
    texto:
      "Vendimos la casa de mis padres en Carrasco y fue un proceso emocionalmente difícil, pero el equipo de Porto Seguro lo hizo mucho más llevadero. Nos asesoraron con la tasación, sacaron fotos profesionales y en menos de dos meses ya teníamos comprador. Diego fue muy atento y se notó que tiene experiencia real en el rubro inmobiliario. Los recomiendo sin dudas.",
    badge: "Comprador verificado",
  },
];

function Estrellas({ cantidad }: { cantidad: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < cantidad
              ? "fill-[#C8A96E] text-[#C8A96E]"
              : "fill-[#E8E4DD] text-[#E8E4DD]"
          }`}
        />
      ))}
    </div>
  );
}

function ResenaCard({ resena, index }: { resena: Resena; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="bg-white rounded-2xl p-6 sm:p-8 shadow-md shadow-black/5 border border-[#E8E4DD]/60 relative"
    >
      {/* Ícono de comillas decorativo */}
      <Quote className="absolute top-5 right-5 w-8 h-8 text-[#C8A96E]/15" />

      {/* Cabecera: avatar, nombre, badge */}
      <div className="flex items-start gap-4 mb-4">
        {/* Avatar con iniciales en círculo de color */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
          style={{ backgroundColor: resena.colorAvatar }}
        >
          {resena.iniciales}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-jakarta font-bold text-[#1A1A1A]">
              {resena.nombre}
            </h4>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#1B3A5C]/10 text-[#1B3A5C] text-xs font-semibold rounded-full">
              <BadgeCheck className="w-3 h-3" />
              {resena.badge}
            </span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <Estrellas cantidad={resena.calificacion} />
            <span className="text-xs text-[#1A1A1A]/40">{resena.fecha}</span>
          </div>
        </div>
      </div>

      {/* Texto de la reseña */}
      <p className="text-[#1A1A1A]/70 text-sm leading-relaxed">
        {resena.texto}
      </p>
    </motion.article>
  );
}

// ─── C) LOGOS DE PORTALES ──────────────────────────────────────────────────────
// Logos de portales inmobiliarios en escala de grises con íconos SVG estilizados.

function LogosPortales() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="mt-16"
    >
      <p className="text-center text-xs font-semibold text-[#1A1A1A]/30 uppercase tracking-widest mb-8">
        Publicamos en los principales portales
      </p>
      <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14">
        {/* Zonaprop — ícono de casa + texto */}
        <div className="flex items-center gap-2 group cursor-default opacity-30 hover:opacity-50 transition-opacity duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-7 h-7 fill-current text-[#1A1A1A]">
            <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.8L18 11v7h-2v-6H8v6H6v-7l6-5.2z"/>
          </svg>
          <span className="font-jakarta font-extrabold text-xl sm:text-2xl text-[#1A1A1A] tracking-tight">
            zona<span className="font-extrabold">prop</span>
          </span>
        </div>

        {/* Separador */}
        <div className="hidden sm:block w-px h-8 bg-[#E8E4DD]" />

        {/* Argenprop — ícono de pin de ubicación + texto */}
        <div className="flex items-center gap-2 group cursor-default opacity-30 hover:opacity-50 transition-opacity duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-6 h-6 fill-current text-[#1A1A1A]">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
          </svg>
          <span className="font-jakarta font-extrabold text-xl sm:text-2xl text-[#1A1A1A] tracking-tight">
            argen<span className="font-extrabold">prop</span>
          </span>
        </div>

        {/* Separador */}
        <div className="hidden sm:block w-px h-8 bg-[#E8E4DD]" />

        {/* MercadoLibre Inmuebles — ícono de apretón de manos + texto */}
        <div className="flex items-center gap-2.5 group cursor-default opacity-30 hover:opacity-50 transition-opacity duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-7 h-7 fill-current text-[#1A1A1A]">
            <path d="M16.48 10.41c-.39.39-1.04.39-1.43 0l-4.47-4.46-7.05 7.04-.66-.63a3 3 0 0 1 0-4.24l4.24-4.24a3 3 0 0 1 4.24 0L16.48 8.4a1.4 1.4 0 0 1 0 2.01zm4.02 2.58a3 3 0 0 1 0 4.24l-4.24 4.24a3 3 0 0 1-4.24 0l-5.12-4.53.66-.63 4.47 4.46c.39.39 1.04.39 1.43 0a1.4 1.4 0 0 0 0-2.01l-4.83-4.83.71-.71 5.16 5.17z"/>
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-jakarta font-extrabold text-lg sm:text-xl text-[#1A1A1A] tracking-tight">
              MercadoLibre
            </span>
            <span className="font-jakarta font-bold text-[10px] sm:text-xs text-[#1A1A1A] tracking-widest uppercase">
              Inmuebles
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Componente Principal: Prueba Social ───────────────────────────────────────
export function PruebaSocial() {
  return (
    <section
      id="prueba-social"
      className="py-20 sm:py-28 px-4 md:px-8 bg-white"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Encabezado de sección */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#C8A96E]/10 text-[#C8A96E] text-xs font-bold uppercase tracking-widest mb-4">
            Nuestra trayectoria
          </span>
          <h2 className="font-jakarta font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] mb-4">
            Resultados que hablan por sí solos
          </h2>
          <p className="text-[#1A1A1A]/60 max-w-xl mx-auto text-base sm:text-lg">
            Más de una década conectando personas con su hogar ideal en
            Montevideo.
          </p>
        </motion.div>

        {/* A) Contadores animados */}
        <ContadoresMetricas />

        {/* B) Reseñas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resenas.map((resena, index) => (
            <ResenaCard key={resena.nombre} resena={resena} index={index} />
          ))}
        </div>

        {/* C) Logos de portales */}
        <LogosPortales />
      </div>
    </section>
  );
}
