import {useState} from 'react';
import {services} from '../content';
import {onSpotlightMove} from '../lib/spotlight';
import {ChevronDownIcon} from './Icons';
import {Section} from './Section';

export function Services() {
  const [openId, setOpenId] = useState<string>(services.items[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <Section id="services" eyebrow={services.eyebrow} heading={services.heading} lead={services.lead}>
      <div className="space-y-3.5">
        {services.items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <article
              key={item.id}
              data-reveal
              onMouseMove={onSpotlightMove}
              className={`spotlight-card card-surface rounded-2xl border transition-all duration-300 ${
                isOpen
                  ? 'border-earth/45 shadow-[0_18px_50px_rgba(0,0,0,0.45)]'
                  : 'border-white/10 hover:border-white/25'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(item.id)}
                className="relative z-10 flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-7 md:py-6"
              >
                <div className="flex min-w-0 items-start gap-4 md:items-center md:gap-6">
                  <span
                    className={`mt-1 shrink-0 font-mono text-label tracking-[0.18em] transition-colors md:mt-0 ${
                      isOpen ? 'text-earth' : 'text-dust'
                    }`}
                  >
                    {item.index}
                  </span>
                  <div className="min-w-0">
                    <h3
                      className={`font-display text-base leading-snug transition-colors md:text-lg ${
                        isOpen ? 'text-earth' : 'text-regolith'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-dust">{item.tagline}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="hidden rounded-full border border-earth/25 bg-earth/[0.08] px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-earth sm:inline-flex">
                    {item.output}
                  </span>
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? 'rotate-180 border-earth/50 bg-earth/15 text-earth'
                        : 'border-white/15 text-dust'
                    }`}
                  >
                    <ChevronDownIcon className="h-4 w-4" />
                  </span>
                </div>
              </button>

              {isOpen && (
                <div
                  key={item.id}
                  className="panel-enter relative z-10 border-t border-white/[0.08] px-5 pb-6 pt-5 md:px-7 md:pb-7"
                >
                  <p className="max-w-3xl text-body text-dust">{item.summary}</p>

                  <div className="mt-5 grid gap-3 md:grid-cols-3">
                    {item.workflow.map((step, idx) => (
                      <div
                        key={step.phase}
                        className="rounded-xl border border-white/10 bg-void/70 p-4"
                      >
                        <div className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-earth">
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-earth/40 bg-earth/10 text-[0.62rem]">
                            {idx + 1}
                          </span>
                          <span>{step.phase}</span>
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-regolith/90">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mr-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-dust">
                        Инструменты:
                      </span>
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.68rem] text-regolith/90"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-earth sm:hidden">
                      {item.output}
                    </span>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
