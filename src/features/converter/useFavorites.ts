import { useCallback, useState } from "react";

export interface FavoritePair {
  path: string;
  label: string;
  categoryName: string;
}

const STORAGE_KEY = "checkanything:favorites:v1";

function read(): FavoritePair[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter(
          (item): item is FavoritePair =>
            !!item &&
            typeof item === "object" &&
            typeof (item as FavoritePair).path === "string" &&
            typeof (item as FavoritePair).label === "string",
        )
      : [];
  } catch {
    return [];
  }
}

function write(items: FavoritePair[]) {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* ignore */
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoritePair[]>(() => read());

  const isFavorite = useCallback(
    (path: string) => favorites.some((item) => item.path === path),
    [favorites],
  );

  const toggleFavorite = useCallback((item: FavoritePair) => {
    setFavorites((current) => {
      const exists = current.some((fav) => fav.path === item.path);
      const next = exists ? current.filter((fav) => fav.path !== item.path) : [item, ...current];
      write(next);
      return next;
    });
  }, []);

  return { favorites, isFavorite, toggleFavorite };
}
