import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import HomePage from "./HomePage";

describe("HomePage", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: true,
        status: 200,
        json: async () => ({
          base: "USD",
          date: "2026-10-16",
          source: "test-provider",
          rates: { USD: 1, NPR: 133.45, EUR: 0.92 },
        }),
      })),
    );
  });

  it("renders visualizer-first home with search and categories", async () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: /understand conversions,?\s*not just numbers/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /open land visualizer/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /visual comparison tools/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/search units/i)).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /currency/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /length/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /temperature/i }).length).toBeGreaterThan(0);
  });
});
