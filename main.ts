import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
// Boost X entry (2026-12-29 round): reads POSTS.json (up to 4 X post URLs),
// validates, trims and dedupes them, writes /output/posts.txt for the grader.
try {
  const data = JSON.parse(readFileSync("POSTS.json", "utf8"));
  const raw: string[] = Array.isArray(data.posts) ? data.posts : [];
  const urlRe = /^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/;
  const cleaned = raw.map((p) => String(p).trim()).filter((p) => urlRe.test(p));
  const posts = [...new Set(cleaned)].slice(0, 4);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/posts.txt", posts.join("\n") + "\n");
  console.log(`posts: ${posts.length}`);
  if (posts.length === 0) console.log("warning: no valid post URLs");
} catch (e) {
  console.log("no POSTS.json yet");
}
