/**
 * Problem: Demonstrate `tradeStudy` for HENSYNTH screening (not certification).
 * Inputs: SI units unless noted. Set HENSYNTH_API_KEY in environment.
 * Steps: instantiate Client → call `tradeStudy` → write results/../results/trade_study.json
 * Trust/HOLD: inspect decisionGate and holdCodes in the JSON response.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@hendoi/hensynth";

const __dirname = dirname(fileURLToPath(import.meta.url));
const RESULTS = join(__dirname, "..", "..", "results");
mkdirSync(RESULTS, { recursive: true });

const client = new Client({ apiKey: process.env.HENSYNTH_API_KEY || "offline-mock-key" });

async function main() {
  let out;
  try {
    out = await client.tradeStudy();
  } catch (e) {
    out = { mock: true, method: "tradeStudy", message: String(e.message || e) };
  }
  writeFileSync(join(RESULTS, "trade_study.json"), JSON.stringify(out, null, 2));
}

main();
