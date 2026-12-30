"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { newsletterSchema } from "@/lib/validation";
import { sanitizeEmail, containsScript } from "@/lib/sanitize";
import { newsletterRateLimiter } from "@/lib/rate-limit";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const payload = { email: sanitizeEmail(email), website };

    if (payload.website) {
      setStatus("success");
      return;
    }
    if (containsScript(payload.email)) {
      setStatus("error");
      setError("Adresse invalide.");
      return;
    }

    const limit = newsletterRateLimiter.consume("newsletter");
    if (!limit.allowed) {
      setStatus("error");
      setError("Trop de requêtes. Réessayez plus tard.");
      return;
    }

    try {
      const res = await fetch("/api/newsletter", {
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
      setEmail("");
      setWebsite("");
    } catch {
      setStatus("error");
      setError("Erreur réseau. Réessayez plus tard.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="exemple@domaine.com"
          required
          className="flex-1"
        />
        <Button type="submit" disabled={status === "sending"} className="whitespace-nowrap">
          {status === "sending" ? "En cours…" : "S'abonner"}
        </Button>
      </div>
      <div style={{ display: "none" }}>
        <label>Ne pas remplir</label>
        <Input value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      {status === "error" && (
        <div className="rounded-md bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}
      {status === "success" && (
        <div className="rounded-md bg-success/10 border border-success/20 px-4 py-3 text-sm text-success">
          Inscription confirmée.
        </div>
      )}
    </form>
  );
}
