"use client";

import { Button } from "@/components/ui/button";

const SCREENS = [
  {
    id: "home",
    title: "Accueil",
    desc: "Vue d'ensemble des analyses et actions rapides.",
    img: "/mockups/app-accueil.png",
    alt: "Écran d'accueil de l'application PronoPay",
  },
  {
    id: "coupons",
    title: "Coupons",
    desc: "Consultation et vérification des coupons.",
    img: "/mockups/app-coupons.png",
    alt: "Écran des coupons",
  },
  {
    id: "referral",
    title: "Parrainage",
    desc: "Programme de parrainage et réseaux actifs.",
    img: "/mockups/app-parrainer.png",
    alt: "Écran du parrainage",
  },
  {
    id: "resultats",
    title: "Résultats",
    desc: "Consultation des résultats et des analyses.",
    img: "/mockups/app-resultats.png",
    alt: "Écran des résultats",
  },
  {
    id: "contact",
    title: "Contact",
    desc: "Centre d'aide et formulaire de contact.",
    img: "/mockups/app-contact.png",
    alt: "Écran de contact",
  },
];

export function AppPreview() {
  return (
    <section className="py-12 md:py-16 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Aperçu de l'application</h2>
          <p className="mt-3 md:mt-4 text-muted-foreground">Découvrez les écrans clés avant de télécharger.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {SCREENS.map((screen) => (
            <div
              key={screen.id}
              className="rounded-xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition group"
            >
              <div className="aspect-[9/16] bg-muted/30 relative overflow-hidden">
                <img
                  src={screen.img}
                  alt={screen.alt}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded">
                  {screen.title}
                </div>
              </div>
              <div className="p-3 md:p-4">
                <h3 className="font-semibold text-sm md:text-base text-foreground">{screen.title}</h3>
                <p className="mt-1 text-xs md:text-sm text-muted-foreground">{screen.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 md:mt-12 text-center">
          <Button asChild>
            <a href="/telechargement">Télécharger PronoPay</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
