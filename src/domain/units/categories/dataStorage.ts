import type { Category } from "../types";

// Base: byte. Binary (1024) and decimal (1000) labeled explicitly.
export const dataStorageCategory: Category = {
  id: "data",
  name: "Data Storage",
  baseUnitId: "data.byte",
  defaults: { from: "data.megabyte", to: "data.mebibyte" },
  units: [
    { id: "data.bit", kind: "linear", name: "Bit", symbol: "b", aliases: ["bits"], factor: 0.125, system: "other", source: "si-brochure" },
    { id: "data.byte", kind: "linear", name: "Byte", symbol: "B", aliases: ["bytes"], factor: 1, system: "other", source: "si-brochure" },
    { id: "data.kilobyte", kind: "linear", name: "Kilobyte (decimal)", symbol: "kB", aliases: ["kilobytes"], factor: 1000, system: "metric", note: "Decimal: 1 kB = 1000 bytes.", source: "si-brochure" },
    { id: "data.megabyte", kind: "linear", name: "Megabyte (decimal)", symbol: "MB", aliases: ["megabytes"], factor: 1_000_000, system: "metric", note: "Decimal: 1 MB = 1000 kB.", source: "si-brochure" },
    { id: "data.gigabyte", kind: "linear", name: "Gigabyte (decimal)", symbol: "GB", aliases: ["gigabytes"], factor: 1_000_000_000, system: "metric", note: "Decimal: 1 GB = 1000 MB.", source: "si-brochure" },
    { id: "data.terabyte", kind: "linear", name: "Terabyte (decimal)", symbol: "TB", aliases: ["terabytes"], factor: 1_000_000_000_000, system: "metric", note: "Decimal: 1 TB = 1000 GB.", source: "si-brochure" },
    { id: "data.kibibyte", kind: "linear", name: "Kibibyte (binary)", symbol: "KiB", aliases: ["kibibytes"], factor: 1024, system: "other", note: "Binary: 1 KiB = 1024 bytes.", source: "nist-sp811" },
    { id: "data.mebibyte", kind: "linear", name: "Mebibyte (binary)", symbol: "MiB", aliases: ["mebibytes"], factor: 1_048_576, system: "other", note: "Binary: 1 MiB = 1024 KiB.", source: "nist-sp811" },
    { id: "data.gibibyte", kind: "linear", name: "Gibibyte (binary)", symbol: "GiB", aliases: ["gibibytes"], factor: 1_073_741_824, system: "other", note: "Binary: 1 GiB = 1024 MiB.", source: "nist-sp811" },
    { id: "data.tebibyte", kind: "linear", name: "Tebibyte (binary)", symbol: "TiB", aliases: ["tebibytes"], factor: 1_099_511_627_776, system: "other", note: "Binary: 1 TiB = 1024 GiB.", source: "nist-sp811" },
  ],
};
