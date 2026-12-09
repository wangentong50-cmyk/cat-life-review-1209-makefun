// Your Cat's One-Line Review of Your Life Choices — make.fun entry.
// Angle: the cat prices the human's whole career as rent paid on a sunbeam,
// then treats the 2 a.m. laptop as the real life choice under review.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const review =
  "Two stars: he traded his best years for a mortgage on my sunbeam, and still thinks the glowing rectangle at 2 a.m. is a career.";

// Gate from the kit rules: UTF-8 text of 1 to 199 characters.
if (review.length < 1 || review.length > 199) {
  throw new Error(`cat review is ${review.length} chars, outside 1-199`);
}
if (review.includes("\n") || review.trim() !== review) {
  throw new Error("cat review must be one trimmed line");
}
console.log(`Gate check passed: ${review.length} chars.`);

// Structure: a star rating up front, then the cat's two exhibits.
if (!/^Two stars:/.test(review) || !review.includes("my sunbeam")) {
  throw new Error("review lost its rating or the cat's sunbeam");
}
console.log("Structure check passed: rating first, sunbeam second.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(review);
