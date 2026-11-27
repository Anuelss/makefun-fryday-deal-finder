# makefun-fryday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Anuelss/makefun-fryday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Anuelss/makefun-fryday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Fryday — a Black Friday deal finder: 35 real deals from Amazon, Best Buy, Walmart and Macy's, each price checked on 27 November 2026, with a plain-English signal on whether each deal is really a deal (new low, strong price, or routine sale). Search, filter by category, store and discount, and sort — all in plain static files, no network loads at runtime.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. `main.ts` hands the site in (copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`); outside the grader use `MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
