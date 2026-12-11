import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { buildPairPath } from "@/features/converter/converterUrl";
import { getUnitSlug, listCategories, searchUnits } from "@/domain/units/registry";
import type { Category, Unit } from "@/domain/units/types";

function defaultTarget(category: Category, unit: Unit): Unit {
  const defaultId = category.defaults?.to;
  const preferred =
    (defaultId && category.units.find((candidate) => candidate.id === defaultId)) ||
    category.units.find((candidate) => candidate.id !== unit.id) ||
    unit;
  if (preferred.id === unit.id) {
    return category.units.find((candidate) => candidate.id !== unit.id) ?? unit;
  }
  return preferred;
}

export default function UnitSearch() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchUnits(query, 8), [query]);
  const open = query.trim().length > 0;

  return (
    <div className="relative mx-auto w-full">
      <label htmlFor="unit-search" className="sr-only">Search units</label>
      <div className="flex items-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 transition-colors focus-within:border-[var(--brand)] focus-within:ring-2 focus-within:ring-[var(--ring)]">
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="mr-3 h-5 w-5 text-[var(--ink-faint)]">
          <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z" clipRule="evenodd" />
        </svg>
        <input
          id="unit-search"
          aria-label="Search units"
          placeholder="Search a unit or currency… (km, bigha, USD, celsius)"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full bg-transparent py-3.5 text-base text-[var(--ink)] outline-none placeholder:text-[var(--ink-faint)]"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} className="ml-2 rounded-md px-2 py-1 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]">
            Clear
          </button>
        )}
      </div>

      {open && (
        <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-[var(--ink-muted)]">No units found. Try “meter”, “NPR”, or “bigha”.</p>
          ) : (
            <ul className="divide-y divide-[var(--line-soft)]">
              {results.map(({ category, unit }) => {
                const target = defaultTarget(category, unit);
                const href = buildPairPath(category, unit, target);
                return (
                  <li key={unit.id}>
                    <Link
                      to={href}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-sm hover:bg-[var(--surface-muted)]"
                      onClick={() => setQuery("")}
                    >
                      <span className="min-w-0">
                        <span className="font-medium text-[var(--ink)]">{unit.name}</span>{" "}
                        <span className="text-[var(--ink-muted)]">({unit.symbol})</span>
                        <span className="sr-only"> {getUnitSlug(unit)}</span>
                      </span>
                      <span className="shrink-0 rounded-full bg-[var(--surface-muted)] px-2 py-0.5 text-xs font-medium text-[var(--ink-muted)]">
                        {category.name}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="border-t border-[var(--line-soft)] bg-[var(--surface-muted)] px-4 py-2 text-xs text-[var(--ink-muted)]">
            {listCategories().length} categories · press a result to open its converter
          </div>
        </div>
      )}
    </div>
  );
}
