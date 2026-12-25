import {useEffect, useMemo, useState, type MouseEvent} from 'react';
import {brand, nav} from '../content';
import {useActiveSection} from '../hooks/useActiveSection';
import {scrollToHash} from '../lib/scroll';
import {ArrowUpRightIcon, TelegramIcon} from './Icons';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  const sectionIds = useMemo(() => ['hero', ...nav.map((item) => item.href.replace('#', ''))], []);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToHash(href);
  };

  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-b border-white/[0.07]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <a
          href="#hero"
          onClick={(e) => go(e, '#hero')}
          className="flex items-center gap-2.5 font-display text-xs uppercase tracking-[0.2em] text-regolith transition-colors hover:text-earth"
        >
          <span className="h-2 w-2 rounded-full bg-earth shadow-[0_0_10px_rgba(111,182,255,0.85)]" />
          <span>{brand.wordmark}</span>
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                className={`whitespace-nowrap font-mono text-label uppercase tracking-[0.16em] transition-colors ${
                  isActive ? 'text-earth' : 'text-dust hover:text-regolith'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={brand.telegramChannel}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-earth/35 bg-earth/10 px-3.5 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-earth transition-all duration-300 hover:border-earth hover:bg-earth hover:text-void"
          >
            <TelegramIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">ТГК</span>
            <span>{brand.telegramChannelHandle}</span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-regolith transition-colors hover:border-earth/40 hover:text-earth lg:hidden"
          >
            <span className="sr-only">Меню</span>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
              {menuOpen ? (
                <path strokeLinecap="round" d="M5 5l10 10M15 5 5 15" />
              ) : (
                <path strokeLinecap="round" d="M3.5 6h13M3.5 10h13M3.5 14h13" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Мобильная навигация"
          className="border-t border-white/[0.07] bg-void/95 px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {nav.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  className={`rounded-md px-3 py-2.5 font-mono text-label uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'bg-earth/10 text-earth' : 'text-dust hover:bg-white/[0.04] hover:text-regolith'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}

      <div className="h-[1.5px] w-full bg-white/[0.04]">
        <div
          className="h-full origin-left bg-gradient-to-r from-earth via-cyan to-earth transition-transform duration-150"
          style={{transform: `scaleX(${progress})`}}
        />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-void/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 font-mono text-label uppercase tracking-[0.15em] text-dust md:flex-row md:items-center md:justify-between md:px-8">
        <span>© 2026 {brand.name}</span>
        <span>{brand.location}</span>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={brand.telegramChannel}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-earth transition-colors hover:text-regolith"
          >
            <TelegramIcon className="h-3.5 w-3.5" />
            <span>{brand.telegramChannelHandle}</span>
            <ArrowUpRightIcon className="h-3 w-3" />
          </a>
          <a
            href={brand.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-dust transition-colors hover:text-earth"
          >
            <span>GitHub</span>
            <ArrowUpRightIcon className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
