import { Trophy } from 'lucide-react';
import { CERTIFICATIONS, LANGUAGES } from '../data/portfolioData';

function BasketballIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-[18px] h-[18px] text-cyan-bright shrink-0 mt-0.5"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M5.65 5.65c3.9 3.9 3.9 8.8 0 12.7" />
      <path d="M18.35 5.65c-3.9 3.9-3.9 8.8 0 12.7" />
      <path d="M12 3v18" />
      <path d="M3 12h18" />
    </svg>
  );
}

export function CredentialsSection() {
  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex flex-col gap-1 border-b border-white/10 pb-3.5">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink-light">
          Education, Certifications &amp; Recognition
        </h2>
        <p className="text-sm text-ink-dim">
          Postgraduate &amp; undergraduate Computer Science degrees, certifications, and leadership awards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {/* Education */}
        <article className="glass-card rounded-2xl p-5 flex flex-col gap-3.5">
          <span className="font-mono text-xs font-semibold text-cyan-bright">
            Academic Degrees
          </span>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-bold text-base sm:text-lg text-ink-light">
                M.Sc. in Computer Science
              </h3>
              <span className="font-mono text-xs text-cyan-bright tabular-nums shrink-0">
                2020 – 2022
              </span>
            </div>
            <p className="text-xs font-semibold text-ink-dim">
              MIT World Peace University (MIT-WPU), Pune
            </p>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-display font-bold text-sm sm:text-base text-ink-light">
                Bachelor of Computer Science
              </h4>
              <span className="font-mono text-xs text-ink-dim tabular-nums shrink-0">
                2017 – 2021
              </span>
            </div>
            <p className="text-xs font-semibold text-ink-dim">
              Modern College of Engineering · Savitribai Phule Pune University
            </p>
          </div>

          <ul className="text-xs sm:text-sm text-ink-soft list-disc pl-4 flex flex-col gap-1 pt-1">
            <li>Advanced software systems, database engineering, and modern web development.</li>
            <li>Led student outreach initiatives and skill-sharing programs.</li>
          </ul>
        </article>

        {/* Certifications */}
        <article className="glass-card rounded-2xl p-5 flex flex-col gap-2.5">
          <span className="font-mono text-xs font-semibold text-emerald-vivid">
            Verified Courses
          </span>
          <h3 className="font-display font-bold text-lg text-ink-light">Certifications</h3>
          <ul className="flex flex-col gap-3 text-sm pt-1">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.title}>
                <div className="font-semibold text-ink-light">{cert.title}</div>
                <div className="font-mono text-xs text-ink-dim">{cert.issuer}</div>
              </li>
            ))}
          </ul>
        </article>

        {/* Recognition & Languages */}
        <article className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3">
          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-xs font-semibold text-amber-warm">
              Honors &amp; Fluency
            </span>
            <h3 className="font-display font-bold text-lg text-ink-light">
              Awards &amp; Languages
            </h3>
            <ul className="flex flex-col gap-3 text-sm pt-1">
              <li className="flex items-start gap-2.5">
                <Trophy className="w-[18px] h-[18px] text-amber-warm shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-ink-light">Excellence Award</div>
                  <div className="text-xs text-ink-dim">
                    ISCR Chair Program of World Parliament · 2021
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <BasketballIcon />
                <div>
                  <div className="font-semibold text-ink-light">Pro Basketball Team</div>
                  <div className="text-xs text-ink-dim">MIT World Peace University, Pune</div>
                </div>
              </li>
            </ul>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs font-mono text-ink-soft">
            <span className="text-ink-dim">Languages:</span>
            {LANGUAGES.map((language, index) => (
              <span key={language} className="inline-flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">·</span>}
                <span className="text-ink-light font-semibold">{language}</span>
              </span>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
