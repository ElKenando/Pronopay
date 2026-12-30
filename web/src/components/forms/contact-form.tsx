"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { contactSchema } from "@/lib/validation";
import { sanitizeText, sanitizeEmail, containsScript } from "@/lib/sanitize";
import { contactRateLimiter } from "@/lib/rate-limit";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [fields, setFields] = useState({ name: "", email: "", subject: "", message: "", website: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const payload = {
      name: sanitizeText(fields.name),
      email: sanitizeEmail(fields.email),
      subject: sanitizeText(fields.subject),
      message: sanitizeText(fields.message),
      website: fields.website,
    };

    // Anti-bot honeypot
    if (payload.website) {
      setStatus("success"); // faux succès pour ne pas révéler le piège
      return;
    }

    // Détection script côté client (complément)
    const raw = `${payload.name} ${payload.subject} ${payload.message}`;
    if (containsScript(raw)) {
      setStatus("error");
      setError("Message invalide.");
      return;
    }

    // Rate limiting côté client (indicatif ; le serveur vérifie aussi)
    const limit = contactRateLimiter.consume("contact");
    if (!limit.allowed) {
      setStatus("error");
      setError("Trop de requêtes. Réessayez plus tard.");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "Échec de l'envoi.");
        return;
      }
      setStatus("success");
      setFields({ name: "", email: "", subject: "", message: "", website: "" });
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
        <label className="text-sm font-medium text-foreground">Sujet</label>
        <Input
          value={fields.subject}
          onChange={(e) => setFields({ ...fields, subject: e.target.value })}
          placeholder="Demande d'information"
          required
          maxLength={120}
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Message</label>
        <textarea
          value={fields.message}
          onChange={(e) => setFields({ ...fields, message: e.target.value })}
          rows={5}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-1 placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          required
          maxLength={2000}
        />
      </div>
      {/* Honeypot caché */}
      <div style={{ display: "none" }}>
        <label>Ne pas remplir ce champ</label>
        <Input value={fields.website} onChange={(e) => setFields({ ...fields, website: e.target.value })} />
      </div>

      {status === "error" && (
        <div className="rounded-md bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}
      {status === "success" && (
        <div className="rounded-md bg-success/10 border border-success/20 px-4 py-3 text-sm text-success">
          Message envoyé avec succès.
        </div>
      )}

      <Button type="submit" disabled={status === "sending"} className="w-full md:w-auto">
        {status === "sending" ? "Envoi en cours..." : "Envoyer"}
      </Button>
    </form>
  );
}
