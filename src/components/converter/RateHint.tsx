import { formatRelativeTime } from "@/lib/time";

export interface RateHintProps {
  rate: string | null;
  fetchedAt: number | null;
  source: string | null;
  cached: boolean;
}

export default function RateHint({ rate, fetchedAt, source, cached }: RateHintProps) {
  if (!rate) return null;

  const details: string[] = [];
  if (fetchedAt) details.push(`Updated ${formatRelativeTime(fetchedAt)}`);
  if (source) details.push(source);
  if (cached) details.push("cached");

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-[var(--surface-muted)] px-4 py-3 text-sm">
      <span className="inline-flex items-center gap-2 font-medium text-[var(--ink)]">
        <span className="h-2 w-2 rounded-full bg-[var(--success)]" aria-hidden="true" />
        {rate}
      </span>
      {details.length > 0 && <span className="text-[var(--ink-muted)]">{details.join(" · ")}</span>}
    </div>
  );
}
