import Link from "next/link";

export default function FaqPage() {
  return (
    <section className="py-12 md:px-8 max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">FAQ</h1>
        <p className="mt-2 text-muted-foreground">Toutes vos questions sur PronoPay.</p>
      </div>

      <div className="space-y-4">
        {[
          {
            q: "Qu'est-ce que PronoPay ?",
            a:
              "PronoPay est une application mobile d'aide à la décision pour les paris sportifs : analyses, pronostics et suivi de performance.",
          },
          {
            q: "Comment recharger mon compte et effectuer un retrait ?",
            a:
              "Rechargez votre compte et effectuez des retraits instantanément, sans frais. PronoPay gère tout cela en toute sécurité avec un service client proche de vous.",
          },
          {
            q: "Les statistiques sont-elles réelles ?",
            a:
              "Les statistiques, pronostics et classements présentés ici sont des données de démonstration, à titre illustratif.",
          },
          {
            q: "Comment télécharger l'application ?",
            a:
              "Utilisez les badges App Store / Google Play ou le QR code sur la page de téléchargement.",
          },
          {
            q: "Mes données sont-elles protégées ?",
            a:
              "Oui. Les secrets restent côté serveur. L'application stocke uniquement un token de session court dans le Keystore/Keychain de l'appareil.",
          },
        ].map((item, i) => (
          <div key={i} className="rounded-xl border border-border bg-card overflow-hidden">
            <button
              className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-secondary/30 transition"
            >
              <span className="text-sm font-medium">{item.q}</span>
              <span className="text-muted-foreground">▾</span>
            </button>
            <div className="px-6 pb-4 text-sm text-muted-foreground border-t border-border">
              {item.a}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Link href="/contact" className="text-sm text-primary hover:underline">
          Une question restante ? Contactez-nous
        </Link>
      </div>
    </section>
  );
}
