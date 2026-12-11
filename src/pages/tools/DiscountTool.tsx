import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

function n(v: string): number {
  const x = Number(v.replace(/,/g, ""));
  return Number.isFinite(x) ? x : 0;
}

export default function DiscountTool() {
  const [price, setPrice] = useState("1000");
  const [discount, setDiscount] = useState("10");
  const [extra, setExtra] = useState("0");

  const r = useMemo(() => {
    const p = n(price);
    const d = n(discount);
    const e = n(extra);
    const afterFirst = p * (1 - d / 100);
    const finalPrice = afterFirst * (1 - e / 100);
    const saved = p - finalPrice;
    return { finalPrice, saved, percent: p > 0 ? (saved / p) * 100 : 0 };
  }, [price, discount, extra]);

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to="/tools" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Tools</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Calculator</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Discount calculator</h1>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">See the final price and how much you save.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Card>
          <h2 className="text-base font-semibold text-[var(--ink)]">Inputs</h2>
          <div className="mt-4 grid gap-4">
            <Input label="Original price" value={price} onChange={(e) => setPrice(e.target.value)} inputMode="decimal" placeholder="1000" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Discount (%)" value={discount} onChange={(e) => setDiscount(e.target.value)} inputMode="decimal" placeholder="10" />
              <Input label="Extra discount (%)" value={extra} onChange={(e) => setExtra(e.target.value)} inputMode="decimal" placeholder="0" hint="Optional (e.g. coupon)" />
            </div>
          </div>
        </Card>

        <Card className="border-[color-mix(in_srgb,var(--brand)_28%,var(--line))] bg-[var(--brand-soft)]">
          <p className="text-sm font-medium text-[var(--ink-muted)]">You pay</p>
          <p className="mt-2 text-4xl font-bold tracking-tight text-[var(--ink)]">{r.finalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          <div className="mt-6 grid gap-3 border-t border-[color-mix(in_srgb,var(--brand)_18%,var(--line))] pt-4 text-sm">
            <div className="flex items-center justify-between"><span className="text-[var(--ink-muted)]">You save</span><span className="font-semibold text-[var(--success)]">{r.saved.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></div>
            <div className="flex items-center justify-between"><span className="text-[var(--ink-muted)]">Total off</span><span className="font-semibold text-[var(--ink)]">{r.percent.toFixed(2)}%</span></div>
          </div>
        </Card>
      </div>
    </Container>
  );
}
