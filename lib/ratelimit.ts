// Simple in-memory limiter. On serverless it resets per instance: fine for a demo,
// use Upstash/Vercel KV for production.
const hits = new Map<string, number[]>();
export function limited(req: Request, max = 10, windowMs = 60_000) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > max;
}
