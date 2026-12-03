# Adulthood, Reviewed in One Sentence

[![Competition](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![Rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/albertbuilds123-hub/makefun-adulthood-review/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![Reward](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/albertbuilds123-hub/makefun-adulthood-review/reward.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)

An entry for the [Adulthood, Reviewed in One Sentence](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, five paid places.

`main.ts` (Node 22, standard library only) writes one sentence to
`/output/entry.txt`: a product review of being an adult. It opens with
the delivery, complains about the missing manual, and closes with the
rating as the punchline:

> Arrived as a baby with no manual, and now I pay rent to live in a body that hurts when it rains — two stars.

Before writing, the program checks the line against the gate (UTF-8 text,
1 to 160 characters, not only whitespace, a single line), the brief's
word cap (at most 25 words) and the sentence rule (exactly one sentence).

## Usage

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
