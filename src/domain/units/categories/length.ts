import type { Category } from "../types";

export const lengthCategory: Category = {
  id: "length",
  name: "Length",
  baseUnitId: "length.meter",
  defaults: { from: "length.kilometer", to: "length.mile" },
  units: [
    { id: "length.meter", kind: "linear", name: "Meter", symbol: "m", aliases: ["metre", "meters", "metres"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "length.kilometer", kind: "linear", name: "Kilometer", symbol: "km", aliases: ["kilometre", "kilometers", "kilometres"], factor: 1000, system: "metric", source: "si-brochure" },
    { id: "length.centimeter", kind: "linear", name: "Centimeter", symbol: "cm", aliases: ["centimetre", "centimeters", "centimetres"], factor: 0.01, system: "metric", source: "si-brochure" },
    { id: "length.millimeter", kind: "linear", name: "Millimeter", symbol: "mm", aliases: ["millimetre", "millimeters", "millimetres"], factor: 0.001, system: "metric", source: "si-brochure" },
    { id: "length.micrometer", kind: "linear", name: "Micrometer", symbol: "µm", aliases: ["micrometre", "micron"], factor: 0.000001, system: "metric", source: "si-brochure" },
    { id: "length.nanometer", kind: "linear", name: "Nanometer", symbol: "nm", aliases: ["nanometre"], factor: 0.000000001, system: "metric", source: "si-brochure" },
    { id: "length.mile", kind: "linear", name: "Mile", symbol: "mi", aliases: ["miles"], factor: 1609.344, system: "imperial", source: "nist-sp811" },
    { id: "length.yard", kind: "linear", name: "Yard", symbol: "yd", aliases: ["yards"], factor: 0.9144, system: "imperial", source: "nist-sp811" },
    { id: "length.foot", kind: "linear", name: "Foot", symbol: "ft", aliases: ["feet"], factor: 0.3048, system: "imperial", source: "nist-sp811" },
    { id: "length.inch", kind: "linear", name: "Inch", symbol: "in", aliases: ["inches"], factor: 0.0254, system: "imperial", source: "nist-sp811" },
    { id: "length.nautical-mile", kind: "linear", name: "Nautical mile", symbol: "nmi", aliases: ["nautical miles"], factor: 1852, system: "other", source: "nist-sp811" },
  ],
};
