import { describe, expect, it } from "vitest";
import { convert } from "@/domain/convert";
import { getCategory } from "@/domain/units/registry";

function expectConvert(
  categoryId: string,
  value: number,
  fromId: string,
  toId: string,
  expected: number,
) {
  const category = getCategory(categoryId);
  expect(category, `missing category ${categoryId}`).toBeDefined();
  const from = category!.units.find((unit) => unit.id === fromId);
  const to = category!.units.find((unit) => unit.id === toId);
  expect(from, `missing unit ${fromId}`).toBeDefined();
  expect(to, `missing unit ${toId}`).toBeDefined();
  expect(convert(value, from!, to!)).toBeCloseTo(expected, 9);
  const back = convert(expected, to!, from!);
  expect(back).toBeCloseTo(value, 6);
}

describe("length category", () => {
  it("converts known values", () => {
    expectConvert("length", 1, "length.kilometer", "length.meter", 1000);
    expectConvert("length", 1, "length.mile", "length.kilometer", 1.609344);
    expectConvert("length", 1, "length.inch", "length.centimeter", 2.54);
    expectConvert("length", 1, "length.foot", "length.meter", 0.3048);
    expectConvert("length", 1, "length.yard", "length.meter", 0.9144);
    expectConvert("length", 1, "length.nautical-mile", "length.meter", 1852);
  });
});

describe("mass category", () => {
  it("converts known values", () => {
    expectConvert("mass", 1, "mass.kilogram", "mass.gram", 1000);
    expectConvert("mass", 1, "mass.pound", "mass.kilogram", 0.45359237);
    expectConvert("mass", 1, "mass.ounce", "mass.gram", 28.349523125);
    expectConvert("mass", 1, "mass.stone", "mass.pound", 14);
    expectConvert("mass", 1, "mass.short-ton", "mass.pound", 2000);
  });
});

describe("volume category", () => {
  it("converts known values", () => {
    expectConvert("volume", 1, "volume.liter", "volume.milliliter", 1000);
    expectConvert("volume", 1, "volume.gallon-us", "volume.liter", 3.785411784);
    expectConvert("volume", 1, "volume.gallon-uk", "volume.liter", 4.54609);
    expectConvert("volume", 1, "volume.cup-us", "volume.milliliter", 236.5882365);
    expectConvert("volume", 1, "volume.tablespoon-us", "volume.teaspoon-us", 3);
  });
});

describe("temperature category", () => {
  it("converts known values", () => {
    expectConvert("temperature", 0, "temperature.celsius", "temperature.fahrenheit", 32);
    expectConvert("temperature", 100, "temperature.celsius", "temperature.fahrenheit", 212);
    expectConvert("temperature", -40, "temperature.celsius", "temperature.fahrenheit", -40);
    expectConvert("temperature", 0, "temperature.celsius", "temperature.kelvin", 273.15);
    expectConvert("temperature", 32, "temperature.fahrenheit", "temperature.celsius", 0);
  });
});

describe("area category", () => {
  it("converts known values", () => {
    expectConvert("area", 1, "area.square-kilometer", "area.square-meter", 1_000_000);
    expectConvert("area", 1, "area.hectare", "area.square-meter", 10000);
    expectConvert("area", 1, "area.acre", "area.square-meter", 4046.8564224);
    expectConvert("area", 1, "area.square-foot", "area.square-inch", 144);
    expectConvert("area", 1, "area.square-mile", "area.acre", 640);
  });
});

describe("land category (Nepal, sourced)", () => {
  it("converts Terai system values", () => {
    expectConvert("land", 1, "land.bigha", "land.square-meter", 6772.631616);
    expectConvert("land", 1, "land.bigha", "land.kattha", 20);
    expectConvert("land", 1, "land.kattha", "land.dhur", 20);
    expectConvert("land", 1, "land.bigha", "land.dhur", 400);
    expectConvert("land", 1, "land.dhur", "land.kanwa", 16);
  });

  it("converts Hill system values", () => {
    expectConvert("land", 1, "land.ropani", "land.square-foot", 5476);
    expectConvert("land", 1, "land.ropani", "land.aana", 16);
    expectConvert("land", 1, "land.aana", "land.paisa", 4);
    expectConvert("land", 1, "land.paisa", "land.daam", 4);
    expectConvert("land", 1, "land.khetmuri", "land.ropani", 25);
  });

  it("converts cross-system values", () => {
    // Sourced factors (sq ft exactness defines ropani/khetmuri relationships).
    expectConvert("land", 1, "land.bigha", "land.ropani", 6772.631616 / 508.73704704);
    expectConvert("land", 1, "land.ropani", "land.kattha", 508.73704704 / 338.6315808);
    expectConvert("land", 1, "land.hectare", "land.bigha", 10000 / 6772.631616);
    expectConvert("land", 1, "land.acre", "land.bigha", 4046.8564224 / 6772.631616);
  });
});

describe("time category", () => {
  it("converts known values", () => {
    expectConvert("time", 1, "time.hour", "time.minute", 60);
    expectConvert("time", 1, "time.day", "time.hour", 24);
    expectConvert("time", 1, "time.week", "time.day", 7);
    expectConvert("time", 1, "time.year", "time.day", 365.25);
  });
});

describe("data storage category", () => {
  it("converts decimal and binary values", () => {
    expectConvert("data", 1, "data.byte", "data.bit", 8);
    expectConvert("data", 1, "data.kilobyte", "data.byte", 1000);
    expectConvert("data", 1, "data.kibibyte", "data.byte", 1024);
    expectConvert("data", 1, "data.mebibyte", "data.kibibyte", 1024);
    expectConvert("data", 1, "data.gigabyte", "data.megabyte", 1000);
  });
});

describe("speed category", () => {
  it("converts known values", () => {
    expectConvert("speed", 1, "speed.kph", "speed.mps", 0.2777777777777778);
    expectConvert("speed", 60, "speed.mph", "speed.kph", 96.56064);
    expectConvert("speed", 1, "speed.knot", "speed.kph", 1.852);
  });
});

describe("energy/power/pressure/fuel/cooking categories", () => {
  it("converts known energy values", () => {
    expectConvert("energy", 1, "energy.kilocalorie", "energy.joule", 4184);
    expectConvert("energy", 1, "energy.kilowatt-hour", "energy.joule", 3_600_000);
  });
  it("converts known power values", () => {
    expectConvert("power", 1, "power.horsepower", "power.watt", 745.6998715822702);
    expectConvert("power", 1, "power.kilowatt", "power.watt", 1000);
  });
  it("converts known pressure values", () => {
    expectConvert("pressure", 1, "pressure.bar", "pressure.pascal", 100000);
    expectConvert("pressure", 1, "pressure.atmosphere", "pressure.pascal", 101325);
  });
  it("converts known fuel economy values", () => {
    expectConvert("fuel-economy", 10, "fuel-economy.l-per-100km", "fuel-economy.kmpl", 10);
    expectConvert("fuel-economy", 1, "fuel-economy.mpg-us", "fuel-economy.kmpl", 0.425143707430272);
  });
  it("converts known cooking values", () => {
    expectConvert("cooking", 1, "cooking.tablespoon-us", "cooking.teaspoon-us", 3);
    expectConvert("cooking", 1, "cooking.cup-us", "cooking.milliliter", 236.5882365);
  });
});
