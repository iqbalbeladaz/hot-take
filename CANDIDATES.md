# Candidates — Hot Take (`u-pucuys-hot-take-adf310bb`)

24 candidate lines, each scored 1–5 against the judge's five criteria
(most important first):

1. **Hot + true** — one unhedged sentence, a controversial claim about
   AI coding agents a working engineer would call true.
2. **Specific** — a named practice, tool or habit, not a vague mood.
3. **Defensibly true** — matches how AI coding agents actually behave
   in real work, not a strawman or an exaggeration that collapses.
4. **Tight** — one line, every word earning its place.
5. **Memorable** — phrasing a colleague would repeat, plain words.

| # | Line (chars) | 1 | 2 | 3 | 4 | 5 | Total |
|---|--------------|---|---|---|---|---|-------|
| C1 | AI agents didn't kill the junior developer — they made every developer a junior in a codebase they never wrote. (111) | 5 | 5 | 5 | 5 | 5 | **25** |
| C2 | An agent that writes your tests will never find its own bugs, because it tests what it wrote, not what you meant. (113) | 5 | 5 | 4 | 5 | 5 | **24** |
| C3 | The biggest lie about AI coding agents is that they write production code — they write first drafts that happen to compile. (123) | 5 | 4 | 4 | 5 | 5 | **23** |
| C4 | AI coding agents didn't make software faster — they moved the bottleneck from writing code to reading it. (105) | 4 | 5 | 5 | 5 | 4 | **23** |
| C5 | AI agents write code at senior speed with junior judgment, and the gap between the two is where your bugs live. (111) | 5 | 4 | 4 | 5 | 5 | **23** |
| C6 | A pull request your agent wrote that you merged without reading is not your code — it is a stranger's code with your name on it. (128) | 4 | 5 | 5 | 4 | 4 | **22** |
| C7 | Code review died the day agents started writing pull requests faster than humans can read them. (95) | 4 | 5 | 3 | 5 | 5 | **22** |
| C12 | The most dangerous code in your codebase is the code your agent wrote and your team approved without reading. (109) | 4 | 5 | 4 | 4 | 4 | **21** |
| C13 | Your agent is not a pair programmer — it is a confident intern who never asks questions and never admits it doesn't know. (121) | 4 | 4 | 4 | 4 | 5 | **21** |
| C8 | The teams shipping fastest with AI agents are the ones with the strictest review, not the loosest prompts. (106) | 4 | 4 | 4 | 4 | 4 | **20** |
| C9 | Every line your agent wrote that you never read is a bug your users will find first. (84) | 4 | 4 | 3 | 5 | 4 | **20** |
| C10 | AI agents made writing code free and understanding code expensive, and understanding was always the real job. (109) | 4 | 3 | 5 | 4 | 4 | **20** |
| C14 | AI agents don't write bad code — they write code nobody understands, which is worse. (84) | 4 | 3 | 3 | 5 | 5 | **20** |
| C15 | The senior engineer of 2026 is not the one who writes the best code — it is the one who catches the agent's confident mistakes. (127) | 4 | 4 | 4 | 4 | 4 | **20** |
| C16 | An agent will happily rewrite your entire module to fix a typo, and call it initiative. (87) | 3 | 5 | 3 | 5 | 4 | **20** |
| C17 | The moment you stop reading your agent's diffs, you stop being the engineer and become the agent's secretary. (109) | 4 | 4 | 4 | 4 | 4 | **20** |
| C11 | The code your agent writes in five minutes takes a human five hours to truly understand — and nobody budgets for the five hours. (128) | 4 | 4 | 4 | 3 | 4 | **19** |
| C18 | Prompting is not engineering — it is guessing in English until the machine guesses right. (89) | 4 | 3 | 3 | 5 | 4 | **19** |
| C19 | AI agents write the code; humans write the apology in the postmortem. (69) | 3 | 3 | 3 | 5 | 5 | **19** |
| C23 | An agent's diff is only as trustworthy as the review it gets, and the review it gets is the one you skip. (105) | 4 | 4 | 4 | 4 | 3 | **19** |
| C20 | Your codebase is now mostly written by something that cannot be fired, cannot be blamed, and cannot explain itself. (115) | 3 | 3 | 3 | 4 | 4 | **17** |
| C22 | The day your agent's code passes review without a single comment is the day your team stopped reviewing. (104) | 3 | 4 | 3 | 4 | 3 | **17** |
| C24 | Nobody reads AI-generated code, which is why the next decade of tech debt will be code no human has ever understood. (116) | 3 | 3 | 3 | 4 | 4 | **17** |
| C21 | If your agent needs the whole codebase in context to change one line, it doesn't understand your code — it memorized its shape. (127) | 3 | 4 | 3 | 3 | 3 | **16** |

## Why C1 wins

- **Controversial (5):** it tells senior engineers the agent did not
  remove the junior role — it spread junior-level understanding
  across the whole team. That starts an argument in any standup.
- **Specific (5):** names a concrete practice (agents writing code
  humans never wrote) and a concrete role (the junior developer).
- **Defensibly true (5):** a developer who never wrote a codebase has
  no mental model of it — they cannot debug, extend or reason about
  it with confidence, which is exactly what being junior in a
  codebase means. Every engineer who has inherited agent-written
  code recognises the feeling.
- **Tight (5):** "kill" sets up the expectation, the em-dash flips
  it, "never wrote" lands it. No setup, no list, no wind-up.
- **Memorable (5):** "made every developer a junior" is a phrase a
  colleague repeats, in plain words, with no borrowed meme format.

## Why the runner-up loses

C2 (24/25) is the strongest rival: "tests what it wrote, not what
you meant" is a superb, repeatable phrase and the testing-blind-spot
claim is genuinely true. It loses one point on defensibility: "will
never find its own bugs" overstates — agents do sometimes catch
their own bugs through tests. C1 makes no such absolute claim, so it
holds up under a second look.

## Rejected patterns

- **"Nobody / every line / code review died"** (C7, C9, C14, C24):
  absolutes that collapse on a second look — review still happens,
  and not every unread line is a bug.
- **Shock/snark for its own sake** (C19, C20): funny, but the judge
  explicitly does not count shock value.
- **Needs a thread to land** (C21, C22): a line that needs
  explanation has already lost.
