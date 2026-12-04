import { desc } from "drizzle-orm";
import type { ContentLibraryRow } from "@/components/ContentLibraryTable";
import { db, ensureSchema } from "@/lib/db";
import {
  computeEngagementRate,
  impressionsSourceFromRaw,
  resolveEngagementTotal,
} from "@/lib/metrics";
import { SANDBOX } from "@/lib/sandbox";
import { metricsSnapshots, posts } from "@/lib/schema";

/**
 * Content Library rows: every post plus its latest metrics snapshot.
 * Cached in server memory until posts change (see invalidateLibrary) or
 * LIBRARY_TTL_MS passes — the GitHub Action sync runs in another process, so
 * the TTL is what picks up its writes.
 */
const LIBRARY_TTL_MS = 10 * 60 * 1000;

type Entry = { rows: ContentLibraryRow[]; at: number };
const store = globalThis as unknown as {
  __libraryCache?: Entry;
  __libraryInflight?: Promise<ContentLibraryRow[]>;
};

export function invalidateLibrary() {
  store.__libraryCache = undefined;
  // A load already under way may have read the old rows, so don't reuse or cache it
  store.__libraryInflight = undefined;
}

export async function getLibraryRows(): Promise<ContentLibraryRow[]> {
  // Cloudflare Workers can't share an in-flight query between requests
  if (SANDBOX) return buildLibraryRows();
  const hit = store.__libraryCache;
  if (hit && Date.now() - hit.at < LIBRARY_TTL_MS) return hit.rows;
  // Share one in-flight load between concurrent requests
  if (store.__libraryInflight) return store.__libraryInflight;
  const load: Promise<ContentLibraryRow[]> = buildLibraryRows()
    .then((rows) => {
      if (store.__libraryInflight === load) {
        store.__libraryCache = { rows, at: Date.now() };
      }
      return rows;
    })
    .finally(() => {
      if (store.__libraryInflight === load) store.__libraryInflight = undefined;
    });
  store.__libraryInflight = load;
  return load;
}

async function buildLibraryRows(): Promise<ContentLibraryRow[]> {
  await ensureSchema();
  // Two queries total — a per-post snapshot lookup is one Turso round trip per row
  const [all, snaps] = await Promise.all([
    db.select().from(posts).orderBy(desc(posts.createdAt)).all(),
    db.select().from(metricsSnapshots).orderBy(desc(metricsSnapshots.capturedAt)).all(),
  ]);
  const latestSnap = new Map<string, (typeof snaps)[number]>();
  for (const s of snaps) if (!latestSnap.has(s.postId)) latestSnap.set(s.postId, s);

  const rows: ContentLibraryRow[] = [];
  for (const p of all) {
    const snap = latestSnap.get(p.id);

    const likes = snap?.likes ?? null;
    const comments = snap?.comments ?? null;
    const shares = snap?.shares ?? null;
    const saves = snap?.saves ?? null;
    const sends = snap?.sends ?? null;
    const reposts = snap?.reposts ?? shares;
    const impressions = snap?.impressions ?? null;

    const breakdown =
      (likes ?? 0) +
      (comments ?? 0) +
      (shares ?? 0) +
      (saves ?? 0) +
      (sends ?? 0);
    const engagements = resolveEngagementTotal({
      likes,
      comments,
      shares,
      saves,
      sends,
      rawJson: snap?.rawJson,
    });
    // Hide zero reaction cells when we only have LinkedIn's aggregate total.
    const showBreakdown = breakdown > 0;

    const engRate = computeEngagementRate({
      engagements,
      impressions,
      impressionsSource: impressionsSourceFromRaw(snap?.rawJson),
    });

    rows.push({
      id: p.id,
      title: p.title,
      content: p.content,
      status: p.status,
      publishedAt: p.publishedAt,
      scheduledFor: p.scheduledFor,
      createdAt: p.createdAt,
      mediaType: p.mediaType,
      mediaUrl: p.mediaUrl,
      mediaTitle: p.mediaTitle ?? null,
      linkedinPostUrl: p.linkedinPostUrl ?? null,
      topics: p.topics,
      firstComment: p.firstComment,
      secondComment: p.secondComment,
      thirdComment: p.thirdComment,
      impressions,
      engRate,
      engagements,
      likes: showBreakdown ? likes : null,
      comments: showBreakdown ? comments : null,
      shares: showBreakdown ? shares : null,
      saves: showBreakdown ? saves : null,
      sends: showBreakdown ? sends : null,
      reposts: showBreakdown ? reposts : null,
      followersAtPublish: p.followersAtPublish ?? null,
    });
  }

  // Prefer publish/schedule date descending for library browsing
  rows.sort((a, b) => {
    const aKey = a.publishedAt || a.scheduledFor || a.createdAt || "";
    const bKey = b.publishedAt || b.scheduledFor || b.createdAt || "";
    return bKey.localeCompare(aKey);
  });

  return rows;
}
