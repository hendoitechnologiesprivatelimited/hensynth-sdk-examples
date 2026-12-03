/**
 * Problem: Demonstrate `aircraftLibrary` for HENSYNTH screening (not certification).
 * Inputs: SI units unless noted. Set HENSYNTH_API_KEY in environment.
 * Steps: instantiate Client → call `aircraftLibrary` → write results/../results/aircraft_library.json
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
    out = await client.aircraftLibrary();
  } catch (e) {
    out = { mock: true, method: "aircraftLibrary", message: String(e.message || e) };
  }
  writeFileSync(join(RESULTS, "aircraft_library.json"), JSON.stringify(out, null, 2));
}

main();
