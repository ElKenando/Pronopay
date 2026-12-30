# Checklist de déploiement & audit sécurité — PronoPay Web

## 1. DNS & TLS
- [ ] Domaine `pronopay.example` résolu et pointant vers l'hébergeur (Vercel / Nginx / cloud).
- [ ] Certificat TLS valide (Let's Encrypt ou équivalent), TLS 1.2/1.3 uniquement.
- [ ] Redirection HTTP → HTTPS forcée.
- [ ] HSTS activé (`max-age=31536000; includeSubDomains; preload`).

## 2. Variables d'environnement
- [ ] `.env.local` / `.env.production` configuré (aucun secret committé).
- [ ] `NEXT_PUBLIC_*` contient uniquement des URLs publiques (stores, deep links).
- [ ] `AUTH_COOKIE_SECRET` forte (≥ 32 caractères aléatoires).
- [ ] Aucune clé API de paiement, aucune clé privée côté client.

## 3. Headers & CSP
- [ ] `X-Content-Type-Options: nosniff` présent.
- [ ] `X-Frame-Options: DENY` présent.
- [ ] `Referrer-Policy: strict-origin-when-cross-origin` présent.
- [ ] `Permissions-Policy` restreint (caméra, micro, géolocalisation, paiement, USB, capteurs désactivés).
- [ ] CSP stricte appliquée, pas d'`unsafe-eval` ni d'`unsafe-inline` sans nonce.
- [ ] `frame-ancestors 'none'` dans la CSP.

## 4. Formulaires & rate limiting
- [ ] Contact, newsletter, waitlist protégés par rate limiting (par IP).
- [ ] Validation Zod côté client ET serveur sur tous les formulaires.
- [ ] Token CSRF + cookie SameSite sur les formulaires modifiant l'état.
- [ ] Messages d'erreur génériques (pas de fuite d'information interne).

## 5. Authentification
- [ ] **Aucune page de connexion, aucun espace membre, aucun stockage de token.**
- [ ] Aucune route `/auth`, `/login` ou `/espace-membre` (supprimées).
- [ ] Aucun token stocké dans `localStorage` ou `sessionStorage` (seuls non-sensibles : flag "bannière déplacée").

## 6. Absence de flux financiers (règle métier stricte)
- [ ] Aucun formulaire de dépôt / retrait / paiement / CB / Mobile Money.
- [ ] Aucun solde encaissable affiché ou modifiable.
- [ ] Aucun bouton d'action financière réelle.
- [ ] Grep `deposit|withdraw|payment|balance|solde|recharge|montant|crédit|débit` : aucun résultat métier (sauf mentions légales/dénégation).
- [ ] Tous les liens "agir" redirigent vers le téléchargement de l'app mobile.

## 7. WAF & anti-bot
- [ ] WAF activé (Cloudflare / AWS WAF / équivalent).
- [ ] Règles anti-bot (CAPTCHA si nécessaire sur formulaires).
- [ ] Monitoring des logs d'erreur et des alertes de sécurité.

## 8. Données
- [ ] Toutes les stats / pronostics / classements sont mockées et identifiées comme fictives.
- [ ] Aucune donnée utilisateur réelle stockée sans consentement (RGPD).

## 9. Tests
- [ ] `npm run typecheck` passe.
- [ ] `npm run lint` passe.
- [ ] `npm test` passe.
- [ ] Test de la CSP en mode report-only puis bloquant.
- [ ] Test mobile responsive (iOS Safari, Android Chrome).
