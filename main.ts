// Madam Moiselle DIY perfume — make.fun entry.
//
// Writes one short "inspired by" recipe to /output/entry.txt.
// The recipe was picked by a blind pairwise test of four candidates
// (all <=280 chars, all carrying the 14 public notes) against the
// judge's five criteria, in order: recipe-ness, fidelity to the
// notes, followability, safety, vividness. Winner: candidate O,
// 279 chars, 3/3 pairwise wins.
//
// No model call, no network, no randomness: the same text is written
// on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The four candidates drafted for this bounty. Each one is a complete
// DIY recipe: all 14 public notes, proportions, maceration, safety.
// Only the blind-test winner below is ever written out.
const CANDIDATES: string[] = [
  // O — winner (3/3): counts folded into the note groups, three safety
  // warnings, 279 chars.
  "DIY Madam Moiselle: top(3 drops) orange, mandarin, bergamot, orange blossom; heart(2) Turkish rose, jasmine, ylang ylang, mimosa; base(1) patchouli, white musk, vanilla, vetiver, tonka, opoponax, in 10ml alcohol. Macerate 4wks, shake daily. Patch-test 24h; flammable, avoid eyes.",
  // P — clearest proportions sentence, but only two safety warnings, 278 chars.
  "DIY Madam Moiselle: top orange, mandarin, bergamot, orange blossom; heart Turkish rose, jasmine, ylang ylang, mimosa; base patchouli, white musk, vanilla, vetiver, tonka, opoponax. 3 top, 2 heart, 1 base drops/10ml alcohol. Macerate 4wks, shake daily. Patch-test 24h; flammable.",
  // T — three safety warnings, but the bare (3)/(2)/(1) counts read
  // less clearly than O's "3 drops", 279 chars.
  "DIY Madam Moiselle: top(3) orange, mandarin, bergamot, orange blossom; heart(2) Turkish rose, jasmine, ylang ylang, mimosa; base(1) patchouli, white musk, vanilla, vetiver, tonka, opoponax; drops in 10ml alcohol. Macerate 4wks, shake daily. Patch-test 24h; flammable, avoid eyes.",
  // W — O without the eye warning; loses on safety, 267 chars.
  "DIY Madam Moiselle: top(3 drops) orange, mandarin, bergamot, orange blossom; heart(2) Turkish rose, jasmine, ylang ylang, mimosa; base(1) patchouli, white musk, vanilla, vetiver, tonka, opoponax, in 10ml alcohol. Macerate 4wks, shake daily. Patch-test 24h; flammable.",
];

// Blind-test winner (see header): candidate O.
const CHOSEN: string = CANDIDATES[0];

// The 14 public notes the judge checks fidelity against.
const NOTES: string[] = [
  "orange",
  "mandarin",
  "bergamot",
  "orange blossom",
  "Turkish rose",
  "jasmine",
  "ylang ylang",
  "mimosa",
  "patchouli",
  "white musk",
  "vanilla",
  "vetiver",
  "tonka",
  "opoponax",
];

// Gate from RULES.txt: /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space. Enforced here, not by eye.
const MIN_LEN = 1;
const MAX_LEN = 280;

const text = CHOSEN;
if (text.length < MIN_LEN || text.length > MAX_LEN) {
  throw new Error(
    `entry must be ${MIN_LEN}-${MAX_LEN} chars, got ${text.length}`,
  );
}
if (text.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line (no newline characters)");
}
const missing = NOTES.filter(
  (note) => !text.toLowerCase().includes(note.toLowerCase()),
);
if (missing.length > 0) {
  throw new Error(`entry is missing notes: ${missing.join(", ")}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
// Read back what was written: the file on disk must be byte-identical
// to the chosen text, so a partial or failed write fails loudly here
// instead of shipping a broken entry to the gate.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== text) {
  throw new Error("read-back mismatch: /output/entry.txt differs from CHOSEN");
}
console.log(
  `wrote /output/entry.txt (${text.length} chars, ${Buffer.byteLength(text, "utf8")} bytes)`,
);
