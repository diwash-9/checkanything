import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(900px_420px_at_15%_-5%,color-mix(in_srgb,var(--brand)_14%,transparent),transparent_62%),radial-gradient(700px_340px_at_85%_0%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_62%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--bg-accent)_70%,transparent)_0%,transparent_35%)]" />
      </div>
      <Header />
      <main className="flex-1 pb-12 pt-6 sm:pt-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
