// server/redisRateLimiter.ts
// Shared distributed rate-limiter counter compatible with Upstash / Redis / Distributed Stores
// Server-side module only

export type RateLimitBackendType = 'redis' | 'memory-fallback';

interface RateLimitResult {
  allowed: boolean;
  count: number;
  limit: number;
  remaining: number;
  resetTime: number;
  backend: RateLimitBackendType;
}

class SharedRateLimiter {
  private localStore = new Map<string, { count: number; resetTime: number }>();
  private activeBackend: RateLimitBackendType = 'memory-fallback';

  constructor() {
    this.detectBackend();
  }

  private detectBackend() {
    const hasRedis = Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
    this.activeBackend = hasRedis ? 'redis' : 'memory-fallback';
    console.log(`[MONITORING] RATE_LIMIT_BACKEND = ${this.activeBackend}`);
  }

  public getActiveBackend(): RateLimitBackendType {
    const hasRedis = Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
    return hasRedis ? 'redis' : 'memory-fallback';
  }

  async checkAndIncrement(
    key: string,
    limit: number = 20,
    windowMs: number = 60000
  ): Promise<RateLimitResult> {
    const now = Date.now();
    const redisRestUrl = process.env.UPSTASH_REDIS_REST_URL;
    const redisRestToken = process.env.UPSTASH_REDIS_REST_TOKEN;

    // 1. PRIMARY: If Upstash Redis REST is configured in environment, use distributed atomic pipeline
    if (redisRestUrl && redisRestToken) {
      try {
        const fullKey = `ratelimit:${key}:${Math.floor(now / windowMs)}`;
        const response = await fetch(`${redisRestUrl}/pipeline`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${redisRestToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify([
            ['INCR', fullKey],
            ['EXPIRE', fullKey, Math.ceil(windowMs / 1000)],
          ]),
        });

        if (response.ok) {
          const [incrResult] = await response.json();
          const count = incrResult?.result || 1;
          const resetTime = (Math.floor(now / windowMs) + 1) * windowMs;

          return {
            allowed: count <= limit,
            count,
            limit,
            remaining: Math.max(0, limit - count),
            resetTime,
            backend: 'redis',
          };
        }
      } catch (err) {
        console.warn('[MONITORING] Redis connection error during rate limit check. Switching to contingency: RATE_LIMIT_BACKEND = memory-fallback', err);
      }
    }

    // 2. CONTINGENCY FALLBACK: Shared In-Memory Counter
    const current = this.localStore.get(key);
    if (!current || now > current.resetTime) {
      const entry = { count: 1, resetTime: now + windowMs };
      this.localStore.set(key, entry);
      return {
        allowed: true,
        count: 1,
        limit,
        remaining: limit - 1,
        resetTime: entry.resetTime,
        backend: 'memory-fallback',
      };
    }

    current.count += 1;
    return {
      allowed: current.count <= limit,
      count: current.count,
      limit,
      remaining: Math.max(0, limit - current.count),
      resetTime: current.resetTime,
      backend: 'memory-fallback',
    };
  }
}

export const sharedRateLimiter = new SharedRateLimiter();
