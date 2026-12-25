import {skills} from '../content';
import {HardwareCard} from './HardwareCard';
import {Section} from './Section';

export function Skills() {
  return (
    <Section id="skills" eyebrow={skills.eyebrow} heading={skills.heading} lead={skills.lead}>
      <div className="grid gap-6 md:grid-cols-2">
        {skills.items.map((item, i) => (
          <HardwareCard key={item.id} item={item} index={i} />
        ))}
      </div>

      <div
        data-reveal
        className="mt-8 flex flex-col gap-4 rounded-xl border border-white/10 bg-void-2/75 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-6"
      >
        <span className="shrink-0 font-mono text-label uppercase tracking-[0.18em] text-earth">
          {skills.benchLabel}
        </span>
        <div className="flex flex-wrap gap-2">
          {skills.benchItems.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[0.75rem] text-regolith/85"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
