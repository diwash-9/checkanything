import { Link } from "react-router-dom";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <Container className="flex flex-col items-center gap-4 py-16 text-center">
      <div className="rounded-2xl bg-[var(--brand-soft)] px-4 py-2 text-sm font-semibold text-[var(--brand)]">404</div>
      <h1 className="text-3xl font-bold tracking-tight text-[var(--ink)]">Page not found</h1>
      <p className="max-w-md text-sm text-[var(--ink-muted)]">
        We couldn&apos;t find that converter. It may have moved, or the unit/category doesn&apos;t exist yet.
      </p>
      <Link to="/">
        <Button>Go to home</Button>
      </Link>
    </Container>
  );
}
