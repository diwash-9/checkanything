import type { Category } from "../types";

// Base: kilometer per liter.
export const fuelEconomyCategory: Category = {
  id: "fuel-economy",
  name: "Fuel Economy",
  baseUnitId: "fuel-economy.kmpl",
  defaults: { from: "fuel-economy.kmpl", to: "fuel-economy.mpg-us" },
  units: [
    { id: "fuel-economy.kmpl", kind: "linear", name: "Kilometer per liter", symbol: "km/L", aliases: ["kmpl", "kilometers per liter"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "fuel-economy.l-per-100km", kind: "affine", name: "Liters per 100 km", symbol: "L/100km", aliases: ["l/100km", "liters per 100km"], toBase: (v) => (v === 0 ? Number.POSITIVE_INFINITY : 100 / v), fromBase: (v) => (v === 0 ? Number.POSITIVE_INFINITY : 100 / v), system: "metric", note: "Inverse measure; lower is better.", source: "si-brochure" },
    { id: "fuel-economy.mpg-us", kind: "linear", name: "Mile per US gallon", symbol: "mpg (US)", aliases: ["mpg", "miles per gallon"], factor: 0.425143707430272, system: "us", source: "nist-sp811" },
    { id: "fuel-economy.mpg-uk", kind: "linear", name: "Mile per imperial gallon", symbol: "mpg (UK)", aliases: ["mpg uk", "imperial mpg"], factor: 0.3540061899346471, system: "imperial", source: "nist-sp811" },
  ],
};
