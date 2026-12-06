import { Code2, Globe, Headset, TrendingUp } from 'lucide-react';
import {
  IMPACT_METRICS,
  TECHNICAL_CAPABILITIES,
  type AccentTone,
  type ImpactMetric,
} from '../data/portfolioData';

const TONE_MAP: Record<AccentTone, { text: string; bar: string; iconBg: string }> = {
  indigo: {
    text: 'text-indigo-glow',
    bar: 'bg-indigo-electric',
    iconBg: 'bg-indigo-electric/15 text-indigo-glow',
  },
  emerald: {
    text: 'text-emerald-vivid',
    bar: 'bg-emerald-vivid',
    iconBg: 'bg-emerald-vivid/15 text-emerald-vivid',
  },
  cyan: {
    text: 'text-cyan-bright',
    bar: 'bg-cyan-vivid',
    iconBg: 'bg-cyan-vivid/15 text-cyan-bright',
  },
  amber: {
    text: 'text-amber-warm',
    bar: 'bg-amber-warm',
    iconBg: 'bg-amber-warm/15 text-amber-warm',
  },
  violet: {
    text: 'text-violet-vivid',
    bar: 'bg-violet-vivid',
    iconBg: 'bg-violet-vivid/15 text-violet-vivid',
  },
};

function MetricIcon({ name, className }: { name: ImpactMetric['iconName']; className: string }) {
  switch (name) {
    case 'headset':
      return <Headset className={className} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
  }
}

export function ImpactSection() {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-3.5">
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink-light text-balance">
            Performance &amp; Technical Impact
          </h2>
          <p className="text-sm text-ink-dim">
            Measurable support KPIs combined with modern technical and software fluency.
          </p>
        </div>
        <span className="font-mono text-xs text-cyan-bright whitespace-nowrap shrink-0">
          4 Global Markets · CS Graduate
        </span>
      </div>

      {/* 4-Column Impact Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {IMPACT_METRICS.map((metric) => {
          const style = TONE_MAP[metric.tone];
          return (
            <div key={metric.id} className="glass-card rounded-xl p-5 flex flex-col gap-2.5 relative overflow-hidden">
              <div className={`h-1 w-12 rounded-full ${style.bar}`} aria-hidden="true" />
              <div className="flex items-center justify-between gap-2 pt-1">
                <span className={`inline-flex items-center justify-center w-9 h-9 rounded-lg ${style.iconBg}`}>
                  <MetricIcon name={metric.iconName} className="w-5 h-5" />
                </span>
                <span className={`font-mono text-xs font-semibold ${style.text}`}>
                  {metric.tag}
                </span>
              </div>
              <div className="font-display font-bold text-2xl text-ink-light tabular-nums">
                {metric.value}
              </div>
              <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                {metric.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Technical & Engineering Value Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {TECHNICAL_CAPABILITIES.map((cap) => {
          const style = TONE_MAP[cap.tone];
          return (
            <div key={cap.id} className="glass-card rounded-xl p-5 flex flex-col gap-2">
              <span className={`font-mono text-xs font-semibold ${style.text}`}>
                {cap.stack}
              </span>
              <h3 className="font-display font-bold text-base text-ink-light">{cap.title}</h3>
              <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">{cap.summary}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
