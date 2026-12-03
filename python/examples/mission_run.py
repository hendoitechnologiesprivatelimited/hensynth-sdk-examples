#!/usr/bin/env python3
"""Example: mission_run — HENSYNTH SDK 0.1.2."""
"""
Problem
    Demonstrate `mission_run` for early screening workflows.

Inputs / units
    Geometry and flight parameters use SI unless noted (m, m/s, Pa, kg).

Run steps
    1. Load API key from environment (offline tests mock the HTTP layer).
    2. Build the request body in `main()`.
    3. Invoke the verified SDK entry point for `mission_run`.
    4. Write JSON/CSV under `results/` and inspect Trust / HOLD.

Interpret results
    Read `summary`, force/mesh metrics, and any `holdCodes` before decisions.

Assumptions
    Screening defaults; not certification analysis.

Trust / HOLD
    Use `trust_summary` (HENFOIL) or payload `decisionGate` / `holdCodes`; treat HOLD as block.
"""
import json
import os
from pathlib import Path

from hensynth import Client

RESULTS = Path(__file__).resolve().parents[2] / "results"
RESULTS.mkdir(parents=True, exist_ok=True)


def main() -> dict:
    api_key = os.environ.get("HENSYNTH_API_KEY", "offline-mock-key")
    client = Client(api_key=api_key)
    proj = client.create_project({'name': 'synth-screen', 'tags': ['examples']})
    pid = proj.get('id', 'demo-project')
    out = client.mission_run(pid, body={'mission': 'loiter'}, await_job=False)
    (RESULTS / "mission_run.json").write_text(json.dumps(out, indent=2, default=str))
    return out


if __name__ == "__main__":
    main()
