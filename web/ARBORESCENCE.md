---
title: PronoPay Web — Arborescence complète du projet
---

# Arborescence du projet web PronoPay

```
web/                              # Site vitrine & portail utilisateur PronoPay
├── README.md                     # Lancement, développement, déploiement
├── SECURITY.md                   # Choix de sécurité & points d'audit
├── ARCHITECTURE.md               # Ce document (choix techniques)
├── ARBORESCENCE.md               # Arborescence complète
├── CHECKLIST-DEPLOIEMENT.md      # Checklist déploiement & audit sécurité
├── package.json                  # Dépendances (Next.js 14, TypeScript, Tailwind, Zod, etc.)
├── tsconfig.json                 # TS strict
├── next.config.js                # Next.js config (headers, rewrites, CSP)
├── tailwind.config.ts            # Design tokens (couleurs fintech/sport-tech)
├── postcss.config.js
├── .env.example                  # Variables d'environnement (sans secrets réels)
├── .gitignore
├── public/
│   ├── favicon.ico
│   ├── og-image.png
│   ├── qr-pronopay.png           # QR code de téléchargement (généré)
│   └── mockups/                  # Maquettes écrans app (PNG/SVG statiques)
│       ├── home.png
│       ├── pronostics.png
│       ├── stats.png
│       └── historique.png
├── src/
│   ├── app/                      # Next.js App Router (routes)
│   │   ├── layout.tsx            # Layout racine (fonts, metadata, CSP nonce provider)
│   │   ├── page.tsx              # Accueil (Hero + sections réassurance + CTA téléchargement)
│   │   ├── app-preview/          # Aperçu interactif de l'app (mockups)
│   │   │   └── page.tsx
│   │   ├── stats/                # Statistiques lecture seule (mockées)
│   │   │   └── page.tsx
│   │   ├── classement/           # Classement fictif (démo)
│   │   │   └── page.tsx
│   │   ├── faq/                  # FAQ
│   │   │   └── page.tsx
│   │   ├── aide/                 # Centre d'aide
│   │   │   └── page.tsx
│   │   ├── telechargement/       # Page dédiée téléchargement (badges stores, QR, deep links)
│   │   │   └── page.tsx
│   │   ├── contact/              # Formulaire contact (rate limited)
│   │   │   └── page.tsx
│   │   ├── newsletter/           # Inscription newsletter (rate limited)
│   │   │   └── page.tsx
│   │   ├── waitlist/             # Waitlist (rate limited)
│   │   │   └── page.tsx
│   │   ├── mentions-legales/     # Pages légales
│   │   │   └── page.tsx
│   │   ├── cgu/                  # Conditions d'utilisation
│   │   │   └── page.tsx
│   │   ├── confidentialite/      # Politique de confidentialité
│   │   │   └── page.tsx
│   │   ├── api/                  # Route Handlers (API serveur)
│   │   │   ├── contact/route.ts
│   │   │   ├── newsletter/route.ts
│   │   │   ├── waitlist/route.ts
│   │   │   └── stats/route.ts    # Stats publiques lecture seule (mockées)
│   │   └── opengraph-image.tsx   # OG image dynamique
│   ├── components/               # Composants UI
│   │   ├── ui/                   # Composants bas (design system)
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── separator.tsx
│   │   │   └── dialog.tsx
│   │   ├── sections/             # Sections de page (Hero, Trust, AppPreview, etc.)
│   │   │   ├── hero.tsx
│   │   │   ├── download-banner.tsx    # Bannière sticky installation
│   │   │   ├── trust-section.tsx      # Réassurance (sécurité, transparence, méthodologie)
│   │   │   ├── app-preview.tsx        # Aperçu interactif app
│   │   │   ├── stats-section.tsx
│   │   │   ├── classement-section.tsx
│   │   │   ├── faq-section.tsx
│   │   │   └── footer.tsx
│   │   ├── forms/                # Formulaires validés (Zod)
│   │   │   ├── contact-form.tsx
│   │   │   ├── newsletter-form.tsx
│   │   │   └── waitlist-form.tsx
│   │   ├── layout/               # Navbar, Breadcrumbs, SkipLink
│   │   │   ├── navbar.tsx
│   │   │   └── skip-link.tsx
│   │   └── install-modal.tsx     # Modale contextuelle installation (non bloquante)
│   ├── lib/                      # Bibliothèques utilitaires
│   │   ├── security.ts           # Headers CSP, CSRF, sanitization, helpers
│   │   ├── rate-limit.ts         # Rate limiting in-memory (par IP)
│   │   ├── validation.ts         # Schémas Zod (contact, newsletter, waitlist)
│      ├── sanitize.ts            # Sanitization entrées (échappement HTML, etc.)
│   │   ├── deep-links.ts         # Liens profonds app (iOS/Android universal links)
│   │   └── mock-data.ts          # Données mockées (stats, pronostics, classements, FAQ)
│   ├── hooks/                    # Hooks React personnalisés
│   │   ├── use-mobile.tsx        # Détection mobile
│   │   ├── use-install-banner.tsx# Logique bannière sticky installation
│   ├── types/                    # Types TypeScript globaux
│   │   └── index.ts
│   ├── styles/                   # Styles globaux
│   │   └── globals.css           # Tailwind directives + design tokens CSS
│   └── middleware.ts             # Middleware Next.js (sécurité, CSP nonce)
├── tests/                        # Tests de base
│   ├── security.test.ts          # Tests headers CSP / XSS / CSRF
│   ├── validation.test.ts        # Tests schémas Zod
│   └── routes.test.ts            # Tests routes publiques
├── playwright.config.ts          # Config E2E (optionnel)
└── vercel.json                   # Config déploiement Vercel (optionnel)
```

# Conventions

- **Aucune** route ne manipule de solde, de dépôt, de retrait ou de paiement.
- Les données affichées (stats, pronostics, classements) sont **mockées/fictives** (`src/lib/mock-data.ts`).
- L'authentification "espace membre" a été retirée : aucun login, aucun token, aucun espace privé.
- Tous les formulaires sont protégés par rate limiting + validation Zod.
- Les liens de téléchargement pointent vers l'App Store, le Google Play Store et un QR code, avec deep links `pronopay://`.
