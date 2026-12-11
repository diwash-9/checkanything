import { Link, useParams } from "react-router-dom";
import Container from "@/components/layout/Container";
import { Converter } from "@/components/converter";
import Card from "@/components/ui/Card";
import { getCategory } from "@/domain/units/registry";
import { buildPairPath } from "@/features/converter/converterUrl";
import NotFoundPage from "./NotFoundPage";

export default function CategoryPage() {
  const { categoryId } = useParams();
  const category = categoryId ? getCategory(categoryId) : undefined;

  if (!category) {
    return <NotFoundPage />;
  }

  const from = category.units.find((u) => u.id === category.defaults?.from) ?? category.units[0];
  const examples = category.units.slice(0, 4).map((unit) => {
    const target = unit.id === from?.id ? (category.units[1] ?? unit) : from ?? unit;
    return {
      path: buildPairPath(category, unit, target),
      label: `${unit.symbol} → ${target.symbol}`,
    };
  });

  return (
    <Container className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <header>
          <Link to="/" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← All categories</Link>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Category</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">{category.name} converter</h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">
            Convert between {category.units.length} {category.name.toLowerCase()} units. Pick units, type a value, and see the result instantly.
            {category.id === "land" ? " Includes Nepal Terai and Hill land units." : ""}
            {category.dynamic === "currency" ? " Uses live exchange rates with cached fallback." : ""}
          </p>
        </header>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm">
          <div className="text-[var(--ink-muted)]">Units available</div>
          <div className="text-2xl font-bold text-[var(--ink)]">{category.units.length}</div>
        </div>
      </div>

      <Converter category={category} />

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[var(--ink)]">Common conversions</h2>
            <p className="text-sm text-[var(--ink-muted)]">Quick starting points.</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {examples.map((ex) => (
            <Link key={ex.path} to={ex.path} className="rounded-full border border-[var(--line)] bg-[var(--surface-muted)] px-3 py-1.5 text-sm font-medium text-[var(--ink)] hover:border-[color-mix(in_srgb,var(--brand)_28%,var(--line))] hover:bg-[var(--brand-soft)] hover:text-[var(--brand)]">
              {ex.label}
            </Link>
          ))}
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {category.units.slice(0, 9).map((unit) => (
            <div key={unit.id} className="rounded-xl bg-[var(--surface-muted)] px-3 py-2 text-sm">
              <span className="font-medium text-[var(--ink)]">{unit.name}</span>
              <span className="text-[var(--ink-muted)]"> ({unit.symbol})</span>
            </div>
          ))}
        </div>
        {category.units.length > 9 && (
          <p className="mt-3 text-xs text-[var(--ink-muted)]">+ {category.units.length - 9} more units available in the converter.</p>
        )}
      </Card>
    </Container>
  );
}
