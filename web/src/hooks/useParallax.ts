import { useScroll, useTransform } from 'framer-motion';

export function useParallax(offset: number) {
  const { scrollY } = useScroll();
  return useTransform(scrollY, [0, 1000], [0, offset * 1000]);
}

export function useParallaxOpacity(start: number, end: number) {
  const { scrollY } = useScroll();
  return useTransform(scrollY, [start, end], [1, 0]);
}

export function useParallaxScale(start: number, end: number) {
  const { scrollY } = useScroll();
  return useTransform(scrollY, [start, end], [1, 0.8]);
}