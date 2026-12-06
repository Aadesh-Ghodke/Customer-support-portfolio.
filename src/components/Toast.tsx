import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0D1426] text-ink-light shadow-2xl border border-cyan-vivid/35 text-sm font-semibold"
    >
      <CheckCircle2 className="w-[18px] h-[18px] text-emerald-vivid shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
