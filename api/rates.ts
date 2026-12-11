import type { VercelRequest, VercelResponse } from "@vercel/node";

export interface RatesPayload {
  base: string;
  date: string;
  rates: Record<string, number>;
  source: string;
}

const FETCH_TIMEOUT_MS = 8000;

async function fetchJson(url: string): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Upstream responded ${res.status} for ${url}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

async function fromExchangeRateApi(base: string, key: string): Promise<RatesPayload> {
  const data = await fetchJson(
    `https://v6.exchangerate-api.com/v6/${key}/latest/${base}`,
  );
  if (!isRecord(data) || data.result !== "success" || !isRecord(data.conversion_rates)) {
    throw new Error("exchangerate-api returned an unexpected payload");
  }
  return {
    base,
    date: typeof data.time_last_update_utc === "string" ? data.time_last_update_utc : "",
    rates: data.conversion_rates as Record<string, number>,
    source: "exchangerate-api.com",
  };
}

async function fromOpenErApi(base: string): Promise<RatesPayload> {
  const data = await fetchJson(`https://open.er-api.com/v6/latest/${base}`);
  if (!isRecord(data) || data.result !== "success" || !isRecord(data.rates)) {
    throw new Error("open.er-api.com returned an unexpected payload");
  }
  return {
    base,
    date: typeof data.time_last_update_utc === "string" ? data.time_last_update_utc : "",
    rates: data.rates as Record<string, number>,
    source: "open.er-api.com",
  };
}

async function fetchRates(base = "USD"): Promise<RatesPayload> {
  const normalizedBase = base.trim().toUpperCase() || "USD";
  if (!/^[A-Z]{3}$/.test(normalizedBase)) {
    throw new Error("Invalid base currency code");
  }
  const key = process.env.FX_API_KEY?.trim();
  const errors: string[] = [];

  if (key) {
    try {
      return await fromExchangeRateApi(normalizedBase, key);
    } catch (error) {
      errors.push(`exchangerate-api: ${(error as Error).message}`);
    }
  }

  try {
    return await fromOpenErApi(normalizedBase);
  } catch (error) {
    errors.push(`open.er-api: ${(error as Error).message}`);
  }

  throw new Error(`No FX provider available. ${errors.join(" | ")}`);
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
): Promise<void> {
  if (req.method && req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const baseParam = req.query.base;
  const base = (Array.isArray(baseParam) ? baseParam[0] : (baseParam ?? "USD")).toString();

  try {
    const data = await fetchRates(base);
    res.setHeader(
      "Cache-Control",
      "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    );
    res.status(200).json(data);
  } catch (error) {
    res.status(502).json({ error: (error as Error).message });
  }
}
