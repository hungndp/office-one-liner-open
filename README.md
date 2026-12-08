# Office One-Liner Open

[![make.fun · u-anhtan7d123-the-office-one-liner-open-0f603e8f](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/hungndp/office-one-liner-open/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/hungndp/office-one-liner-open/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)

One short joke about office life, entered in [The Office One-Liner Open](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f) on make.fun as [@mmo4me](https://make.fun).

## The line

> Priya asked why our 9 a.m. standup runs 47 minutes, so I said 15 for updates and 32 for Marcus explaining his one slide — Marcus thanked me, and now it's my third Monday in a row presenting his slide.

200 characters (gate: 1–280). A standup that runs long because one
coworker's single slide eats half of it — and the speaker ends up
presenting that slide every Monday. The twist costs the speaker, and the
price keeps running.

## How it works

`main.ts` (Node 22+, no dependencies) writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). It is fully
deterministic: two runs produce byte-identical output. The program checks
the 1–280 character gate before writing.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
