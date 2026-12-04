/**
 * Builds the demo database as SQL for Cloudflare D1 (see sandbox/README.md).
 *
 * Deliberately does NOT import ./_env: it always starts from an empty local file, so it
 * can't touch a real install's data. The app's own ensureSchema() creates the tables,
 * which is how schema changes on main reach the sandbox.
 */
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@libsql/client";
import { demoPosts } from "../sandbox/posts";
import { engage, ideas as demoIdeas, profile, radar } from "../sandbox/profile";

const outDir = path.join(process.cwd(), "data", "sandbox");
const dbFile = path.join(outDir, "demo.db");
const sqlFile = path.join(outDir, "demo.sql");

for (const key of ["LIBSQL_URL", "TURSO_DATABASE_URL", "NEXT_PUBLIC_SANDBOX"]) {
  delete process.env[key];
}
process.env.SQLITE_PATH = dbFile;
process.env.ALLOW_LOCAL_SQLITE = "true";

const DAY = 86_400_000;
const WEEKDAYS = [[1, 3, 5], [2, 4]]; // alternating 3- and 2-post weeks
const iso = (ms: number) => new Date(ms).toISOString();

/** Repeatable pseudo-random numbers, so a redeploy doesn't reshuffle every metric. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/** The `count` most recent posting slots before now, oldest first. */
function pastSlots(count: number): number[] {
  const now = Date.now();
  const today = new Date(now);
  const sunday =
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) -
    today.getUTCDay() * DAY;
  const slots: number[] = [];
  for (let week = 0; slots.length < count; week++) {
    const days = [...WEEKDAYS[week % 2]!].reverse();
    for (const d of days) {
      const at = sunday - week * 7 * DAY + d * DAY + 14 * 3_600_000 + ((d * 17) % 50) * 60_000;
      if (at < now && slots.length < count) slots.push(at);
    }
  }
  return slots.reverse();
}

