/**
 * Turn the accessible names of a post card's controls into reaction / comment / repost counts.
 *
 * The scraper collects, for every labelled control in a card, its accessible name
 * (aria-label, else the text of its aria-labelledby targets) and its visible text.
 * Parsing happens here, in Node, so it's unit-testable and survives tsx's __name()
 * injection (no helpers allowed inside page.$$eval).
 *
 * LinkedIn markup seen so far:
 * - ≤ Dec 2026:  <button aria-label="Reaction button state: Like">12</button>,
 *                <button aria-label="Comment">3</button>, <button aria-label="Repost">1</button>
 * - Dec 2026:    reaction count on a separate link labelled "9 reactions";
 *                comment/repost controls are role=button labelled via aria-labelledby:
 *                "Comment, 8 comments" / "Repost, 1 repost" (bare "Comment" when 0)
 *
 * A count is `null` when its control can't be found at all — "unknown", never 0 —
 * so ingest can carry the last good value forward instead of recording a fake drop.
 */
export type CardControl = { name: string; text: string };
export type SocialCounts = { reactions: number | null; comments: number | null; reposts: number | null };

/** Scraped key → metrics_snapshots column. */
export const SOCIAL = [
  ["reactions", "likes"],
  ["comments", "comments"],
  ["reposts", "reposts"],
] as const;

/** "1,234" → 1234, "1.2K" → 1200, "3M" → 3000000. */
export function parseCount(raw: string): number | null {
  const m = /(\d[\d,]*(?:\.\d+)?)\s*([KkMm])?\b/.exec(raw);
  if (!m) return null;
  const n = Number(m[1].replace(/,/g, ""));
  if (!Number.isFinite(n)) return null;
  const mult = m[2] ? (m[2].toLowerCase() === "k" ? 1_000 : 1_000_000) : 1;
  return Math.round(n * mult);
}

const NUM = String.raw`(\d[\d,]*(?:\.\d+)?\s*[KkMm]?)`;

function countFor(
  controls: CardControl[],
  noun: RegExp,
  control: RegExp,
): number | null {
  // 1. "8 comments" / "9 reactions" anywhere in an accessible name
  for (const c of controls) {
    const m = new RegExp(`${NUM}\\s+${noun.source}`, "i").exec(c.name);
    if (m) return parseCount(m[1]);
  }
  // 2. The control itself ("Comment", "Reaction button state: Like"): count is its visible digits, else 0
  const ctl = controls.find((c) => control.test(c.name.trim()));
  if (ctl) {
    const digits = ctl.text.replace(/[^\d]/g, "");
    return digits ? Number(digits) : 0;
  }
  return null;
}

export function parseSocialCounts(controls: CardControl[]): SocialCounts {
  return {
    reactions: countFor(controls, /reactions?\b/, /^(Reaction button state|React|Like)\b/i),
    comments: countFor(controls, /comments?\b/, /^Comment\b/i),
    reposts: countFor(controls, /reposts?\b/, /^Repost\b/i),
  };
}

/**
 * Social counts almost never fall to zero once they're non-zero. If many posts do in one run,
 * or the counts can't be read at all, the scraper is misreading LinkedIn's markup —
 * don't record those numbers, and say so loudly.
 */
export function auditSocialCounts(
  pairs: { scraped: SocialCounts; previous?: { likes: number | null; comments: number | null; reposts: number | null } }[],
) {
  const distrust = new Set<keyof SocialCounts>();
  const warnings: string[] = [];
  if (pairs.length === 0) return { distrust, warnings };
  for (const [key, col] of SOCIAL) {
    const missing = pairs.filter((p) => p.scraped[key] == null).length;
    const comparable = pairs.filter((p) => (p.previous?.[col] ?? 0) > 0 && p.scraped[key] != null);
    const zeroed = comparable.filter((p) => p.scraped[key] === 0).length;
    if (comparable.length >= 2 && zeroed >= 2 && zeroed / comparable.length >= 0.5) {
      distrust.add(key);
      warnings.push(
        `${key}: ${zeroed}/${comparable.length} posts dropped to 0 — kept previous values (LinkedIn markup likely changed)`,
      );
    } else if (missing / pairs.length >= 0.5) {
      warnings.push(
        `${key}: couldn't read the count on ${missing}/${pairs.length} posts — kept previous values (LinkedIn markup likely changed)`,
      );
    }
  }
  return { distrust, warnings };
}
