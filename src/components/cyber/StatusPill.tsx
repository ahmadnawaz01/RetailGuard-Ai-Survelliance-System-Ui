import type { ReactNode } from 'react';

export type PillTone = 'urgent' | 'warning' | 'online' | 'neutral' | 'accent';

interface StatusPillProps {
  tone?: PillTone;
  children: ReactNode;
  dot?: boolean;
  className?: string;
}

const TONE: Record<PillTone, { text: string; border: string; dot: string }> = {
  urgent: { text: 'text-[#F43F5E]', border: 'border-[#F43F5E]/40', dot: 'bg-[#F43F5E]' },
  warning: { text: 'text-[#F59E0B]', border: 'border-[#F59E0B]/40', dot: 'bg-[#F59E0B]' },
  online: { text: 'text-[#10B981]', border: 'border-[#10B981]/40', dot: 'bg-[#10B981]' },
  accent: { text: 'text-[#10B981]', border: 'border-[#10B981]/40', dot: 'bg-[#10B981]' },
  neutral: { text: 'text-white/50', border: 'border-white/10', dot: 'bg-white/30' },
};

/** Restrained status chip: 1px border, tiny dot, pill text. Never a loud solid block. */
export default function StatusPill({ tone = 'neutral', children, dot = true, className = '' }: StatusPillProps) {
  const t = TONE[tone];
  return (
    <span
      className={`cs-meta inline-flex items-center gap-2 rounded-full border bg-transparent px-3 py-1 ${t.border} ${t.text} ${className}`}
    >
      {dot ? <span className={`inline-block h-1.5 w-1.5 rounded-full ${t.dot}`} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
