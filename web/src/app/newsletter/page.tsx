import { NewsletterForm } from "@/components/forms/newsletter-form";

export default function NewsletterPage() {
  return (
    <section className="py-12 md:px-8 max-w-md mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Newsletter</h1>
        <p className="mt-2 text-muted-foreground">
          Recevez les actualités de PronoPay. Rechargez et retirez instantanément, sans frais.
        </p>
      </div>
      <div className="rounded-xl border border-border bg-card shadow-sm p-8">
        <NewsletterForm />
      </div>
    </section>
  );
}
