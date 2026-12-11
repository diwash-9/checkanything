import type { Category } from "../types";

// Base: second. Conventional averages noted for month/year (docs/CONVERSION-DATA.md).
export const timeCategory: Category = {
  id: "time",
  name: "Time",
  baseUnitId: "time.second",
  defaults: { from: "time.hour", to: "time.minute" },
  units: [
    { id: "time.millisecond", kind: "linear", name: "Millisecond", symbol: "ms", aliases: ["milliseconds"], factor: 0.001, system: "metric", source: "si-brochure" },
    { id: "time.second", kind: "linear", name: "Second", symbol: "s", aliases: ["seconds", "sec", "secs"], factor: 1, system: "metric", source: "si-brochure" },
    { id: "time.minute", kind: "linear", name: "Minute", symbol: "min", aliases: ["minutes"], factor: 60, system: "other", source: "si-brochure" },
    { id: "time.hour", kind: "linear", name: "Hour", symbol: "h", aliases: ["hours", "hr", "hrs"], factor: 3600, system: "other", source: "si-brochure" },
    { id: "time.day", kind: "linear", name: "Day", symbol: "d", aliases: ["days"], factor: 86400, system: "other", source: "si-brochure" },
    { id: "time.week", kind: "linear", name: "Week", symbol: "wk", aliases: ["weeks"], factor: 604800, system: "other", source: "si-brochure" },
    { id: "time.month", kind: "linear", name: "Month (average)", symbol: "mo", aliases: ["months"], factor: 2629746, system: "other", note: "Average month = 30.436875 days (365.25/12).", source: "nist-sp811" },
    { id: "time.year", kind: "linear", name: "Year (Julian)", symbol: "yr", aliases: ["years"], factor: 31557600, system: "other", note: "Julian year = 365.25 days.", source: "nist-sp811" },
  ],
};
