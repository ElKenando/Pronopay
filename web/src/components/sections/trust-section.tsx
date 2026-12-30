"use client";

const TRUST_ITEMS = [
  {
    title: "Sécurité par design",
    body: "Aucune clé privée côté client. Les secrets restent côté serveur (BFF) et l'app utilise le Keystore/Keychain de l'appareil.",
    icon: "🔒",
  },
  {
    title: "Recharges & retraits instantanés",
    body: "Rechargez votre compte et effectuez des retraits instantanément, sans frais, directement depuis l'application. Notre service client est à vos côtés.",
    icon: "⚡",
  },
  {
    title: "Authentification forte",
    body: "PIN + OTP + biométrie dans l'app. Session courte, cookie httpOnly, aucun token sensible en localStorage.",
    icon: "🔐",
  },
  {
    title: "Transparence des données",
    body: "Aucune donnée personnelle n'est affichée sur ce site. Vos données réelles restent dans l'application.",
    icon: "📊",
  },
];

export function TrustSection() {
  return (
    <section className="py-16 border-y border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Conçu pour la confiance</h2>
          <p className="mt-4 text-muted-foreground">Une approche rigoureuse de la sécurité et de la transparence.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_ITEMS.map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card p-6 hover:shadow-sm transition"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                <span className="text-lg">{item.icon}</span>
              </div>
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
