import React from 'react';
import { LucideIcon } from 'lucide-react';

interface PropertyCardProps {
  title: string;
  description: string;
  Icon: LucideIcon;
  className?: string;
}

export const PropertyCard = ({ title, description, Icon, className = '' }: PropertyCardProps) => {
  return (
    <div className={`flex flex-col items-center text-center p-8 bg-background-alt border border-border rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_4px_24px_rgba(91,184,232,0.15)] ${className}`}>
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <Icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
      </div>
      <h3 className="font-jakarta font-bold text-xl text-text mb-3">{title}</h3>
      <p className="text-text-muted leading-relaxed">{description}</p>
    </div>
  );
};
