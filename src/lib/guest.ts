/**
 * Formats a raw `?name=` query parameter into a clean, safe display name.
 * Examples:
 * - "sushant" -> "Sushant"
 * - "sharma-family" -> "Sharma Family"
 * - "dr_ananya_rao" -> "Dr Ananya Rao"
 */
export function formatGuestName(raw: string | null | undefined): string | null {
  if (!raw) return null;

  const cleaned = raw
    .trim()
    .replace(/[-_+]+/g, " ")
    .replace(/[^\p{L}\p{N}\s.'&]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 48);

  if (!cleaned) return null;

  return cleaned
    .split(" ")
    .map((word) => {
      if (word === "&") return "&";
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}
