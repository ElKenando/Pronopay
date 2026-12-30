export default function ConfidentialitePage() {
  return (
    <section className="py-12 md:px-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold tracking-tight mb-8">Politique de confidentialité</h1>
      <div className="space-y-6 text-sm text-muted-foreground">
        <p>
          Ce site collecte uniquement les données strictement nécessaires au traitement des
          formulaires (contact, newsletter, waitlist) : nom, e-mail, message. Aucune donnée
          financière n'est collectée.
        </p>
        <p>
          Les données sont stockées de manière sécurisée et ne sont jamais vendues à des tiers.
        </p>
        <p>
          Conformément au RGPD, vous pouvez demander l'accès, la rectification ou la suppression
          de vos données à l'adresse contact@pronopay.example.
        </p>
      </div>
    </section>
  );
}
