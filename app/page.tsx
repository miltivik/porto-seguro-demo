"use client";

import { useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Servicios } from "@/components/sections/Servicios";
import { PorQueElegirnos } from "@/components/sections/PorQueElegirnos";
import { Catalogo, type FiltroState } from "@/components/sections/Catalogo";
import { PruebaSocial } from "@/components/sections/PruebaSocial";
import { Ubicacion } from "@/components/sections/Ubicacion";
import { Contacto } from "@/components/sections/Contacto";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  // Estado de filtros compartido entre Hero (buscador) y Catálogo (grid + filtros)
  const [filtros, setFiltros] = useState<FiltroState>({
    operacion: "",
    tipo: "",
    barrio: "",
    precioMax: null,
  });

  return (
    <main className="w-full flex-col flex min-h-screen">
      <Hero filtros={filtros} setFiltros={setFiltros} />
      <About />
      <Servicios />
      <PorQueElegirnos />
      <Catalogo filtros={filtros} setFiltros={setFiltros} />
      <PruebaSocial />
      <Ubicacion />
      <Contacto />
      <Footer />
    </main>
  );
}
