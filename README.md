# Fix a TypeScript bug with Codex

A store records zero revenue, purchases of 150, and expenses of 50. The `calculateProfit` function correctly reports a loss of 200, but both profit margins come back as `-Infinity`. For this exercise, both margins should be zero. Follow the three agents as they investigate the failure, fix the calculation, and verify the result.

## 1. Reproduce the failure

You need Git, Node.js 24, npm, and Codex. Start at the repository root. To repeat the demo after a fix, create a separate working directory at the commit that contains the bug.

```bash
git worktree add --detach ../codex-demo-live 83486c1
cd ../codex-demo-live
```

Install dependencies and run both checks from the root of your demo checkout.

```bash
npm --prefix demo ci
npm --prefix demo run typecheck
npm --prefix demo test
```

At this commit, the type check passes, and Vitest reports **one passing test and three failures**. Open the failure for purchases of 150 and expenses of 50. TypeScript accepts `-Infinity` as a `number`, but the test catches the invalid margin. [Demo tests](demo/tests/calculation.test.ts)

## 2. Give the issue to Codex

Run `codex` at the root of the demo checkout and enter this prompt.

```text
Use prompts/fix-bug.md with the contents of evals/zero-revenue/input.md as {{issue}}.
```

| Handoff | What to look for |
|---|---|
| `bug_analyzer` investigates | The input that reproduces the failure and the first line that produces an invalid value. |
| `implementer` receives the analysis | A change to the calculation and a regression test that checks the actual loss. |
| `reviewer` checks the fix | Test and type-check results supporting a `PASS` or `FAIL` verdict. On failure, follow the findings back to the implementer. |

For the full workflow, see the [handoff rules](AGENTS.md), [agent configurations](.codex/agents/), and [investigation skill](.agents/skills/react-bug-investigator/SKILL.md).

## 3. Verify the result

When Codex finishes, run these commands from the root of the demo checkout.

```bash
git diff -- demo/src demo/tests
npm --prefix demo test
npm --prefix demo run typecheck
```

- [ ] All tests and the type check pass.
- [ ] In the opening example, the store still reports a loss of 200, and both profit margins are zero.
- [ ] The report and diff provide evidence for all seven items in the [scoring rubric](evals/zero-revenue/criteria.md).
