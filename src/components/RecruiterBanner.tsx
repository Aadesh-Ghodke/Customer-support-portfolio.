import { Copy, ExternalLink, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface RecruiterBannerProps {
  onCopyEmail: () => void;
}

export function RecruiterBanner({ onCopyEmail }: RecruiterBannerProps) {
  return (
    <div className="rounded-2xl p-5 sm:p-6 bg-gradient-to-r from-indigo-electric/20 via-[#0F172A]/90 to-cyan-vivid/18 border border-cyan-vivid/25 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      <div className="flex flex-col gap-1">
        <h3 className="font-display font-bold text-lg sm:text-xl text-ink-light text-balance">
          Looking for a versatile Global CX Lead &amp; Technical/Web Builder?
        </h3>
        <p className="text-xs sm:text-sm text-ink-soft">
          Ready for International Support, Technical Support, or Hybrid Frontend/Support roles.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onCopyEmail}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-electric hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
        >
          <Copy className="w-4 h-4" aria-hidden="true" />
          <span>Copy Email</span>
        </button>
        <a
          href={CONTACT_INFO.phoneHref}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 text-ink-light border border-white/15 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 tabular-nums"
        >
          <Phone className="w-4 h-4 text-emerald-vivid" aria-hidden="true" />
          <span>{CONTACT_INFO.phoneDisplay}</span>
        </a>
        <a
          href={CONTACT_INFO.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-cyan-vivid/15 hover:bg-cyan-vivid/25 text-cyan-bright border border-cyan-vivid/30 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0"
        >
          <span>LinkedIn</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
