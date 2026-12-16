import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts: string[] };

const address = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
if (!Array.isArray(data.posts) || data.posts.length === 0 || data.posts.length > 4) {
  throw new Error(`expected 1 to 4 posts, got ${data.posts?.length}`);
}
const seen = new Set<string>();
for (const post of data.posts) {
  if (typeof post !== "string" || !address.test(post)) {
    throw new Error(`not a plain X post address: ${String(post)}`);
  }
  if (seen.has(post)) {
    throw new Error(`duplicate post address: ${post}`);
  }
  seen.add(post);
}

for (const post of data.posts) {
  console.log(post);
}
console.log(`${data.posts.length} post(s) entered.`);
