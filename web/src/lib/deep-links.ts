export type Platform = "ios" | "android" | "both";

export const APP_CONFIG = {
  name: "PronoPay",
  scheme: "pronopay://",
  iosStoreUrl: process.env.NEXT_PUBLIC_APP_STORE_URL ?? "https://apps.apple.com/app/pronopay",
  androidStoreUrl:
    process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ??
    "https://play.google.com/store/apps/details?id=com.pronopay.app",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://pronopay.example",
} as const;

/**
 * Deep link universel pour ouvrir l'app si installée, sinon rediriger vers le store.
 */
export function getDeepLinkUrl(path = "/"): string {
  return `${APP_CONFIG.scheme}${path.replace(/^\//, "")}`;
}

/**
 * URL de téléchargement adaptée à la plateforme.
 */
export function getStoreUrl(platform: Platform): string {
  switch (platform) {
    case "ios":
      return APP_CONFIG.iosStoreUrl;
    case "android":
      return APP_CONFIG.androidStoreUrl;
    case "both":
      return APP_CONFIG.siteUrl + "/telechargement";
  }
}

/**
 * Détecte la plateforme depuis l'user-agent (côté serveur) ou window.navigator (côté client).
 */
export function detectPlatform(userAgent?: string): Platform {
  const ua = (userAgent ?? (typeof navigator !== "undefined" ? navigator.userAgent : "")).toLowerCase();
  if (/iphone|ipad|ipod/.test(ua)) return "ios";
  if (/android/.test(ua)) return "android";
  return "both";
}

/**
 * Données du QR code (encodage d'une URL de téléchargement universelle).
 * Le QR est généré côté client via une bibliothèque ou une API externe sans tracking.
 */
export function qrCodeDataUrl(url: string): string {
  // Retourne l'URL à encoder ; le rendu QR se fait dans le composant QRCode.
  return url;
}
