"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { qrCodeDataUrl } from "@/lib/deep-links";

export function InstallModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [dismissedForever, setDismissedForever] = useState(false);
  if (!open || dismissedForever) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative bg-card p-6 md:p-8 rounded-2xl border border-border shadow-xl max-w-md w-full mx-4">
        <div className="flex justify-between items-start mb-4">
          <h2 id="install-modal-title" className="text-xl font-bold">
            Ouvrez dans l'application
          </h2>
          <button
            onClick={() => {
              setDismissedForever(true);
              onClose();
            }}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>
        <p className="text-muted-foreground mb-6 text-sm">
          Continuez l'expérience PronoPay dans l'application mobile.
        </p>
        <div className="flex flex-col gap-3 mb-6">
          <Button className="w-full" onClick={onClose}>
            Ouvrir l'App Store
          </Button>
          <Button variant="outline" className="w-full" onClick={onClose}>
            Ouvrir Google Play
          </Button>
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Ne plus afficher</span>
          <button
            onClick={() => setDismissedForever(true)}
            className="rounded p-1 hover:bg-accent"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
