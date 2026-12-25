import type {SkillItem} from '../content';
import {useTilt} from '../hooks/useTilt';
import {onSpotlightMove} from '../lib/spotlight';
import {SchematicVisual} from './Schematics';

export function HardwareCard({item, index}: {item: SkillItem; index: number}) {
  const tiltRef = useTilt<HTMLDivElement>(4);

  return (
    <div data-reveal style={{perspective: '1100px'}} className="h-full">
      <div ref={tiltRef} className="hw-card group relative h-full will-change-transform">
        <article
          onMouseMove={onSpotlightMove}
          className="spotlight-card brackets card-surface relative flex h-full flex-col rounded-xl border border-white/10 p-6 text-earth/35 shadow-[0_20px_55px_rgba(0,0,0,0.45)] transition-colors duration-500 group-hover:border-earth/40 group-hover:text-earth/80 md:p-7"
        >
          <div className="relative z-10 flex h-full flex-col">
            <div className="flex items-center justify-between font-mono text-label uppercase tracking-[0.16em] text-dust">
              <span>{item.id}</span>
              <span>Module 0{index + 1}</span>
            </div>

            <div className="hw-schematic mt-5 overflow-hidden rounded-lg border border-white/[0.08] bg-void/80 px-3 py-2 text-earth/60 group-hover:border-earth/25">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  draggable={false}
                  className="mx-auto h-28 w-auto object-contain select-none"
                />
              ) : (
                <SchematicVisual kind={item.schematic} />
              )}
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg leading-snug text-regolith transition-colors duration-300 group-hover:text-earth md:text-xl">
                  {item.title}
                </h3>
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-cyan/90">
                  {item.metricValue}
                </span>
              </div>
              <p className="mt-1 font-mono text-label uppercase tracking-[0.14em] text-earth/90">
                {item.subtitle}
              </p>
              <p className="mt-3.5 text-body text-dust">{item.body}</p>
            </div>

            <ul className="mt-auto flex flex-wrap gap-2 pt-6">
              {item.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[0.6875rem] tracking-[0.06em] text-regolith/90 transition-colors group-hover:border-earth/30"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </div>
  );
}
