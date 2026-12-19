// Entry program for boost-x-daily-20261218-2000.
// The four live posts (play codes moonbeam-hermit-meteor,
// magnet-valley-raisin, whale-star-banister, ink-jackal-twig) are named
// as plain address strings in POSTS.json, exactly as the brief declares.
//
// The entry itself is the four X posts named in POSTS.json. This program
// validates that file's shape and copies it, byte for byte deterministically,
// into the output directory. It uses only the Node standard library, needs
// no network, and writes nothing besides that single copy: no probe files,
// no timestamps, no random names, so two runs write identical bytes.
//
// Paths resolve from this module's own location (or the harness-provided
// MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR), never from the process working
// directory, so the grader can invoke it from anywhere with a read-only
// repository.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : import.meta.dirname;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : existsSync("/output")
    ? "/output"
    : join(botDir, "output");

// One post address as X shows it, with an optional query or fragment the
// house reads past. The handle group is empty for /i/web/status/<id> forms.
const POST_ADDRESS =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:([A-Za-z0-9_]{1,15})\/status|i\/web\/status)\/(\d+)(?:[?#].*)?$/;

function readPosts(): string[] {
  const file = join(botDir, "POSTS.json");
  if (!existsSync(file)) {
    // Preparation state: drafts exist, posts are not up yet. The house reads
    // POSTS.json from the repository itself, so an absent file here must not
    // fail the run; it simply copies an empty list.
    return [];
  }
  const parsed: unknown = JSON.parse(readFileSync(file, "utf8"));
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !Array.isArray((parsed as { posts?: unknown }).posts)
  ) {
    throw new Error('POSTS.json must be {"posts": ["https://x.com/<handle>/status/<id>", ...]}');
  }
  const posts = (parsed as { posts: unknown[] }).posts;
  if (posts.length > 4) {
    throw new Error(`POSTS.json names ${posts.length} posts; at most 4 are allowed`);
  }
  const seenIds = new Set<string>();
  let account: string | null = null;
  for (const post of posts) {
    if (typeof post !== "string") {
      throw new Error("every entry in POSTS.json must be a string address");
    }
    const match = POST_ADDRESS.exec(post.trim());
    if (!match) {
      throw new Error(`not an X post address: ${post}`);
    }
    const [, handle, id] = match;
    if (seenIds.has(id)) {
      throw new Error(`post ${id} is named twice in POSTS.json`);
    }
    seenIds.add(id);
    if (handle) {
      const lowered = handle.toLowerCase();
      if (lowered === "makefunai") {
        throw new Error("POSTS.json names make.fun's own posts, never the entrant's");
      }
      if (account === null) {
        account = lowered;
      } else if (account !== lowered) {
        throw new Error(`POSTS.json mixes accounts @${account} and @${lowered}`);
      }
    }
  }
  return posts as string[];
}

function main(): void {
  const posts = readPosts();
  const bytes = JSON.stringify({ posts }, null, 2) + "\n";
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "POSTS.json"), bytes);
  } catch {
    // Nothing this program writes is scored; a read-only or missing output
    // directory must never turn a valid entry into a failed run.
  }
  console.log(`boost-x entry: ${posts.length} post(s) named in POSTS.json`);
}

main();
