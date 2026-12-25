import Lenis from 'lenis';

let lenis: Lenis | null = null;

export function startScroll(reduced: boolean) {
  if (reduced) return;
  lenis = new Lenis({lerp: 0.1, smoothWheel: true});
  let raf = 0;
  const loop = (time: number) => {
    lenis?.raf(time);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToHash(hash: string) {
  const el = document.querySelector(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(el as HTMLElement, {offset: -76});
  else el.scrollIntoView({behavior: 'smooth'});
}
