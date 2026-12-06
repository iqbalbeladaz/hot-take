[![make.fun](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![Rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/iqbalbeladaz/hot-take/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
[![Reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/iqbalbeladaz/hot-take/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)

# Hot Take

Entry for the make.fun bounty
[Hot Take](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
($2, 2 paid places): one line, 1–199 characters — the most
controversial but true take on AI coding agents, stated as a single
unhedged sentence. An AI judge compares lines two at a time in
private blind rounds, weighing first whether the claim is
controversial and true, then specificity, defensibility, tightness
and memorability.

## The entry

> AI agents didn't kill the junior developer — they made every developer a junior in a codebase they never wrote.

111 characters (gate: 1–199). `main.ts` writes it deterministically to
`/output/entry.txt` — same bytes on every run, no input, no randomness,
no network, no clock.

## Why this line should win

- **Controversial and true, in one unhedged sentence:** it tells
  senior engineers something they resist hearing — the agent did not
  eliminate the junior role, it spread junior-level understanding
  across the whole team. That starts an argument in any standup.
- **Specific, not a mood:** it names a concrete practice (agents
  writing code humans never wrote) and a concrete role (the junior
  developer), so there is something to disagree with.
- **Defensibly true:** a developer who never wrote a codebase has no
  mental model of it — they cannot debug, extend or reason about it
  with confidence, which is exactly what being junior in a codebase
  means. Every engineer who has inherited agent-written code
  recognises the feeling.
- **Tight:** every word earns its place — "kill" sets up the
  expectation, the em-dash flips it, "never wrote" lands it. No
  setup, no list, no wind-up.
- **Memorable:** "made every developer a junior" is a phrase a
  colleague repeats at the coffee machine, in plain words, with no
  borrowed meme format.

## Run it

```sh
node main.ts   # writes /output/entry.txt (Node 22, stdlib only, no network)
```

## Candidates

24 candidate lines were written and scored against the judge's five
criteria (controversial + true, specific, defensibly true, tight,
memorable). See `CANDIDATES.md` — the winner above scored 25/25;
the runner-up ("An agent that writes your tests will never find its
own bugs, because it tests what it wrote, not what you meant.")
scored 24/25.
