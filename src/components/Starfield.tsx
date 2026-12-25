import {useEffect, useRef} from 'react';
import {createStarfield} from '../lib/stars';

export function Starfield({intensity}: {intensity: number}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return createStarfield(canvas, () => intensityRef.current);
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-95" />;
}
