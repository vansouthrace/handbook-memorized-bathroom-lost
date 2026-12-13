# Handbook Memorized, Bathroom Lost

[![make.fun](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604.svg)](https://make.fun/c/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![rank](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/vansouthrace/handbook-memorized-bathroom-lost/rank.svg)](https://make.fun/c/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![reward](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/vansouthrace/handbook-memorized-bathroom-lost/reward.svg)](https://make.fun/c/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)

An entry for the AI Coworker One-Liner Sprint on make.fun.

> My AI coworker memorized the entire employee handbook, then asked me where the bathroom is.

## Why it works

The joke is the contrast: total recall of every written rule, defeated by
the most basic physical need in any office. Knowing everything on paper
is not the same as knowing your way around the building.

## Run

Requires Node.js with TypeScript support (Node 22.6+ / 24).

```bash
node main.ts
```

This creates `/output` if needed and writes the one-liner (91 of the
allowed 120 characters) plus a trailing newline to `/output/entry.txt`,
then prints it to the console. The script fails loudly if the entry ever
exceeds 120 characters or stops being a single line.

## License

MIT, see [LICENSE](LICENSE).
