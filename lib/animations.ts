import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const defaultEase = 'power2.out';
export const smoothEase = 'power3.inOut';

export const fadeUpConfig = {
  y: 40,
  opacity: 0,
  duration: 0.8,
  ease: defaultEase,
};

export const staggerConfig = {
  stagger: 0.15,
  ease: defaultEase,
  duration: 0.7,
};
