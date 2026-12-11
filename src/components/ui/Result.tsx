import type { ReactNode } from "react";

export interface ResultProps {
  label?: string;
  value: ReactNode;
  secondary?: ReactNode;
}

export default function Result({ label, value, secondary }: ResultProps) {
  return (
    <div className="rounded-xl border border-[color-mix(in_srgb,var(--brand)_25%,var(--line))] bg-[var(--brand-soft)] px-4 py-3" role="status" aria-live="polite">
      {label && <p className="text-xs font-semibold uppercase tracking-wide text-[var(--brand-ink)]">{label}</p>}
      <p className="mt-1 break-words text-lg font-semibold text-[var(--ink)]">{value}</p>
      {secondary && <p className="mt-1 text-xs text-[var(--ink-muted)]">{secondary}</p>}
    </div>
  );
}