async function main() {
  // The Cloudflare adapter bakes .env files into the Worker, real credentials included
  const envFiles = fs.readdirSync(".").filter((f) => /^\.env(?!\.example$)/.test(f));
  if (envFiles.length) {
    throw new Error(`Build the sandbox from a clean checkout (found ${envFiles.join(", ")}).`);
  }
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const { db, ensureSchema } = await import("../src/lib/db");
  const s = await import("../src/lib/schema");
  const { setSetting } = await import("../src/lib/settings");
  const { listSavedFooters } = await import("../src/lib/footers");
  await ensureSchema();

  const rand = rng(616);
  const now = Date.now();
  const published = demoPosts.filter((p) => !p.status);
  const slots = pastSlots(published.length);
  const start = Math.min(slots[0] ?? now, now - 182 * DAY);
  const followersAt = (ms: number) =>
    Math.round(1840 + 1310 * Math.pow((ms - start) / (now - start), 1.4));

  const impressionsByDay = new Map<string, { impressions: number; engagements: number }>();
  const addDay = (ms: number, impressions: number, engagements: number) => {
    const key = iso(ms).slice(0, 10);
    const day = impressionsByDay.get(key) ?? { impressions: 0, engagements: 0 };
    day.impressions += Math.round(impressions);
    day.engagements += Math.round(engagements);
    impressionsByDay.set(key, day);
  };
  for (let t = start; t <= now; t += DAY) addDay(t, 40 + rand() * 60, 1 + rand() * 3);

  let slot = 0;
  let planned = 0;
  for (const p of demoPosts) {
    const id = randomUUID();
    const at = p.status ? null : slots[slot++]!;
    const plannedAt = p.status === "scheduled" ? now + ++planned * 2 * DAY : null;
    await db.insert(s.posts).values({
      id,
      title: p.title,
      content: p.body,
      status: p.status ?? "published",
      publishedAt: at ? iso(at) : null,
      scheduledFor: at || plannedAt ? iso((at ?? plannedAt)!) : null,
      topics: JSON.stringify(p.topics),
      followersAtPublish: at ? followersAt(at) : null,
      createdAt: iso((at ?? now) - DAY),
      updatedAt: iso(at ?? now),
    });
    if (!at) continue;

    // Mostly modest reach, with an occasional post that takes off
    const impressions = Math.round(followersAt(at) * (0.45 + rand() * 0.9) * (rand() > 0.9 ? 5 : 1));
    const likes = Math.round(impressions * (0.018 + rand() * 0.02));
    const comments = Math.round(likes * (0.12 + rand() * 0.25));
    const reposts = Math.round(likes * rand() * 0.08);
    const saves = Math.round(likes * rand() * 0.15);
    const sends = Math.round(likes * rand() * 0.08);
    const total = likes + comments + reposts + saves + sends;
    await db.insert(s.metricsSnapshots).values({
      id: randomUUID(),
      postId: id,
      capturedAt: iso(Math.min(now, at + 7 * DAY)),
      impressions,
      likes,
      comments,
      shares: reposts,
      reposts,
      saves,
      sends,
      engagementRate: Number(((total / impressions) * 100).toFixed(2)),
      rawJson: JSON.stringify({ impressionsSource: "linkedin_export" }),
    });
    [0.55, 0.3, 0.15].forEach((share, i) => {
      if (at + i * DAY <= now) addDay(at + i * DAY, impressions * share, total * share);
    });
  }

  let previous = followersAt(start);
  for (const [date, day] of impressionsByDay) {
    const followers = followersAt(Math.min(now, Date.parse(`${date}T23:59:59Z`)));
    await db.insert(s.dailyMetrics).values({
      id: randomUUID(),
      date,
      ...day,
      newFollowers: Math.max(0, followers - previous),
    });
    previous = followers;
  }
  for (let t = start; t < now; t += 7 * DAY) {
    await db.insert(s.followerSnapshots).values({
      id: randomUUID(),
      capturedAt: iso(t),
      followers: followersAt(t),
      source: "linkedin",
    });
  }

  for (const name of new Set(demoPosts.flatMap((p) => p.topics))) {
    await db.insert(s.topics).values({ id: randomUUID(), name });
  }
  for (const i of demoIdeas) await db.insert(s.ideas).values({ id: randomUUID(), ...i });
  for (const r of radar) {
    const watchAccountId = randomUUID();
    await db.insert(s.watchAccounts).values({
      id: watchAccountId,
      handle: r.handle,
      displayName: r.name,
      niche: r.niche,
    });
    await db.insert(s.radarPosts).values({
      id: randomUUID(),
      watchAccountId,
      authorHandle: r.handle,
      title: r.post,
      engagementScore: r.score,
      niche: r.niche,
    });
  }
  for (const e of engage) await db.insert(s.engageRecs).values({ id: randomUUID(), ...e });

  await setSetting("profile_name", profile.name);
  await setSetting("profile_headline", profile.headline);
  await setSetting("niches", profile.niches);
  await setSetting("linkedin_followers", String(followersAt(now)));
  await setSetting("last_activity_sync_at", iso(now));
  await listSavedFooters(); // stores its defaults on first read, which D1 would refuse

  // Dump to SQL: drop and recreate so old schemas never linger
  const client = createClient({ url: `file:${dbFile}` });
  const tables = await client.execute(
    "SELECT name, sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY rootpage",
  );
  const indexes = await client.execute(
    "SELECT sql FROM sqlite_master WHERE type='index' AND sql IS NOT NULL",
  );
  const out = ["PRAGMA defer_foreign_keys = true;"];
  for (const t of [...tables.rows].reverse()) out.push(`DROP TABLE IF EXISTS "${t.name}";`);
  for (const t of tables.rows) out.push(`${t.sql};`);
  for (const t of tables.rows) {
    const { rows, columns } = await client.execute(`SELECT * FROM "${t.name}"`);
    for (const row of rows) {
      const values = columns.map((c) => {
        const v = row[c];
        if (v == null) return "NULL";
        return typeof v === "number" ? String(v) : `'${String(v).replaceAll("'", "''")}'`;
      });
      out.push(`INSERT INTO "${t.name}" VALUES (${values.join(",")});`);
    }
  }
  for (const i of indexes.rows) out.push(`${i.sql};`);
  fs.writeFileSync(sqlFile, out.join("\n"));

  // Content check: the persona brief is 200–300 words, 2–3 posts a week
  const offLength = demoPosts
    .map((p) => ({ title: p.title, words: p.body.split(/\s+/).filter((w) => /\w/.test(w)).length }))
    .filter((p) => p.words < 200 || p.words > 300);
  console.log(
    `${published.length} published posts, ${iso(slots[0] ?? now).slice(0, 10)} → ${iso(slots.at(-1) ?? now).slice(0, 10)}`,
  );
  if (offLength.length) throw new Error(`Not 200–300 words: ${JSON.stringify(offLength)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
