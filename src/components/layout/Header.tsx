import { Link, NavLink } from "react-router-dom";
import { SITE } from "@/config/site";
import { listCategories } from "@/domain/units/registry";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Container from "./Container";

export default function Header() {
  const categories = listCategories();
  const primary = categories.slice(0, 5);
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-[var(--brand-soft)] text-[var(--brand-ink)] ring-1 ring-[color-mix(in_srgb,var(--brand)_20%,var(--line))]"
        : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)]/80 bg-[color-mix(in_srgb,var(--bg)_84%,transparent)] backdrop-blur-xl">
      <Container className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand)] text-sm font-semibold text-[var(--brand-foreground)] transition-colors group-hover:bg-[var(--brand-hover)]">
              ⇄
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[17px] font-bold tracking-tight text-[var(--ink)]">
                Check<span className="text-[var(--brand)]">Anything</span>
              </span>
              <span className="mt-1 hidden text-[11px] font-medium tracking-wide text-[var(--ink-muted)] sm:block">
                everyday conversions
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-2 sm:hidden">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <nav aria-label="Primary" className="flex flex-1 flex-wrap items-center gap-1.5">
            <NavLink to="/tools" className={navClass}>
              Visualizers
            </NavLink>
            {primary.map((category) => (
              <NavLink key={category.id} to={`/${category.id}`} className={navClass}>
                {category.name}
              </NavLink>
            ))}
          </nav>
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
        </div>
      </Container>
      <span className="sr-only">{SITE.tagline}</span>
    </header>
  );
}
