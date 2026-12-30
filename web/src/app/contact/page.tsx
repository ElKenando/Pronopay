import { ContactForm } from "@/components/forms/contact-form";

export default function ContactPage() {
  return (
    <section className="py-12 md:px-8 max-w-2xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
        <p className="mt-2 text-muted-foreground">
          Une question ? Écrivez-nous. Aucune donnée financière n'est collectée ici.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-sm p-8 md:p-12">
        <ContactForm />
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-8 text-sm">
        <div className="rounded-xl border border-border bg-secondary p-6">
          <h3 className="font-semibold mb-2">E-mail</h3>
          <p className="text-muted-foreground">contact@pronopay.example</p>
        </div>
        <div className="rounded-xl border border-border bg-secondary p-6">
          <h3 className="font-semibold mb-2">Horaires</h3>
          <p className="text-muted-foreground">Lun–Ven, 9h–18h (heure de Lomé)</p>
        </div>
      </div>
    </section>
  );
}
