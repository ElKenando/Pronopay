import Link from "next/link";

export default function AppPreviewPage() {
  return (
    <section className="py-12 md:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight">Aperçu de l'application PronoPay</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Découvrez les écrans clés avant de télécharger. Aucune donnée financière n'est affichée ici.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="h-64 bg-muted/30 flex items-center justify-center text-muted-foreground">
            Écran d'accueil (mockup)
          </div>
          <div className="p-6">
            <h3 className="font-semibold mb-2">Accueil</h3>
            <p className="text-sm text-muted-foreground">
              Vue d'ensemble des analyses, actions rapides et pronostics du jour.
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="h-64 bg-muted/30 flex items-center justify-center text-muted-foreground">
            Écran des pronostics (mockup)
          </div>
          <div className="p-6">
            <h3 className="font-semibold mb-2">Pronostics</h3>
            <p className="text-sm text-muted-foreground">
              Détail des matchs, cotes et niveaux de confiance.
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="h-64 bg-muted/30 flex items-center justify-center text-muted-foreground">
            Écran des statistiques (mockup)
          </div>
          <div className="p-6">
            <h3 className="font-semibold mb-2">Statistiques</h3>
            <p className="text-sm text-muted-foreground">
              Suivi de performance et historique des prédictions.
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="h-64 bg-muted/30 flex items-center justify-center text-muted-foreground">
            Écran de l'historique (mockup)
          </div>
          <div className="p-6">
            <h3 className="font-semibold mb-2">Historique</h3>
            <p className="text-sm text-muted-foreground">
              Consultation des prédictions passées.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-16 bg-primary/5 rounded-2xl border border-primary/10 p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Prêt à essayer ?</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Téléchargez PronoPay sur l'App Store ou Google Play et commencez à analyser les matchs.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://apps.apple.com/app/pronopay"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-5 py-3 rounded-xl bg-white text-primary font-semibold text-sm shadow hover:bg-gray-50 transition"
          >
            <span className="text-xs font-bold tracking-tighter">Disponible sur</span>
            <span className="font-bold">App Store</span>
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.pronopay.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-5 py-3 rounded-xl bg-white text-primary font-semibold text-sm shadow hover:bg-gray-50 transition"
          >
            <span className="text-xs font-bold tracking-tighter">Disponible sur</span>
            <span className="font-bold">Google Play</span>
          </a>
        </div>
      </div>
    </section>
  );
}
