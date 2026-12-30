import type { Metadata } from "next";
import "../styles/globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { DownloadBanner } from "@/components/layout/navbar";
import { InstallBanner, SkipLink } from "@/components/layout/install-banner";

export const metadata: Metadata = {
  title: "PronoPay — Analyses sportives & pronostics",
  description:
    "Découvrez PronoPay : analyses sportives, pronostics et suivi de performance. Téléchargez l'application mobile iOS/Android.",
  openGraph: {
    title: "PronoPay — Analyses sportives & pronostics",
    description:
      "Découvrez PronoPay : analyses sportives, pronostics et suivi de performance. Téléchargez l'application mobile iOS/Android.",
    type: "website",
    locale: "fr_FR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="antialiased">
        <SkipLink />
        <Navbar isHome />
        <main id="main-content">{children}</main>
        <InstallBanner />
        <DownloadBanner />
        <Footer />
      </body>
    </html>
  );
}
