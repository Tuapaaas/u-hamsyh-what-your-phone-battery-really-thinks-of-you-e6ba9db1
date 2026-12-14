[![make.fun · u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/Tuapaaas/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/rank.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/Tuapaaas/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/reward.svg)](https://make.fun/bounty/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

# What Your Phone Battery Really Thinks of You Wins

> I'm at 3% because you doomscrolled your ex's wedding photos; they moved on, I'm the only one dying here.

## About

One line, one sentence, 19 words — spoken in first person by a phone
battery at its last 3%. The verdict is not about the charger or the
tabs: the final charge was spent doomscrolling an ex's wedding
photos. Everyone in that story has moved on, except the owner still
scrolling and the battery about to die for it.

## Run

Requires Node 22 (TypeScript runs natively, no dependencies):

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. For a local test, point
`OUTPUT_DIR` somewhere writable:

```sh
OUTPUT_DIR=/tmp/battery-test-out node main.ts
cat /tmp/battery-test-out/entry.txt
```
