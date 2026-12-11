import type { Category } from "../types";

// Base: milliliter. US customary cooking measures.
export const cookingCategory: Category = {
  id: "cooking",
  name: "Cooking",
  baseUnitId: "cooking.milliliter",
  defaults: { from: "cooking.cup-us", to: "cooking.milliliter" },
  units: [
    { id: "cooking.milliliter", kind: "linear", name: "Milliliter", symbol: "mL", aliases: ["ml", "millilitre"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "cooking.liter", kind: "linear", name: "Liter", symbol: "L", aliases: ["l", "litre"], factor: 1000, system: "metric", source: "si-brochure" },
    { id: "cooking.teaspoon-us", kind: "linear", name: "Teaspoon (US)", symbol: "tsp", aliases: ["teaspoon", "teaspoons"], factor: 4.92892159375, system: "us", source: "nist-sp811" },
    { id: "cooking.tablespoon-us", kind: "linear", name: "Tablespoon (US)", symbol: "tbsp", aliases: ["tablespoon", "tablespoons"], factor: 14.78676478125, system: "us", source: "nist-sp811" },
    { id: "cooking.cup-us", kind: "linear", name: "Cup (US)", symbol: "cup", aliases: ["cups"], factor: 236.5882365, system: "us", source: "nist-sp811" },
    { id: "cooking.fluid-ounce-us", kind: "linear", name: "Fluid ounce (US)", symbol: "fl oz", aliases: ["fluid ounce", "fl oz"], factor: 29.5735295625, system: "us", source: "nist-sp811" },
    { id: "cooking.pint-us", kind: "linear", name: "Pint (US)", symbol: "pt", aliases: ["pint", "pints"], factor: 473.176473, system: "us", source: "nist-sp811" },
    { id: "cooking.quart-us", kind: "linear", name: "Quart (US)", symbol: "qt", aliases: ["quart", "quarts"], factor: 946.352946, system: "us", source: "nist-sp811" },
    { id: "cooking.gallon-us", kind: "linear", name: "Gallon (US)", symbol: "gal", aliases: ["gallon", "gallons"], factor: 3785.411784, system: "us", source: "nist-sp811" },
  ],
};
