import { describe, expect, it } from "vitest";
import { getCategory, listCategories, searchUnits } from "./registry";

describe("registry", () => {
  it("lists expected categories including Nepal-first land", () => {
    const ids = listCategories().map((category) => category.id);
    expect(ids).toContain("currency");
    expect(ids).toContain("land");
    expect(ids).toContain("length");
    expect(ids).toContain("mass");
    expect(ids).toContain("volume");
    expect(ids).toContain("temperature");
    expect(ids).toContain("area");
    expect(ids).toContain("time");
    expect(ids).toContain("data");
    expect(ids).toContain("speed");
    expect(ids).toContain("energy");
    expect(ids).toContain("power");
    expect(ids).toContain("pressure");
    expect(ids).toContain("fuel-economy");
    expect(ids).toContain("cooking");
  });

  it("every category has a base unit and defaults that exist", () => {
    for (const category of listCategories()) {
      const base = category.units.find((unit) => unit.id === category.baseUnitId);
      expect(base, `${category.id} missing base unit`).toBeDefined();
      expect(category.defaults, `${category.id} missing defaults`).toBeDefined();
      const from = category.units.find((unit) => unit.id === category.defaults?.from);
      const to = category.units.find((unit) => unit.id === category.defaults?.to);
      expect(from, `${category.id} missing default from`).toBeDefined();
      expect(to, `${category.id} missing default to`).toBeDefined();
    }
  });

  it("has unique unit ids within categories", () => {
    for (const category of listCategories()) {
      const ids = category.units.map((unit) => unit.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("search finds units by symbol/name/alias", () => {
    expect(searchUnits("km")[0]?.unit.id).toBe("length.kilometer");
    expect(searchUnits("pound")[0]?.unit.id).toBe("mass.pound");
    expect(searchUnits("celsius")[0]?.unit.id).toBe("temperature.celsius");
    expect(searchUnits("bigha")[0]?.unit.id).toBe("land.bigha");
    expect(searchUnits("ropani")[0]?.unit.id).toBe("land.ropani");
    expect(searchUnits("usd").some((hit) => hit.unit.symbol === "USD")).toBe(true);
  });

  it("gets category by id", () => {
    expect(getCategory("length")?.name).toBe("Length");
    expect(getCategory("land")?.name).toBe("Land Area");
    expect(getCategory("missing")).toBeUndefined();
  });
});
