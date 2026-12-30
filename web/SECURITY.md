# SECURITY.md — PronoPay Web

## Périmètre
Site vitrine & portail de consultation de l'écosystème PronoPay.
**Aucun flux financier réel** : pas de dépôt, retrait, paiement, solde encaissable.

## Choix de sécurité implémentés

| Couche | Mesure |
|--------|--------|
| Headers HTTP | HSTS, X-Content-Type-Options, X-Frame-Options (DENY), Referrer-Policy, Permissions-Policy (désactive caméra/micro/géolocalisation/paiement/USB/capteurs), X-XSS-Protection |
| CSP | Politique stricte par défaut (next.config.js + middleware). Scripts inline via nonce uniquement. Pas d'éval. |
| XSS | Échappement systématique des entrées utilisateur. Aucun `dangerouslySetInnerHTML` non maîtrisé. |
| CSRF | Formulaires protégés par token CSRF généré côté serveur + cookie SameSite=Strict/Lax. |
| Clickjacking | `X-Frame-Options: DENY` + CSP `frame-ancestors 'none'`. |
| Validation | Schémas Zod côté client et serveur (contact, newsletter, waitlist). |
| Rate limiting | Middleware in-memory par IP sur les routes API publiques (contact, newsletter, waitlist). |
| Secrets | Variables d'environnement uniquement. Aucune clé privée côté client (`NEXT_PUBLIC_*` réservé aux URLs publiques). |
| Données | Stats, pronostics, classements : données mockées/fictives uniquement. |

## Points à auditer avant production

1. Remplacer `AUTH_COOKIE_SECRET` par une valeur forte (≥ 32 chars aléatoires).
2. Déployer derrière un reverse proxy (Nginx/Vercel/Cloudflare) qui renvoie les headers HSTS/CSP.
3. Activer un WAF (Cloudflare / AWS WAF) avec règles anti-bot et rate limiting complémentaire.
4. Confirmer les URLs de téléchargement (App Store / Google Play) et le schéma de deep link `pronopay://`.
5. Vérifier l'absence de toute route ou composant manipulant un solde, un dépôt, un retrait ou un paiement (grep sur `deposit|withdraw|payment|balance|solde|recharge`).
6. Tester la CSP en mode `report-only` puis bloquant.
7. Confirmer que les cookies de session sont `Secure` uniquement en HTTPS.
8. Audit des dépendances (`npm audit`) et verrouillage des versions (lockfile).

## Contact sécurité
security@pronopay.example
