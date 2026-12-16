import { readFileSync } from "node:fs";

type Entry = { posts: unknown };

const here = new URL("./POSTS.json", import.meta.url);
const entry = JSON.parse(readFileSync(here, "utf8")) as Entry;

if (!Array.isArray(entry.posts)) {
  throw new Error("POSTS.json must hold a posts array");
}

const posts = entry.posts.map((value) => String(value).trim());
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
const handles = new Set(posts.map((post) => post.split("/")[3]));
if (handles.size !== 1) {
  throw new Error("every post must come from the same X account");
}
if (posts.length < 1 || posts.length > 4) {
  throw new Error(`expected between 1 and 4 posts, saw ${posts.length}`);
}

posts.forEach((post, index) => {
  console.log(`${index + 1}. ${post}`);
});
console.log(`${posts.length} post(s) entered.`);
