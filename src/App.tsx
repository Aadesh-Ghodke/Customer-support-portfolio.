import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { RecruiterBanner } from './components/RecruiterBanner';
import { SkillsSection } from './components/SkillsSection';
import { SlideDock } from './components/SlideDock';
import { ThreeSpatialStage } from './components/ThreeSpatialStage';
import { Toast } from './components/Toast';
import { CONTACT_INFO, SLIDE_DEFINITIONS } from './data/portfolioData';

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [pointerNorm, setPointerNorm] = useState({ x: 0, y: 0 });
  const [cursorLocal, setCursorLocal] = useState({ x: 50, y: 50 });
  const [dragOffset, setDragOffset] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    tracking: boolean;
    active: boolean;
    startX: number;
    startY: number;
    pointerId: number;
  }>({
    tracking: false,
    active: false,
    startX: 0,
    startY: 0,
    pointerId: -1,
  });

  const totalSlides = SLIDE_DEFINITIONS.length;

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      setActiveSlide((prev) => {
        if (clamped === prev) return prev;
        setSlideDirection(clamped > prev ? 1 : -1);
        return clamped;
      });
    },
    [totalSlides]
  );

  const handleNext = useCallback(() => {
    goToSlide(activeSlide + 1);
  }, [activeSlide, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeSlide - 1);
  }, [activeSlide, goToSlide]);

  // Keyboard ArrowLeft / ArrowRight slide navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToSlide(activeSlide + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToSlide(activeSlide - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlide, goToSlide]);

  // Global pointer tracking for Three.js parallax + cursor spotlight
  useEffect(() => {
    const handleWindowPointerMove = (event: globalThis.PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      setPointerNorm({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleWindowPointerMove);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const copyWithToast = useCallback((value: string, message: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore fallback copy errors
      }
      document.body.removeChild(textarea);
    }

    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  const handleCopyEmail = useCallback(() => {
    copyWithToast(CONTACT_INFO.email, `Email copied: ${CONTACT_INFO.email}`);
  }, [copyWithToast]);

  // Cursor gesture drag / slide transparency handlers on the main slide panel
  const handlePanelPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, a, input, select, textarea, [role="tab"]')) {
      return;
    }
    dragStateRef.current = {
      tracking: true,
      active: false,
      startX: event.clientX,
      startY: event.clientY,
      pointerId: event.pointerId,
    };
  };

  const handlePanelPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const pctX = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
      const pctY = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
      setCursorLocal({ x: pctX, y: pctY });
    }

    const drag = dragStateRef.current;
    if (!drag.tracking) return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;

    if (!drag.active) {
      if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        drag.active = true;
      } else if (Math.abs(dy) > 14) {
        drag.tracking = false;
        return;
      }
    }

    if (drag.active) {
      setDragOffset(Math.max(-220, Math.min(220, dx)));
    }
  };

  const finishDrag = () => {
    const drag = dragStateRef.current;
    if (drag.active) {
      if (dragOffset < -65) {
        handleNext();
      } else if (dragOffset > 65) {
        handlePrev();
      }
    }
    dragStateRef.current.tracking = false;
    dragStateRef.current.active = false;
    setDragOffset(0);
  };

  const currentMeta = SLIDE_DEFINITIONS[activeSlide];
  const dragOpacity = Math.max(0.35, 1 - Math.abs(dragOffset) / 320);

  return (
    <div className="relative min-h-screen flex flex-col bg-obsidian text-ink-light font-body selection:bg-cyan-vivid/25 selection:text-cyan-bright">
      {/* Live Interactive Three.js 3D Spatial Backdrop */}
      <ThreeSpatialStage
        activeSlide={activeSlide}
        pointerNorm={pointerNorm}
        dragOffset={dragOffset}
      />

      <Header
        activeSlide={activeSlide}
        onSelectSlide={goToSlide}
        onCopyEmail={handleCopyEmail}
      />

      {/* Main Dynamic Slide Stage */}
      <main className="relative z-10 flex-1 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 flex flex-col justify-center">
        <div
          onPointerDown={handlePanelPointerDown}
          onPointerMove={handlePanelPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onPointerLeave={() => {
            if (dragStateRef.current.tracking) {
              finishDrag();
            }
          }}
          style={{
            transform: `translate3d(${dragOffset}px, 0, 0) rotateY(${(pointerNorm.x * 1.6).toFixed(2)}deg) rotateX(${(-pointerNorm.y * 1.2).toFixed(2)}deg)`,
            opacity: dragOpacity,
          }}
          className="glass-panel relative rounded-3xl p-5 sm:p-8 lg:p-10 overflow-hidden"
        >
          {/* Live Cursor-Following Transparency Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(520px circle at ${cursorLocal.x}% ${cursorLocal.y}%, rgba(34, 211, 238, 0.13), rgba(99, 102, 241, 0.06) 40%, transparent 72%)`,
            }}
          />

          {/* Slide Kicker Header */}
          <div className="relative z-10 flex items-center justify-between gap-4 mb-5">
            <span className="font-mono text-xs font-semibold text-cyan-bright tracking-wide">
              {currentMeta.kicker}
            </span>
            <span className="font-mono text-xs text-ink-dim hidden sm:inline">
              {currentMeta.accentLabel} · Slide 0{activeSlide + 1} / 0{totalSlides}
            </span>
          </div>

          {/* Active Slide Content with Directional 3D Cross-Fade */}
          <div
            key={currentMeta.id}
            style={{ '--slide-enter-x': `${slideDirection * 28}px` } as CSSProperties}
            className="relative z-10 slide-stage-enter"
          >
            {activeSlide === 0 && (
              <HeroSection
                onCopy={copyWithToast}
                onNextSlide={handleNext}
                onJumpToSlide={goToSlide}
              />
            )}
            {activeSlide === 1 && <ImpactSection />}
            {activeSlide === 2 && <ExperienceSection />}
            {activeSlide === 3 && <SkillsSection />}
            {activeSlide === 4 && (
              <div className="flex flex-col gap-6">
                <CredentialsSection />
                <RecruiterBanner onCopyEmail={handleCopyEmail} />
              </div>
            )}
          </div>
        </div>
      </main>

      <SlideDock
        activeSlide={activeSlide}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelectSlide={goToSlide}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
