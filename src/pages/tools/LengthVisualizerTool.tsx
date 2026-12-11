import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { lengthCategory } from "@/domain/units/categories/length";
import type { LinearUnit } from "@/domain/units/types";

type LenUnit = { id: string; name: string; symbol: string; meters: number };

const UNITS: LenUnit[] = (lengthCategory.units as LinearUnit[]).map((u) => ({
  id: u.id,
  name: u.name,
  symbol: u.symbol,
  meters: u.factor,
}));

const REFS = [
  { id: "door", name: "Door height", meters: 2, hint: "common door" },
  { id: "person", name: "Adult height", meters: 1.7, hint: "approx. average" },
  { id: "car", name: "Car length", meters: 4.5, hint: "typical car" },
  { id: "football", name: "Football field", meters: 100, hint: "100 m length" },
];

function n(v: string): number { const x = Number(v.replace(/,/g, "")); return Number.isFinite(x) && x >= 0 ? x : 0; }
function fmt(v: number, digits = 2) {
  if (!Number.isFinite(v)) return "—";
  const abs = Math.abs(v);
  if (abs === 0) return "0";
  if (abs >= 1e6 || (abs > 0 && abs < 0.01)) return v.toLocaleString(undefined, { maximumFractionDigits: 4 });
  return v.toLocaleString(undefined, { maximumFractionDigits: digits });
}
function fmtInput(v: number) { if (!Number.isFinite(v)) return ""; return String(Number(v.toPrecision(10))); }

function BarVisual({ label, value, unit, meters, maxMeters, color }: { label: string; value: number; unit: LenUnit; meters: number; maxMeters: number; color: string }) {
  const pct = maxMeters > 0 ? (meters / maxMeters) * 100 : 0;
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">{label}</p>
        <p className="text-sm font-semibold text-[var(--ink)]">{fmt(value, 4)} {unit.symbol}</p>
      </div>
      <div className="mt-4 flex h-24 items-end rounded-lg border border-[var(--line-soft)] bg-[var(--surface)] px-4 py-3">
        <div className="w-full">
          <div className="relative h-5 w-full rounded-full bg-[color-mix(in_srgb,var(--line)_45%,transparent)]">
            <div className="h-5 rounded-full transition-all" style={{ width: `${pct}%`, background: color, minWidth: meters > 0 ? 6 : 0 }} />
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-[var(--ink-faint)]"><span>0</span><span>{fmt(maxMeters, 2)} m</span></div>
        </div>
      </div>
      <p className="mt-3 text-sm text-[var(--ink-muted)]">Exact: <span className="font-medium text-[var(--ink)]">{fmt(meters, 4)} m</span> ({fmt(meters * 3.280839895, 4)} ft)</p>
    </div>
  );
}

