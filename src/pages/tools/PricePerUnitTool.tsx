import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

function n(v: string): number { const x = Number(v.replace(/,/g, "")); return Number.isFinite(x) ? x : 0; }

function Row({ title, price, qty, setPrice, setQty, highlight }: { title: string; price: string; qty: string; setPrice: (v: string) => void; setQty: (v: string) => void; highlight: boolean; }) {
  const per = useMemo(() => {
    const q = n(qty);
    return q > 0 ? n(price) / q : 0;
  }, [price, qty]);
  return (
    <Card className={highlight ? "border-[color-mix(in_srgb,var(--success)_28%,var(--line))] bg-[var(--success-soft)]" : ""}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-[var(--ink)]">{title}</h2>
        {highlight && <span className="rounded-full bg-[color-mix(in_srgb,var(--success)_14%,var(--surface))] px-2 py-0.5 text-xs font-semibold text-[var(--success)]">Better deal</span>}
      </div>
      <div className="mt-4 grid gap-4">
        <Input label="Price" value={price} onChange={(e) => setPrice(e.target.value)} inputMode="decimal" />
        <Input label="Quantity" value={qty} onChange={(e) => setQty(e.target.value)} inputMode="decimal" hint="e.g. kg, L, pieces" />
      </div>
      <div className="mt-4 rounded-xl bg-[color-mix(in_srgb,var(--surface)_82%,transparent)] px-3 py-3">
        <p className="text-xs font-medium text-[var(--ink-muted)]">Price per unit</p>
        <p className="mt-1 text-2xl font-bold text-[var(--ink)]">{per ? per.toFixed(4) : "—"}</p>
      </div>
    </Card>
  );
}

export default function PricePerUnitTool() {
  const [p1, setP1] = useState("250"); const [q1, setQ1] = useState("1");
  const [p2, setP2] = useState("450"); const [q2, setQ2] = useState("2");
  const per1 = n(q1) > 0 ? n(p1) / n(q1) : 0;
  const per2 = n(q2) > 0 ? n(p2) / n(q2) : 0;
  const better = per1 && per2 ? (per1 < per2 ? "A" : per2 < per1 ? "B" : "tie") : null;
  const message = better === "A" ? "Item A is cheaper per unit." : better === "B" ? "Item B is cheaper per unit." : better === "tie" ? "Both cost the same per unit." : "Enter price and quantity for both items to compare.";

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to="/tools" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Tools</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Calculator</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Price per unit</h1>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">Compare two products and see which one is the better deal.</p>
      </header>
      <div className="grid gap-4 lg:grid-cols-2">
        <Row title="Item A" price={p1} qty={q1} setPrice={setP1} setQty={setQ1} highlight={better === "A"} />
        <Row title="Item B" price={p2} qty={q2} setPrice={setP2} setQty={setQ2} highlight={better === "B"} />
      </div>
      <Card className={better && better !== "tie" ? "border-[color-mix(in_srgb,var(--success)_28%,var(--line))] bg-[var(--success-soft)]" : ""}>
        <p className="text-sm font-medium text-[var(--ink)]">{message}</p>
      </Card>
    </Container>
  );
}
