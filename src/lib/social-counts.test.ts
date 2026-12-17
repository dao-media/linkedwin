import assert from "node:assert/strict";
import { test } from "node:test";
import { auditSocialCounts, parseCount, parseSocialCounts } from "./social-counts";

test("parseCount handles separators and suffixes", () => {
  assert.equal(parseCount("2,094"), 2094);
  assert.equal(parseCount("1.2K"), 1200);
  assert.equal(parseCount("3M"), 3_000_000);
  assert.equal(parseCount("none"), null);
});

// Dec 2026 markup: reaction count on its own labelled link, comment/repost via aria-labelledby
test("Dec 2026 markup", () => {
  const controls = [
    { name: "Open control menu for post by Someone", text: "" },
    { name: "… more", text: "… more" },
    { name: "Reaction button state: Support", text: "" },
    { name: "Open reactions menu", text: "" },
    { name: "9 reactions", text: "9 reactions9" },
    { name: "Comment, 8 comments", text: "Comment, 8 comments8" },
    { name: "Repost, 1 repost", text: "Repost, 1 repost1" },
    { name: "Send", text: "" },
  ];
  assert.deepEqual(parseSocialCounts(controls), { reactions: 9, comments: 8, reposts: 1 });
});

test("Dec 2026 markup with zero comments and reactions", () => {
  const controls = [
    { name: "Reaction button state: Like", text: "" },
    { name: "Open reactions menu", text: "" },
    { name: "Comment", text: "Comment" },
    { name: "Repost, 1 repost", text: "Repost, 1 repost1" },
  ];
  assert.deepEqual(parseSocialCounts(controls), { reactions: 0, comments: 0, reposts: 1 });
});

test("pre-Dec 2026 markup: counts are the button text", () => {
  const controls = [
    { name: "Reaction button state: Funny", text: "17" },
    { name: "Comment", text: "11" },
    { name: "Repost", text: "" },
  ];
  assert.deepEqual(parseSocialCounts(controls), { reactions: 17, comments: 11, reposts: 0 });
});

test("missing controls are unknown, not zero", () => {
  assert.deepEqual(parseSocialCounts([{ name: "Send", text: "" }]), {
    reactions: null,
    comments: null,
    reposts: null,
  });
});

test("audit distrusts a mass drop to zero", () => {
  const prev = { likes: 5, comments: 3, reposts: 1 };
  const zero = { reactions: 0, comments: 0, reposts: 0 };
  const { distrust, warnings } = auditSocialCounts([
    { scraped: zero, previous: prev },
    { scraped: zero, previous: prev },
    { scraped: { reactions: 4, comments: 3, reposts: 1 }, previous: prev },
  ]);
  assert.deepEqual([...distrust].sort(), ["comments", "reactions", "reposts"]);
  assert.equal(warnings.length, 3);
});

test("audit accepts normal movement and new posts", () => {
  const { distrust, warnings } = auditSocialCounts([
    { scraped: { reactions: 6, comments: 3, reposts: 1 }, previous: { likes: 5, comments: 3, reposts: 1 } },
    { scraped: { reactions: 0, comments: 0, reposts: 0 } }, // brand-new post
    { scraped: { reactions: 0, comments: 2, reposts: 0 }, previous: { likes: 1, comments: 2, reposts: 0 } }, // one un-react
  ]);
  assert.equal(distrust.size, 0);
  assert.deepEqual(warnings, []);
});

test("audit warns when counts can't be read", () => {
  const { warnings } = auditSocialCounts([
    { scraped: { reactions: null, comments: null, reposts: null } },
    { scraped: { reactions: null, comments: null, reposts: null } },
  ]);
  assert.equal(warnings.length, 3);
});
