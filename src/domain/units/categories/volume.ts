import type { Category } from "../types";

export const volumeCategory: Category = {
  id: "volume",
  name: "Volume",
  baseUnitId: "volume.liter",
  defaults: { from: "volume.liter", to: "volume.gallon-us" },
  units: [
    { id: "volume.liter", kind: "linear", name: "Liter", symbol: "L", aliases: ["litre", "liters", "litres"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "volume.milliliter", kind: "linear", name: "Milliliter", symbol: "mL", aliases: ["millilitre", "milliliters", "millilitres"], factor: 0.001, system: "metric", source: "si-brochure" },
    { id: "volume.cubic-meter", kind: "linear", name: "Cubic meter", symbol: "m³", aliases: ["cubic metre", "cubic meters", "cubic metres"], factor: 1000, system: "metric", source: "si-brochure" },
    { id: "volume.cubic-centimeter", kind: "linear", name: "Cubic centimeter", symbol: "cm³", aliases: ["cc", "cubic centimetre"], factor: 0.001, system: "metric", source: "si-brochure" },
    { id: "volume.gallon-us", kind: "linear", name: "US gallon", symbol: "gal (US)", aliases: ["gallon", "gallons", "us gallon"], factor: 3.785411784, system: "us", source: "nist-sp811" },
    { id: "volume.gallon-uk", kind: "linear", name: "Imperial gallon", symbol: "gal (UK)", aliases: ["imperial gallon", "uk gallon"], factor: 4.54609, system: "imperial", source: "nist-sp811" },
    { id: "volume.quart-us", kind: "linear", name: "US quart", symbol: "qt (US)", aliases: ["quart", "quarts"], factor: 0.946352946, system: "us", source: "nist-sp811" },
    { id: "volume.pint-us", kind: "linear", name: "US pint", symbol: "pt (US)", aliases: ["pint", "pints"], factor: 0.473176473, system: "us", source: "nist-sp811" },
    { id: "volume.cup-us", kind: "linear", name: "US cup", symbol: "cup", aliases: ["cups"], factor: 0.2365882365, system: "us", source: "nist-sp811" },
    { id: "volume.fluid-ounce-us", kind: "linear", name: "US fluid ounce", symbol: "fl oz (US)", aliases: ["fluid ounce", "fl oz"], factor: 0.0295735295625, system: "us", source: "nist-sp811" },
    { id: "volume.tablespoon-us", kind: "linear", name: "US tablespoon", symbol: "tbsp", aliases: ["tablespoon", "tablespoons"], factor: 0.01478676478125, system: "us", source: "nist-sp811" },
    { id: "volume.teaspoon-us", kind: "linear", name: "US teaspoon", symbol: "tsp", aliases: ["teaspoon", "teaspoons"], factor: 0.00492892159375, system: "us", source: "nist-sp811" },
  ],
};
