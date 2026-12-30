import { describe, it, expect } from "vitest";
import { buildCSP, generateNonce } from "@/lib/security";

describe("security.test", () => {
  it("CSP inclut frame-ancestors 'none' et object-src 'none'", () => {
    const csp = buildCSP(generateNonce());
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
  });

  it("generateNonce produit une chaîne non vide", () => {
    expect(generateNonce().length).toBeGreaterThan(0);
  });
});
