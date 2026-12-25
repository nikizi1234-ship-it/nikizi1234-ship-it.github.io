import type {MouseEvent} from 'react';
import {hero} from '../content';
import {useRpiStatus} from '../hooks/useRpiStatus';
import {scrollToHash} from '../lib/scroll';
import {ArrowUpRightIcon, TelegramIcon} from './Icons';
import {LabSimulator} from './LabSimulator';

interface HeroProps {
  bgIntensity: number;
  onBgIntensityChange: (val: number) => void;
}

export function Hero({bgIntensity, onBgIntensityChange}: HeroProps) {
  const {data: rpiData, state: rpiState, refresh} = useRpiStatus(5000);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToHash(href);
  };

  const telemetryItems =
    rpiState === 'live' && rpiData
      ? [
          {label: 'Хост сайта', value: 'Raspberry Pi 5 · Live'},
          {label: 'CPU / Темп.', value: `${Math.round(rpiData.cpu_percent)}% · ${rpiData.temp_c.toFixed(1)}°C`},
          {
            label: 'ОЗУ узла',
            value: `${(rpiData.mem_used_mb / 1024).toFixed(2)} / ${(rpiData.mem_total_mb / 1024).toFixed(1)} ГБ`,
          },
          {
            label: 'Minecraft',
            value: rpiData.minecraft_state === 'sleeping' ? 'zzZ Спит (lazymc)' : 'Онлайн',
          },
        ]
      : hero.telemetry;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen-s flex-col justify-center overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32"
    >
      <div className="blueprint-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_28%,transparent_78%)]" />

      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-void-2/80 px-4 py-2 font-mono text-label uppercase tracking-[0.16em] text-dust">
              <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_rgba(103,232,177,0.8)]" />
              <span>{hero.status}</span>
            </div>

            <h1 className="mt-6 font-display text-hero font-semibold tracking-tight text-regolith">
              {hero.title}
            </h1>

            <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-earth sm:text-sm">
              {hero.role}
            </p>

            <p className="mt-5 max-w-xl text-lead text-dust">{hero.body}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={hero.primaryCta.href}
                onClick={(e) => go(e, hero.primaryCta.href)}
                className="inline-flex items-center gap-2 rounded-md bg-earth px-5 py-3.5 font-mono text-label font-medium uppercase tracking-[0.15em] text-void transition-all duration-300 hover:bg-regolith"
              >
                <span>{hero.primaryCta.label}</span>
              </a>

              <a
                href={hero.channelCta.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-md border border-earth/45 bg-earth/10 px-5 py-3.5 font-mono text-label uppercase tracking-[0.13em] text-regolith transition-all duration-300 hover:border-earth hover:bg-earth/20 hover:text-white"
              >
                <TelegramIcon className="h-4 w-4 text-earth" />
                <span>{hero.channelCta.label}</span>
                <span className="text-earth">{hero.channelCta.handle}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5 text-earth transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href={hero.secondaryCta.href}
                onClick={(e) => go(e, hero.secondaryCta.href)}
                className="inline-flex items-center gap-2 rounded-md border border-white/10 px-4 py-3.5 font-mono text-label uppercase tracking-[0.15em] text-dust transition-colors hover:border-white/25 hover:text-regolith"
              >
                <span>{hero.secondaryCta.label} ↓</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LabSimulator
              bgIntensity={bgIntensity}
              onBgIntensityChange={onBgIntensityChange}
              rpiData={rpiData}
              rpiState={rpiState}
              onRefreshRpi={() => void refresh()}
            />
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:mt-14 md:grid-cols-4">
          {telemetryItems.map((item) => (
            <div key={item.label} className="bg-void-2/85 px-4 py-4 backdrop-blur-sm md:px-5 md:py-5">
              <dt className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-dust">{item.label}</dt>
              <dd className="mt-1.5 font-mono text-xs text-regolith sm:text-sm">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-dust/70">Scroll</span>
        <span className="scroll-hint block h-9 w-px bg-earth/50" />
      </div>
    </section>
  );
}
