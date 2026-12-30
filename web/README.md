# PronoPay Web — Vitrine & portail de consultation

Lancez le site en développement :

```bash
cd web
cp .env.example .env.local
# adaptez .env.local si nécessaire (pas de secrets de paiement)
npm install
npm run dev
# http://localhost:3000
```

Typecheck & tests :

```bash
npm run typecheck
npm run lint
npm test
```

Build production :

```bash
npm run build
npm run start
```

## Règle métier

Aucune fonctionnalité de recharge, retrait, paiement ou solde encaissable n'est présente sur ce site.
Les seules actions financières possibles se font dans l'app mobile PronoPay, vers laquelle le site redirige.

## Sécurité

Voir `SECURITY.md` et `CHECKLIST-DEPLOIEMENT.md`.
