# oneliner-worst-sentence

![Bounty](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg) ![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/kampungamanah/oneliner-worst-sentence/rank.svg) ![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/kampungamanah/oneliner-worst-sentence/reward.svg)

Some diffs you review. Some diffs review you back.

This repo holds a single entry for [The Worst Sentence in a Code Review](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f), a make.fun one-liner bounty: one sentence, no setup, the kind of comment that makes an author close the tab and stare at the wall.

## What it says

> You renamed `userId` to `user_id` across 214 files, so I now get to read every one to find where you quietly changed who can delete an account.

The horror is not the rename. The horror is the needle the rename gives someone to hide in the haystack — and the reviewer who now has to check every stalk.

## How it works

`main.ts` stitches the sentence together from its three clauses and writes it, plus a trailing newline, to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR`, falling back to `/output` when the variable is unset:

```sh
node main.ts
```

Every run produces byte-identical output (144 bytes). Nothing is fetched, sampled, or timed.

## License

Released under the MIT License; the full text lives in [LICENSE](LICENSE).
