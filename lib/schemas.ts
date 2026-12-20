import { z } from "zod";
import type { Flag } from "./types";
export const ReportOut = z.object({
  lab_name: z.string().default(""), legible: z.boolean(), warning: z.string().default(""),
  tests: z.array(z.object({
    name: z.string(), value: z.string(), unit: z.string().default(""), range: z.string().default(""),
    value_number: z.number().nullable(), range_low: z.number().nullable(), range_high: z.number().nullable(),
    explain_en: z.string(), explain_ur: z.string(), explain_sd: z.string(),
  })).max(40),
});
// Flag is computed in code from numbers, never by the model.
export function computeFlag(v: number | null, lo: number | null, hi: number | null): Flag {
  if (v == null || (lo == null && hi == null)) return "unknown";
  if (lo != null && v < lo) return "low";
  if (hi != null && v > hi) return "high";
  return "normal";
}
export const AskIn = z.object({
  question: z.string().min(2).max(300), lang: z.enum(["en", "ur", "sd"]),
  tests: z.array(z.object({ name: z.string(), value: z.string(), unit: z.string(), range: z.string(), flag: z.string() })).max(40),
});
export const CheckIn = z.object({ claim: z.string().min(5).max(500) });
export const CheckOut = z.object({
  verdict: z.enum(["supported", "contradicted", "context_dependent", "insufficient"]),
  explanation: z.string(), source_ids: z.array(z.string()),
});
