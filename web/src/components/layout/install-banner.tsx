"use client";

import { useEffect, useState } from "react";

export function InstallBanner({ onClose }: { onClose?: () => void }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // Afficher après un court délai, une seule fois par session (stockage sessionStorage non sensible)
    const key = "pronopay_install_banner_dismissed";
    const dismissed = sessionStorage.getItem(key);
    if (!dismissed) {
      const t = setTimeout(() => setShown(true), 2500);
      return () => clearTimeout(t);
    }
  }, []);

  if (!shown) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 flex items-center gap-3 rounded-xl border border-border bg-card shadow-lg p-4 md:p-6 max-w-md mx-auto animate-in slide-in-from-bottom-4">
      <div className="flex-1">
        <h3 className="font-bold text-sm">Téléchargez PronoPay</h3>
        <p className="text-xs text-muted-foreground">Disponible sur iOS et Android</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => {
            sessionStorage.setItem("pronopay_install_banner_dismissed", "1");
            setShown(false);
            onClose?.();
          }}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition"
        >
          Installer
        </button>
        <button
          onClick={() => {
            sessionStorage.setItem("pronopay_install_banner_dismissed", "1");
            setShown(false);
            onClose?.();
          }}
          className="px-2 py-1.5 rounded-lg text-muted-foreground hover:bg-accent text-xs"
          aria-label="Fermer"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded"
    >
      Passer au contenu principal
    </a>
  );
}
