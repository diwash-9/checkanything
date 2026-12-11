import type { Category } from "../types";

// Base: watt.
export const powerCategory: Category = {
  id: "power",
  name: "Power",
  baseUnitId: "power.watt",
  defaults: { from: "power.kilowatt", to: "power.horsepower" },
  units: [
    { id: "power.watt", kind: "linear", name: "Watt", symbol: "W", aliases: ["watts"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "power.kilowatt", kind: "linear", name: "Kilowatt", symbol: "kW", aliases: ["kilowatts"], factor: 1000, system: "metric", source: "si-brochure" },
    { id: "power.megawatt", kind: "linear", name: "Megawatt", symbol: "MW", aliases: ["megawatts"], factor: 1_000_000, system: "metric", source: "si-brochure" },
    { id: "power.horsepower", kind: "linear", name: "Horsepower (mechanical)", symbol: "hp", aliases: ["horsepower"], factor: 745.6998715822702, system: "imperial", source: "nist-sp811" },
  ],
};
