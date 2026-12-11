import { useId } from "react";
import type { Unit } from "@/domain/units/types";

export interface UnitFieldProps {
  label: string;
  amount: string;
  onAmountChange: (value: string) => void;
  amountDisabled?: boolean;
  units: Unit[];
  selectedUnitId: string;
  onUnitChange: (unitId: string) => void;
  helper?: string;
  readOnly?: boolean;
}

export default function UnitField({
  label,
  amount,
  onAmountChange,
  amountDisabled = false,
  units,
  selectedUnitId,
  onUnitChange,
  helper,
  readOnly = false,
}: UnitFieldProps) {
  const id = useId();
  const selected = units.find((u) => u.id === selectedUnitId);

  return (
    <div className={`rounded-2xl border p-4 transition ${readOnly ? "border-[var(--line)] bg-[var(--surface-muted)]" : "border-[var(--line)] bg-[var(--surface)] focus-within:border-[var(--brand)] focus-within:ring-2 focus-within:ring-[var(--ring)]"}`}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-[var(--ink-muted)]">
          {label}
        </label>
        {selected?.symbol && (
          <span className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 text-xs font-semibold text-[var(--ink-muted)]">
            {selected.symbol}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <input
            id={id}
            value={amount}
            disabled={amountDisabled}
            readOnly={readOnly}
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            placeholder="0"
            onChange={(event) => onAmountChange(event.target.value)}
            className={`w-full bg-transparent text-3xl font-semibold tracking-tight outline-none placeholder:text-[var(--ink-faint)] sm:text-4xl ${amountDisabled ? "text-[var(--ink)]" : "text-[var(--ink)]"}`}
          />
          <p className="mt-1 min-h-5 text-xs text-[var(--ink-muted)]">
            {helper ?? (selected ? selected.name : "\u00A0")}
          </p>
        </div>

        <div className="sm:w-64">
          <label className="mb-1.5 block text-xs font-medium text-[var(--ink-muted)]">Unit</label>
          <div className="relative">
            <select
              aria-label={`${label} unit`}
              value={selectedUnitId}
              onChange={(event) => onUnitChange(event.target.value)}
              className="w-full appearance-none rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] px-3 py-3 pr-9 text-sm font-medium text-[var(--ink)] outline-none transition hover:bg-[var(--surface)] focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--ring)]"
            >
              {units.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.symbol} — {unit.name}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-faint)]">▾</span>
          </div>
        </div>
      </div>
    </div>
  );
}
