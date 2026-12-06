import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SLIDE_DEFINITIONS } from '../data/portfolioData';

interface SlideDockProps {
  activeSlide: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (index: number) => void;
}

export function SlideDock({ activeSlide, onPrev, onNext, onSelectSlide }: SlideDockProps) {
  const total = SLIDE_DEFINITIONS.length;
  const current = SLIDE_DEFINITIONS[activeSlide];

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[min(780px,94vw)]">
      <div className="bg-[#0B1222]/92 border border-white/15 rounded-2xl px-3 sm:px-4 py-2.5 shadow-2xl flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous slide"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-ink-light text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Prev</span>
        </button>

        {/* Interactive Slide Stepper */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto">
          {SLIDE_DEFINITIONS.map((slide) => {
            const isActive = slide.index === activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onSelectSlide(slide.index)}
                aria-label={`Go to slide ${slide.index + 1}: ${slide.navLabel}`}
                aria-current={isActive ? 'step' : undefined}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-electric to-cyan-vivid text-white shadow-sm'
                    : 'text-ink-dim hover:text-ink-light hover:bg-white/8'
                }`}
              >
                <span className="font-mono tabular-nums mr-1 opacity-80">0{slide.index + 1}</span>
                <span className="hidden md:inline">{slide.navLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden lg:inline font-mono text-[11px] text-ink-dim whitespace-nowrap">
            Drag or ← → · {current.index + 1}/{total}
          </span>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next slide"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-electric hover:bg-indigo-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
