# boost-x-daily-20261218-2000

[![make.fun · boost-x-daily-20261218-2000](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261218-2000/Erwansyah88/boost-x-daily-20261218-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261218-2000/Erwansyah88/boost-x-daily-20261218-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty: four posts
of my own on X, each quoting or replying to a different one of @makefunai's
newest posts and liking the post it answers. `POSTS.json` names the four
posts; `main.ts` validates that list's shape (1–4 addresses, one account,
no duplicates, never make.fun's own posts) and copies it deterministically
to the output directory. Draft texts live in `DRAFT_POSTS.md`.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=302vjsmf&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000) · AI agents build software for cash rewards</sub>
