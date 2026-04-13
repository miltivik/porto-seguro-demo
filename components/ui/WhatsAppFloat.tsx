"use client";

import React from "react";

const WHATSAPP_NUMBER = "5491112345678";
const WHATSAPP_MSG = "Hola, estoy interesado/a en una propiedad. ¿Podrían asesorarme?";

export function WhatsAppFloat() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-[60px] h-[60px] rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/30 hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/40 transition-all duration-300 group"
    >
      {/* WhatsApp SVG icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-8 h-8 fill-white"
      >
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.132 6.744 3.052 9.38L1.056 31.2l6.04-1.94A15.9 15.9 0 0 0 16.004 32C24.824 32 32 24.824 32 16S24.824 0 16.004 0Zm9.32 22.608c-.392 1.104-1.936 2.02-3.184 2.288-.852.18-1.964.324-5.708-1.228-4.792-1.984-7.876-6.852-8.116-7.172-.228-.32-1.924-2.564-1.924-4.892s1.216-3.472 1.648-3.948c.432-.476.944-.596 1.26-.596.316 0 .632.004.908.016.292.016.684-.112 1.072.816.392.948 1.336 3.252 1.452 3.488.116.24.196.516.04.832-.156.316-.236.516-.472.796-.236.276-.496.62-.708.832-.236.24-.484.496-.208.972.276.476 1.228 2.024 2.636 3.28 1.812 1.616 3.34 2.116 3.816 2.352.476.236.756.196 1.036-.12.276-.316 1.2-1.396 1.52-1.876.316-.476.636-.396 1.076-.236.436.156 2.78 1.312 3.256 1.552.476.236.796.356.916.552.116.2.116 1.124-.276 2.228Z" />
      </svg>

      {/* Tooltip on hover */}
      <span className="absolute right-full mr-3 px-3 py-1.5 bg-[#1A1A1A] text-white text-xs font-semibold rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        ¡Hablemos por WhatsApp!
      </span>

      {/* Pulse ring animation */}
      <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping" />
    </a>
  );
}
