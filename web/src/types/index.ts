export type Platform = "ios" | "android" | "both";
export type PronosticConfidence = "Faible" | "Moyen" | "Élevé";

export interface StatItem {
  label: string;
  value: string;
  hint?: string;
}

export interface PronosticItem {
  id: string;
  match: string;
  league: string;
  prediction: string;
  odds: string;
  confidence: PronosticConfidence;
}

export interface ClassementEntry {
  rank: number;
  name: string;
  points: number;
  wins: number;
  losses: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}
