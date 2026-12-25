import {useState} from 'react';
import {background} from '../content';
import {onSpotlightMove} from '../lib/spotlight';
import {ArrowUpRightIcon} from './Icons';
import {Section} from './Section';

export function Achievements() {
  const [activeId, setActiveId] = useState(background.tracks[0].id);
  const current = background.tracks.find((t) => t.id === activeId) ?? background.tracks[0];

  return (
    <Section
      id="background"
      eyebrow={background.eyebrow}
      heading={background.heading}
      lead={background.lead}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div data-reveal className="flex flex-col gap-3 lg:col-span-5">
          {background.tracks.map((track) => {
            const active = track.id === current.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveId(track.id)}
                onMouseMove={onSpotlightMove}
                className={`spotlight-card flex items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-all duration-300 ${
                  active
                    ? 'border-earth bg-earth/[0.11] shadow-[0_12px_36px_rgba(111,182,255,0.14)]'
                    : 'border-white/10 bg-void-2/70 hover:border-white/25 hover:bg-panel/60'
                }`}
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em]">
                    <span className={active ? 'text-earth' : 'text-dust'}>{track.code}</span>
                    <span className="text-white/20">/</span>
                    <span className={active ? 'text-cyan' : 'text-dust'}>{track.label}</span>
                  </div>
                  <p className="mt-1.5 font-display text-sm text-regolith md:text-base">
                    {track.shortTitle}
                  </p>
                </div>
                <span
                  className={`relative z-10 font-mono text-xs transition-transform duration-300 ${
                    active ? 'translate-x-0.5 text-earth' : 'text-dust/60'
                  }`}
                >
                  →
                </span>
              </button>
            );
          })}
        </div>

        <article
          data-reveal
          onMouseMove={onSpotlightMove}
          className="spotlight-card brackets card-surface flex flex-col justify-between rounded-2xl border border-white/10 p-6 text-earth/35 lg:col-span-7 md:p-8"
        >
          <div key={current.id} className="panel-enter relative z-10 flex h-full flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex rounded-full border border-earth/30 bg-earth/[0.08] px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-earth">
                  {current.label}
                </span>
                <span className="font-mono text-[0.68rem] text-dust">{current.place}</span>
              </div>

              <h3 className="mt-5 font-display text-xl leading-snug text-regolith md:text-2xl">
                {current.title}
              </h3>

              <p className="mt-3.5 text-body text-dust">{current.summary}</p>

              <ul className="mt-5 space-y-2.5">
                {current.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-regolith/90">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {current.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md border border-white/10 bg-void/70 px-3 py-1.5 font-mono text-[0.68rem] text-regolith/90"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              {current.link && (
                <a
                  href={current.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-md border border-white/15 bg-void/60 px-4 py-2 font-mono text-label uppercase tracking-[0.14em] text-regolith transition-all duration-300 hover:border-earth/50 hover:text-earth"
                >
                  <span>{current.linkLabel ?? 'Подробнее'}</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}
