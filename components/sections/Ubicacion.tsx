"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  ExternalLink,
  MessageCircle,
} from "lucide-react";

// ─── Datos de contacto ficticios pero verosímiles para Montevideo ──────────────
const contactInfo = {
  direccion: "Av. Brasil 2847, Piso 3, Pocitos, Montevideo",
  horarios: [
    { dias: "Lunes a Viernes", horas: "9:00 – 18:00 hs" },
    { dias: "Sábados", horas: "10:00 – 14:00 hs" },
  ],
  telefono: "+598 2 712 4893",
  email: "contacto@portoseguro.com.uy",
  whatsapp: "598099123456",
  mensajeWhatsapp:
    "Hola, vi su oficina en la web y quería consultar por una propiedad.",
  // Coordenadas de Pocitos, Montevideo para Google Maps embed
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3272.2!2d-56.1574!3d-34.9134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959f802b6391b0d1%3A0x1cc92a8c1f7d2d56!2sPocitos%2C%20Montevideo!5e0!3m2!1ses!2suy!4v1700000000000!5m2!1ses!2suy",
  // URL para "Cómo llegar" (abre Google Maps en nueva pestaña)
  comoLlegarUrl:
    "https://www.google.com/maps/dir//Av.+Brasil+2847,+Pocitos,+Montevideo,+Uruguay",
};

// ─── Componente Principal: Ubicación ───────────────────────────────────────────
// Divide el layout en dos columnas: mapa a la izquierda, info a la derecha.
// En mobile se apila verticalmente (mapa arriba, info abajo).
export function Ubicacion() {
  return (
    <section
      id="ubicacion"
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
            Visitanos
          </span>
          <h2 className="font-jakarta font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#1A1A1A] mb-4">
            Nuestra oficina
          </h2>
          <p className="text-[#1A1A1A]/60 max-w-xl mx-auto text-base sm:text-lg">
            Te esperamos para asesorarte de forma personalizada.
          </p>
        </motion.div>

        {/* Layout de dos columnas: mapa + info de contacto */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Mapa embebido de Google Maps */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative rounded-2xl overflow-hidden shadow-lg shadow-black/10 min-h-[350px] lg:min-h-[480px]"
          >
            <iframe
              src={contactInfo.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, position: "absolute", inset: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Porto Seguro en Pocitos, Montevideo"
            />
          </motion.div>

          {/* Información de contacto — slide desde la derecha con Framer Motion */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-md shadow-black/5 border border-[#E8E4DD]/60 flex flex-col justify-between"
          >
            <div>
              {/* Dirección */}
              <div className="flex items-start gap-4 mb-7">
                <div className="w-11 h-11 rounded-xl bg-[#1B3A5C]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#1B3A5C]" />
                </div>
                <div>
                  <h3 className="font-jakarta font-bold text-[#1A1A1A] mb-1">
                    Dirección
                  </h3>
                  <p className="text-[#1A1A1A]/60 text-sm leading-relaxed">
                    {contactInfo.direccion}
                  </p>
                </div>
              </div>

              {/* Horarios */}
              <div className="flex items-start gap-4 mb-7">
                <div className="w-11 h-11 rounded-xl bg-[#C8A96E]/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#C8A96E]" />
                </div>
                <div>
                  <h3 className="font-jakarta font-bold text-[#1A1A1A] mb-1">
                    Horarios de atención
                  </h3>
                  {contactInfo.horarios.map((h) => (
                    <p
                      key={h.dias}
                      className="text-[#1A1A1A]/60 text-sm leading-relaxed"
                    >
                      <span className="font-medium text-[#1A1A1A]/70">
                        {h.dias}:
                      </span>{" "}
                      {h.horas}
                    </p>
                  ))}
                </div>
              </div>

              {/* Teléfono */}
              <div className="flex items-start gap-4 mb-7">
                <div className="w-11 h-11 rounded-xl bg-[#1B3A5C]/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#1B3A5C]" />
                </div>
                <div>
                  <h3 className="font-jakarta font-bold text-[#1A1A1A] mb-1">
                    Teléfono
                  </h3>
                  <a
                    href={`tel:${contactInfo.telefono.replace(/\s/g, "")}`}
                    className="text-[#1B3A5C] text-sm font-medium hover:text-[#C8A96E] transition-colors"
                  >
                    {contactInfo.telefono}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 mb-8">
                <div className="w-11 h-11 rounded-xl bg-[#C8A96E]/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[#C8A96E]" />
                </div>
                <div>
                  <h3 className="font-jakarta font-bold text-[#1A1A1A] mb-1">
                    Email
                  </h3>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-[#1B3A5C] text-sm font-medium hover:text-[#C8A96E] transition-colors break-all"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Botón "Cómo llegar" — abre Google Maps en nueva pestaña */}
              <a
                href={contactInfo.comoLlegarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1B3A5C] text-white font-semibold rounded-xl hover:bg-[#1B3A5C]/90 transition-all duration-300 active:scale-[0.98] transform text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                Cómo llegar
              </a>

              {/* Botón "WhatsApp" — abre wa.me con mensaje predefinido */}
              <a
                href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(
                  contactInfo.mensajeWhatsapp
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#20BD5A] transition-all duration-300 active:scale-[0.98] transform text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
