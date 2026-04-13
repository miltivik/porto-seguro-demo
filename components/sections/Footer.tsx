import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-text text-white py-16">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/10 pb-12 mb-8">
          
          {/* Brand */}
          <div className="flex flex-col items-start">
            <span className="font-jakarta font-bold text-2xl tracking-tight mb-4">Porto Seguro.</span>
            <p className="text-white/60 leading-relaxed max-w-xs">
              Acompañándote a dar el paso más importante: encontrar tu próximo hogar con confianza y transparencia.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-jakarta font-bold mb-6">Navegación</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-white/60 hover:text-white transition-colors">Quiénes somos</a></li>
              <li><a href="#servicios" className="text-white/60 hover:text-white transition-colors">Servicios</a></li>
              <li><a href="#beneficios" className="text-white/60 hover:text-white transition-colors">Por qué elegirnos</a></li>
              <li><a href="#contacto" className="text-white/60 hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Contacto rapido */}
          <div>
            <h4 className="font-jakarta font-bold mb-6">Estamos para vos</h4>
            <ul className="space-y-4 text-white/60">
              <li>Lunes a Viernes</li>
              <li>9:00 hs - 18:00 hs</li>
              <li className="pt-2">
                <a href="#contacto" className="text-accent hover:text-white transition-colors font-medium hover:underline">Envianos una consulta →</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
          <p>© {new Date().getFullYear()} Porto Seguro. Todos los derechos reservados.</p>
          <div className="mt-4 md:mt-0 flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Términos y condiciones</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
