import React from 'react';
import { Slot } from '@radix-ui/react-slot';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', asChild = false, ...props }, ref) => {
    const Component = asChild ? Slot : 'button';
    
    const baseStyles = 'inline-flex items-center justify-center rounded-lg px-6 py-3 font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2';
    
    const variants = {
      primary: 'bg-gradient-to-r from-porto-cta-from to-porto-cta-to text-white shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30',
      secondary: 'bg-primary text-white hover:bg-primary/90 shadow-md',
      ghost: 'bg-transparent text-white border-2 border-white hover:bg-white hover:text-primary',
    };

    return (
      <Component
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
