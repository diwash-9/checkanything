import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

function n(v: string): number {
  const x = Number(v.replace(/,/g, ""));
  return Number.isFinite(x) ? x : 0;
}

export default function TipSplitTool() {
  const [bill, setBill] = useState("2000");
  const [tip, setTip] = useState("10");
  const [people, setPeople] = useState("2");

  const r = useMemo(() => {
    const b = n(bill);
    const t = b * (n(tip) / 100);
    const total = b + t;
    const p = Math.max(1, Math.floor(n(people) || 1));
    return { tip: t, total, perPerson: total / p, people: p };
  }, [bill, tip, people]);

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to="/tools" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Tools</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Calculator</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Tip &amp; bill split</h1>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">Calculate tip and split the total per person.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Inputs</h2>
          <div className="mt-4 grid gap-4">
            <Input label="Bill amount" value={bill} onChange={(e) => setBill(e.target.value)} inputMode="decimal" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Tip (%)" value={tip} onChange={(e) => setTip(e.target.value)} inputMode="decimal" />
              <Input label="People" value={people} onChange={(e) => setPeople(e.target.value)} inputMode="numeric" />
            </div>
          </div>
        </Card>

        <div className="grid gap-4">
          <Card className="border-[color-mix(in_srgb,var(--brand)_28%,var(--line))] bg-[var(--brand-soft)]">
            <p className="text-sm font-medium text-[var(--ink-muted)]">Per person</p>
            <p className="mt-2 text-4xl font-bold tracking-tight text-[var(--ink)]">{r.perPerson.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">Split between {r.people} {r.people === 1 ? "person" : "people"}</p>
          </Card>
          <Card>
            <div className="grid gap-3 text-sm">
              <div className="flex justify-between"><span className="text-[var(--ink-muted)]">Tip</span><span className="font-semibold text-[var(--ink)]">{r.tip.toFixed(2)}</span></div>
              <div className="flex justify-between border-t border-[var(--line-soft)] pt-3"><span className="text-[var(--ink-muted)]">Total</span><span className="font-semibold text-[var(--ink)]">{r.total.toFixed(2)}</span></div>
            </div>
          </Card>
        </div>
      </div>
    </Container>
  );
}
