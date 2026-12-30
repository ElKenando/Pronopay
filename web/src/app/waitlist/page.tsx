import { WaitlistForm } from "@/components/forms/waitlist-form";

export default function WaitlistPage() {
  return (
    <section className="py-12 md:px-8 max-w-md mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Liste d'attente</h1>
        <p className="mt-2 text-muted-foreground">
          Soyez parmi les premiers à tester PronoPay.
        </p>
      </div>
      <div className="rounded-xl border border-border bg-card shadow-sm p-8">
        <WaitlistForm />
      </div>
    </section>
  );
}
