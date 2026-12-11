import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { landCategory } from "@/domain/units/categories/land";
import type { LinearUnit } from "@/domain/units/types";

type LandUnit = { id: string; name: string; symbol: string; sqm: number; note?: string };

// Source of truth: landCategory (Nepal Measurement and Weight Act, 1968 / SI / NIST).
const UNITS: LandUnit[] = (landCategory.units as LinearUnit[]).map((u) => ({
  id: u.id,
  name: u.name,
  symbol: u.symbol,
  sqm: u.factor,
  note: u.note,
}));

const REFS = [
  { id: "parking", name: "Parking space", sqm: 12.5, hint: "1 car space" },
  { id: "room", name: "Small room", sqm: 9.3, hint: "about 3m x 3.1m" },
  { id: "basketball", name: "Basketball court", sqm: 420, hint: "full court" },
  { id: "tennis", name: "Tennis court", sqm: 260.87, hint: "doubles court" },
];

function n(v: string): number {
  const x = Number(v.replace(/,/g, ""));
  return Number.isFinite(x) && x >= 0 ? x : 0;
}
function fmt(v: number, digits = 2) {
  if (!Number.isFinite(v)) return "—";
  const abs = Math.abs(v);
  if (abs === 0) return "0";
  if (abs >= 1e7 || abs < 0.01) return v.toLocaleString(undefined, { maximumFractionDigits: 4 });
  return v.toLocaleString(undefined, { maximumFractionDigits: digits });
}
function fmtInput(v: number) {
  if (!Number.isFinite(v)) return "";
  const rounded = Number(v.toPrecision(10));
  return String(rounded);
}

function Plot({ label, value, unit, sqm, maxSqm, color }: { label: string; value: number; unit: LandUnit; sqm: number; maxSqm: number; color: string }) {
  const scale = maxSqm > 0 ? Math.sqrt(sqm / maxSqm) : 0;
  const box = 140;
  const size = Math.max(18, scale * box);
  const side = Math.sqrt(sqm);
  return (
    <div className="flex min-w-0 flex-col items-center rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">{label}</p>
      <div className="flex h-[170px] w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--line-soft)] bg-[var(--surface)] p-2">
        <div
          className="rounded-md border-2 transition-all duration-300"
          style={{ width: size, height: size, maxWidth: "100%", maxHeight: "100%", background: `color-mix(in srgb, ${color} 16%, transparent)`, borderColor: color }}
          aria-label={`${label} plot visual`}
          title={`${fmt(value, 4)} ${unit.symbol} = ${fmt(sqm, 2)} m²`}
        />
      </div>
      <div className="mt-2 text-center">
        <div className="text-sm font-bold text-[var(--ink)]">{fmt(value, 4)} {unit.symbol}</div>
        <div className="text-[11px] text-[var(--ink-muted)]">{fmt(sqm, 2)} m² ({fmt(sqm * 10.7639104167, 2)} ft²)</div>
        <div className="text-[11px] text-[var(--ink-faint)]">Square plot: ~{fmt(side, 2)} m × {fmt(side, 2)} m</div>
      </div>
    </div>
  );
}

