import {useState} from 'react';
import {projects, type ProjectCategory, type ProjectItem, type ProjectStatus} from '../content';
import {onSpotlightMove} from '../lib/spotlight';
import {ArrowUpRightIcon} from './Icons';
import {Section} from './Section';

const STATUS_STYLE: Record<ProjectStatus, string> = {
  NDA: 'border-sunlit/35 bg-sunlit/[0.09] text-sunlit',
  ACTIVE: 'border-mint/35 bg-mint/[0.09] text-mint',
  LIVE: 'border-earth/40 bg-earth/[0.12] text-earth',
  ARCHIVE: 'border-white/15 bg-white/[0.04] text-dust',
};

const STATUS_BAR: Record<ProjectStatus, string> = {
  NDA: 'from-sunlit/80 via-sunlit/25 to-transparent',
  ACTIVE: 'from-mint/85 via-cyan/40 to-transparent',
  LIVE: 'from-earth/85 via-cyan/40 to-transparent',
  ARCHIVE: 'from-white/30 via-white/10 to-transparent',
};

type CardTab = 'overview' | 'flow' | 'details';

function ProjectCard({p}: {p: ProjectItem}) {
  const [tab, setTab] = useState<CardTab>('overview');

  return (
    <article
      onMouseMove={onSpotlightMove}
      className="spotlight-card group card-surface relative flex h-full flex-col rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-earth/45 md:p-7"
    >
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${STATUS_BAR[p.status]}`} />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-mono text-label uppercase tracking-[0.16em] text-dust">
            <span className="text-earth">{p.index}</span>
            <span className="text-white/20">/</span>
            <span>{p.category}</span>
          </div>
          <span
            className={`rounded-full border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] ${STATUS_STYLE[p.status]}`}
          >
            {p.status}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-xl leading-snug text-regolith transition-colors duration-300 group-hover:text-earth">
            {p.name}
          </h3>

          <div className="flex rounded-lg border border-white/10 bg-void/80 p-0.5">
            {(
              [
                ['overview', 'Обзор'],
                ['flow', 'Поток'],
                ['details', 'Детали'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`rounded-md px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] transition-colors ${
                  tab === id ? 'bg-earth text-void font-medium' : 'text-dust hover:text-regolith'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div key={tab} className="panel-enter mt-4 min-h-[138px] flex-1">
          {tab === 'overview' && (
            <p className="text-body text-dust">{p.summary}</p>
          )}

          {tab === 'flow' && (
            <div className="rounded-xl border border-white/10 bg-void/75 p-4">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-earth">
                Архитектура / Поток данных
              </span>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {p.pipeline.map((node, idx) => (
                  <div key={node} className="flex items-center gap-2">
                    <span className="rounded-md border border-earth/30 bg-earth/[0.08] px-2.5 py-1.5 font-mono text-[0.7rem] text-regolith">
                      {node}
                    </span>
                    {idx < p.pipeline.length - 1 && (
                      <span className="font-mono text-xs text-cyan">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'details' && (
            <ul className="space-y-2.5 rounded-xl border border-white/10 bg-void/75 p-4">
              {p.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-regolith/90">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-earth" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <ul className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-dust"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-label uppercase tracking-[0.15em]">
          {p.link ? (
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-earth transition-colors hover:text-regolith"
            >
              <span>{p.linkLabel ?? 'Открыть проект'}</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="text-dust/80">
              {p.status === 'NDA' ? 'Закрытый проект (NDA)' : 'Архивный проект'}
            </span>
          )}
          <span className="text-[0.62rem] text-dust/70">{p.pipeline.length} узла</span>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [category, setCategory] = useState<ProjectCategory>('Все');

  const visible =
    category === 'Все'
      ? projects.items
      : projects.items.filter((item) => item.category === category);

  const countFor = (cat: ProjectCategory) =>
    cat === 'Все' ? projects.items.length : projects.items.filter((item) => item.category === cat).length;

  return (
    <Section id="projects" eyebrow={projects.eyebrow} heading={projects.heading} lead={projects.lead}>
      <div data-reveal className="mb-8 flex flex-wrap gap-2">
        {projects.categories.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-label uppercase tracking-[0.14em] transition-all duration-200 ${
                active
                  ? 'border-earth bg-earth text-void font-medium'
                  : 'border-white/10 bg-void-2/75 text-dust hover:border-earth/40 hover:text-regolith'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[0.6rem] ${
                  active ? 'bg-void/20 text-void' : 'bg-white/10 text-dust'
                }`}
              >
                {countFor(cat)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((p) => (
          <div key={p.index} className="h-full">
            <ProjectCard p={p} />
          </div>
        ))}
      </div>
    </Section>
  );
}
