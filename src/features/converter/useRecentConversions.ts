import { useCallback, useState } from "react";
import type { CategoryId } from "@/domain/units/types";

export interface RecentConversion {
  categoryId: CategoryId;
  from: string;
  to: string;
  value: string;
  path: string;
  label: string;
  at: number;
}

const STORAGE_KEY = "checkanything:recent:v1";
const LIMIT = 8;

function read(): RecentConversion[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is RecentConversion => {
      return (
        !!item &&
        typeof item === "object" &&
        typeof (item as RecentConversion).path === "string" &&
        typeof (item as RecentConversion).label === "string"
      );
    });
  } catch {
    return [];
  }
}

function write(items: RecentConversion[]) {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, LIMIT)));
  } catch {
    /* ignore */
  }
}

export function useRecentConversions() {
  const [items, setItems] = useState<RecentConversion[]>(() => read());

  const addRecent = useCallback((item: Omit<RecentConversion, "at">) => {
    setItems((current) => {
      if (current[0]?.path === item.path && current[0]?.value === item.value) return current;
      const next = [
        { ...item, at: Date.now() },
        ...current.filter((c) => !(c.path === item.path && c.value === item.value)),
      ].slice(0, LIMIT);
      write(next);
      return next;
    });
  }, []);

  const clearRecent = useCallback(() => {
    setItems([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return { recent: items, addRecent, clearRecent };
}
