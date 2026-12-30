"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="relative px-4 py-8 md:px-8 lg:px-0 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
              <span className="w-1.5 h-1 rounded-full bg-accent animate-pulse" />
              Disponible sur iOS &amp; Android
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-foreground text-balance">
              PronoPay — l&apos;application de référence pour vos analyses sportives.
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg">
              Rechargez votre compte et effectuez des retraits instantanément, sans frais.
              Avec PronoPay, un service client proche de vous accompagne vos opérations.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <a href="/telechargement">Télécharger l&apos;app</a>
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                <a href="/app-preview">Voir l&apos;aperçu</a>
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-success" />
                Sécurisé par design
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-success" />
                Données protégées
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-success" />
                Recharges & retraits sans frais
              </span>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex flex-col items-center gap-6">
            <img
              src="/mockups/acceuil.jpeg"
              alt="Aperçu écran d'accueil de l'application PronoPay"
              className="w-full max-w-[340px] sm:max-w-[380px] rounded-3xl border border-gold/30 shadow-2xl object-cover bg-white"
            />
            <div className="w-full max-w-[380px] flex flex-col gap-3">
              <a
                href="https://apps.apple.com/app/pronopay"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-4.5 rounded-2xl bg-white text-navy font-black text-sm shadow-xl border border-gold/50 hover:bg-gold/10 hover:border-gold transition-all duration-200"
                aria-label="Télécharger sur l'App Store"
              >
                <span className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-navy">Disponible sur</span>
                  <span className="text-base font-black text-navy">App Store</span>
                </span>
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.pronopay.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-4.5 rounded-2xl bg-white text-navy font-black text-sm shadow-xl border border-gold/50 hover:bg-gold/10 hover:border-gold transition-all duration-200"
                aria-label="Télécharger sur Google Play"
              >
                <span className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-navy">Disponible sur</span>
                  <span className="text-base font-black text-navy">Google Play</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 border-t border-border pt-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">12k+</div>
            <div className="text-xs text-muted-foreground">Utilisateurs</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">3</div>
            <div className="text-xs text-muted-foreground">Pays</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">24/7</div>
            <div className="text-xs text-muted-foreground">Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}
