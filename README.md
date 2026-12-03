# hensynth-sdk-examples

Official public examples for the **HENSYNTH** SDK — aircraft conceptual design, mission analysis, trades and optimization.

- Python: pip install hensynth==0.1.2
- JavaScript / TypeScript: 
pm install @hendoi/hensynth@0.1.8
- Product: [hensynth.hendoi.com](https://hensynth.hendoi.com)
- API docs: [api.hendoi.com](https://api.hendoi.com)

## Create an account and API key

1. Register / sign in at [hendoi.com/login](https://hendoi.com/login)
2. Open the HENSYNTH console → Developers
3. Create an API key (hsk_…) and set HENSYNTH_API_KEY in a local .env (from .env.example)
4. Track spend with Client().usage() — respect plan compute credits

Never commit real keys. Live calls consume subscription usage meters.

## Screening disclaimer

Examples are for **early design screening** and SDK integration only. They are **not**
certification-grade CFD, FEA, or loads analysis. Read payload Trust / HOLD signals
(holdCodes, decisionGate) before design decisions.

## Numbered Python starters

| Script | Level | Verified method |
|--------|-------|-----------------|
| python/01_create_project.py | Beginner | create_project |
| python/02_synthesize.py | Beginner | synthesize |
| python/03_analyze.py | Intermediate | analyze |
| python/04_mission_run.py | Intermediate | mission_run |
| python/05_optimize.py | Advanced | optimize |
| python/06_trade_study.py | Advanced | trade_study |

Additional method demos live under python/examples/, javascript/examples/, and 	ypescript/examples/.

## Layout

| Path | Purpose |
|------|---------|
| python/ | Numbered starters + examples/ + 
equirements.txt |
| javascript/ | ESM .mjs samples |
| 	ypescript/ | TypeScript samples |
| 
otebooks/ | Jupyter research / teaching notebooks |
| datasets/ | Sample engineering inputs |
| 
esults/ | Local JSON/CSV/plots (gitignored except README) |
| 	ests/ | Offline pytest (mocked HTTP) |
| docs/ | Getting started, authentication, troubleshooting |

## Verified Python surface used here

create_project, synthesize, analyze, mission_run, optimize, trade_study, aircraft_library, usage

## Live vs offline

- Default pytest uses **offline mocks** (no API key).
- Live runs: .env with HENSYNTH_API_KEY, then LIVE_API=1 only when you intend to spend credits.

## Quick start

`ash
cd python
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python 01_create_project.py
`

## License

Example code is MIT-licensed (see LICENSE). HENDOI product software, solvers, and APIs
remain proprietary. Examples demonstrate public SDK clients only.

## HENDOI TECHNOLOGIES PRIVATE LIMITED

| | |
|---|---|
| **Company** | HENDOI TECHNOLOGIES PRIVATE LIMITED |
| **Website** | https://hendoi.com |
| **API docs** | https://api.hendoi.com |
| **Support** | support@hendoi.com |
| **Phone / WhatsApp** | +91-9677261485 |
