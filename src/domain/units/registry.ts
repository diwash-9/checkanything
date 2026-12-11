/**
 * The unit registry: the single list of categories the app knows about.
 *
 * Adding a unit or a whole category is a data change here — no UI code required.
 */
import type { Category, CategoryId, Unit, UnitId } from "./types";
import { areaCategory } from "./categories/area";
import { cookingCategory } from "./categories/cooking";
import { currencyCategory } from "./categories/currency";
import { dataStorageCategory } from "./categories/dataStorage";
import { energyCategory } from "./categories/energy";
import { fuelEconomyCategory } from "./categories/fuelEconomy";
import { landCategory } from "./categories/land";
import { lengthCategory } from "./categories/length";
import { massCategory } from "./categories/mass";
import { powerCategory } from "./categories/power";
import { pressureCategory } from "./categories/pressure";
import { speedCategory } from "./categories/speed";
import { temperatureCategory } from "./categories/temperature";
import { timeCategory } from "./categories/time";
import { volumeCategory } from "./categories/volume";

export const categories: readonly Category[] = [
  currencyCategory,
  landCategory,
  lengthCategory,
  massCategory,
  volumeCategory,
  temperatureCategory,
  areaCategory,
  timeCategory,
  dataStorageCategory,
  speedCategory,
  energyCategory,
  powerCategory,
  pressureCategory,
  fuelEconomyCategory,
  cookingCategory,
];

const categoriesById = new Map<CategoryId, Category>(
  categories.map((category) => [category.id, category]),
);

export function listCategories(): readonly Category[] {
  return categories;
}

export function getCategory(id: CategoryId): Category | undefined {
  return categoriesById.get(id);
}

export function getUnit(category: Category, unitId: UnitId): Unit | undefined {
  return category.units.find((unit) => unit.id === unitId);
}

export function getBaseUnit(category: Category): Unit {
  const base = getUnit(category, category.baseUnitId);
  if (!base) {
    throw new Error(
      `Category "${category.id}" has no base unit "${category.baseUnitId}"`,
    );
  }
  return base;
}

/** URL slug for a unit: the part of the id after the dot, unless overridden. */
export function getUnitSlug(unit: Unit): string {
  if (unit.slug) return unit.slug;
  const [, ...rest] = unit.id.split(".");
  return rest.join(".");
}

export function findUnitBySlug(units: readonly Unit[], slug: string): Unit | undefined {
  const normalized = slug.toLowerCase();
  return units.find((unit) => getUnitSlug(unit) === normalized);
}

export interface UnitSearchHit {
  category: Category;
  unit: Unit;
  score: number;
}

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

export function searchUnits(query: string, limit = 20): UnitSearchHit[] {
  const q = normalize(query);
  if (!q) return [];

  const hits: UnitSearchHit[] = [];
  for (const category of categories) {
    for (const unit of category.units) {
      const slug = getUnitSlug(unit);
      const haystacks = [
        unit.symbol.toLowerCase(),
        unit.name.toLowerCase(),
        slug,
        unit.id.toLowerCase(),
        ...(unit.aliases ?? []).map((alias) => alias.toLowerCase()),
      ];

      let score = 0;
      for (const value of haystacks) {
        if (value === q) score = Math.max(score, 100);
        else if (value.startsWith(q)) score = Math.max(score, 70);
        else if (value.includes(q)) score = Math.max(score, 40);
      }

      if (score > 0) {
        if (unit.symbol.toLowerCase() === q) score += 10;
        hits.push({ category, unit, score });
      }
    }
  }

  return hits
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.category.name.localeCompare(b.category.name) ||
        a.unit.name.localeCompare(b.unit.name),
    )
    .slice(0, limit);
}
