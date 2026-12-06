import { useState } from 'react';
import { Copy } from 'lucide-react';
import { CONTACT_INFO, SLIDE_DEFINITIONS } from '../data/portfolioData';

interface HeaderProps {
  activeSlide: number;
  onSelectSlide: (index: number) => void;
  onCopyEmail: () => void;
}

export function Header({ activeSlide, onSelectSlide, onCopyEmail }: HeaderProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const progressPct = Math.round(((activeSlide + 1) / SLIDE_DEFINITIONS.length) * 100);

  return (
    <>
      {/* Top Slide Progress Line */}
      <div className="fixed top-0 left-0 right-0 h-0.5 bg-white/10 z-50" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-indigo-electric via-cyan-vivid to-emerald-vivid transition-[width] duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Clean 3-Zone Top Bar Contract (no backdrop-blur over WebGL) */}
      <header className="sticky top-0 z-40 bg-[#060A14]/92 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Minimal Compact Profile Avatar + Wordmark */}
          <button
            type="button"
            onClick={() => onSelectSlide(0)}
            className="flex items-center gap-3 min-w-0 text-left group whitespace-nowrap shrink-0"
          >
            {!avatarFailed ? (
              <img
                src={CONTACT_INFO.portraitUrl}
                alt={CONTACT_INFO.name}
                onError={() => setAvatarFailed(true)}
                className="w-9 h-9 rounded-full object-cover object-top ring-2 ring-cyan-vivid/60 group-hover:ring-indigo-glow transition-all shrink-0"
              />
            ) : (
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-indigo-electric text-white font-display font-bold text-xs shrink-0">
                {CONTACT_INFO.initials}
              </span>
            )}
            <span className="font-display font-bold text-base tracking-tight text-ink-light group-hover:text-cyan-bright transition-colors whitespace-nowrap shrink-0">
              {CONTACT_INFO.name}
            </span>
          </button>

          {/* Zone 2: Single-line Slide Navigation Links */}
          <nav aria-label="Portfolio slides" className="hidden md:flex items-center gap-6">
            {SLIDE_DEFINITIONS.map((slide) => {
              const isActive = activeSlide === slide.index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => onSelectSlide(slide.index)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`relative py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-cyan-bright'
                      : 'text-ink-dim hover:text-ink-light'
                  }`}
                >
                  <span>{slide.navLabel}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-indigo-electric to-cyan-vivid transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-electric hover:bg-indigo-500 text-white text-sm font-semibold transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>Copy Email</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
