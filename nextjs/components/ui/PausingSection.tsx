'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A <section> that gets the class is-paused while it is off screen (its CSS pauses the animation then). */
export default function PausingSection({ className, ...props }: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setPaused(!entry.isIntersecting));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} className={paused ? `${className ?? ''} is-paused`.trim() : className} />;
}
