/**
 * Formats a raw `?name=` query parameter into a clean, safe display name.
 * Preserves Devanagari/Unicode combining marks (`\p{M}`) for Marathi names.
 * Examples:
 * - "sushant" -> "Sushant"
 * - "sharma-family" -> "Sharma Family"
 * - "काका-परिवार" -> "काका परिवार"
 */
export function formatGuestName(raw: string | null | undefined): string | null {
  if (!raw) return null;

  const cleaned = raw
    .trim()
    .replace(/[-_+]+/g, " ")
    .replace(/[^\p{L}\p{M}\p{N}\s.'&]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 48);

  if (!cleaned) return null;

  return cleaned
    .split(" ")
    .map((word) => {
      if (word === "&") return "&";
      if (/^[A-Za-z]/.test(word)) {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      }
      return word;
    })
    .join(" ");
}
