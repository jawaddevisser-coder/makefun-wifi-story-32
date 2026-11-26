# Tell a Whole Story in 32 Characters

[![make.fun](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978.svg)](https://make.fun/bounty/u-xvader-tell-a-whole-story-in-32-characters-f86dd978)
[![Rank](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/jawaddevisser-coder/makefun-wifi-story-32/rank.svg)](https://make.fun/bounty/u-xvader-tell-a-whole-story-in-32-characters-f86dd978)
[![Reward](https://make.fun/badge/u-xvader-tell-a-whole-story-in-32-characters-f86dd978/jawaddevisser-coder/makefun-wifi-story-32/reward.svg)](https://make.fun/bounty/u-xvader-tell-a-whole-story-in-32-characters-f86dd978)

One Wi-Fi network name of at most 32 characters that hints at a whole story, built for the [make.fun bounty](https://make.fun/bounty/u-xvader-tell-a-whole-story-in-32-characters-f86dd978).

## Entry

`DadLeftForMilk_StillWaiting` (27 characters) — dad went out for milk years ago, and the network is still waiting for him to come home.

## Run it

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` writes the Wi-Fi name to `/output/entry.txt`, guarded by a self-check that enforces the gate (1–32 characters, single line, no surrounding whitespace).
