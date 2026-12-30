"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary text-muted-foreground">
      <div className="px-4 py-8 md:px-8 lg:px-0">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                P
              </div>
              <span className="font-bold text-lg">PronoPay</span>
            </div>
            <p className="text-sm leading-relaxed">
              PronoPay : rechargez et retirez instantanément sans frais. Service client proche de vous.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Produit</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/app-preview" className="hover:text-primary transition">
                  Aperçu de l'app
                </Link>
              </li>
              <li>
                <Link href="/telechargement" className="hover:text-primary transition">
                  Téléchargement
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Ressources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/faq" className="hover:text-primary transition">FAQ</Link>
              </li>
              <li>
                <Link href="/aide" className="hover:text-primary transition">Centre d'aide</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Légales</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/mentions-legales" className="hover:text-primary transition">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="/cgu" className="hover:text-primary transition">CGU</Link>
              </li>
              <li>
                <Link href="/confidentialite" className="hover:text-primary transition">
                  Confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} PronoPay. Tous droits réservés.</p>
          <p className="text-xs max-w-xs">
            Rechargez et retirez instantanément sans frais. Service client proche de vous.
          </p>
        </div>
      </div>
    </footer>
  );
}
