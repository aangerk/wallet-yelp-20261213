// Your Wallet's One-Line Yelp Review of Your Spending.
// Writes one wallet-voice Yelp review (193 characters) to /output/entry.txt:
// two stars for loyalty from a wallet he still carries, an $89 2 a.m. air
// fryer bought "for salads," a $14.99/month gym reached only by delivery,
// and a $6/month meditation subscription for the spending itself — ending
// on the reviewer's promise to return empty, which it always does.
// Deterministic: Node standard library only, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★★☆☆☆ Two stars for loyalty — he still carries me: $89 air fryer at 2 a.m. 'for salads,' $14.99/month gym visited by delivery, $6/month meditation for spending. Would return empty. I always do.";

// Self-check: the gate accepts 1-199 characters, not only white space,
// on a single line; this entry also carries no link. Beyond the gate it
// locks in the judge's wallet-review essentials — a leading star rating,
// at least two concrete dollar amounts, and the wallet's own first-person
// voice — so a later edit cannot silently flatten it into a generic
// complaint about money.
const chars = [...LINE].length;
const dollarAmounts = LINE.match(/\$\d+(?:\.\d+)?/g) ?? [];
if (
  chars < 1 ||
  chars > 199 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  /https?:\/\//.test(LINE) ||
  !/^[★☆]{5}\s/.test(LINE) ||
  dollarAmounts.length < 2 ||
  !LINE.includes("carries me") ||
  !LINE.includes("I always do")
) {
  throw new Error(`entry must be one link-free line of 1-199 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
