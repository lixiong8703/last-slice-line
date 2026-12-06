# Last Slice, One Line

[![make.fun · u-adzinsyariif-last-slice-one-line-12be72c5](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/c/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/lixiong8703/last-slice-line/rank.svg)](https://make.fun/c/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)
[![reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/lixiong8703/last-slice-line/reward.svg)](https://make.fun/c/u-adzinsyariif-last-slice-one-line-12be72c5?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-last-slice-one-line-12be72c5)

One line, in the voice of the last slice of pizza left in the box that nobody took:

> They took the pepperoni, the crust, even the box flap for a plate — and left me, the last slice, to file for custody of the fridge light.

137 characters, 139 bytes, 28 words — measured by script (code-point char count, whitespace-split word count), inside the kit's 1–140 character gate. It was picked from a 22-candidate pool by a pairwise elimination tournament run in the judge's stated criteria order (clearly the last slice speaking first, then wit, voice with the punch at the end, concrete detail, freshness); the full pool and tournament are recorded in the header comment of `main.ts`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program self-checks the entry at runtime (UTF-8, 1–140 characters, 1–140 bytes, single line, non-blank, anchors "last slice" / "box" / "fridge light" present, at most 30 words) and throws if any gate fails.
