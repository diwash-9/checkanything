import { Link, useParams, useSearchParams } from "react-router-dom";
import Container from "@/components/layout/Container";
import { Converter } from "@/components/converter";
import Card from "@/components/ui/Card";
import { getCategory, getUnitSlug } from "@/domain/units/registry";
import { parsePairSlug, parseValueParam } from "@/features/converter/converterUrl";
import NotFoundPage from "./NotFoundPage";

export default function PairPage() {
  const { categoryId, pairSlug } = useParams();
  const [searchParams] = useSearchParams();

  const category = categoryId ? getCategory(categoryId) : undefined;
  const pair = pairSlug ? parsePairSlug(pairSlug) : null;

  if (!category || !pair) {
    return <NotFoundPage />;
  }

  const knownFrom = category.units.find((unit) => getUnitSlug(unit) === pair.from);
  const knownTo = category.units.find((unit) => getUnitSlug(unit) === pair.to);
  const fromLabel = knownFrom?.name ?? pair.from.toUpperCase();
  const toLabel = knownTo?.name ?? pair.to.toUpperCase();
  const initialValue = parseValueParam(searchParams.get("value"));

  return (
    <Container className="flex flex-col gap-6">
      <header>
        <Link to={`/${category.id}`} className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">
          ← {category.name}
        </Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Conversion</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">
          {fromLabel} to {toLabel}
        </h1>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">
          Convert {fromLabel} ({knownFrom?.symbol ?? pair.from}) to {toLabel} ({knownTo?.symbol ?? pair.to}) instantly.
        </p>
      </header>

      <Converter
        category={category}
        initialFromSlug={pair.from}
        initialToSlug={pair.to}
        initialValue={initialValue}
      />

      <Card className="bg-[var(--surface-muted)]">
        <p className="text-sm text-[var(--ink-muted)]">
          <span className="font-medium text-[var(--ink)]">Tip:</span> change the number, swap units, or use “Show all units” to compare against every {category.name.toLowerCase()} unit.
        </p>
      </Card>
    </Container>
  );
}
