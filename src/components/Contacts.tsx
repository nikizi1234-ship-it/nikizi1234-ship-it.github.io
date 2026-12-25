import {useState, type MouseEvent} from 'react';
import {contacts} from '../content';
import {onSpotlightMove} from '../lib/spotlight';
import {ArrowUpRightIcon, CheckIcon, CopyIcon, TelegramIcon} from './Icons';
import {Section} from './Section';

export function Contacts() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: MouseEvent<HTMLButtonElement>, value: string) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Игнорируем, если буфер обмена недоступен в контексте браузера
    }
  };

  return (
    <Section id="contacts" eyebrow={contacts.eyebrow} heading={contacts.heading} lead={contacts.body}>
      <div className="divide-y divide-white/10 border-y border-white/10">
        {contacts.items.map((c) => {
          const copyValue = c.copyValue;
          return (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
              data-reveal
              onMouseMove={onSpotlightMove}
              className={`spotlight-card group flex flex-col gap-3 py-6 transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between md:px-5 md:py-7 ${
                c.featured ? 'bg-earth/[0.05] hover:bg-earth/[0.1]' : 'hover:bg-white/[0.03]'
              }`}
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2 font-mono text-label uppercase tracking-[0.16em] text-earth">
                  {c.featured && <TelegramIcon className="h-3.5 w-3.5" />}
                  <span>{c.label}</span>
                </div>
                <p className="mt-1 text-sm text-dust">{c.hint}</p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-3">
                <span className="font-display text-lg text-regolith transition-colors duration-300 group-hover:text-earth md:text-2xl">
                  {c.value}
                </span>

                {copyValue && (
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, copyValue)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-void-2/80 px-2.5 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-dust transition-colors hover:border-earth/50 hover:text-earth"
                  >
                    {copied ? <CheckIcon className="h-3.5 w-3.5 text-mint" /> : <CopyIcon className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Скопировано' : 'Копия'}</span>
                  </button>
                )}

                <ArrowUpRightIcon className="h-4 w-4 text-dust transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-earth" />
              </div>
            </a>
          );
        })}
      </div>
    </Section>
  );
}
