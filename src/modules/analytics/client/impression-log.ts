import type { Analytics } from "@/modules/analytics/client/analytics";
import type { Resettable } from "@/modules/analytics/client/resettable";

export class ImpressionLog implements Resettable {
  private readonly seen = new Set<string>();

  constructor(analytics: Analytics) {
    analytics.register(this);
  }

  markSeen(key: string): boolean {
    if (this.seen.has(key)) return false;
    this.seen.add(key);
    return true;
  }

  reset(): void {
    this.seen.clear();
  }
}
