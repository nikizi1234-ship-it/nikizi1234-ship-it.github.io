import type {ReactNode} from 'react';
import {useReveals} from '../hooks/useReveals';

interface SectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  lead?: string;
  children: ReactNode;
  className?: string;
}

export function Section({id, eyebrow, heading, lead, children, className = ''}: SectionProps) {
  const ref = useReveals<HTMLElement>();
  return (
    <section id={id} ref={ref} className={`relative border-t border-white/[0.06] py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header data-reveal className="mb-12 md:mb-14">
          <p className="font-mono text-label uppercase tracking-[0.18em] text-earth">{eyebrow}</p>
          <h2 className="mt-3 max-w-3xl font-display text-display text-regolith">{heading}</h2>
          {lead && <p className="mt-4 max-w-2xl text-body text-dust">{lead}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
