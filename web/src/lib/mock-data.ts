// Données fictives / mockées pour la vitrine PronoPay.
// Aucune donnée réelle, aucun flux financier.

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ: FaqItem[] = [
  {
    question: "Qu'est-ce que PronoPay ?",
    answer:
      "PronoPay est une application mobile d'aide à la décision pour les paris sportifs : analyses, pronostics et suivi de performance. Le site web présente le concept et redirige vers l'application pour toute action.",
  },
  {
    question: "Comment recharger mon compte et effectuer un retrait ?",
    answer:
      "Rechargez votre compte et effectuez des retraits instantanément, sans frais. PronoPay gère tout cela en toute sécurité avec un service client proche de vous.",
  },
  {
    question: "Les statistiques affichées sont-elles réelles ?",
    answer:
      "Aucune statistique n'est affichée sur ce site. Les données personnelles sont disponibles uniquement dans l'application.",
  },
  {
    question: "Comment télécharger l'application ?",
    answer:
      "Utilisez les badges App Store / Google Play ou le QR code sur la page de téléchargement. L'application est disponible sur iOS et Android.",
  },
  {
    question: "Mes données sont-elles protégées ?",
    answer:
      "Oui. Les secrets et clés restent côté serveur (BFF). L'application stocke uniquement un token de session court dans le Keystore/Keychain de l'appareil. Le site web n'utilise jamais de localStorage pour des tokens sensibles.",
  },
];
