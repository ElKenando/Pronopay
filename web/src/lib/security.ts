// Web Crypto disponible dans les runtimes Edge (middleware) et Node 18+.
const webCrypto = globalThis.crypto;

/**
 * Génère un nonce cryptographiquement fort pour la CSP.
 * À inclure dans chaque balise <script> inline autorisée.
 */
export function generateNonce(length = 16): string {
  const bytes = new Uint8Array(length);
  webCrypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Génère un token CSRF.
 */
export function generateCsrfToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

/**
 * Construit l'en-tête Content-Security-Policy.
 * Politique stricte par défaut ; les scripts inline doivent porter un nonce.
 */
export function buildCSP(nonce: string): string {
  return [
    `default-src 'self'`,
    `script-src 'self' 'nonce-${nonce}'`,
    `style-src 'self' 'unsafe-inline'`, // Tailwind inline utilitaire ; à durcir si besoin
    `img-src 'self' data: https:`,
    `font-src 'self'`,
    `connect-src 'self'`,
    `frame-ancestors 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `object-src 'none'`,
  ].join("; ");
}

/**
 * Headers de sécurité applicables à toutes les réponses HTML.
 */
export function securityHeaders(nonce: string): Record<string, string> {
  return {
    "Content-Security-Policy": buildCSP(nonce),
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy":
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()",
    "X-XSS-Protection": "1; mode=block",
  };
}

/**
 * Headers HSTS (HTTPS uniquement, en production).
 */
export function hstsHeader(isProduction: boolean): Record<string, string> {
  if (!isProduction) return {};
  return {
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  };
}

/**
 * Échappe une valeur destinée à être injectée dans un attribut HTML.
 * Ne jamais utiliser pour du contenu de balise sans escapeHtml complémentaire.
 */
export function escapeAttribute(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[ch];
  });
}
