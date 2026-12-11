import type { Category } from "../types";

// Base: pascal.
export const pressureCategory: Category = {
  id: "pressure",
  name: "Pressure",
  baseUnitId: "pressure.pascal",
  defaults: { from: "pressure.bar", to: "pressure.psi" },
  units: [
    { id: "pressure.pascal", kind: "linear", name: "Pascal", symbol: "Pa", aliases: ["pascals"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "pressure.kilopascal", kind: "linear", name: "Kilopascal", symbol: "kPa", aliases: ["kilopascals"], factor: 1000, system: "metric", source: "si-brochure" },
    { id: "pressure.bar", kind: "linear", name: "Bar", symbol: "bar", aliases: ["bars"], factor: 100000, system: "metric", source: "si-brochure" },
    { id: "pressure.psi", kind: "linear", name: "Pound per square inch", symbol: "psi", aliases: ["pounds per square inch"], factor: 6894.757293168, system: "imperial", source: "nist-sp811" },
    { id: "pressure.atmosphere", kind: "linear", name: "Atmosphere", symbol: "atm", aliases: ["atmospheres"], factor: 101325, system: "other", source: "nist-sp811" },
    { id: "pressure.mmHg", kind: "linear", name: "Millimeter of mercury", symbol: "mmHg", aliases: ["mmhg", "torr"], factor: 133.322387415, system: "other", note: "Conventional mmHg.", source: "nist-sp811" },
  ],
};
