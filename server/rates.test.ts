import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchRates } from "./rates";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

afterEach(() => {
  vi.restoreAllMocks();
  delete process.env.FX_API_KEY;
});

describe("fetchRates", () => {
  it("uses exchangerate-api when FX_API_KEY is set", async () => {
    process.env.FX_API_KEY = "test-key";
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      jsonResponse({
        result: "success",
        time_last_update_utc: "Fri, 11 Dec 2026 00:00:00 +0000",
        conversion_rates: { USD: 1, NPR: 140.5 },
      }),
    );

    const result = await fetchRates("usd");

    expect(result.source).toBe("exchangerate-api.com");
    expect(result.base).toBe("USD");
    expect(result.rates.NPR).toBe(140.5);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(String(fetchMock.mock.calls[0]?.[0])).toContain(
      "v6.exchangerate-api.com/v6/test-key/latest/USD",
    );
  });

  it("falls back to open.er-api when keyless", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      jsonResponse({
        result: "success",
        time_last_update_utc: "Fri, 11 Dec 2026 00:00:00 +0000",
        rates: { USD: 1, EUR: 0.9 },
      }),
    );

    const result = await fetchRates("EUR");

    expect(result.source).toBe("open.er-api.com");
    expect(result.base).toBe("EUR");
    expect(String(fetchMock.mock.calls[0]?.[0])).toContain(
      "open.er-api.com/v6/latest/EUR",
    );
  });

  it("falls back to open.er-api when primary fails", async () => {
    process.env.FX_API_KEY = "bad-key";
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(jsonResponse({ result: "error" }, 403))
      .mockResolvedValueOnce(
        jsonResponse({
          result: "success",
          time_last_update_utc: "now",
          rates: { USD: 1, NPR: 141 },
        }),
      );

    const result = await fetchRates("USD");

    expect(result.source).toBe("open.er-api.com");
    expect(result.rates.NPR).toBe(141);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("throws when every provider fails", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("network down"));

    await expect(fetchRates("USD")).rejects.toThrow(/No FX provider available/);
  });

  it("rejects invalid base codes", async () => {
    await expect(fetchRates("US$")).rejects.toThrow(/Invalid base currency code/);
  });
});
