"use client";

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { Button } from '@/components/ui/Button';

const contactSchema = z.object({
  name: z.string().min(2, 'Nombre muy corto'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(8, 'Teléfono inválido'),
  type: z.string().min(1, 'Seleccioná una opción'),
  message: z.string().min(10, 'Mensaje muy corto')
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const Contacto = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.contact-left', 
        { x: -30, opacity: 0 },
        { 
          x: 0, opacity: 1, duration: 0.8, ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 80%" }
        }
      );
      gsap.fromTo('.contact-right', 
        { x: 30, opacity: 0 },
        { 
          x: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.2,
          scrollTrigger: { trigger: containerRef.current, start: "top 80%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = (data: ContactFormValues) => {
    console.log(data);
    // Simulate API call
    setTimeout(() => {
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1000);
  };

  const inputStyles = "w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all";

  return (
    <div id="contacto" className="bg-gradient-to-br from-porto-hero-from to-porto-hero-to text-white relative">
      <SectionWrapper className="!py-20 md:!py-32">
        <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Form */}
          <div className="contact-left">
            <h2 className="font-jakarta font-bold text-3xl md:text-5xl mb-4">¿Hablamos?</h2>
            <p className="text-white/80 mb-8 text-lg">
              Dejanos tus datos o escribinos por WhatsApp. Te respondemos a la brevedad.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input {...register('name')} placeholder="Tu nombre" className={inputStyles} />
                  {errors.name && <span className="text-accent text-sm mt-1 block">{errors.name.message}</span>}
                </div>
                <div>
                  <input {...register('email')} placeholder="Tu email" className={inputStyles} />
                  {errors.email && <span className="text-accent text-sm mt-1 block">{errors.email.message}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input {...register('phone')} placeholder="Teléfono" className={inputStyles} />
                  {errors.phone && <span className="text-accent text-sm mt-1 block">{errors.phone.message}</span>}
                </div>
                <div>
                  <select {...register('type')} className={`${inputStyles} [&>option]:text-text`}>
                    <option value="">¿Qué buscás?</option>
                    <option value="alquilar">Alquilar</option>
                    <option value="comprar">Comprar</option>
                    <option value="asesoria">Asesoría</option>
                  </select>
                  {errors.type && <span className="text-accent text-sm mt-1 block">{errors.type.message}</span>}
                </div>
              </div>

              <div>
                <textarea {...register('message')} placeholder="Tu mensaje..." rows={4} className={`${inputStyles} resize-none`} />
                {errors.message && <span className="text-accent text-sm mt-1 block">{errors.message.message}</span>}
              </div>

              {isSuccess ? (
                <div className="px-6 py-4 bg-green-500/20 border border-green-400 text-green-100 rounded-lg">
                  ¡Mensaje enviado con éxito! Nos contactaremos pronto.
                </div>
              ) : (
                <Button type="submit" variant="primary" className="w-full sm:w-auto px-10">
                  Enviar consulta
                </Button>
              )}
            </form>
          </div>

          {/* Right: Info */}
          <div className="contact-right flex flex-col justify-center">
            <div className="bg-white/5 backdrop-blur-md rounded-[24px] p-8 md:p-12 border border-white/10">
              <h3 className="font-jakarta font-bold text-2xl mb-8">Información de contacto</h3>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-medium text-lg">Nuestra Oficina</h4>
                    <p className="text-white/70">Av. Siempre Viva 1234, CABA</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-medium text-lg">Llamanos</h4>
                    <p className="text-white/70">+54 9 11 1234-5678</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-medium text-lg">Email</h4>
                    <p className="text-white/70">hola@portoseguro.com.ar</p>
                  </div>
                </div>
              </div>

              <a 
                href="https://wa.me/5491112345678" 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 px-6 rounded-xl font-medium transition-colors"
              >
                <div className="relative flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 z-10" />
                  <div className="absolute inset-0 bg-white/30 rounded-full animate-ping group-hover:hidden" />
                </div>
                Contactar por WhatsApp
              </a>
            </div>
          </div>

        </div>
      </SectionWrapper>
    </div>
  );
};
