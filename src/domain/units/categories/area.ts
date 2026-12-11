import type { Category } from "../types";

export const areaCategory: Category = {
  id: "area",
  name: "Area",
  baseUnitId: "area.square-meter",
  defaults: { from: "area.square-meter", to: "area.square-foot" },
  units: [
    { id: "area.square-meter", kind: "linear", name: "Square meter", symbol: "m²", aliases: ["square metre", "square meters", "sq m"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "area.square-kilometer", kind: "linear", name: "Square kilometer", symbol: "km²", aliases: ["square kilometre", "sq km"], factor: 1_000_000, system: "metric", source: "si-brochure" },
    { id: "area.square-centimeter", kind: "linear", name: "Square centimeter", symbol: "cm²", aliases: ["square centimetre", "sq cm"], factor: 0.0001, system: "metric", source: "si-brochure" },
    { id: "area.square-millimeter", kind: "linear", name: "Square millimeter", symbol: "mm²", aliases: ["square millimetre", "sq mm"], factor: 0.000001, system: "metric", source: "si-brochure" },
    { id: "area.hectare", kind: "linear", name: "Hectare", symbol: "ha", aliases: ["hectares"], factor: 10000, system: "metric", source: "si-brochure" },
    { id: "area.square-mile", kind: "linear", name: "Square mile", symbol: "mi²", aliases: ["sq mi", "square miles"], factor: 2_589_988.110336, system: "imperial", source: "nist-sp811" },
    { id: "area.acre", kind: "linear", name: "Acre", symbol: "ac", aliases: ["acres"], factor: 4046.8564224, system: "imperial", source: "nist-sp811" },
    { id: "area.square-yard", kind: "linear", name: "Square yard", symbol: "yd²", aliases: ["sq yd", "square yards"], factor: 0.83612736, system: "imperial", source: "nist-sp811" },
    { id: "area.square-foot", kind: "linear", name: "Square foot", symbol: "ft²", aliases: ["sq ft", "square feet"], factor: 0.09290304, system: "imperial", source: "nist-sp811" },
    { id: "area.square-inch", kind: "linear", name: "Square inch", symbol: "in²", aliases: ["sq in", "square inches"], factor: 0.00064516, system: "imperial", source: "nist-sp811" },
  ],
};