export default function LandVisualizerTool() {
  const [aVal, setAVal] = useState("1");
  const [aUnitId, setAUnitId] = useState("land.bigha");
  const [bVal, setBVal] = useState("1");
  const [bUnitId, setBUnitId] = useState("land.ropani");

  const aUnit = UNITS.find((u) => u.id === aUnitId) ?? UNITS.find((u) => u.id === "land.bigha")!;
  const bUnit = UNITS.find((u) => u.id === bUnitId) ?? UNITS.find((u) => u.id === "land.ropani")!;
  const aSqm = n(aVal) * aUnit.sqm;
  const bSqm = n(bVal) * bUnit.sqm;
  const maxSqm = Math.max(aSqm, bSqm, 1);
  const ratio = bSqm > 0 ? aSqm / bSqm : null;
  const diffPct = bSqm > 0 ? ((aSqm - bSqm) / bSqm) * 100 : null;

  const refs = useMemo(() => REFS.map((r) => ({
    ...r,
    aCount: aSqm / r.sqm,
    bCount: bSqm / r.sqm,
  })), [aSqm, bSqm]);

  function swap() {
    setAVal(bVal); setAUnitId(bUnitId);
    setBVal(aVal); setBUnitId(aUnitId);
  }
  function syncBFromA(nextAVal = aVal, nextAUnit = aUnitId, nextBUnit = bUnitId) {
    const au = UNITS.find((u) => u.id === nextAUnit) ?? aUnit;
    const bu = UNITS.find((u) => u.id === nextBUnit) ?? bUnit;
    const sqm = n(nextAVal) * au.sqm;
    const bv = bu.sqm > 0 ? sqm / bu.sqm : 0;
    setBVal(fmtInput(bv));
  }

  const comparisonText = useMemo(() => {
    if (ratio === null) return "Enter values to compare.";
    if (Math.abs(aSqm - bSqm) < 0.000001) return "Both areas are the same size.";
    const bigger = aSqm > bSqm ? "A" : "B";
    const r = aSqm > bSqm ? aSqm / bSqm : bSqm / aSqm;
    return `${bigger} is ${fmt(r, 2)}× larger (${fmt(Math.abs(diffPct ?? 0), 2)}% ${aSqm > bSqm ? "more" : "less"} than B).`;
  }, [ratio, aSqm, bSqm, diffPct]);

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to="/tools" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Tools</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Visual comparison</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Land size comparison visualizer</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">Compare two land areas visually. Made for everyday Nepal use: bigha, kattha, dhur, ropani, aana, paisa, daam — and standard units.</p>
      </header>

      <Card>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-end">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Area A</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Value" value={aVal} onChange={(e) => { setAVal(e.target.value); syncBFromA(e.target.value, aUnitId, bUnitId); }} inputMode="decimal" />
              <Select label="Unit" value={aUnitId} onChange={(e) => { setAUnitId(e.target.value); syncBFromA(aVal, e.target.value, bUnitId); }}>
                {UNITS.map((u) => <option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>)}
              </Select>
            </div>
          </div>
          <div className="flex justify-center">
            <button type="button" onClick={swap} className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]" aria-label="Swap sides">⇄ Swap</button>
          </div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Area B</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Value" value={bVal} onChange={(e) => setBVal(e.target.value)} inputMode="decimal" />
              <Select label="Unit" value={bUnitId} onChange={(e) => { setBUnitId(e.target.value); syncBFromA(aVal, aUnitId, e.target.value); }}>
                {UNITS.map((u) => <option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>)}
              </Select>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-[color-mix(in_srgb,var(--brand)_20%,var(--line))] bg-[var(--brand-soft)] px-4 py-4">
          <p className="text-lg font-semibold text-[var(--ink)]">
            {fmt(n(aVal), 4)} {aUnit.symbol} vs {fmt(n(bVal), 4)} {bUnit.symbol}
          </p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{comparisonText} (1 {aUnit.symbol} = {fmt(aUnit.sqm / (bUnit.sqm || 1), 6)} {bUnit.symbol})</p>
          <p className="mt-2 text-xs text-[var(--ink-faint)]">Exact basis: {fmt(aSqm, 4)} m² vs {fmt(bSqm, 4)} m² (calculated using sourced unit factors).</p>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Visual size comparison</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">The squares are scaled by real area (not by side length guesswork). Bigger area = bigger square.</p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Plot label="A" value={n(aVal)} unit={aUnit} sqm={aSqm} maxSqm={maxSqm} color="var(--brand)" />
            <Plot label="B" value={n(bVal)} unit={bUnit} sqm={bSqm} maxSqm={maxSqm} color="var(--accent)" />
          </div>
          <div className="mt-5 space-y-3">
            {[{ label: `A: ${fmt(n(aVal), 4)} ${aUnit.symbol}`, sqm: aSqm, color: "var(--brand)" }, { label: `B: ${fmt(n(bVal), 4)} ${bUnit.symbol}`, sqm: bSqm, color: "var(--accent)" }].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between gap-3 text-sm"><span className="font-medium text-[var(--ink)]">{row.label}</span><span className="text-[var(--ink-muted)]">{fmt(row.sqm, 2)} m²</span></div>
                <div className="mt-1.5 h-3 rounded-full bg-[var(--surface-muted)]">
                  <div className="h-3 rounded-full" style={{ width: `${maxSqm > 0 ? (row.sqm / maxSqm) * 100 : 0}%`, background: row.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">What this means in real life</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">How many common spaces fit inside each area (approximate references).</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-[var(--ink-muted)]">
                <tr className="border-b border-[var(--line)]">
                  <th className="py-2 pr-3 font-semibold">Reference</th>
                  <th className="py-2 pr-3 font-semibold">Fits in A</th>
                  <th className="py-2 font-semibold">Fits in B</th>
                </tr>
              </thead>
              <tbody>
                {refs.map((r) => (
                  <tr key={r.id} className="border-b border-[var(--line-soft)]">
                    <td className="py-2 pr-3">
                      <div className="font-medium text-[var(--ink)]">{r.name}</div>
                      <div className="text-xs text-[var(--ink-faint)]">{r.hint} · {fmt(r.sqm)} m²</div>
                    </td>
                    <td className="py-2 pr-3 text-[var(--ink)]">{fmt(r.aCount, 2)}×</td>
                    <td className="py-2 text-[var(--ink)]">{fmt(r.bCount, 2)}×</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-3 text-xs text-[var(--ink-muted)]">
            <span className="font-medium text-[var(--ink)]">Accuracy:</span> Nepal land units use sourced factors (Nepal Measurement and Weight Act, 1968). 1 ropani = 5476 sq ft (16 aana), 1 bigha = 13,650 sq ft (20 kattha).
          </div>
        </Card>
      </div>
    </Container>
  );
}
