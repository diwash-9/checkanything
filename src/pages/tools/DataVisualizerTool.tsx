import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { dataStorageCategory } from "@/domain/units/categories/dataStorage";
import type { LinearUnit } from "@/domain/units/types";

type DataUnit = { id: string; name: string; symbol: string; bytes: number; note?: string };
const UNITS: DataUnit[] = (dataStorageCategory.units as LinearUnit[]).map((u) => ({ id: u.id, name: u.name, symbol: u.symbol, bytes: u.factor, note: u.note }));

const REFS = [
  { id: "photo", name: "Phone photo", bytes: 3_000_000, hint: "~3 MB (approx.)" },
  { id: "song", name: "MP3 song", bytes: 5_000_000, hint: "~5 MB (approx.)" },
  { id: "hdmovie", name: "HD movie", bytes: 4_000_000_000, hint: "~4 GB (approx.)" },
  { id: "ssd", name: "256 GB SSD", bytes: 256_000_000_000, hint: "256 GB (decimal)" },
];

function n(v: string): number { const x = Number(v.replace(/,/g, "")); return Number.isFinite(x) && x >= 0 ? x : 0; }
function fmt(v: number, digits = 2) {
  if (!Number.isFinite(v)) return "—";
  const abs = Math.abs(v);
  if (abs === 0) return "0";
  if (abs >= 1e9 || (abs > 0 && abs < 0.01)) return v.toLocaleString(undefined, { maximumFractionDigits: 4 });
  return v.toLocaleString(undefined, { maximumFractionDigits: digits });
}
function fmtInput(v: number) { if (!Number.isFinite(v)) return ""; return String(Number(v.toPrecision(10))); }

export default function DataVisualizerTool() {
  const [aVal, setAVal] = useState("500");
  const [aUnitId, setAUnitId] = useState("data.megabyte");
  const [bVal, setBVal] = useState("1");
  const [bUnitId, setBUnitId] = useState("data.gigabyte");
  const aUnit = UNITS.find((u) => u.id === aUnitId) ?? UNITS[3];
  const bUnit = UNITS.find((u) => u.id === bUnitId) ?? UNITS[4];
  const aB = n(aVal) * aUnit.bytes;
  const bB = n(bVal) * bUnit.bytes;
  const max = Math.max(aB, bB, 1);
  const refs = useMemo(() => REFS.map((r) => ({ ...r, a: aB / r.bytes, b: bB / r.bytes })), [aB, bB]);

  function swap() { setAVal(bVal); setAUnitId(bUnitId); setBVal(aVal); setBUnitId(aUnitId); }
  function syncB(nextAVal=aVal, nextAUnit=aUnitId, nextBUnit=bUnitId) {
    const au = UNITS.find((u)=>u.id===nextAUnit) ?? aUnit;
    const bu = UNITS.find((u)=>u.id===nextBUnit) ?? bUnit;
    setBVal(fmtInput((n(nextAVal) * au.bytes) / (bu.bytes || 1)));
  }
  const meaning = Math.abs(aB - bB) < 0.000001 ? "Both sizes are the same." : `${aB > bB ? "A" : "B"} is ${fmt(aB > bB ? aB / bB : bB / aB, 3)}× larger.`;

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to="/tools" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Tools</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Visual comparison</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Data storage visualizer</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">Compare file/storage sizes clearly. Shows decimal (MB/GB) and binary (MiB/GiB) units accurately.</p>
      </header>

      <Card>
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-end">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Size A</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Value" value={aVal} onChange={(e)=>{ setAVal(e.target.value); syncB(e.target.value, aUnitId, bUnitId); }} inputMode="decimal" />
              <Select label="Unit" value={aUnitId} onChange={(e)=>{ setAUnitId(e.target.value); syncB(aVal, e.target.value, bUnitId); }}>
                {UNITS.map((u)=><option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>)}
              </Select>
            </div>
          </div>
          <div className="flex justify-center"><button type="button" onClick={swap} className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]">⇄ Swap</button></div>
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="mb-3 text-sm font-semibold text-[var(--ink)]">Size B</p>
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
          <p className="mt-1 text-sm text-[var(--ink-muted)]">{meaning} (1 {aUnit.symbol} = {fmt(aUnit.bytes / (bUnit.bytes || 1), 6)} {bUnit.symbol})</p>
          <p className="mt-1 text-xs text-[var(--ink-faint)]">Exact: {fmt(aB, 4)} bytes vs {fmt(bB, 4)} bytes.</p>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Visual size comparison</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Same scale by actual bytes. Also shows both decimal and binary meaning.</p>
          <div className="mt-5 space-y-4">
            {[{label:"A", value:n(aVal), unit:aUnit, bytes:aB, color:"var(--brand)"}, {label:"B", value:n(bVal), unit:bUnit, bytes:bB, color:"var(--accent)"}].map((row) => (
              <div key={row.label} className="rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-[var(--ink)]">{row.label}: {fmt(row.value,4)} {row.unit.symbol}</p>
                  <p className="text-xs text-[var(--ink-muted)]">{fmt(row.bytes, 2)} B</p>
                </div>
                <div className="mt-3 h-4 rounded-full bg-[var(--surface)] border border-[var(--line-soft)]">
                  <div className="h-full rounded-full" style={{ width: `${max>0 ? (row.bytes/max)*100 : 0}%`, background: row.color, minWidth: row.bytes > 0 ? 6 : 0 }} />
                </div>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-[var(--ink-muted)]">
                  <span className="rounded-md border border-[var(--line-soft)] bg-[var(--surface)] px-2 py-1">{fmt(row.bytes / 1_000_000, 4)} MB (decimal)</span>
                  <span className="rounded-md border border-[var(--line-soft)] bg-[var(--surface)] px-2 py-1">{fmt(row.bytes / 1_048_576, 4)} MiB (binary)</span>
                </div>
                {row.unit.note && <p className="mt-2 text-[11px] text-[var(--ink-faint)]">{row.unit.note}</p>}
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Real-world reference</h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Rough file-size comparisons (approximate).</p>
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
            <span className="font-medium text-[var(--ink)]">Accuracy:</span> Uses sourced unit factors. Decimal: 1 kB=1000 B, 1 MB=10^6 B. Binary: 1 KiB=1024 B, 1 MiB=1024^2 B.
          </div>
        </Card>
      </div>
    </Container>
  );
}
