import type { Category } from "../types";

// Base: square meter (m²). Factors from Nepal Standard Measurement and Weight Act, 1968
// (docs/CONVERSION-DATA.md, source: nepal-act-1968 / nist-sp811 for imperial).
export const landCategory: Category = {
  id: "land",
  name: "Land Area",
  baseUnitId: "land.square-meter",
  defaults: { from: "land.bigha", to: "land.ropani" },
  units: [
    { id: "land.square-meter", kind: "linear", name: "Square meter", symbol: "m²", aliases: ["sq m", "square metre"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "land.square-foot", kind: "linear", name: "Square foot", symbol: "ft²", aliases: ["sq ft", "square feet"], factor: 0.09290304, system: "imperial", source: "nist-sp811" },
    { id: "land.hectare", kind: "linear", name: "Hectare", symbol: "ha", aliases: ["hectares"], factor: 10000, system: "metric", source: "si-brochure" },
    { id: "land.acre", kind: "linear", name: "Acre", symbol: "ac", aliases: ["acres"], factor: 4046.8564224, system: "imperial", source: "nist-sp811" },

    // Terai system
    { id: "land.bigha", kind: "linear", name: "Bigha (Terai)", symbol: "bigha", aliases: ["bigha"], factor: 6772.631616, system: "nepali", note: "Terai region. National standard.", source: "nepal-act-1968" },
    { id: "land.kattha", kind: "linear", name: "Kattha (Terai)", symbol: "kattha", aliases: ["kattha", "katha"], factor: 338.6315808, system: "nepali", note: "1 bigha = 20 kattha.", source: "nepal-act-1968" },
    { id: "land.dhur", kind: "linear", name: "Dhur (Terai)", symbol: "dhur", aliases: ["dhur"], factor: 16.93157904, system: "nepali", note: "1 kattha = 20 dhur.", source: "nepal-act-1968" },
    { id: "land.kanwa", kind: "linear", name: "Kanwa (Terai)", symbol: "kanwa", aliases: ["kanwa"], factor: 1.05822369, system: "nepali", note: "1 dhur = 16 kanwa.", source: "nepal-act-1968" },

    // Hill system
    { id: "land.ropani", kind: "linear", name: "Ropani (Hill)", symbol: "ropani", aliases: ["ropani"], factor: 508.73704704, system: "nepali", note: "Hill region. 74 ft x 74 ft (5476 sq ft).", source: "nepal-act-1968" },
    { id: "land.aana", kind: "linear", name: "Aana (Hill)", symbol: "aana", aliases: ["aana", "ana"], factor: 31.79606544, system: "nepali", note: "1 ropani = 16 aana.", source: "nepal-act-1968" },
    { id: "land.paisa", kind: "linear", name: "Paisa (Hill)", symbol: "paisa", aliases: ["paisa"], factor: 7.94901636, system: "nepali", note: "1 aana = 4 paisa.", source: "nepal-act-1968" },
    { id: "land.daam", kind: "linear", name: "Daam (Hill)", symbol: "daam", aliases: ["daam", "dam"], factor: 1.98725409, system: "nepali", note: "1 paisa = 4 daam.", source: "nepal-act-1968" },
    { id: "land.khetmuri", kind: "linear", name: "Khetmuri (Hill)", symbol: "khetmuri", aliases: ["khetmuri", "matomuri"], factor: 12718.426176, system: "nepali", note: "1 khetmuri = 25 ropani (136900 sq ft).", source: "nepal-act-1968" },
  ],
};
