export default function AidePage() {
  return (
    <section className="py-12 md:px-8 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Centre d'aide</h1>
        <p className="mt-2 text-muted-foreground">
          Guides et ressources pour bien démarrer avec PronoPay.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Premiers pas",
            body: "Téléchargez l'app, créez votre compte et explorez les analyses du jour.",
          },
          {
            title: "Pronostics",
            body: "Comment lire les cotes, les niveaux de confiance et les prédictions.",
          },
          {
            title: "Sécurité",
            body: "PIN, OTP, biométrie et protection de vos données dans l'application.",
          },
          {
            title: "Historique",
            body: "Consultez vos prédictions passées et vos reçus.",
          },
          {
            title: "Compatibilité",
            body: "PronoPay est disponible sur iOS et Android.",
          },
          {
            title: "Contact",
            body: "Besoin d'aide ? Écrivez-nous via le formulaire de contact.",
          },
        ].map((item, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-6 hover:shadow-sm transition">
            <h3 className="font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
        Ce centre d'aide est informatif. Aucune opération financière n'est réalisable depuis cette page.
      </div>
    </section>
  );
}
