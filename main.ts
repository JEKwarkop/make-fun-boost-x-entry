// make.fun Boost X bounty entry
// Reads POSTS.json and validates the list of X post URLs.
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw);

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  console.error("POSTS.json must contain 1-4 post URLs");
  process.exit(1);
}

for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    console.error(`Invalid X post URL: ${url}`);
    process.exit(1);
  }
}

console.log(`OK: ${data.posts.length} post(s) listed`);
for (const url of data.posts) console.log(url);
