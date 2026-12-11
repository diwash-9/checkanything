import type { Category } from "../types";

// Base: meter per second.
export const speedCategory: Category = {
  id: "speed",
  name: "Speed",
  baseUnitId: "speed.mps",
  defaults: { from: "speed.kph", to: "speed.mph" },
  units: [
    { id: "speed.mps", kind: "linear", name: "Meter per second", symbol: "m/s", aliases: ["mps", "meters per second"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "speed.kph", kind: "linear", name: "Kilometer per hour", symbol: "km/h", aliases: ["kph", "kmh", "kilometers per hour"], factor: 1 / 3.6, system: "metric", source: "si-brochure" },
    { id: "speed.mph", kind: "linear", name: "Mile per hour", symbol: "mph", aliases: ["miles per hour"], factor: 0.44704, system: "imperial", source: "nist-sp811" },
    { id: "speed.knot", kind: "linear", name: "Knot", symbol: "kn", aliases: ["knots", "kt"], factor: 1852 / 3600, system: "other", source: "nist-sp811" },
    { id: "speed.fps", kind: "linear", name: "Foot per second", symbol: "ft/s", aliases: ["fps", "feet per second"], factor: 0.3048, system: "imperial", source: "nist-sp811" },
  ],
};
