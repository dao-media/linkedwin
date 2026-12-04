/**
 * Next prefixes basePath onto links and router calls but not fetch(). Doing it once
 * here keeps every `fetch("/api/…")` working under a sub-path, including future ones.
 */
const base = process.env.NEXT_PUBLIC_BASE_PATH;
if (base) {
  const original = window.fetch.bind(window);
  window.fetch = (input, init) =>
    original(
      typeof input === "string" && input.startsWith("/api/") ? base + input : input,
      init,
    );
}
