---
title: PronoPay Web — Architecture & choix techniques
---

# 1. Objectif

Site vitrine + portail de consultation pour l'écosystème PronoPay.
**Aucun flux financier réel** : pas de dépôt, retrait, paiement, solde encaissable.
Objectif principal : conversion vers le téléchargement de l'app mobile PronoPay (iOS/Android/QR/deep links).

# 2. Stack

- Next.js 14 (App Router) + TypeScript strict
- Tailwind CSS + design tokens
- Zod (validation entrées client + serveur)
- Route Handlers pour API (contact, newsletter, waitlist, stats)
- Middleware de sécurité (CSP, HSTS, X-Frame-Options, etc.)

# 3. Justification de l'exclusion recharge/retrait

Le web est un canal marketing/consultation. Les opérations d'argent (dépôt/retrait)
nécessitent le BFF NestJS, l'authentification forte (PIN+OTP+biométrie) et le stockage
sécurisé (Keystore/Keychain) disponibles uniquement dans l'app mobile. Exposer ces flux
sur le web augmenterait la surface d'attaque et violerait la frontière de confiance (P1, P2).
Le web redirige systématiquement vers l'app pour toute action financière.

# 4. Sécurité par défaut

- CSP stricte (nonce-based pour scripts inline)
- Headers : HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options
- Validation Zod côté client et serveur
- Rate limiting in-memory (par IP) sur formulaires
- Pas de tokens sensibles dans localStorage (aucun token côté client).
- Pas de dangerouslySetInnerHTML non maîtrisé

# 5. Structure

Voir ARBORESCENCE.md.