export default function LengthVisualizerTool() {
  const [aVal, setAVal] = useState("1");
  const [aUnitId, setAUnitId] = useState("length.kilometer");
  const [bVal, setBVal] = useState("1");
  const [bUnitId, setBUnitId] = useState("length.mile");

  const aUnit = UNITS.find((u) => u.id === aUnitId) ?? UNITS[1];
  const bUnit = UNITS.find((u) => u.id === bUnitId) ?? UNITS[6];
  const aM = n(aVal) * aUnit.meters;
  const bM = n(bVal) * bUnit.meters;
  const maxM = Math.max(aM, bM, 1);

  function swap() { setAVal(bVal); setAUnitId(bUnitId); setBVal(aVal); setBUnitId(aUnitId); }
  function syncB(nextAVal=aVal, nextAUnit=aUnitId, nextBUnit=bUnitId) {
    const au = UNITS.find((u)=>u.id===nextAUnit) ?? aUnit;
    const bu = UNITS.find((u)=>u.id===nextBUnit) ?? bUnit;
    setBVal(fmtInput((n(nextAVal) * au.meters) / (bu.meters || 1)));
  }

  const refs = useMemo(() => REFS.map((r) => ({ ...r, a: aM / r.meters, b: bM / r.meters })), [aM, bM]);
  const ratio = bM > 0 ? aM / bM : null;
  const meaning = ratio === null ? "Enter values to compare." : Math.abs(aM - bM) < 0.000001 ? "Both lengths are the same." : `${aM > bM ? "A" : "B"} is ${fmt(aM > bM ? aM / bM : bM / aM, 3)}× longer.`;

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to="/tools" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Tools</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Visual comparison</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Length comparison visualizer</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">Compare two distances/lengths visually. Useful for km vs miles, meters vs feet, room sizes, and more.</p>
      </header>

      <Card>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-end">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Length A</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Value" value={aVal} onChange={(e)=>{ setAVal(e.target.value); syncB(e.target.value, aUnitId, bUnitId); }} inputMode="decimal" />
              <Select label="Unit" value={aUnitId} onChange={(e)=>{ setAUnitId(e.target.value); syncB(aVal, e.target.value, bUnitId); }}>
                {UNITS.map((u)=><option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>)}
              </Select>
            </div>
          </div>
          <div className="flex justify-center"><button type="button" onClick={swap} className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]">⇄ Swap</button></div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Length B</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Value" value={bVal} onChange={(e)=>setBVal(e.target.value)} inputMode="decimal" />
              <Select label="Unit" value={bUnitId} onChange={(e)=>{ setBUnitId(e.target.value); syncB(aVal, aUnitId, e.target.value); }}>
                {UNITS.map((u)=><option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>)}
              </Select>
            </div>
          </div>
        </div>
        <div className="mt-5 rounded-xl border border-[color-mix(in_srgb,var(--brand)_20%,var(--line))] bg-[var(--brand-soft)] px-4 py-4">
          <p className="text-lg font-semibold text-[var(--ink)]">{fmt(n(aVal),4)} {aUnit.symbol} vs {fmt(n(bVal),4)} {bUnit.symbol}</p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{meaning} (1 {aUnit.symbol} = {fmt(aUnit.meters / (bUnit.meters || 1), 6)} {bUnit.symbol})</p>
          <p className="mt-1 text-xs text-[var(--ink-faint)]">Exact: {fmt(aM, 6)} m vs {fmt(bM, 6)} m.</p>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Visual length comparison</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Same scale. The longer bar means a longer distance.</p>
          <div className="mt-4 grid gap-4">
            <BarVisual label="A" value={n(aVal)} unit={aUnit} meters={aM} maxMeters={maxM} color="var(--brand)" />
            <BarVisual label="B" value={n(bVal)} unit={bUnit} meters={bM} maxMeters={maxM} color="var(--accent)" />
          </div>
        </Card>
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Real-life reference</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">How each length compares to common distances (references are approximate).</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-[var(--ink-muted)]"><tr className="border-b border-[var(--line)]"><th className="py-2 pr-3 font-semibold">Reference</th><th className="py-2 pr-3 font-semibold">A equals</th><th className="py-2 font-semibold">B equals</th></tr></thead>
              <tbody>
                {refs.map((r) => (
                  <tr key={r.id} className="border-b border-[var(--line-soft)]">
                    <td className="py-2 pr-3"><div className="font-medium text-[var(--ink)]">{r.name}</div><div className="text-xs text-[var(--ink-faint)]">{r.hint} · {fmt(r.meters)} m</div></td>
                    <td className="py-2 pr-3 text-[var(--ink)]">{fmt(r.a, 2)}×</td>
                    <td className="py-2 text-[var(--ink)]">{fmt(r.b, 2)}×</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-3 text-xs text-[var(--ink-muted)]"><span className="font-medium text-[var(--ink)]">Accuracy:</span> Unit conversions use sourced SI/NIST length factors (1 in = 0.0254 m, 1 mi = 1609.344 m). Reference objects are approximate.</div>
        </Card>
      </div>
    </Container>
  );
}
