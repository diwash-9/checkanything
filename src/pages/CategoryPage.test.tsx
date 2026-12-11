import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import CategoryPage from "./CategoryPage";

describe("CategoryPage", () => {
  it("renders a static category converter", () => {
    render(
      <MemoryRouter initialEntries={["/length"]}>
        <Routes>
          <Route path=":categoryId" element={<CategoryPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: /length converter/i })).toBeInTheDocument();
    expect(screen.getByLabelText("From")).toBeInTheDocument();
    expect(screen.getByLabelText("To")).toBeInTheDocument();
  });

  it("shows not found for unknown category", () => {
    render(
      <MemoryRouter initialEntries={["/nope"]}>
        <Routes>
          <Route path=":categoryId" element={<CategoryPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: /not found/i })).toBeInTheDocument();
  });
});
