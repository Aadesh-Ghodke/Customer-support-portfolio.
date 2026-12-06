import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onCopy: (value: string, toastMessage: string) => void;
  onNextSlide: () => void;
  onJumpToSlide: (index: number) => void;
}

export function HeroSection({ onCopy, onNextSlide, onJumpToSlide }: HeroSectionProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [pitchMode, setPitchMode] = useState<'cx' | 'tech'>('cx');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center w-full">
      {/* Left Column: Compact Executive Identity + Headline + Actions */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        {/* Minimal Compact Profile Headshot Lockup */}
        <div className="flex items-center gap-3.5">
          {!avatarFailed ? (
            <img
              src={CONTACT_INFO.portraitUrl}
              alt="Aadesh Ghodke profile headshot"
              onError={() => setAvatarFailed(true)}
              className="w-12 h-12 rounded-full object-cover object-top ring-2 ring-cyan-vivid/60 shadow-md shrink-0"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-indigo-electric text-white flex items-center justify-center font-display font-bold text-sm shrink-0">
              {CONTACT_INFO.initials}
            </div>
          )}
          <div className="flex flex-col min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-semibold text-ink-light">
              <span>{CONTACT_INFO.name}</span>
              <span aria-hidden="true" className="text-ink-dim">·</span>
              <span className="text-cyan-bright">{CONTACT_INFO.roleLine}</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-dim">
              <span>{CONTACT_INFO.location}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-vivid font-medium">Available Immediately</span>
            </div>
          </div>
        </div>

        <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.85rem] text-ink-light leading-[1.12] tracking-tight text-balance">
          4+ years of global CX excellence paired with{' '}
          <span className="bg-gradient-to-r from-cyan-bright via-indigo-glow to-emerald-vivid bg-clip-text text-transparent">
            Computer Science &amp; 3D web engineering.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-ink-soft max-w-[64ch] leading-relaxed">
          International Voice &amp; Technical Support Specialist with proven impact across{' '}
          <strong className="text-ink-light font-semibold">Vodafone VOIS</strong>,{' '}
          <strong className="text-ink-light font-semibold">Tech Mahindra (NBN Care)</strong>,{' '}
          <strong className="text-ink-light font-semibold">Teleperformance (Amazon &amp; Flipkart)</strong>, and{' '}
          <strong className="text-ink-light font-semibold">Mograsys (UAE)</strong>. Backed by an{' '}
          <strong className="text-cyan-bright font-semibold">M.Sc. in Computer Science (MIT-WPU)</strong>,
          database administration, and hands-on frontend development in React, TypeScript, and Three.js.
        </p>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onNextSlide}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-electric to-cyan-vivid hover:from-indigo-500 hover:to-cyan-400 text-white text-sm font-bold transition-all shadow-lg shadow-indigo-electric/25 whitespace-nowrap shrink-0"
          >
            <span>Explore Impact &amp; Tech</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onCopy(CONTACT_INFO.email, `Email copied: ${CONTACT_INFO.email}`)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/8 hover:bg-white/14 text-ink-light border border-white/15 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4 text-cyan-bright" aria-hidden="true" />
            <span>{CONTACT_INFO.email}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onCopy(CONTACT_INFO.phoneDisplay, `Phone copied: ${CONTACT_INFO.phoneDisplay}`)
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/8 hover:bg-white/14 text-ink-light border border-white/15 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-emerald-vivid" aria-hidden="true" />
            <span className="font-mono tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
          </button>

          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-ink-soft hover:text-cyan-bright text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Right Column: Compact Translucent Recruiter Brief (leaves 3D sculpture visible behind) */}
      <div className="lg:col-span-5 flex flex-col gap-3">
        <div className="glass-card rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-semibold text-cyan-bright">
              Recruiter Brief · 30s View
            </span>
            <div className="inline-flex p-0.5 rounded-lg bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setPitchMode('cx')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  pitchMode === 'cx'
                    ? 'bg-indigo-electric text-white'
                    : 'text-ink-dim hover:text-ink-light'
                }`}
              >
                CX &amp; Support
              </button>
              <button
                type="button"
                onClick={() => setPitchMode('tech')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  pitchMode === 'tech'
                    ? 'bg-cyan-vivid text-slate-950'
                    : 'text-ink-dim hover:text-ink-light'
                }`}
              >
                Tech &amp; Dev
              </button>
            </div>
          </div>

          {pitchMode === 'cx' ? (
            <ul className="flex flex-col gap-2.5 text-sm text-ink-soft leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-vivid shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-ink-light">Vodafone VOIS Lead:</strong> Managed escalations
                  end-to-end and coached reps on CSAT, AHT, and FCR.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-bright shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-ink-light">Global Account Fluency:</strong> UK/AU telecom,
                  Amazon &amp; Flipkart, and UAE multi-country client ops.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-warm shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-ink-light">Trilingual Delivery:</strong> Fluent in English,
                  Hindi, and Marathi across voice &amp; virtual channels.
                </span>
              </li>
            </ul>
          ) : (
            <ul className="flex flex-col gap-2.5 text-sm text-ink-soft leading-relaxed">
              <li className="flex items-start gap-2.5">
                <Code2 className="w-4 h-4 text-cyan-bright shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-ink-light">Web &amp; 3D Frontend:</strong> React, TypeScript,
                  Tailwind CSS, and interactive Three.js / WebGL scenes.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-indigo-glow shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-ink-light">M.Sc. Computer Science (MIT-WPU):</strong> Postgraduate
                  software fundamentals, SQL database administration, and ticketing flows.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-vivid shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-ink-light">NBN Broadband Triage:</strong> Diagnosed real-world
                  telecom faults at Tech Mahindra with clear user guidance.
                </span>
              </li>
            </ul>
          )}

          <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
            <button
              type="button"
              onClick={() => onJumpToSlide(2)}
              className="rounded-lg bg-white/5 hover:bg-white/10 p-2 transition-colors"
            >
              <div className="font-display font-bold text-base text-cyan-bright tabular-nums">4+ Yrs</div>
              <div className="text-[11px] text-ink-dim">Global CX</div>
            </button>
            <button
              type="button"
              onClick={() => onJumpToSlide(3)}
              className="rounded-lg bg-white/5 hover:bg-white/10 p-2 transition-colors"
            >
              <div className="font-display font-bold text-base text-indigo-glow">React · 3D</div>
              <div className="text-[11px] text-ink-dim">Dev Stack</div>
            </button>
            <button
              type="button"
              onClick={() => onJumpToSlide(4)}
              className="rounded-lg bg-white/5 hover:bg-white/10 p-2 transition-colors"
            >
              <div className="font-display font-bold text-base text-emerald-vivid">M.Sc. CS</div>
              <div className="text-[11px] text-ink-dim">MIT-WPU</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
