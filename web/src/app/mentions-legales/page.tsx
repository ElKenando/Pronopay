export default function MentionsLegalesPage() {
  return (
    <section className="py-12 md:px-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold tracking-tight mb-8">Mentions légales</h1>
      <div className="prose prose-sm max-w-none space-y-6 text-sm text-muted-foreground">
        <p>
          <strong>Éditeur :</strong> PronoPay — site vitrine et portail de consultation.
        </p>
        <p>
          <strong>Hébergeur :</strong> Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.
        </p>
        <p>
          <strong>Responsabilité :</strong> Ce site ne propose aucun service financier. Aucun dépôt,
          retrait ou paiement n'est réalisé sur le site. Les opérations financières se font dans
          l'application mobile PronoPay.
        </p>
        <p>
          <strong>Données personnelles :</strong> Aucune donnée utilisateur n'est stockée sur le site
          au-delà des formulaires de contact/newsletter/waitlist, utilisés uniquement pour répondre
          aux demandes.
        </p>
      </div>
    </section>
  );
}
