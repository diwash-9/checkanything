import { Link } from "react-router-dom";
import { SITE } from "@/config/site";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_45%,transparent)]">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[var(--ink)]">{SITE.name}</p>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Accurate conversions for daily life, work, and Nepal land units.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--ink-muted)]">
          <Link to="/land" className="hover:text-[var(--brand)]">Nepal land</Link>
          <Link to="/currency" className="hover:text-[var(--brand)]">Currency</Link>
          <Link to="/tools" className="hover:text-[var(--brand)]">Tools</Link>
          <span className="text-[var(--ink-faint)]">© {new Date().getFullYear()} {SITE.author}</span>
        </div>
      </Container>
    </footer>
  );
}
