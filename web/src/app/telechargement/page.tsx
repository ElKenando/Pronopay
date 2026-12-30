import Link from "next/link";

export default function TelechargementPage() {
  return (
    <section className="py-12 md:px-8 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight">Télécharger PronoPay</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Disponible sur iOS et Android. Aucune opération financière sur le site web —
          toutes les actions se font dans l'application mobile.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-8 md:p-12 shadow-sm">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl font-semibold mb-6">L'application mobile</h2>
            <ul className="space-y-4 text-sm text-muted-foreground max-w-md">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">✓</span>
                Analyses et pronostics sportifs
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">✓</span>
                Suivi de performance et historique
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">✓</span>
                Authentification sécurisée (PIN + OTP + biométrie)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">✓</span>
                Données protégées, aucun secret côté client
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-center gap-4">
            <a
              href="https://apps.apple.com/app/pronopay"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-4 rounded-xl bg-white text-primary font-semibold text-sm shadow hover:bg-gray-50 transition border border-border"
              aria-label="Télécharger sur l'App Store"
            >
              <span className="text-xs font-bold tracking-tighter uppercase">Disponible sur</span>
              <span className="font-bold">App Store</span>
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.pronopay.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-4 rounded-xl bg-white text-primary font-semibold text-sm shadow hover:bg-gray-50 transition border border-border"
              aria-label="Télécharger sur Google Play"
            >
              <span className="text-xs font-bold tracking-tighter uppercase">Disponible sur</span>
              <span className="font-bold">Google Play</span>
            </a>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-border bg-secondary p-6">
          <h3 className="font-semibold mb-4">QR code de téléchargement</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Scannez ce QR code avec votre appareil pour ouvrir la page de téléchargement adaptée.
          </p>
          <div className="flex items-center justify-center">
            <svg
              width="160"
              height="160"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="bg-white p-4 rounded-lg"
            >
              <rect width="100" height="100" fill="none" />
              <rect x="20" y="20" width="60" height="60" />
              <path d="M20 20h60v60H20z" />
            </svg>
          </div>
          <p className="mt-4 text-xs text-muted-foreground text-center">
            Lien encodé : https://pronopay.example/telechargement
          </p>
        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>
            Vous utilisez déjà l'app ? <Link href="/">Ouvrir via deep link pronopay://</Link>
          </p>
          <p className="mt-2 text-xs">
            Deep link : <code className="bg-secondary rounded px-1">pronopay://</code>
          </p>
        </div>
      </div>
    </section>
  );
}
