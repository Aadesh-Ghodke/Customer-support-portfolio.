import { useState } from 'react';
import { Activity, Code2, Headphones, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES, type AccentTone, type SkillCategory } from '../data/portfolioData';

const TONE_STYLES: Record<
  AccentTone,
  {
    iconWrap: string;
    activeBtn: string;
    defaultCoreBtn: string;
    hoverBorder: string;
  }
> = {
  cyan: {
    iconWrap: 'bg-cyan-vivid/15 text-cyan-bright',
    activeBtn: 'bg-cyan-vivid text-slate-950 border-cyan-vivid ring-2 ring-cyan-bright/40',
    defaultCoreBtn: 'bg-cyan-vivid/12 border-cyan-vivid/35 text-cyan-bright hover:bg-cyan-vivid/25',
    hoverBorder: 'hover:border-cyan-vivid/60',
  },
  indigo: {
    iconWrap: 'bg-indigo-electric/15 text-indigo-glow',
    activeBtn: 'bg-indigo-electric text-white border-indigo-electric ring-2 ring-indigo-glow/40',
    defaultCoreBtn:
      'bg-indigo-electric/12 border-indigo-electric/35 text-indigo-glow hover:bg-indigo-electric/25',
    hoverBorder: 'hover:border-indigo-glow/60',
  },
  emerald: {
    iconWrap: 'bg-emerald-vivid/15 text-emerald-vivid',
    activeBtn: 'bg-emerald-vivid text-slate-950 border-emerald-vivid ring-2 ring-emerald-vivid/40',
    defaultCoreBtn:
      'bg-emerald-vivid/12 border-emerald-vivid/35 text-emerald-vivid hover:bg-emerald-vivid/25',
    hoverBorder: 'hover:border-emerald-vivid/60',
  },
  amber: {
    iconWrap: 'bg-amber-warm/15 text-amber-warm',
    activeBtn: 'bg-amber-warm text-slate-950 border-amber-warm ring-2 ring-amber-warm/40',
    defaultCoreBtn: 'bg-amber-warm/12 border-amber-warm/35 text-amber-warm hover:bg-amber-warm/25',
    hoverBorder: 'hover:border-amber-warm/60',
  },
  violet: {
    iconWrap: 'bg-violet-vivid/15 text-violet-vivid',
    activeBtn: 'bg-violet-vivid text-white border-violet-vivid ring-2 ring-violet-vivid/40',
    defaultCoreBtn:
      'bg-violet-vivid/12 border-violet-vivid/35 text-violet-vivid hover:bg-violet-vivid/25',
    hoverBorder: 'hover:border-violet-vivid/60',
  },
};

function CategoryIcon({ name }: { name: SkillCategory['iconName'] }) {
  switch (name) {
    case 'code':
      return <Code2 className="w-5 h-5" aria-hidden="true" />;
    case 'terminal':
      return <Terminal className="w-5 h-5" aria-hidden="true" />;
    case 'headphones':
      return <Headphones className="w-5 h-5" aria-hidden="true" />;
    case 'activity':
      return <Activity className="w-5 h-5" aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleSkill = (skillName: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skillName) ? prev.filter((item) => item !== skillName) : [...prev, skillName]
    );
  };

  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-3.5">
        <div className="flex flex-col gap-1">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink-light">
            Technical, Development &amp; CX Stack
          </h2>
          <p className="text-sm text-ink-dim">
            Select skills below to bookmark and verify role alignment across engineering and CX.
          </p>
        </div>

        {selectedSkills.length > 0 && (
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="font-mono text-xs font-semibold text-cyan-bright tabular-nums">
              {selectedSkills.length} {selectedSkills.length === 1 ? 'skill' : 'skills'} matched
            </span>
            <button
              type="button"
              onClick={() => setSelectedSkills([])}
              className="text-xs font-semibold text-ink-dim hover:text-ink-light underline underline-offset-2 transition-colors"
            >
              Reset
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {SKILL_CATEGORIES.map((category) => {
          const styles = TONE_STYLES[category.tone];
          return (
            <div key={category.id} className="glass-card rounded-2xl p-5 flex flex-col gap-3.5">
              <div className="flex items-start gap-3">
                <span
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-lg shrink-0 ${styles.iconWrap}`}
                >
                  <CategoryIcon name={category.iconName} />
                </span>
                <div className="flex flex-col">
                  <h3 className="font-display font-bold text-base sm:text-lg text-ink-light leading-tight">
                    {category.title}
                  </h3>
                  <span className="text-xs text-ink-dim">{category.subtitle}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => {
                  const isActive = selectedSkills.includes(skill.name);
                  const stateClass = isActive
                    ? styles.activeBtn
                    : skill.coreMatch
                      ? styles.defaultCoreBtn
                      : `bg-white/6 border-white/12 text-ink-soft hover:text-ink-light ${styles.hoverBorder}`;

                  return (
                    <button
                      key={skill.name}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => toggleSkill(skill.name)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all whitespace-nowrap ${stateClass}`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
