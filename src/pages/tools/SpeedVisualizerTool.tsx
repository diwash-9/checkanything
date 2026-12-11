import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { speedCategory } from "@/domain/units/categories/speed";
import type { LinearUnit } from "@/domain/units/types";

type SpeedUnit = { id: string; name: string; symbol: string; mps: number };
const UNITS: SpeedUnit[] = (speedCategory.units as LinearUnit[]).map((u) => ({ id: u.id, name: u.name, symbol: u.symbol, mps: u.factor }));

const REFS = [
  { id: "walk", name: "Walking", mps: 1.4, hint: "~5 km/h (approx.)" },
  { id: "cycle", name: "Cycling", mps: 5.5, hint: "~20 km/h (approx.)" },
  { id: "car", name: "City car", mps: 16.6666667, hint: "60 km/h" },
  { id: "plane", name: "Jet cruise", mps: 250, hint: "~900 km/h (approx.)" },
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

export default function SpeedVisualizerTool() {
  const [aVal, setAVal] = useState("60");
  const [aUnitId, setAUnitId] = useState("speed.kph");
  const [bVal, setBVal] = useState("40");
  const [bUnitId, setBUnitId] = useState("speed.mph");

  const aUnit = UNITS.find((u) => u.id === aUnitId) ?? UNITS[1];
  const bUnit = UNITS.find((u) => u.id === bUnitId) ?? UNITS[2];
  const aMps = n(aVal) * aUnit.mps;
  const bMps = n(bVal) * bUnit.mps;
  const max = Math.max(aMps, bMps, 1);
  const refs = useMemo(() => REFS.map((r) => ({ ...r, a: aMps / r.mps, b: bMps / r.mps })), [aMps, bMps]);

  function swap() { setAVal(bVal); setAUnitId(bUnitId); setBVal(aVal); setBUnitId(aUnitId); }
  function syncB(nextAVal=aVal, nextAUnit=aUnitId, nextBUnit=bUnitId) {
    const au = UNITS.find((u)=>u.id===nextAUnit) ?? aUnit;
    const bu = UNITS.find((u)=>u.id===nextBUnit) ?? bUnit;
    setBVal(fmtInput((n(nextAVal) * au.mps) / (bu.mps || 1)));
  }
  const meaning = Math.abs(aMps - bMps) < 0.000001 ? "Both speeds are the same." : `${aMps > bMps ? "A" : "B"} is ${fmt(aMps > bMps ? aMps / bMps : bMps / aMps, 3)}× faster.`;

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to="/tools" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Tools</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Visual comparison</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Speed visualizer</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">Compare two speeds and understand the difference in real-world terms.</p>
      </header>

      <Card>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-end">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Speed A</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Value" value={aVal} onChange={(e)=>{ setAVal(e.target.value); syncB(e.target.value, aUnitId, bUnitId); }} inputMode="decimal" />
              <Select label="Unit" value={aUnitId} onChange={(e)=>{ setAUnitId(e.target.value); syncB(aVal, e.target.value, bUnitId); }}>
                {UNITS.map((u)=><option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>)}
              </Select>
            </div>
          </div>
          <div className="flex justify-center"><button type="button" onClick={swap} className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]">⇄ Swap</button></div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Speed B</p>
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
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{meaning} (1 {aUnit.symbol} = {fmt(aUnit.mps / (bUnit.mps || 1), 6)} {bUnit.symbol})</p>
          <p className="mt-1 text-xs text-[var(--ink-faint)]">Exact: {fmt(aMps, 6)} m/s vs {fmt(bMps, 6)} m/s.</p>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Speed comparison</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Same scale. Longer bar = faster.</p>
          <div className="mt-5 space-y-4">
            {[{label:"A", value:n(aVal), unit:aUnit, mps:aMps, color:"var(--brand)"}, {label:"B", value:n(bVal), unit:bUnit, mps:bMps, color:"var(--accent)"}].map((row) => (
              <div key={row.label} className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-[var(--ink)]">{row.label}: {fmt(row.value,4)} {row.unit.symbol}</p>
                  <p className="text-xs text-[var(--ink-muted)]">{fmt(row.mps, 3)} m/s</p>
                </div>
                <div className="mt-3 h-4 rounded-full bg-[var(--surface)] border border-[var(--line-soft)]">
                  <div className="h-full rounded-full" style={{ width: `${max > 0 ? (row.mps / max) * 100 : 0}%`, background: row.color, minWidth: row.mps > 0 ? 6 : 0 }} />
                </div>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-[var(--ink-muted)]">
                  <span className="rounded-md border border-[var(--line-soft)] bg-[var(--surface)] px-2 py-1">{fmt(row.mps * 3.6, 3)} km/h</span>
                  <span className="rounded-md border border-[var(--line-soft)] bg-[var(--surface)] px-2 py-1">{fmt(row.mps / 0.44704, 3)} mph</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Real-world reference</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">How A and B compare to common speeds (references approximate).</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-[var(--ink-muted)]"><tr className="border-b border-[var(--line)]"><th className="py-2 pr-3 font-semibold">Reference</th><th className="py-2 pr-3 font-semibold">A</th><th className="py-2 font-semibold">B</th></tr></thead>
              <tbody>
                {refs.map((r) => (
                  <tr key={r.id} className="border-b border-[var(--line-soft)]">
                    <td className="py-2 pr-3"><div className="font-medium text-[var(--ink)]">{r.name}</div><div className="text-xs text-[var(--ink-faint)]">{r.hint}</div></td>
                    <td className="py-2 pr-3 text-[var(--ink)]">{fmt(r.a, 2)}×</td>
                    <td className="py-2 text-[var(--ink)]">{fmt(r.b, 2)}×</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-3 text-xs text-[var(--ink-muted)]">
            <span className="font-medium text-[var(--ink)]">Accuracy:</span> Uses sourced SI/NIST speed factors (1 mph = 0.44704 m/s, 1 knot = 1852/3600 m/s). Reference speeds are approximate.
          </div>
        </Card>
      </div>
    </Container>
  );
}
