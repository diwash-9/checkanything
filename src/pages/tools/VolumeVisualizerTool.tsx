import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { volumeCategory } from "@/domain/units/categories/volume";
import type { LinearUnit } from "@/domain/units/types";

type VolUnit = { id: string; name: string; symbol: string; liters: number };
// Source of truth: volumeCategory (SI/NIST sourced factors).
const UNITS: VolUnit[] = (volumeCategory.units as LinearUnit[]).map((u) => ({
  id: u.id,
  name: u.name,
  symbol: u.symbol,
  liters: u.factor,
}));

const CONTAINERS = [
  { id: "bottle", name: "Water bottle", liters: 1, hint: "1 L bottle" },
  { id: "bucket", name: "Bucket", liters: 10, hint: "common bucket" },
  { id: "drum", name: "Drum", liters: 200, hint: "big drum" },
  { id: "tank1000", name: "Household tank", liters: 1000, hint: "1000 L tank" },
];

function n(v: string): number { const x = Number(v.replace(/,/g, "")); return Number.isFinite(x) && x >= 0 ? x : 0; }
function fmt(v: number, digits = 2) {
  if (!Number.isFinite(v)) return "—";
  const abs = Math.abs(v);
  if (abs === 0) return "0";
  if (abs >= 100000 || (abs < 0.01 && abs > 0)) return v.toLocaleString(undefined, { maximumFractionDigits: 4 });
  return v.toLocaleString(undefined, { maximumFractionDigits: digits });
}
function fmtInput(v: number) {
  if (!Number.isFinite(v)) return "";
  return String(Number(v.toPrecision(10)));
}

