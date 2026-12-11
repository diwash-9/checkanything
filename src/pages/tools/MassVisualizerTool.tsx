import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { massCategory } from "@/domain/units/categories/mass";
import type { LinearUnit } from "@/domain/units/types";

type MassUnit = { id: string; name: string; symbol: string; kg: number };

const UNITS: MassUnit[] = (massCategory.units as LinearUnit[]).map((u) => ({
  id: u.id, name: u.name, symbol: u.symbol, kg: u.factor,
}));

const REFS = [
  { id: "apple", name: "Apple", kg: 0.2, hint: "small apple (approx.)" },
  { id: "laptop", name: "Laptop", kg: 1.5, hint: "typical laptop" },
  { id: "bag", name: "Rice bag", kg: 25, hint: "common 25 kg bag" },
  { id: "person", name: "Adult person", kg: 70, hint: "approx. average" },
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

function WeightCard({ label, value, unit, kg, maxKg, color }: { label: string; value: number; unit: MassUnit; kg: number; maxKg: number; color: string }) {
  const pct = maxKg > 0 ? (kg / maxKg) * 100 : 0;
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">{label}</p>
      <p className="mt-2 text-xl font-bold text-[var(--ink)]">{fmt(value, 4)} <span className="text-base font-semibold text-[var(--ink-muted)]">{unit.symbol}</span></p>
      <p className="mt-1 text-sm text-[var(--ink-muted)]">{fmt(kg, 4)} kg</p>
      <div className="mt-4 h-3 rounded-full bg-[var(--surface)] border border-[var(--line-soft)]">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color, minWidth: kg > 0 ? 6 : 0 }} />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-[var(--ink-muted)]">
        <div className="rounded-lg bg-[var(--surface)] px-2 py-1.5 border border-[var(--line-soft)]">= {fmt(kg * 1000, 3)} g</div>
        <div className="rounded-lg bg-[var(--surface)] px-2 py-1.5 border border-[var(--line-soft)]">= {fmt(kg / 0.45359237, 4)} lb</div>
      </div>
    </div>
  );
}

export default function MassVisualizerTool() {
  const [aVal, setAVal] = useState("1");
  const [aUnitId, setAUnitId] = useState("mass.kilogram");
  const [bVal, setBVal] = useState("1");
  const [bUnitId, setBUnitId] = useState("mass.pound");

  const aUnit = UNITS.find((u) => u.id === aUnitId) ?? UNITS[0];
  const bUnit = UNITS.find((u) => u.id === bUnitId) ?? UNITS[4];
  const aKg = n(aVal) * aUnit.kg;
  const bKg = n(bVal) * bUnit.kg;
  const maxKg = Math.max(aKg, bKg, 1);

  function swap() { setAVal(bVal); setAUnitId(bUnitId); setBVal(aVal); setBUnitId(aUnitId); }
  function syncB(nextAVal=aVal, nextAUnit=aUnitId, nextBUnit=bUnitId) {
    const au = UNITS.find((u)=>u.id===nextAUnit) ?? aUnit;
    const bu = UNITS.find((u)=>u.id===nextBUnit) ?? bUnit;
    setBVal(fmtInput((n(nextAVal) * au.kg) / (bu.kg || 1)));
  }

  const refs = useMemo(() => REFS.map((r) => ({ ...r, a: aKg / r.kg, b: bKg / r.kg })), [aKg, bKg]);
  const meaning = Math.abs(aKg - bKg) < 0.000001 ? "Both weights are the same." : `${aKg > bKg ? "A" : "B"} is ${fmt(aKg > bKg ? aKg / bKg : bKg / aKg, 3)}× heavier.`;

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to="/tools" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Tools</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Visual comparison</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Weight / mass visualizer</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">Compare two weights clearly. Useful for kg vs lb, grams, tons, and everyday items.</p>
      </header>

      <Card>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-end">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Weight A</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Value" value={aVal} onChange={(e)=>{ setAVal(e.target.value); syncB(e.target.value, aUnitId, bUnitId); }} inputMode="decimal" />
              <Select label="Unit" value={aUnitId} onChange={(e)=>{ setAUnitId(e.target.value); syncB(aVal, e.target.value, bUnitId); }}>
                {UNITS.map((u)=><option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>)}
              </Select>
            </div>
          </div>
          <div className="flex justify-center"><button type="button" onClick={swap} className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]">⇄ Swap</button></div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Weight B</p>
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
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{meaning} (1 {aUnit.symbol} = {fmt(aUnit.kg / (bUnit.kg || 1), 6)} {bUnit.symbol})</p>
          <p className="mt-1 text-xs text-[var(--ink-faint)]">Exact: {fmt(aKg, 6)} kg vs {fmt(bKg, 6)} kg.</p>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Visual weight comparison</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Same scale. The fuller bar means heavier.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <WeightCard label="A" value={n(aVal)} unit={aUnit} kg={aKg} maxKg={maxKg} color="var(--brand)" />
            <WeightCard label="B" value={n(bVal)} unit={bUnit} kg={bKg} maxKg={maxKg} color="var(--accent)" />
          </div>
        </Card>
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Real-life reference</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Rough everyday equivalents to make the number easier to feel.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-[var(--ink-muted)]"><tr className="border-b border-[var(--line)]"><th className="py-2 pr-3 font-semibold">Reference</th><th className="py-2 pr-3 font-semibold">A equals</th><th className="py-2 font-semibold">B equals</th></tr></thead>
              <tbody>
                {refs.map((r) => (
                  <tr key={r.id} className="border-b border-[var(--line-soft)]">
                    <td className="py-2 pr-3"><div className="font-medium text-[var(--ink)]">{r.name}</div><div className="text-xs text-[var(--ink-faint)]">{r.hint} · {fmt(r.kg)} kg</div></td>
                    <td className="py-2 pr-3 text-[var(--ink)]">{fmt(r.a, 2)}×</td>
                    <td className="py-2 text-[var(--ink)]">{fmt(r.b, 2)}×</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-3 text-xs text-[var(--ink-muted)]"><span className="font-medium text-[var(--ink)]">Accuracy:</span> Uses sourced SI/NIST mass factors (1 lb = 0.45359237 kg, 1 oz = 0.028349523125 kg). Reference objects are approximate.</div>
        </Card>
      </div>
    </Container>
  );
}
