import { readFileSync } from "node:fs";

type Entry = { posts: unknown };

const here = new URL("./POSTS.json", import.meta.url);
const entry = JSON.parse(readFileSync(here, "utf8")) as Entry;

if (!Array.isArray(entry.posts)) {
  throw new Error("POSTS.json must hold a posts array");
}
if (entry.posts.length < 1 || entry.posts.length > 4) {
  throw new Error(`expected between 1 and 4 posts, saw ${entry.posts.length}`);
}

const posts = entry.posts.map((value) => {
  if (typeof value !== "string" || value !== value.trim()) {
    throw new Error(`bad post address: ${String(value)}`);
  }
  return value;
});
const shape = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

for (const post of posts) {
  if (!shape.test(post)) {
    throw new Error(`bad post address: ${post}`);
  }
}

const unique = new Set(posts);
if (unique.size !== posts.length) {
  throw new Error("post addresses must be distinct");
}
const handles = new Set(
  posts.map((post) => post.split("/")[3].toLowerCase()),
);
if (handles.size !== 1) {
  throw new Error("every post must come from the same X account");
}

posts.forEach((post, index) => {
  console.log(`${index + 1}. ${post}`);
});
console.log(`${posts.length} post(s) entered.`);
