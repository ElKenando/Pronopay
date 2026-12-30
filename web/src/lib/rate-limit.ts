interface RateLimiterOptions {
  windowMs?: number;
  maxRequests?: number;
}

interface Record {
  count: number;
  resetAt: number;
}

export class RateLimiter {
  private store = new Map<string, Record>();
  private windowMs: number;
  private maxRequests: number;

  constructor(options: RateLimiterOptions = {}) {
    this.windowMs = options.windowMs ?? 60_000;
    this.maxRequests = options.maxRequests ?? 20;
    // Nettoyage périodique des entrées expirées
    if (typeof setInterval !== "undefined") {
      setInterval(() => this.cleanup(), this.windowMs);
    }
  }

  consume(key: string): { allowed: boolean; remaining: number; resetAt: number } {
    const now = Date.now();
    const record = this.store.get(key);

    if (!record || now > record.resetAt) {
      this.store.set(key, { count: 1, resetAt: now + this.windowMs });
      return { allowed: true, remaining: this.maxRequests - 1, resetAt: now + this.windowMs };
    }

    if (record.count >= this.maxRequests) {
      return { allowed: false, remaining: 0, resetAt: record.resetAt };
    }

    record.count += 1;
    return { allowed: true, remaining: this.maxRequests - record.count, resetAt: record.resetAt };
  }

  private cleanup(): void {
    const now = Date.now();
    for (const [key, record] of this.store.entries()) {
      if (now > record.resetAt) {
        this.store.delete(key);
      }
    }
  }

  size(): number {
    return this.store.size;
  }
}

// Limiteurs par formulaire (clé = IP + formulaire)
export const contactRateLimiter = new RateLimiter({ maxRequests: 5, windowMs: 60_000 });
export const newsletterRateLimiter = new RateLimiter({ maxRequests: 5, windowMs: 60_000 });
export const waitlistRateLimiter = new RateLimiter({ maxRequests: 5, windowMs: 60_000 });

// Limiteur global par IP
export const globalRateLimiter = new RateLimiter({ maxRequests: 60, windowMs: 60_000 });
