import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import { Converter } from "@/components/converter";
import UnitSearch from "@/components/search/UnitSearch";
import Card from "@/components/ui/Card";
import { listCategories } from "@/domain/units/registry";
import { useFavorites } from "@/features/converter/useFavorites";
import { useRecentConversions } from "@/features/converter/useRecentConversions";

export default function HomePage() {
  const categories = listCategories();
  const featured = categories.find((c) => c.id === "currency") ?? categories[0];
  const { favorites } = useFavorites();
  const { recent } = useRecentConversions();
  const popular = [
    { to: "/tools/land-visualizer", label: "Land visualizer", note: "Bigha / Ropani" },
    { to: "/tools/volume-visualizer", label: "Tank visualizer", note: "Liters" },
    { to: "/tools/currency-visualizer", label: "Currency visualizer", note: "Live rates" },
    { to: "/tools/temperature-visualizer", label: "Temp visualizer", note: "°C / °F" },
  ];

  return (
    <Container className="flex flex-col gap-8">
      <section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
        <p className="inline-flex items-center rounded-full border border-[color-mix(in_srgb,var(--brand)_24%,var(--line))] bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand)]">
          Visual tools for real-life conversions
        </p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
              Understand conversions, <span className="text-[var(--brand)]">not just numbers.</span>
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[var(--ink-muted)]">
              Compare land, volume, and currency with visual tools built for everyday decisions in Nepal and beyond. Accurate factors, clear visuals.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/tools/land-visualizer" className="inline-flex items-center rounded-xl bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-[var(--brand-foreground)] hover:bg-[var(--brand-hover)]">Open land visualizer</Link>
              <Link to="/tools" className="inline-flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)]">All tools</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">Quick jump</p>
            <div className="mt-3">
              <UnitSearch />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {popular.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--ink)] transition-colors hover:border-[color-mix(in_srgb,var(--brand)_28%,var(--line))] hover:bg-[var(--surface-muted)] hover:text-[var(--brand)]"
                >
                  <span className="font-medium">{item.label}</span>
                  <span className="ml-1 text-[var(--ink-faint)]">· {item.note}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="visualizers">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Main feature</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink)]">Visual comparison tools</h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">See the difference, don’t guess it. Built to be accurate and easy to understand.</p>
          </div>
          <Link to="/tools" className="text-sm font-semibold text-[var(--brand)] hover:underline">See all →</Link>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            { to: "/tools/land-visualizer", name: "Land size visualizer", desc: "Compare bigha, ropani, aana, kattha and see real area difference.", icon: "▣", points: ["Sourced Nepal land factors", "Scaled plot comparison", "Real-life references"] },
            { to: "/tools/volume-visualizer", name: "Tank / volume visualizer", desc: "Compare liters and see how full a tank or container would be.", icon: "◔", points: ["Same-scale tank fill", "Container counts", "Common volume units"] },
            { to: "/tools/currency-visualizer", name: "Currency visualizer", desc: "Compare money across currencies with clear visual breakdowns.", icon: "¤", points: ["Live/cached rates", "Side-by-side comparison", "Cash note model"] },
            { to: "/tools/length-visualizer", name: "Length visualizer", desc: "Compare km, miles, meters and feet with clear distance bars.", icon: "↔", points: ["Sourced SI/NIST factors", "Same-scale bars", "Real-life references"] },
            { to: "/tools/weight-visualizer", name: "Weight visualizer", desc: "Compare kg, lb, grams and understand everyday weight.", icon: "⚖", points: ["Sourced SI/NIST factors", "Side-by-side weight", "Everyday object refs"] },
            { to: "/tools/temperature-visualizer", name: "Temperature visualizer", desc: "See where °C/°F/K values sit on a real temperature scale.", icon: "°", points: ["Exact formulas", "Freezing/boiling markers", "A/B comparison"] },
            { to: "/tools/speed-visualizer", name: "Speed visualizer", desc: "Compare km/h, mph and knots with real-world speed references.", icon: "➤", points: ["Sourced SI/NIST factors", "Same-scale comparison", "Walking/car/jet refs"] },
            { to: "/tools/data-visualizer", name: "Data storage visualizer", desc: "Compare MB/GB vs MiB/GiB with exact byte-based visuals.", icon: "▤", points: ["Decimal vs binary clear", "Byte-exact comparison", "File-size references"] },
            { to: "/tools/time-visualizer", name: "Time visualizer", desc: "Compare hours, minutes, days and see duration differences.", icon: "⏱", points: ["Exact second-based math", "Clear duration bars", "Common time references"] },
          ].map((tool) => (
            <Link key={tool.to} to={tool.to} className="block group">
              <Card className="h-full transition-colors duration-150 group-hover:border-[color-mix(in_srgb,var(--brand)_28%,var(--line))] group-hover:bg-[color-mix(in_srgb,var(--surface)_92%,var(--brand-soft))]">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--brand-soft)] text-base font-bold text-[var(--brand)]">{tool.icon}</div>
                <p className="text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--brand)]">{tool.name}</p>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">{tool.desc}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-[var(--ink-muted)]">
                  {tool.points.map((point) => <li key={point} className="flex gap-2"><span className="text-[var(--brand)]">•</span><span>{point}</span></li>)}
                </ul>
                <p className="mt-4 text-sm font-medium text-[var(--brand)]">Open visualizer →</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {featured && (
        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Quick converter</p>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-[var(--ink)]">Convert by number</h2>
              </div>
              <span className="text-xs text-[var(--ink-muted)]">Live currency rates</span>
            </div>
            <Converter category={featured} />
          </div>
          <div className="flex flex-col gap-4">
            <Card>
              <h2 className="text-base font-semibold text-[var(--ink)]">Why this is useful</h2>
              <ul className="mt-3 space-y-3 text-sm text-[var(--ink-muted)]">
                <li className="flex gap-3"><span className="mt-0.5 text-[var(--brand)]">✓</span><span><span className="font-medium text-[var(--ink)]">Visual first</span> — understand size/volume/money at a glance.</span></li>
                <li className="flex gap-3"><span className="mt-0.5 text-[var(--brand)]">✓</span><span><span className="font-medium text-[var(--ink)]">Nepal land units</span> — bigha, kattha, dhur, ropani, aana, paisa, daam.</span></li>
                <li className="flex gap-3"><span className="mt-0.5 text-[var(--brand)]">✓</span><span><span className="font-medium text-[var(--ink)]">Accurate factors</span> — sourced unit definitions and formula-based conversion.</span></li>
              </ul>
            </Card>
            <Card className="bg-[var(--surface-muted)]">
              <p className="text-sm font-semibold text-[var(--brand)]">Good to know</p>
              <p className="mt-2 text-sm text-[var(--ink-muted)]">Land visuals show area proportionally (bigger area = bigger shape). Currency rates are live when available and cached as fallback.</p>
            </Card>
          </div>
        </section>
      )}

      {(favorites.length > 0 || recent.length > 0) && (
        <section className="grid gap-4 sm:grid-cols-2">
          {favorites.length > 0 && (
            <Card>
              <h2 className="mb-3 text-base font-semibold text-[var(--ink)]">Saved pairs</h2>
              <ul className="space-y-2 text-sm">
                {favorites.slice(0, 6).map((fav) => (
                  <li key={fav.path}>
                    <Link to={fav.path} className="group flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-[var(--surface-muted)]">
                      <span className="font-medium text-[var(--ink)] group-hover:text-[var(--brand)]">{fav.label}</span>
                      <span className="text-xs text-[var(--ink-faint)]">{fav.categoryName}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          )}
          {recent.length > 0 && (
            <Card>
              <h2 className="mb-3 text-base font-semibold text-[var(--ink)]">Recent conversions</h2>
              <ul className="space-y-2 text-sm">
                {recent.slice(0, 6).map((item) => (
                  <li key={`${item.path}-${item.at}`}>
                    <Link to={item.path} className="block rounded-lg px-2 py-1.5 font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)] hover:text-[var(--brand)]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </section>
      )}

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[var(--ink)]">All converter categories</h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">Need a quick number conversion? Pick a category.</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.id} to={`/${category.id}`} className="group block">
              <Card className="h-full p-4 transition-colors duration-150 group-hover:border-[color-mix(in_srgb,var(--brand)_28%,var(--line))]">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--brand)]">{category.name}</p>
                  <span className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">{category.units.length}</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold tracking-tight text-[var(--ink)]">Quick calculators</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { to: "/tools/discount", name: "Discount calculator", desc: "Find sale price and savings." },
            { to: "/tools/tip-split", name: "Tip & bill split", desc: "Split a bill fairly per person." },
            { to: "/tools/price-per-unit", name: "Price per unit", desc: "Compare which pack is cheaper." },
          ].map((tool) => (
            <Link key={tool.to} to={tool.to} className="block group">
              <Card className="h-full transition-colors duration-150 group-hover:border-[color-mix(in_srgb,var(--brand)_28%,var(--line))]">
                <p className="font-semibold text-[var(--ink)] group-hover:text-[var(--brand)]">{tool.name}</p>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">{tool.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  );
}
