import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { convert } from "@/domain/convert";
import type { LinearUnit } from "@/domain/units/types";
import { useCurrencyRates } from "@/features/converter/useCurrencyRates";

const POPULAR = ["USD", "EUR", "NPR", "INR", "GBP", "AUD", "JPY", "AED", "CAD", "CHF", "CNY", "SAR", "QAR", "MYR", "THB"];
const BASES = ["USD", "EUR", "NPR", "INR", "GBP", "AUD", "JPY"];

const DENOMS: Record<string, number[]> = {
  USD: [100, 50, 20, 10, 5, 1],
  EUR: [200, 100, 50, 20, 10, 5],
  NPR: [1000, 500, 100, 50, 20, 10, 5, 1],
  INR: [500, 200, 100, 50, 20, 10, 5, 1],
  GBP: [50, 20, 10, 5, 1],
  AUD: [100, 50, 20, 10, 5],
  JPY: [10000, 5000, 1000],
  AED: [1000, 500, 200, 100, 50, 20, 10, 5],
  CAD: [100, 50, 20, 10, 5],
};

function n(v: string): number {
  const x = Number(v.replace(/,/g, ""));
  return Number.isFinite(x) && x >= 0 ? x : 0;
}
function fmt(v: number, digits = 2) {
  if (!Number.isFinite(v)) return "—";
  const abs = Math.abs(v);
  if (abs === 0) return "0";
  if (abs >= 1e7 || (abs < 0.01 && abs > 0)) return v.toLocaleString(undefined, { maximumFractionDigits: 4 });
  return v.toLocaleString(undefined, { maximumFractionDigits: digits });
}
function unitByCode(units: LinearUnit[], code: string): LinearUnit | undefined {
  return units.find((u) => u.id === `currency.${code.toLowerCase()}`);
}
function breakdown(amount: number, denoms: number[]) {
  let remaining = Math.max(0, Math.floor(amount));
  const rows: { denom: number; count: number }[] = [];
  for (const d of denoms) {
    const count = Math.floor(remaining / d);
    if (count > 0) { rows.push({ denom: d, count }); remaining -= count * d; }
  }
  return { rows, remaining };
}

function CashStack({ code, amount, label }: { code: string; amount: number; label: string }) {
  const denoms = DENOMS[code] ?? [100, 50, 20, 10, 5, 1];
  const cash = breakdown(amount, denoms);
  const totalNotes = cash.rows.reduce((s, r) => s + r.count, 0);
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">{label}</p>
          <p className="text-sm font-semibold text-[var(--ink)]">{code} note breakdown</p>
        </div>
        <p className="text-xs text-[var(--ink-muted)]">{totalNotes} notes</p>
      </div>
      <p className="mt-2 text-sm text-[var(--ink-muted)]">Amount: <span className="font-semibold text-[var(--ink)]">{fmt(amount, 2)} {code}</span></p>
      {cash.rows.length === 0 ? (
        <p className="mt-3 text-sm text-[var(--ink-muted)]">Enter an amount to see note breakdown.</p>
      ) : (
        <div className="mt-3 space-y-2.5">
          {cash.rows.slice(0, 6).map((row) => (
            <div key={row.denom} className="flex items-center gap-3">
              <div className="flex min-w-0 flex-1 items-center overflow-hidden pr-1">
                {Array.from({ length: Math.min(row.count, 4) }).map((_, i) => (
                  <div
                    key={i}
                    className="flex h-8 w-12 shrink-0 items-center justify-center rounded-md border text-[10px] font-bold sm:w-14"
                    style={{
                      borderColor: "color-mix(in srgb, var(--brand) 28%, var(--line))",
                      background: "color-mix(in srgb, var(--brand) 12%, var(--surface))",
                      color: "var(--brand-ink)",
                      marginLeft: i === 0 ? 0 : -14,
                    }}
                  >
                    {row.denom}
                  </div>
                ))}
                {row.count > 4 && <span className="ml-1.5 shrink-0 text-xs text-[var(--ink-muted)]">+{row.count - 4}</span>}
              </div>
              <div className="shrink-0 text-xs text-[var(--ink-muted)]"><span className="font-semibold text-[var(--ink)]">{row.count}</span> × {row.denom}</div>
            </div>
          ))}
        </div>
      )}
      {cash.remaining > 0 && <p className="mt-3 text-xs text-[var(--ink-muted)]">Remaining: {fmt(cash.remaining, 2)} {code}</p>}
      <p className="mt-3 text-[11px] text-[var(--ink-faint)]">Visual note model uses common denominations (approximate for understanding).</p>
    </div>
  );
}

