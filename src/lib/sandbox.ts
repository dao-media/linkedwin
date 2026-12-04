import type { D1Database } from "@cloudflare/workers-types";

/** Public read-only demo (see sandbox/README.md). Off for normal installs. */
export const SANDBOX = process.env.NEXT_PUBLIC_SANDBOX === "1";

export const READ_ONLY_MESSAGE =
  "This is a read-only demo, so changes aren't saved.";

/**
 * Cloudflare D1 that only accepts SELECTs. The binding exists per request, so it is
 * looked up lazily. Same symbol as @opennextjs/cloudflare's getCloudflareContext(),
 * read directly so normal installs don't load the adapter.
 */
export const readOnlyD1 = {
  prepare(query: string) {
    if (!/^\s*select\b/i.test(query)) throw new Error(READ_ONLY_MESSAGE);
    const ctx = (globalThis as Record<symbol, unknown>)[
      Symbol.for("__cloudflare-context__")
    ] as { env: { DB: D1Database } } | undefined;
    if (!ctx) throw new Error("Sandbox mode only runs on Cloudflare Workers");
    return ctx.env.DB.prepare(query);
  },
} as D1Database;
