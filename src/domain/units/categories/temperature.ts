import type { Category } from "../types";

export const temperatureCategory: Category = {
  id: "temperature",
  name: "Temperature",
  baseUnitId: "temperature.kelvin",
  defaults: { from: "temperature.celsius", to: "temperature.fahrenheit" },
  units: [
    {
      id: "temperature.kelvin",
      kind: "linear",
      name: "Kelvin",
      symbol: "K",
      aliases: ["kelvin"],
      factor: 1,
      system: "metric",
      source: "si-brochure",
    },
    {
      id: "temperature.celsius",
      kind: "affine",
      name: "Celsius",
      symbol: "°C",
      aliases: ["celsius", "centigrade", "c"],
      toBase: (c) => c + 273.15,
      fromBase: (k) => k - 273.15,
      system: "metric",
      source: "si-brochure",
    },
    {
      id: "temperature.fahrenheit",
      kind: "affine",
      name: "Fahrenheit",
      symbol: "°F",
      aliases: ["fahrenheit", "f"],
      toBase: (f) => (f + 459.67) * (5 / 9),
      fromBase: (k) => k * (9 / 5) - 459.67,
      system: "imperial",
      source: "nist-sp811",
    },
  ],
};
