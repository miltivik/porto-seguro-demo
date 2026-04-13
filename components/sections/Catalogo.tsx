"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Maximize2,
  Grid3X3,
  X,
  Bed,
  Bath,
  Star,
  ChevronDown,
  Send,
  CheckCircle,
} from "lucide-react";
import {
  propiedades,
  barrios,
  tipos,
  type Propiedad,
} from "@/lib/data/propiedades";

// ─── Formateador de precios ────────────────────────────────────────────────────
// Formatea el precio según la moneda, usando separadores de miles argentinos
function formatPrecio(precio: number, moneda: string): string {
  if (moneda === "USD") {
    return `USD ${precio.toLocaleString("es-UY")}`;
  }
  return `$ ${precio.toLocaleString("es-UY")}`;
}

// ─── Componente de Filtros ─────────────────────────────────────────────────────
// Maneja el estado de los filtros de operación, tipo, barrio y precio máximo.
// Cada cambio actualiza el estado en el componente padre, que re-filtra las cards.
function Filtros({
  filtros,
  setFiltros,
}: {
  filtros: FiltroState;
  setFiltros: React.Dispatch<React.SetStateAction<FiltroState>>;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-black/5 p-4 sm:p-6 mb-10 border border-[#E8E4DD]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Filtro: Operación (Venta / Alquiler / Todas) */}
        <div className="relative">
          <label className="block text-xs font-semibold text-[#1A1A1A]/60 uppercase tracking-wider mb-1.5">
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
              className="w-full appearance-none bg-[#F8F6F2] border border-[#E8E4DD] rounded-lg px-4 py-2.5 text-[#1A1A1A] font-medium text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96E]/40 focus:border-[#C8A96E] transition-all cursor-pointer"
            >
              <option value="">Todas</option>
              <option value="Venta">Venta</option>
              <option value="Alquiler">Alquiler</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/40 pointer-events-none" />
          </div>
        </div>

        {/* Filtro: Tipo de propiedad */}
        <div className="relative">
          <label className="block text-xs font-semibold text-[#1A1A1A]/60 uppercase tracking-wider mb-1.5">
            Tipo
          </label>
          <div className="relative">
            <select
              value={filtros.tipo}
              onChange={(e) =>
                setFiltros((prev) => ({ ...prev, tipo: e.target.value }))
              }
              className="w-full appearance-none bg-[#F8F6F2] border border-[#E8E4DD] rounded-lg px-4 py-2.5 text-[#1A1A1A] font-medium text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96E]/40 focus:border-[#C8A96E] transition-all cursor-pointer"
            >
              <option value="">Todos</option>
              {tipos.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/40 pointer-events-none" />
          </div>
        </div>

        {/* Filtro: Barrio */}
        <div className="relative">
          <label className="block text-xs font-semibold text-[#1A1A1A]/60 uppercase tracking-wider mb-1.5">
            Barrio
          </label>
          <div className="relative">
            <select
              value={filtros.barrio}
              onChange={(e) =>
                setFiltros((prev) => ({ ...prev, barrio: e.target.value }))
              }
              className="w-full appearance-none bg-[#F8F6F2] border border-[#E8E4DD] rounded-lg px-4 py-2.5 text-[#1A1A1A] font-medium text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96E]/40 focus:border-[#C8A96E] transition-all cursor-pointer"
            >
              <option value="">Todos</option>
              {barrios.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/40 pointer-events-none" />
          </div>
        </div>

        {/* Filtro: Precio máximo */}
        <div className="relative">
          <label className="block text-xs font-semibold text-[#1A1A1A]/60 uppercase tracking-wider mb-1.5">
            Precio máximo (USD)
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
              className="w-full appearance-none bg-[#F8F6F2] border border-[#E8E4DD] rounded-lg px-4 py-2.5 text-[#1A1A1A] font-medium text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96E]/40 focus:border-[#C8A96E] transition-all cursor-pointer"
            >
              <option value="">Sin límite</option>
              <option value="100000">Hasta USD 100.000</option>
              <option value="200000">Hasta USD 200.000</option>
              <option value="300000">Hasta USD 300.000</option>
              <option value="500000">Hasta USD 500.000</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/40 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Card de Propiedad ─────────────────────────────────────────────────────────
// Cada card muestra foto, badge de operación, tipo, título, barrio, m², ambientes,
// precio y un botón para abrir el modal de detalle.
function PropiedadCard({
  propiedad,
  onVerDetalle,
}: {
  propiedad: Propiedad;
  onVerDetalle: (p: Propiedad) => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group bg-white rounded-2xl overflow-hidden shadow-md shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-shadow duration-500 border border-[#E8E4DD]/60 flex flex-col"
    >
      {/* Imagen con badge de operación */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={propiedad.imagen}
          alt={propiedad.titulo}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        {/* Gradiente inferior para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Badge de operación */}
        <span
          className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-white ${
            propiedad.operacion === "Venta"
              ? "bg-[#1B3A5C]"
              : "bg-[#C8A96E]"
          }`}
        >
          {propiedad.operacion}
        </span>

        {/* Badge de destacada */}
        {propiedad.destacada && (
          <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#C8A96E] text-white">
            <Star className="w-3 h-3 fill-white" /> Destacada
          </span>
        )}

        {/* Tipo sobre la imagen */}
        <span className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-xs font-semibold text-[#1B3A5C]">
          {propiedad.tipo}
        </span>
      </div>

      {/* Contenido de la card */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-jakarta font-bold text-lg text-[#1A1A1A] leading-snug mb-2 line-clamp-2">
          {propiedad.titulo}
        </h3>

        {/* Barrio con ícono de pin */}
        <div className="flex items-center gap-1.5 text-[#1A1A1A]/50 text-sm mb-4">
          <MapPin className="w-3.5 h-3.5 text-[#C8A96E]" />
          <span>{propiedad.barrio}, Montevideo</span>
        </div>

        {/* Características */}
        <div className="flex items-center gap-4 text-sm text-[#1A1A1A]/60 mb-5">
          <div className="flex items-center gap-1">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{propiedad.m2} m²</span>
          </div>
          <div className="flex items-center gap-1">
            <Grid3X3 className="w-3.5 h-3.5" />
            <span>{propiedad.ambientes} amb.</span>
          </div>
          {propiedad.dormitorios > 0 && (
            <div className="flex items-center gap-1">
              <Bed className="w-3.5 h-3.5" />
              <span>{propiedad.dormitorios}</span>
            </div>
          )}
        </div>

        {/* Precio y botón */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-[#E8E4DD]/80">
          <div>
            <p className="font-jakarta font-bold text-xl text-[#1B3A5C]">
              {formatPrecio(propiedad.precio, propiedad.moneda)}
            </p>
            {propiedad.operacion === "Alquiler" && (
              <span className="text-xs text-[#1A1A1A]/40">por mes</span>
            )}
          </div>
          <button
            onClick={() => onVerDetalle(propiedad)}
            className="px-4 py-2 bg-[#1B3A5C] text-white text-sm font-semibold rounded-lg hover:bg-[#1B3A5C]/90 transition-colors duration-300 active:scale-95 transform"
          >
            Ver propiedad
          </button>
        </div>
      </div>
    </motion.article>
  );
}

// ─── Modal de Detalle ──────────────────────────────────────────────────────────
// Muestra la galería (1 foto grande), descripción, características y formulario
// de contacto. El formulario simula un envío sin backend.
function ModalDetalle({
  propiedad,
  onClose,
}: {
  propiedad: Propiedad;
  onClose: () => void;
}) {
  const [enviado, setEnviado] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    mensaje: `Hola, me interesa la propiedad "${propiedad.titulo}". ¿Podrían contactarme?`,
  });

  // Simulación de envío del formulario (sin backend)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 30 }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Imagen principal */}
        <div className="relative h-64 sm:h-80">
          <img
            src={propiedad.imagen}
            alt={propiedad.titulo}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Botón cerrar */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/40 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badge de operación */}
          <span
            className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide text-white ${
              propiedad.operacion === "Venta"
                ? "bg-[#1B3A5C]"
                : "bg-[#C8A96E]"
            }`}
          >
            {propiedad.operacion}
          </span>

          {/* Precio superpuesto */}
          <div className="absolute bottom-4 left-4">
            <p className="font-jakarta font-bold text-2xl text-white drop-shadow-lg">
              {formatPrecio(propiedad.precio, propiedad.moneda)}
              {propiedad.operacion === "Alquiler" && (
                <span className="text-sm font-normal text-white/80"> /mes</span>
              )}
            </p>
          </div>
        </div>

        {/* Contenido del modal */}
        <div className="p-6 sm:p-8">
          {/* Encabezado */}
          <div className="mb-6">
            <span className="inline-block px-3 py-1 rounded-lg bg-[#F8F6F2] text-xs font-semibold text-[#1B3A5C] mb-3">
              {propiedad.tipo}
            </span>
            <h2 className="font-jakarta font-bold text-2xl text-[#1A1A1A] mb-2">
              {propiedad.titulo}
            </h2>
            <div className="flex items-center gap-1.5 text-[#1A1A1A]/50 text-sm">
              <MapPin className="w-4 h-4 text-[#C8A96E]" />
              <span>{propiedad.barrio}, Montevideo</span>
            </div>
          </div>

          {/* Características en grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { icon: Maximize2, label: "Superficie", value: `${propiedad.m2} m²` },
              { icon: Grid3X3, label: "Ambientes", value: `${propiedad.ambientes}` },
              { icon: Bed, label: "Dormitorios", value: `${propiedad.dormitorios}` },
              { icon: Bath, label: "Baños", value: `${propiedad.banos}` },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-[#F8F6F2] rounded-xl p-4 text-center"
              >
                <Icon className="w-5 h-5 mx-auto mb-1.5 text-[#C8A96E]" />
                <p className="text-xl font-bold text-[#1B3A5C] font-jakarta">{value}</p>
                <p className="text-xs text-[#1A1A1A]/50 mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Descripción */}
          <div className="mb-8">
            <h3 className="font-jakarta font-bold text-lg text-[#1A1A1A] mb-3">
              Descripción
            </h3>
            <p className="text-[#1A1A1A]/70 leading-relaxed text-sm">
              {propiedad.descripcion}
            </p>
          </div>

          {/* Formulario de contacto */}
          <div className="bg-[#F8F6F2] rounded-2xl p-6">
            <h3 className="font-jakarta font-bold text-lg text-[#1A1A1A] mb-4">
              ¿Te interesa esta propiedad?
            </h3>

            {enviado ? (
              // Mensaje de éxito después de enviar
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl p-4"
              >
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <p className="text-green-800 font-medium text-sm">
                  ¡Gracias! Te contactamos en menos de 24 horas.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  placeholder="Tu nombre"
                  required
                  value={formData.nombre}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, nombre: e.target.value }))
                  }
                  className="w-full px-4 py-3 bg-white border border-[#E8E4DD] rounded-lg text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/30 focus:outline-none focus:ring-2 focus:ring-[#C8A96E]/40 focus:border-[#C8A96E] transition-all"
                />
                <input
                  type="tel"
                  placeholder="Tu teléfono"
                  required
                  value={formData.telefono}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      telefono: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 bg-white border border-[#E8E4DD] rounded-lg text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/30 focus:outline-none focus:ring-2 focus:ring-[#C8A96E]/40 focus:border-[#C8A96E] transition-all"
                />
                <textarea
                  placeholder="Tu mensaje"
                  rows={3}
                  required
                  value={formData.mensaje}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      mensaje: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-3 bg-white border border-[#E8E4DD] rounded-lg text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/30 focus:outline-none focus:ring-2 focus:ring-[#C8A96E]/40 focus:border-[#C8A96E] transition-all resize-none"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#C8A96E] text-white font-semibold rounded-lg hover:bg-[#B8995E] transition-colors duration-300 active:scale-[0.98] transform"
                >
                  <Send className="w-4 h-4" />
                  Enviar consulta
                </button>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Tipos de estado del filtro ────────────────────────────────────────────────
export type FiltroState = {
  operacion: "" | "Venta" | "Alquiler";
  tipo: string;
  barrio: string;
  precioMax: number | null;
};

// ─── Componente Principal: Catálogo ────────────────────────────────────────────
// Orquesta los filtros, el grid animado de cards y el modal de detalle.
// Toda la lógica de filtrado ocurre en el frontend con useMemo.
export function Catalogo({
  filtros,
  setFiltros,
}: {
  filtros: FiltroState;
  setFiltros: React.Dispatch<React.SetStateAction<FiltroState>>;
}) {

  const [propiedadSeleccionada, setPropiedadSeleccionada] =
    useState<Propiedad | null>(null);

  // Lógica de filtrado: cada filtro es acumulativo (AND).
  // Para precio máximo en alquileres, convertimos UYU a USD aprox. (1 USD ≈ 40 UYU)
  // para hacer la comparación uniforme.
  const propiedadesFiltradas = useMemo(() => {
    return propiedades.filter((p) => {
      if (filtros.operacion && p.operacion !== filtros.operacion) return false;
      if (filtros.tipo && p.tipo !== filtros.tipo) return false;
      if (filtros.barrio && p.barrio !== filtros.barrio) return false;
      if (filtros.precioMax) {
        // Convertir a USD para comparación uniforme
        const precioUSD = p.moneda === "USD" ? p.precio : p.precio / 40;
        if (precioUSD > filtros.precioMax) return false;
      }
      return true;
    });
  }, [filtros]);

  return (
    <section
      id="catalogo"
      className="py-20 sm:py-28 px-4 md:px-8"
      style={{ backgroundColor: "#F8F6F2" }}
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Encabezado de sección */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#1B3A5C]/10 text-[#1B3A5C] text-xs font-bold uppercase tracking-widest mb-4">
            Propiedades
          </span>
          <h2 className="font-jakarta font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] mb-4">
            Encontrá tu lugar ideal
          </h2>
          <p className="text-[#1A1A1A]/60 max-w-xl mx-auto text-base sm:text-lg">
            Explorá nuestro catálogo de propiedades en los mejores barrios de
            Montevideo. Filtrá por tipo, operación y presupuesto.
          </p>
        </motion.div>

        {/* Filtros */}
        <Filtros filtros={filtros} setFiltros={setFiltros} />

        {/* Grid de propiedades con animación stagger */}
        {/* AnimatePresence permite que las cards salgan animadas al filtrarse */}
        <AnimatePresence mode="popLayout">
          {propiedadesFiltradas.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {propiedadesFiltradas.map((propiedad, index) => (
                  <motion.div
                    key={propiedad.id}
                    layout
                    initial={{ opacity: 0, y: 40 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.4,
                        delay: index * 0.08, // Stagger: cada card entra 80ms después
                        ease: [0.25, 0.46, 0.45, 0.94],
                      },
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.95,
                      transition: { duration: 0.25 },
                    }}
                  >
                    <PropiedadCard
                      propiedad={propiedad}
                      onVerDetalle={setPropiedadSeleccionada}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            // Estado vacío si ningún filtro coincide
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-16 h-16 bg-[#1B3A5C]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-[#1B3A5C]/40" />
              </div>
              <h3 className="font-jakarta font-bold text-xl text-[#1A1A1A]/60 mb-2">
                No encontramos propiedades
              </h3>
              <p className="text-[#1A1A1A]/40 text-sm">
                Probá ajustando los filtros para ver más opciones.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal de detalle con AnimatePresence para entrada/salida suave */}
        <AnimatePresence>
          {propiedadSeleccionada && (
            <ModalDetalle
              propiedad={propiedadSeleccionada}
              onClose={() => setPropiedadSeleccionada(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