export default function CurrencyVisualizerTool() {
  const [amount, setAmount] = useState("100");
  const [fromCode, setFromCode] = useState("USD");
  const [toCode, setToCode] = useState("NPR");
  const [base, setBase] = useState("USD");
  const rates = useCurrencyRates(true, base);

  const from = unitByCode(rates.units, fromCode);
  const to = unitByCode(rates.units, toCode);
  const amountN = n(amount);
  const converted = from && to ? convert(amountN, from, to, { factors: rates.factors }) : null;
  const rate = from && to ? convert(1, from, to, { factors: rates.factors }) : null;

  const alsoCompare = useMemo(() => {
    if (!from || rates.units.length === 0) return [];
    return POPULAR.filter((c) => c !== fromCode).map((code) => {
      const u = unitByCode(rates.units, code);
      if (!u) return null;
      return { code, value: convert(amountN, from, u, { factors: rates.factors }) };
    }).filter((x): x is { code: string; value: number } => !!x);
  }, [from, fromCode, rates.units, rates.factors, amountN]);

  const maxVal = Math.max(1, ...alsoCompare.map((c) => c.value));
  function swap() { setFromCode(toCode); setToCode(fromCode); }

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to="/tools" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Tools</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Visual comparison</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Currency comparison visualizer</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">Compare two currencies side by side. See the converted amount, the exchange rate, and an easy cash-note breakdown.</p>
      </header>

      <Card>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-end">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">From</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" />
              <Select label="Currency" value={fromCode} onChange={(e) => setFromCode(e.target.value)}>
                {POPULAR.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </div>
          </div>
          <div className="flex justify-center">
            <button type="button" onClick={swap} className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]">⇄ Swap</button>
          </div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">To</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-[var(--ink)]">Converted amount</span>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-3 text-base font-semibold text-[var(--ink)]">
                  {converted === null ? "—" : fmt(converted, 2)}
                </div>
              </div>
              <Select label="Currency" value={toCode} onChange={(e) => setToCode(e.target.value)}>
                {POPULAR.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto] md:items-start">
          <div className="rounded-xl border border-[color-mix(in_srgb,var(--brand)_20%,var(--line))] bg-[var(--brand-soft)] px-4 py-4">
            <p className="text-lg font-semibold text-[var(--ink)]">{fmt(amountN, 2)} {fromCode} = {converted === null ? "—" : fmt(converted, 2)} {toCode}</p>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Direct comparison: {fmt(amountN,2)} {fromCode} is worth {converted === null ? "—" : fmt(converted, 2)} {toCode} right now.
              {rate !== null ? ` (1 ${fromCode} = ${fmt(rate, 4)} ${toCode})` : ""}
            </p>
          </div>
          <label className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] px-3 py-3 text-xs text-[var(--ink-muted)]">
            <span>Rates base</span>
            <select value={base} onChange={(e) => setBase(e.target.value)} className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2 py-1.5 text-sm text-[var(--ink)]">
              {BASES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${rates.status === "ready" ? "bg-[var(--success)]" : rates.status === "error" ? "bg-[var(--danger)]" : "bg-[var(--ink-faint)]"}`} />{rates.status === "loading" ? "Loading rates..." : rates.status === "error" ? (rates.error ?? "Rates unavailable") : "Live rates ready"}</span>
          {rates.source && <span>Source: {rates.source}</span>}
          {rates.cached && <span>cached fallback</span>}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">What this means</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Same money value, shown in two currencies. The numbers are different because each currency unit has different value.</p>
          <div className="mt-5 space-y-4">
            {[
              { code: fromCode, value: amountN, color: "var(--brand)", label: "You have" },
              { code: toCode, value: converted ?? 0, color: "var(--accent)", label: "You get (approx.)" },
            ].map((row) => {
              const max = Math.max(amountN, converted ?? 0, 1);
              return (
                <div key={row.label}>
                  <div className="flex justify-between gap-3 text-sm"><span className="font-medium text-[var(--ink)]">{row.label}: {row.code}</span><span className="font-semibold text-[var(--ink)]">{fmt(row.value, 2)} {row.code}</span></div>
                  <div className="mt-1.5 h-4 rounded-full bg-[var(--surface-muted)]">
                    <div className="h-4 rounded-full transition-all" style={{ width: `${(row.value / max) * 100}%`, background: row.color }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-3 text-xs text-[var(--ink-muted)]">
            <span className="font-medium text-[var(--ink)]">Reading tip:</span> don’t compare bar length as “bigger is better” across currencies. Use the rate: 1 {fromCode} = {rate === null ? "—" : fmt(rate, 4)} {toCode}.
          </div>

          <div className="mt-6 border-t border-[var(--line)] pt-4">
            <h3 className="text-sm font-semibold text-[var(--ink)]">{fmt(amountN, 2)} {fromCode} in other currencies</h3>
            <div className="mt-3 space-y-2.5">
              {alsoCompare.slice(0, 8).map((c) => (
                <div key={c.code}>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className={c.code === toCode ? "font-semibold text-[var(--brand)]" : "text-[var(--ink-muted)]"}>{c.code}</span>
                    <span className="text-[var(--ink)]">{fmt(c.value, 2)}</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-[var(--surface-muted)]">
                    <div className="h-2 rounded-full" style={{ width: `${Math.max(2, (c.value / maxVal) * 100)}%`, background: c.code === toCode ? "var(--brand)" : "color-mix(in srgb, var(--ink-faint) 45%, transparent)" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <CashStack code={fromCode} amount={amountN} label="From" />
          <CashStack code={toCode} amount={converted ?? 0} label="To" />
        </div>
      </div>
    </Container>
  );
}
