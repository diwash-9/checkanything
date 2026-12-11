import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { convert } from "@/domain/convert";
import { temperatureCategory } from "@/domain/units/categories/temperature";

const UNITS = temperatureCategory.units;

const REFS = [
  { id: "freeze", name: "Water freezes", c: 0, hint: "sea level" },
  { id: "room", name: "Room temperature", c: 20, hint: "comfortable room (approx.)" },
  { id: "body", name: "Human body", c: 37, hint: "normal body temp (approx.)" },
  { id: "boil", name: "Water boils", c: 100, hint: "sea level" },
];

function n(v: string): number { const x = Number(v.replace(/,/g, "")); return Number.isFinite(x) ? x : 0; }
function fmt(v: number, digits = 2) {
  if (!Number.isFinite(v)) return "—";
  const abs = Math.abs(v);
  if (abs === 0) return "0";
  if (abs >= 1e5 || (abs > 0 && abs < 0.01)) return v.toLocaleString(undefined, { maximumFractionDigits: 4 });
  return v.toLocaleString(undefined, { maximumFractionDigits: digits });
}
function fmtInput(v: number) { if (!Number.isFinite(v)) return ""; return String(Number(v.toPrecision(10))); }

export default function TemperatureVisualizerTool() {
  const [aVal, setAVal] = useState("30");
  const [aUnitId, setAUnitId] = useState("temperature.celsius");
  const [bVal, setBVal] = useState("70");
  const [bUnitId, setBUnitId] = useState("temperature.fahrenheit");

  const aUnit = UNITS.find((u) => u.id === aUnitId) ?? UNITS[1];
  const bUnit = UNITS.find((u) => u.id === bUnitId) ?? UNITS[2];
  const aN = n(aVal);
  const bN = n(bVal);
  const aInC = convert(aN, aUnit, UNITS.find((u) => u.id === "temperature.celsius")!, { factors: new Map() });
  const bInC = convert(bN, bUnit, UNITS.find((u) => u.id === "temperature.celsius")!, { factors: new Map() });
  const aInK = convert(aN, aUnit, UNITS.find((u) => u.id === "temperature.kelvin")!, { factors: new Map() });
  const bInK = convert(bN, bUnit, UNITS.find((u) => u.id === "temperature.kelvin")!, { factors: new Map() });

  function swap() { setAVal(bVal); setAUnitId(bUnitId); setBVal(aVal); setBUnitId(aUnitId); }
  function syncB(nextAVal=aVal, nextAUnit=aUnitId, nextBUnit=bUnitId) {
    const au = UNITS.find((u)=>u.id===nextAUnit) ?? aUnit;
    const bu = UNITS.find((u)=>u.id===nextBUnit) ?? bUnit;
    const v = convert(n(nextAVal), au, bu, { factors: new Map() });
    setBVal(fmtInput(v));
  }

  // scale for thermometer: include refs and values with padding
  const minC = Math.min(-50, aInC, bInC, ...REFS.map((r) => r.c)) - 10;
  const maxC = Math.max(120, aInC, bInC, ...REFS.map((r) => r.c)) + 10;
  const range = maxC - minC || 1;
  const pos = (c: number) => ((c - minC) / range) * 100;

  const markerRows = useMemo(() => REFS.map((r) => {
    const aRef = convert(r.c, UNITS.find((u)=>u.id==="temperature.celsius")!, aUnit, { factors: new Map() });
    const bRef = convert(r.c, UNITS.find((u)=>u.id==="temperature.celsius")!, bUnit, { factors: new Map() });
    return { ...r, aRef, bRef };
  }), [aUnit, bUnit]);

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to="/tools" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Tools</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Visual comparison</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Temperature visualizer</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">Compare two temperatures and understand where they sit on a real scale (freezing, room, body, boiling).</p>
      </header>

      <Card>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-end">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Temperature A</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Value" value={aVal} onChange={(e)=>{ setAVal(e.target.value); syncB(e.target.value, aUnitId, bUnitId); }} inputMode="decimal" />
              <Select label="Unit" value={aUnitId} onChange={(e)=>{ setAUnitId(e.target.value); syncB(aVal, e.target.value, bUnitId); }}>
                {UNITS.map((u)=><option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>)}
              </Select>
            </div>
          </div>
          <div className="flex justify-center"><button type="button" onClick={swap} className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]">⇄ Swap</button></div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Temperature B</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Value" value={bVal} onChange={(e)=>setBVal(e.target.value)} inputMode="decimal" />
              <Select label="Unit" value={bUnitId} onChange={(e)=>{ setBUnitId(e.target.value); syncB(aVal, aUnitId, e.target.value); }}>
                {UNITS.map((u)=><option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>)}
              </Select>
            </div>
          </div>
        </div>
        <div className="mt-5 rounded-xl border border-[color-mix(in_srgb,var(--brand)_20%,var(--line))] bg-[var(--brand-soft)] px-4 py-4">
          <p className="text-lg font-semibold text-[var(--ink)]">{fmt(aN, 4)} {aUnit.symbol} vs {fmt(bN, 4)} {bUnit.symbol}</p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            {Math.abs(aInK - bInK) < 0.000001 ? "Same temperature." : `${aInC > bInC ? "A" : "B"} is warmer by ${fmt(Math.abs(aInC - bInC), 4)}°C (${fmt(Math.abs(aInC - bInC) * 9/5, 4)}°F).`}
            {" "}(A = {fmt(convert(aN, aUnit, bUnit, { factors: new Map() }), 4)} {bUnit.symbol})
          </p>
          <p className="mt-1 text-xs text-[var(--ink-faint)]">Exact: {fmt(aInC, 4)}°C / {fmt(aInK, 4)} K vs {fmt(bInC, 4)}°C / {fmt(bInK, 4)} K.</p>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Temperature scale</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Both values placed on the same real scale. Reference points help you feel the temperature.</p>
          <div className="mt-5 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <div className="relative h-80 w-full overflow-hidden">
              <div className="absolute bottom-4 left-10 top-4 w-2 rounded-full bg-[color-mix(in_srgb,var(--line)_70%,var(--surface))]" />
              {REFS.map((r) => (
                <div key={r.id} className="absolute left-10 right-28" style={{ bottom: `calc(${pos(r.c)}% - 0px)` }}>
                  <div className="h-px w-full bg-[var(--line)]" />
                </div>
              ))}
              {REFS.map((r) => (
                <div key={r.id+"label"} className="absolute right-0 text-right" style={{ bottom: `calc(${pos(r.c)}% - 8px)` }}>
                  <div className="text-[11px] text-[var(--ink-muted)]">{r.name}</div>
                  <div className="text-[10px] text-[var(--ink-faint)]">{r.c}°C</div>
                </div>
              ))}
              {/* A marker */}
              <div className="absolute left-0 flex items-center" style={{ bottom: `calc(${pos(aInC)}% - 10px)` }}>
                <div className="rounded-md px-2 py-1 text-[11px] font-bold text-[var(--brand-foreground)]" style={{ background: "var(--brand)" }}>A</div>
                <div className="h-0.5 w-5" style={{ background: "var(--brand)" }} />
                <div className="ml-1 rounded-md border border-[color-mix(in_srgb,var(--brand)_25%,var(--line))] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink)] whitespace-nowrap shadow-sm">
                  {fmt(aN,2)} {aUnit.symbol} <span className="font-normal text-[var(--ink-muted)]">({fmt(aInC,1)}°C)</span>
                </div>
              </div>
              {/* B marker */}
              <div className="absolute left-0 flex items-center" style={{ bottom: `calc(${pos(bInC)}% - 10px)` }}>
                <div className="rounded-md px-2 py-1 text-[11px] font-bold text-white" style={{ background: "var(--accent)" }}>B</div>
                <div className="h-0.5 w-5" style={{ background: "var(--accent)" }} />
                <div className="ml-1 rounded-md border border-[color-mix(in_srgb,var(--accent)_25%,var(--line))] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink)] whitespace-nowrap shadow-sm">
                  {fmt(bN,2)} {bUnit.symbol} <span className="font-normal text-[var(--ink-muted)]">({fmt(bInC,1)}°C)</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Real-world meaning</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Where your values sit compared to common reference points.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-[var(--ink-muted)]"><tr className="border-b border-[var(--line)]"><th className="py-2 pr-3 font-semibold">Reference</th><th className="py-2 pr-3 font-semibold">Value</th><th className="py-2 font-semibold">Your A / B</th></tr></thead>
              <tbody>
                {markerRows.map((r) => (
                  <tr key={r.id} className="border-b border-[var(--line-soft)]">
                    <td className="py-2 pr-3"><div className="font-medium text-[var(--ink)]">{r.name}</div><div className="text-xs text-[var(--ink-faint)]">{r.hint}</div></td>
                    <td className="py-2 pr-3 text-[var(--ink-muted)]">{fmt(r.aRef,2)} {aUnit.symbol}</td>
                    <td className="py-2 text-[var(--ink)]">{aInC >= r.c ? "A above/equal" : "A below"} · {bInC >= r.c ? "B above/equal" : "B below"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-3 text-xs text-[var(--ink-muted)]">
            <span className="font-medium text-[var(--ink)]">Accuracy:</span> Uses exact formulas (°C = K − 273.15, °F = K × 9/5 − 459.67). Reference points are standard/approximate where noted.
          </div>
        </Card>
      </div>
    </Container>
  );
}
