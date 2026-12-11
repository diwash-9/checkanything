import type { Category } from "../types";

// Base: joule.
export const energyCategory: Category = {
  id: "energy",
  name: "Energy",
  baseUnitId: "energy.joule",
  defaults: { from: "energy.kilowatt-hour", to: "energy.kilojoule" },
  units: [
    { id: "energy.joule", kind: "linear", name: "Joule", symbol: "J", aliases: ["joules"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "energy.kilojoule", kind: "linear", name: "Kilojoule", symbol: "kJ", aliases: ["kilojoules"], factor: 1000, system: "metric", source: "si-brochure" },
    { id: "energy.calorie", kind: "linear", name: "Calorie (thermochemical)", symbol: "cal", aliases: ["calories"], factor: 4.184, system: "metric", note: "Thermochemical calorie.", source: "nist-sp811" },
    { id: "energy.kilocalorie", kind: "linear", name: "Kilocalorie", symbol: "kcal", aliases: ["kilocalories", "food calorie"], factor: 4184, system: "metric", source: "nist-sp811" },
    { id: "energy.watt-hour", kind: "linear", name: "Watt hour", symbol: "Wh", aliases: ["watt hours"], factor: 3600, system: "metric", source: "si-brochure" },
    { id: "energy.kilowatt-hour", kind: "linear", name: "Kilowatt hour", symbol: "kWh", aliases: ["kilowatt hours"], factor: 3_600_000, system: "metric", source: "si-brochure" },
    { id: "energy.btu", kind: "linear", name: "BTU (IT)", symbol: "BTU", aliases: ["btu", "british thermal unit"], factor: 1055.05585262, system: "imperial", source: "nist-sp811" },
  ],
};
