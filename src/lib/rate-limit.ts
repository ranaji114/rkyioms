type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

/** Simple per-process sliding window limiter. Returns true when allowed. */
export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfter: 0 };
  }

  if (bucket.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }

  bucket.count += 1;
  return { allowed: true, remaining: limit - bucket.count, retryAfter: 0 };
}

export function clientKey(request: Request, scope: string) {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return `${scope}:${ip}`;
}

// Keep the map from growing without bound in a long-lived process.
if (typeof globalThis !== "undefined") {
  const globalRef = globalThis as unknown as { __rkyLimitSweep?: boolean };
  if (!globalRef.__rkyLimitSweep) {
    globalRef.__rkyLimitSweep = true;
    setInterval(() => {
      const now = Date.now();
      for (const [key, bucket] of buckets) {
        if (bucket.resetAt < now) buckets.delete(key);
      }
    }, 60_000).unref?.();
  }
}
