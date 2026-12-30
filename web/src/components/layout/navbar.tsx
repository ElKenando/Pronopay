"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar({ isHome }: { isHome?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Accueil" },
    { href: "/app-preview", label: "Aperçu app" },
    { href: "/faq", label: "FAQ" },
    { href: "/telechargement", label: "Télécharger" },
  ];

  return (
    <nav
      className={[
        "fixed top-0 left-0 right-0 z-40 border-b border-border bg-background/80 backdrop-blur-md",
        scrolled ? "shadow-sm" : "",
      ].join(" ")}
    >
      <div className="flex items-center justify-between h-16 px-4 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="PronoPay — accueil"
        >
          <img
            src="/logo-pronopay.jpeg"
            alt="Logo PronoPay"
            className="w-9 h-9 rounded-lg object-cover"
          />
          <span className="font-bold text-lg tracking-tight text-foreground">PronoPay</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={[
                "text-sm font-medium transition-colors",
                pathname === item.href ? "text-primary" : "text-muted-foreground hover:text-primary",
              ].join(" ")}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button size="sm" asChild className="hidden sm:inline-flex">
            <a href="/telechargement">Télécharger l'app</a>
          </Button>
          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-primary"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={[
                "block text-sm font-medium py-2 px-3 rounded-md transition-colors",
                pathname === item.href ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-primary",
              ].join(" ")}
            >
              {item.label}
            </Link>
          ))}
          <Button size="sm" asChild className="w-full">
            <a href="/telechargement">Télécharger l'app</a>
          </Button>
        </div>
      )}
    </nav>
  );
}

export function DownloadBanner({ dismissible = true }: { dismissible?: boolean }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <section className="relative bg-success text-success-foreground px-4 py-4 md:px-8 lg:flex lg:items-center lg:justify-between gap-4 overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-start gap-3 lg:max-w-[70%]">
        <h3 className="font-semibold text-lg">Téléchargez PronoPay</h3>
        <p className="text-sm opacity-90">
          Analyses, pronostics et suivi de performance. Disponible sur iOS et Android.
        </p>
      </div>
      <div className="flex flex-col items-start gap-2 lg:items-center mt-4 lg:mt-0">
        <div className="flex flex-wrap gap-2">
          <a
            href="https://apps.apple.com/app/pronopay"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-2 rounded-lg bg-white text-success-foreground font-semibold text-sm hover:bg-gray-100 transition"
            aria-label="Télécharger sur l'App Store"
          >
            <span className="text-xs font-bold">Disponible sur</span>
            <span className="font-bold">App Store</span>
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.pronopay.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-2 rounded-lg bg-white text-success-foreground font-semibold text-sm hover:bg-gray-100 transition"
            aria-label="Télécharger sur Google Play"
          >
            <span className="text-xs font-bold">Disponible sur</span>
            <span className="font-bold">Google Play</span>
          </a>
        </div>
        <div className="flex items-center gap-2 text-xs opacity-90">
          <span>QR :</span>
          <a href="/telechargement" className="text-success-foreground underline underline-offset-2">
            Scanner le QR
          </a>
        </div>
      </div>
      {dismissible && (
        <button
          onClick={() => setDismissed(true)}
          className="absolute top-3 right-3 text-success-foreground/60 hover:text-success-foreground transition"
          aria-label="Fermer la bannière"
        >
          ✕
        </button>
      )}
    </section>
  );
}
