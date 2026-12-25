import {useState} from 'react';
import {telegramChannel} from '../content';
import {useReveals} from '../hooks/useReveals';
import {onSpotlightMove} from '../lib/spotlight';
import {ArrowUpRightIcon, TelegramIcon} from './Icons';

export function TelegramBanner() {
  const ref = useReveals<HTMLElement>();
  const [activeTopic, setActiveTopic] = useState(0);
  const topic = telegramChannel.topics[activeTopic];

  return (
    <section id="channel" ref={ref} className="relative border-t border-white/[0.06] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div
          data-reveal
          onMouseMove={onSpotlightMove}
          className="spotlight-card brackets relative overflow-hidden rounded-2xl border border-earth/35 bg-gradient-to-br from-earth/[0.13] via-void-2/95 to-panel/90 p-7 text-earth/45 shadow-[0_24px_70px_rgba(0,0,0,0.45)] md:p-11"
        >
          <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-40" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-earth/45 bg-earth/15 px-3.5 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-earth">
                  <TelegramIcon className="h-3.5 w-3.5" />
                  <span>{telegramChannel.badge}</span>
                </span>
                <span className="font-mono text-xs tracking-[0.12em] text-regolith">
                  {telegramChannel.handle}
                </span>
              </div>

              <h2 className="mt-5 font-display text-2xl text-regolith md:text-3xl">
                {telegramChannel.heading}
              </h2>

              <p className="mt-3.5 max-w-2xl text-body text-dust">{telegramChannel.body}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {telegramChannel.topics.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveTopic(idx)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-[0.7rem] transition-all duration-200 ${
                      idx === activeTopic
                        ? 'border-earth bg-earth text-void font-medium'
                        : 'border-white/15 bg-void/65 text-regolith/85 hover:border-earth/45'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <p
                key={topic.label}
                className="panel-enter mt-3.5 rounded-lg border border-white/10 bg-void/65 px-4 py-2.5 font-mono text-xs text-earth/95"
              >
                → {topic.detail}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <a
                href={telegramChannel.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-lg bg-earth px-6 py-4 font-mono text-label font-medium uppercase tracking-[0.15em] text-void shadow-[0_12px_32px_rgba(111,182,255,0.28)] transition-all duration-300 hover:bg-regolith"
              >
                <TelegramIcon className="h-4 w-4" />
                <span>{telegramChannel.cta}</span>
                <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <span className="font-mono text-[0.7rem] text-dust">t.me/Set_AE_ez</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
