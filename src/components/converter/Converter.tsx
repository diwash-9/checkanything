import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Card from "@/components/ui/Card";
import CopyButton from "@/components/ui/CopyButton";
import { useConversion } from "@/features/converter/useConversion";
import type { Category } from "@/domain/units/types";
import { buildPairPath } from "@/features/converter/converterUrl";
import { convert } from "@/domain/convert";
import { formatValue } from "@/domain/format";
import { useFavorites } from "@/features/converter/useFavorites";
import { useRecentConversions } from "@/features/converter/useRecentConversions";
import RateHint from "./RateHint";
import SwapButton from "./SwapButton";
import UnitField from "./UnitField";

export interface ConverterProps {
  category: Category;
  initialFromSlug?: string;
  initialToSlug?: string;
  initialValue?: number | null;
}

export default function Converter({
  category,
  initialFromSlug,
  initialToSlug,
  initialValue,
}: ConverterProps) {
  const conversion = useConversion({
    category,
    initialFromSlug,
    initialToSlug,
    initialValue,
  });
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addRecent } = useRecentConversions();
  const [showAll, setShowAll] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const { units, fromUnit, toUnit, result, resultText, currency } = conversion;
  const isCurrency = category.dynamic === "currency";
  const awaitingRates = isCurrency && units.length === 0;

  const pairPath = useMemo(() => {
    if (!fromUnit || !toUnit) return null;
    const base = buildPairPath(category, fromUnit, toUnit);
    const amount = conversion.amountInput.trim();
    return amount ? `${base}?value=${encodeURIComponent(amount)}` : base;
  }, [category, fromUnit, toUnit, conversion.amountInput]);

  useEffect(() => {
    if (!fromUnit || !toUnit || !pairPath) return;
    if (conversion.amountInput.trim() === "") return;
    addRecent({
      categoryId: category.id,
      from: fromUnit.symbol,
      to: toUnit.symbol,
      value: conversion.amountInput,
      path: pairPath,
      label: `${conversion.amountInput} ${fromUnit.symbol} → ${toUnit.symbol} (${category.name})`,
    });
  }, [addRecent, category.id, category.name, conversion.amountInput, fromUnit, toUnit, pairPath]);

  if (awaitingRates) {
    return (
      <Card>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 animate-pulse rounded-full bg-[var(--surface-muted)]" />
          <div>
            <p className="text-sm font-medium text-[var(--ink)]" role="status" aria-live="polite">
              {currency?.status === "error" ? "Currency rates unavailable" : "Loading exchange rates…"}
            </p>
            <p className="text-xs text-[var(--ink-muted)]">
              {currency?.status === "error"
                ? (currency.error ?? "Please try again later.")
                : "Fetching the latest rates."}
            </p>
          </div>
        </div>
        {currency?.error && (
          <p className="mt-3 rounded-lg bg-[color-mix(in_srgb,var(--accent)_10%,var(--surface))] px-3 py-2 text-xs text-[var(--accent)]">
            Tip: in local dev run <code>npm run dev</code> (built-in /api/rates proxy). In production set server env <code>FX_API_KEY</code>.
          </p>
        )}
      </Card>
    );
  }

  const numericAmount = Number(conversion.amountInput.replace(/,/g, ""));
  const hasAmount = conversion.amountInput.trim() !== "" && Number.isFinite(numericAmount);
  const allResults =
    showAll && fromUnit && hasAmount
      ? units.map((unit) => ({
          unit,
          value: convert(numericAmount, fromUnit, unit, { factors: isCurrency ? conversion.factors : undefined }),
        }))
      : [];

  async function copyLink() {
    if (!pairPath) return;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${pairPath}`);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1500);
    } catch {
      /* ignore */
    }
  }

  const favItem =
    fromUnit && toUnit && pairPath
      ? { path: pairPath, label: `${fromUnit.symbol} → ${toUnit.symbol}`, categoryName: category.name }
      : null;
  const saved = favItem ? isFavorite(favItem.path) : false;

  return (
    <div className="flex flex-col gap-4">
      <Card className="p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line-soft)] pb-5">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                {category.name}
              </p>
              {category.id === "land" && <span className="rounded-full bg-[color-mix(in_srgb,var(--accent)_10%,var(--surface))] px-2 py-0.5 text-[11px] font-medium text-[var(--accent)]">Nepal</span>}
              {isCurrency && <span className="rounded-full bg-[var(--brand-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--brand)]">Live rates</span>}
            </div>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-[var(--ink)]">
              {fromUnit && toUnit ? `${fromUnit.name} to ${toUnit.name}` : "Converter"}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Enter a value, choose units, and get an instant result.
            </p>
          </div>
          {isCurrency && (
            <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] px-3 py-2 text-sm text-[var(--ink-muted)]">
              <span className="text-xs font-medium text-[var(--ink-muted)]">Rates base</span>
              <select
                aria-label="Base currency"
                value={currency?.base ?? "USD"}
                onChange={(e) => conversion.setBaseCurrency(e.target.value)}
                className="bg-transparent font-semibold text-[var(--ink)] outline-none"
              >
                {["USD", "EUR", "NPR", "INR", "GBP", "AUD", "JPY"].map((code) => (
                  <option key={code} value={code}>{code}</option>
                ))}
              </select>
            </label>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <UnitField
            label="From"
            amount={conversion.amountInput}
            onAmountChange={conversion.setAmountInput}
            units={units}
            selectedUnitId={fromUnit?.id ?? ""}
            onUnitChange={conversion.selectFrom}
            helper="Enter the value to convert"
          />

          <div className="flex items-center justify-center">
            <SwapButton onClick={conversion.swap} />
          </div>

          <UnitField
            label="To"
            amount={resultText}
            onAmountChange={() => undefined}
            amountDisabled
            readOnly
            units={units}
            selectedUnitId={toUnit?.id ?? ""}
            onUnitChange={conversion.selectTo}
            helper={result !== null && fromUnit && toUnit ? `${conversion.amountInput || "0"} ${fromUnit.symbol} = ${resultText} ${toUnit.symbol}` : "Result appears here"}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <CopyButton value={resultText} />
          <button
            type="button"
            onClick={() => void copyLink()}
            disabled={!pairPath}
            className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copiedLink ? "Link copied" : "Copy link"}
          </button>
          <button
            type="button"
            onClick={() => favItem && toggleFavorite(favItem)}
            disabled={!favItem}
            className={`inline-flex items-center rounded-xl border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 ${saved ? "border-[color-mix(in_srgb,var(--accent)_30%,var(--line))] bg-[var(--accent-soft)] text-[var(--accent)]" : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-muted)]"}`}
          >
            {saved ? "★ Saved" : "☆ Save pair"}
          </button>
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className={`inline-flex items-center rounded-xl border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-0 ${showAll ? "border-[color-mix(in_srgb,var(--brand)_30%,var(--line))] bg-[var(--brand-soft)] text-[var(--brand-ink)]" : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-muted)]"}`}
          >
            {showAll ? "Hide all units" : "Show all units"}
          </button>
          <div className="ml-auto flex items-center gap-2 text-xs text-[var(--ink-muted)]">
            <span>Precision</span>
            <select
              aria-label="Precision"
              value={conversion.precision}
              onChange={(event) => conversion.setPrecision(Number(event.target.value))}
              className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 py-1.5 font-medium text-[var(--ink)]"
            >
              {[6, 8, 10, 12].map((value) => (
                <option key={value} value={value}>{value} sig figs</option>
              ))}
            </select>
          </div>
        </div>

        {isCurrency && (
          <div className="mt-4">
            <RateHint
              rate={conversion.rateHint}
              fetchedAt={currency?.fetchedAt ?? null}
              source={currency?.source ?? null}
              cached={currency?.cached ?? false}
            />
          </div>
        )}

        {pairPath && fromUnit && toUnit && (
          <p className="mt-4 text-xs text-[var(--ink-muted)]">
            Shareable page:{" "}
            <Link to={pairPath} className="font-medium text-[var(--brand)] hover:text-[var(--brand-ink)] hover:underline">
              {pairPath}
            </Link>
          </p>
        )}

        <p className="sr-only" aria-live="polite">
          {result !== null && toUnit
            ? `${conversion.amountInput} ${fromUnit?.name ?? ""} equals ${resultText} ${toUnit.name}`
            : ""}
        </p>
      </Card>

      {showAll && (
        <Card className="overflow-hidden p-0">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4">
            <div>
              <h3 className="text-base font-semibold text-[var(--ink)]">All {category.name.toLowerCase()} units</h3>
              <p className="text-sm text-[var(--ink-muted)]">
                {hasAmount && fromUnit ? `${conversion.amountInput} ${fromUnit.symbol} converted to every unit.` : "Enter an amount above to see values for every unit."}
              </p>
            </div>
            <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--ink-muted)]">
              {units.length} units
            </span>
          </div>
          {!hasAmount ? (
            <div className="px-5 py-8 text-center text-sm text-[var(--ink-muted)]">
              Type a number in the “From” field to fill this table.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--surface-muted)] text-xs uppercase tracking-wide text-[var(--ink-muted)]">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Unit</th>
                    <th className="px-5 py-3 font-semibold">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {allResults.map(({ unit, value }) => {
                    const active = unit.id === toUnit?.id;
                    return (
                      <tr key={unit.id} className={`border-t border-[var(--line-soft)] ${active ? "bg-[var(--brand-soft)]" : ""}`}>
                        <td className="px-5 py-3">
                          <div className="font-medium text-[var(--ink)]">{unit.name}</div>
                          <div className="text-xs text-[var(--ink-muted)]">{unit.symbol}{unit.note ? ` · ${unit.note}` : ""}</div>
                        </td>
                        <td className="px-5 py-3 font-semibold text-[var(--ink)]">
                          {formatValue(value, unit, { maximumSignificantDigits: conversion.precision })} <span className="font-normal text-[var(--ink-muted)]">{unit.symbol}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