function Tank({ label, value, unit, liters, maxLiters, color }: { label: string; value: number; unit: VolUnit; liters: number; maxLiters: number; color: string }) {
  const tankMax = Math.max(1, maxLiters);
  const fillPct = Math.max(0, Math.min(100, (liters / tankMax) * 100));
  const displayPct = liters > 0 && fillPct < 1.5 ? 1.5 : fillPct;
  const tankTop = 28; const tankH = 140; const tankBottom = tankTop + tankH;
  const waterH = (displayPct / 100) * tankH;
  const waterY = tankBottom - waterH;
  return (
    <div className="flex min-w-0 flex-col items-center rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-3">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">{label}</p>
      <div className="w-full max-w-[180px]">
        <svg viewBox="0 0 160 210" className="h-auto w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label={`${label} tank shows ${fmt(liters,2)} liters`}>
          <defs>
            <linearGradient id={`water-${label}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.35" />
              <stop offset="100%" stopColor={color} stopOpacity="0.78" />
            </linearGradient>
            <clipPath id={`tankClip-${label}`}>
              <path d="M40 28 L120 28 L114 168 Q111 178 98 178 L62 178 Q49 178 46 168 Z" />
            </clipPath>
          </defs>
          <path d="M40 28 L120 28 L114 168 Q111 178 98 178 L62 178 Q49 178 46 168 Z" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
          <g clipPath={`url(#tankClip-${label})`}>
            <rect x="35" y={waterY} width="90" height={waterH + 5} fill={`url(#water-${label})`} />
            {liters > 0 && <ellipse cx="80" cy={waterY} rx="40" ry="4" fill={color} fillOpacity="0.22" />}
          </g>
          <path d="M40 28 L120 28 L114 168 Q111 178 98 178 L62 178 Q49 178 46 168 Z" fill="none" stroke="var(--line)" strokeWidth="2" />
          <ellipse cx="80" cy="28" rx="40" ry="7" fill="var(--surface-muted)" stroke="var(--line)" strokeWidth="2" />
          {[0,25,50,75,100].map((p) => {
            const y = tankBottom - (p/100)*tankH;
            return <g key={p}><line x1="121" y1={y} x2="127" y2={y} stroke="var(--ink-faint)" /><text x="130" y={y+3} fontSize="7" fill="var(--ink-faint)">{p}%</text></g>;
          })}
          <text x="80" y="106" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink)">{fmt(liters, liters >= 100 ? 0 : 1)}</text>
          <text x="80" y="120" textAnchor="middle" fontSize="9" fill="var(--ink-muted)">liters</text>
        </svg>
      </div>
      <div className="mt-2 text-center">
        <div className="text-sm font-semibold text-[var(--ink)]">{fmt(value, 4)} {unit.symbol}</div>
        <div className="text-[11px] text-[var(--ink-muted)]">{fmt(liters, 3)} L</div>
        <div className="text-[11px] text-[var(--ink-faint)]">{fmt(fillPct, 1)}% of {fmt(tankMax, 0)} L scale</div>
      </div>
    </div>
  );
}

export default function VolumeVisualizerTool() {
  const [aVal, setAVal] = useState("500");
  const [aUnitId, setAUnitId] = useState("volume.liter");
  const [bVal, setBVal] = useState("1");
  const [bUnitId, setBUnitId] = useState("volume.cubic-meter");

  const aUnit = UNITS.find((u) => u.id === aUnitId) ?? UNITS.find((u)=>u.id==="volume.liter")!;
  const bUnit = UNITS.find((u) => u.id === bUnitId) ?? UNITS.find((u)=>u.id==="volume.cubic-meter")!;
  const aL = n(aVal) * aUnit.liters;
  const bL = n(bVal) * bUnit.liters;
  const maxL = Math.max(aL, bL, 1);

  function swap() { setAVal(bVal); setAUnitId(bUnitId); setBVal(aVal); setBUnitId(aUnitId); }
  function syncB(nextAVal=aVal, nextAUnit=aUnitId, nextBUnit=bUnitId) {
    const au = UNITS.find((u)=>u.id===nextAUnit) ?? aUnit;
    const bu = UNITS.find((u)=>u.id===nextBUnit) ?? bUnit;
    const liters = n(nextAVal) * au.liters;
    setBVal(fmtInput(liters / (bu.liters || 1)));
  }

  const refs = useMemo(() => CONTAINERS.map((c) => ({ ...c, a: aL / c.liters, b: bL / c.liters })), [aL, bL]);
  const ratio = bL > 0 ? aL / bL : null;
  const meaning = useMemo(() => {
    if (ratio === null) return "Enter values to compare.";
    if (Math.abs(aL - bL) < 0.000001) return "Both volumes are the same.";
    const bigger = aL > bL ? "A" : "B";
    const r = aL > bL ? aL / bL : bL / aL;
    return `${bigger} is ${fmt(r, 2)}× larger.`;
  }, [aL, bL, ratio]);

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to="/tools" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Tools</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Visual comparison</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Volume / tank visualizer</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">Compare two volumes in a way you can picture: tank fill level and how many common containers they fill.</p>
      </header>

      <Card>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-end">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Volume A</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Value" value={aVal} onChange={(e)=>{ setAVal(e.target.value); syncB(e.target.value, aUnitId, bUnitId); }} inputMode="decimal" />
              <Select label="Unit" value={aUnitId} onChange={(e)=>{ setAUnitId(e.target.value); syncB(aVal, e.target.value, bUnitId); }}>
                {UNITS.map((u)=><option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>)}
              </Select>
            </div>
          </div>
          <div className="flex justify-center">
            <button type="button" onClick={swap} className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]">⇄ Swap</button>
          </div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Volume B</p>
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
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{meaning} (1 {aUnit.symbol} = {fmt(aUnit.liters / (bUnit.liters || 1), 6)} {bUnit.symbol})</p>
          <p className="mt-1 text-xs text-[var(--ink-faint)]">Exact: {fmt(aL, 4)} L vs {fmt(bL, 4)} L.</p>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Tank fill comparison</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Both tanks use the same scale (the larger value). Fill level shows real volume.</p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Tank label="A" value={n(aVal)} unit={aUnit} liters={aL} maxLiters={maxL} color="var(--brand)" />
            <Tank label="B" value={n(bVal)} unit={bUnit} liters={bL} maxLiters={maxL} color="var(--accent)" />
          </div>
          <div className="mt-5 space-y-3">
            {[{label:`A: ${fmt(n(aVal),4)} ${aUnit.symbol}`, liters:aL, color:"var(--brand)"},{label:`B: ${fmt(n(bVal),4)} ${bUnit.symbol}`, liters:bL, color:"var(--accent)"}].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between gap-3 text-sm"><span className="font-medium text-[var(--ink)]">{row.label}</span><span className="text-[var(--ink-muted)]">{fmt(row.liters,2)} L</span></div>
                <div className="mt-1.5 h-3 rounded-full bg-[var(--surface-muted)]">
                  <div className="h-3 rounded-full" style={{ width: `${maxL > 0 ? (row.liters / maxL) * 100 : 0}%`, background: row.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">How many containers is that?</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Easy real-life comparison using common container sizes.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-[var(--ink-muted)]">
                <tr className="border-b border-[var(--line)]">
                  <th className="py-2 pr-3 font-semibold">Container</th>
                  <th className="py-2 pr-3 font-semibold">A fills</th>
                  <th className="py-2 font-semibold">B fills</th>
                </tr>
              </thead>
              <tbody>
                {refs.map((r) => (
                  <tr key={r.id} className="border-b border-[var(--line-soft)]">
                    <td className="py-2 pr-3"><div className="font-medium text-[var(--ink)]">{r.name}</div><div className="text-xs text-[var(--ink-faint)]">{r.hint} · {fmt(r.liters)} L</div></td>
                    <td className="py-2 pr-3 text-[var(--ink)]">{fmt(r.a, 2)}×</td>
                    <td className="py-2 text-[var(--ink)]">{fmt(r.b, 2)}×</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-3 text-xs text-[var(--ink-muted)]">
            <span className="font-medium text-[var(--ink)]">Accuracy:</span> Uses standard volume factors (1 m³ = 1000 L, 1 US gallon = 3.785411784 L). Container sizes are common approximations.
          </div>
        </Card>
      </div>
    </Container>
  );
}
