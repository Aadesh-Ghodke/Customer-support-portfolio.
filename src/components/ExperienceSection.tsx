import { useState } from 'react';
import {
  EXPERIENCE_ROLES,
  ROLE_FILTER_TABS,
  type AccentTone,
  type RoleFilterTag,
} from '../data/portfolioData';

const TONE_MAP: Record<AccentTone, { accentText: string; topBar: string }> = {
  indigo: { accentText: 'text-indigo-glow', topBar: 'bg-indigo-electric' },
  emerald: { accentText: 'text-emerald-vivid', topBar: 'bg-emerald-vivid' },
  amber: { accentText: 'text-amber-warm', topBar: 'bg-amber-warm' },
  violet: { accentText: 'text-violet-vivid', topBar: 'bg-violet-vivid' },
  cyan: { accentText: 'text-cyan-bright', topBar: 'bg-cyan-vivid' },
};

export function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<RoleFilterTag>('all');

  const visibleRoles =
    activeFilter === 'all'
      ? EXPERIENCE_ROLES
      : EXPERIENCE_ROLES.filter((role) => role.tags.includes(activeFilter));

  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-3.5">
        <div className="flex flex-col gap-1">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink-light">
            Career Experience
          </h2>
          <p className="text-sm text-ink-dim">
            Filter roles across international voice, technical NBN/CRM, and team coaching.
          </p>
        </div>

        {/* Dynamic Segmented Filter */}
        <div
          role="tablist"
          aria-label="Filter career roles"
          className="inline-flex flex-wrap p-1 rounded-xl bg-white/5 border border-white/10 gap-1 self-start"
        >
          {ROLE_FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-indigo-electric text-white'
                    : 'text-ink-dim hover:text-ink-light'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {visibleRoles.map((role) => {
          const style = TONE_MAP[role.tone];
          return (
            <article
              key={role.id}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs font-mono text-ink-dim">
                      <span className={`font-semibold ${style.accentText}`}>{role.category}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-ink-light leading-snug">
                      {role.title}
                    </h3>
                    <p className={`text-sm font-semibold ${style.accentText}`}>{role.company}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-ink-soft tabular-nums shrink-0 pt-0.5">
                    {role.period}
                  </span>
                </div>

                <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-ink-soft list-disc pl-4 leading-relaxed">
                  {role.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-ink-dim">
                {role.focusAreas.map((area, index) => (
                  <span key={area} className="inline-flex items-center gap-2.5">
                    {index > 0 && <span aria-hidden="true">·</span>}
                    <span className="text-ink-soft">{area}</span>
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
