import type { Category } from "../types";

export const massCategory: Category = {
  id: "mass",
  name: "Mass",
  baseUnitId: "mass.kilogram",
  defaults: { from: "mass.kilogram", to: "mass.pound" },
  units: [
    { id: "mass.kilogram", kind: "linear", name: "Kilogram", symbol: "kg", aliases: ["kilograms", "kilo", "kilos"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "mass.gram", kind: "linear", name: "Gram", symbol: "g", aliases: ["grams"], factor: 0.001, system: "metric", source: "si-brochure" },
    { id: "mass.milligram", kind: "linear", name: "Milligram", symbol: "mg", aliases: ["milligrams"], factor: 0.000001, system: "metric", source: "si-brochure" },
    { id: "mass.metric-ton", kind: "linear", name: "Metric ton", symbol: "t", aliases: ["tonne", "tonnes", "metric tonne"], factor: 1000, system: "metric", source: "si-brochure" },
    { id: "mass.pound", kind: "linear", name: "Pound", symbol: "lb", aliases: ["pounds", "lbs"], factor: 0.45359237, system: "imperial", source: "nist-sp811" },
    { id: "mass.ounce", kind: "linear", name: "Ounce", symbol: "oz", aliases: ["ounces"], factor: 0.028349523125, system: "imperial", source: "nist-sp811" },
    { id: "mass.stone", kind: "linear", name: "Stone", symbol: "st", aliases: ["stones"], factor: 6.35029318, system: "imperial", source: "nist-sp811" },
    { id: "mass.short-ton", kind: "linear", name: "US ton", symbol: "ton (US)", aliases: ["short ton", "us ton"], factor: 907.18474, system: "us", source: "nist-sp811" },
  ],
};
