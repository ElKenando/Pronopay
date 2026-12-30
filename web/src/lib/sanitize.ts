const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "/": "&#47;",
};

export function escapeHtml(input: string): string {
  return input.replace(/[&<>"'/]/g, (ch) => HTML_ENTITIES[ch] ?? ch);
}

export function stripControlChars(input: string): string {
  // Supprime les caractères de contrôle (sauf \n, \r, \t)
  return input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
}

export function sanitizeText(input: string): string {
  return stripControlChars(input).trim();
}

export function sanitizeEmail(input: string): string {
  return stripControlChars(input).trim().toLowerCase();
}

// Vérification basique anti-script (complément Zod)
export function containsScript(input: string): boolean {
  const lower = input.toLowerCase();
  return (
    lower.includes("<script") ||
    lower.includes("javascript:") ||
    lower.includes("onerror=") ||
    lower.includes("onload=") ||
    lower.includes("eval(")
  );
}
