import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Card from "@/components/ui/Card";

const visualizers = [
  { to: "/tools/land-visualizer", name: "Land size visualizer", desc: "Compare bigha, ropani, aana, kattha, dhur with real area visuals.", icon: "▣" },
  { to: "/tools/volume-visualizer", name: "Volume / tank visualizer", desc: "Compare liters and see tank fill and container counts.", icon: "◔" },
  { to: "/tools/currency-visualizer", name: "Currency visualizer", desc: "Compare currencies side by side with rate and cash-note visuals.", icon: "¤" },
  { to: "/tools/length-visualizer", name: "Length visualizer", desc: "Compare km, miles, meters, feet and see distance clearly.", icon: "↔" },
  { to: "/tools/weight-visualizer", name: "Weight visualizer", desc: "Compare kg, pounds, grams and everyday object weights.", icon: "⚖" },
  { to: "/tools/temperature-visualizer", name: "Temperature visualizer", desc: "Compare °C/°F/K on a real freezing-to-boiling scale.", icon: "°" },
  { to: "/tools/speed-visualizer", name: "Speed visualizer", desc: "Compare km/h, mph, knots and real-world speeds.", icon: "➤" },
  { to: "/tools/data-visualizer", name: "Data storage visualizer", desc: "Compare MB/GB/MiB/GiB with exact byte-based visuals.", icon: "▤" },
  { to: "/tools/time-visualizer", name: "Time visualizer", desc: "Compare hours, minutes, days and durations clearly.", icon: "⏱" },
];

const calculators = [
  { to: "/tools/discount", name: "Discount calculator", desc: "Find sale price and savings.", icon: "%" },
  { to: "/tools/tip-split", name: "Tip & bill split", desc: "Split a bill with tip per person.", icon: "÷" },
  { to: "/tools/price-per-unit", name: "Price per unit", desc: "Compare which product is cheaper.", icon: "⚖" },
];

export default function ToolsPage() {
  return (
    <Container className="flex flex-col gap-8">
      <header>
        <Link to="/" className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--brand)]">← Home</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Main tools</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--ink)]">Visualizers & calculators</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)]">Start with visual comparison tools to understand real size, volume, weight, distance, temperature, and money. Calculators are here for quick everyday math.</p>
      </header>

      <section>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-[var(--ink)]">Visual comparison tools</h2>
          <span className="text-xs text-[var(--ink-muted)]">Recommended</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visualizers.map((tool) => (
            <Link key={tool.to} to={tool.to} className="group block">
              <Card className="h-full border-[color-mix(in_srgb,var(--brand)_18%,var(--line))] transition-colors group-hover:border-[color-mix(in_srgb,var(--brand)_32%,var(--line))] group-hover:bg-[color-mix(in_srgb,var(--surface)_92%,var(--brand-soft))]">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-lg font-bold text-[var(--brand)]">
                  {tool.icon}
                </div>
                <p className="text-base font-semibold text-[var(--ink)] group-hover:text-[var(--brand)]">{tool.name}</p>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">{tool.desc}</p>
                <p className="mt-4 text-sm font-medium text-[var(--brand)]">Open visualizer →</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold text-[var(--ink)]">Quick calculators</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {calculators.map((tool) => (
            <Link key={tool.to} to={tool.to} className="group block">
              <Card className="h-full transition-colors group-hover:border-[color-mix(in_srgb,var(--brand)_28%,var(--line))]">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-lg font-bold text-[var(--ink-muted)]">
                  {tool.icon}
                </div>
                <p className="text-base font-semibold text-[var(--ink)] group-hover:text-[var(--brand)]">{tool.name}</p>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">{tool.desc}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  );
}
