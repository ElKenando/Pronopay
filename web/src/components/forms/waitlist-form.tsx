"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { waitlistSchema } from "@/lib/validation";
import { sanitizeText, sanitizeEmail, containsScript } from "@/lib/sanitize";
import { waitlistRateLimiter } from "@/lib/rate-limit";

export function WaitlistForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [fields, setFields] = useState({ name: "", email: "", platform: "both" as const, website: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const payload = {
      name: sanitizeText(fields.name),
      email: sanitizeEmail(fields.email),
      platform: fields.platform,
      website: fields.website,
    };

    if (payload.website) {
      setStatus("success");
      return;
    }
    if (containsScript(payload.name)) {
      setStatus("error");
      setError("Nom invalide.");
      return;
    }

    const limit = waitlistRateLimiter.consume("waitlist");
    if (!limit.allowed) {
      setStatus("error");
      setError("Trop de requêtes. Réessayez plus tard.");
      return;
    }

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "Échec de l'inscription.");
        return;
      }
      setStatus("success");
      setFields({ name: "", email: "", platform: "both", website: "" });
    } catch {
      setStatus("error");
      setError("Erreur réseau. Réessayez plus tard.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Nom</label>
          <Input
            value={fields.name}
            onChange={(e) => setFields({ ...fields, name: e.target.value })}
            placeholder="Ex. Jean Dupont"
            required
            maxLength={80}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">E-mail</label>
          <Input
            type="email"
            value={fields.email}
            onChange={(e) => setFields({ ...fields, email: e.target.value })}
            placeholder="exemple@domaine.com"
            required
            maxLength={120}
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Plateforme</label>
        <div className="grid grid-cols-3 gap-2">
          {["ios", "android", "both"].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setFields({ ...fields, platform: p as const })}
              className={[
                "px-3 py-2 rounded-md border text-sm font-medium transition",
                fields.platform === p
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-input hover:bg-secondary",
              ].join(" ")}
            >
              {p === "ios" ? "iOS" : p === "android" ? "Android" : "Les deux"}
            </button>
          ))}
        </div>
        <input type="hidden" value={fields.platform} />
      </div>
      <div style={{ display: "none" }}>
        <label>Ne pas remplir</label>
        <Input value={fields.website} onChange={(e) => setFields({ ...fields, website: e.target.value })} />
      </div>

      {status === "error" && (
        <div className="rounded-md bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}
      {status === "success" && (
        <div className="rounded-md bg-success/10 border border-success/20 px-4 py-3 text-sm text-success">
          Vous êtes sur la liste d'attente.
        </div>
      )}

      <Button type="submit" disabled={status === "sending"} className="w-full md:w-auto">
        {status === "sending" ? "Envoi en cours…" : "Rejoindre la liste"}
      </Button>
    </form>
  );
}
