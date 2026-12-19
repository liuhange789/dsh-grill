# Grill My Plan — 7 brutal questions before you write a line of code

No config. No API key. Read-only — it questions your plan, never touches your files.

- Turns a 3-sentence idea into a hardened plan with assumptions, unknowns and kill criteria in 2 minutes
- 80-question bank across goals, evidence, constraints, risk and acceptance — no generic "what is your goal?"
- Readiness score 0–100, so you know when to start building and when to stop

DSH ≥ 0.2.0 · any model · works offline

## Install

```bash
dsh plugin --profile web add dsh-grill
```

Then run:

```text
/grill quick Build an AI selection tool for cross-border sellers
```

## What you actually see

```text
## Grill: 「做一个给跨境卖家的 AI 选品工具」
Readiness 100/100 · Ready · 7 questions · session 3fa9c1d2
1. (goal) Which single decision should change once this exists?
   Why: If no decision changes, nothing was needed.
...
7. (acceptance) What number proves this worked in the first 30 days?
   Why: Pick one metric.
Next: reply with numbered answers → call grill_answer with session_id "3fa9c1d2".
```

After you answer, `grill_finish` returns the one-page **Plan Hardening Sheet**: readiness score, verdict (Not ready / Nearly / Ready), core assumptions, unverified items, kill criteria, acceptance and next step.

## Tools

| Tool | What it does |
| --- | --- |
| `grill_plan` | pick the 7 weakest of 8 dimensions and ask; opens a session |
| `grill_answer` | grade answers (covered / vague / missing), update score, ask follow-ups |
| `grill_finish` | Plan Hardening Sheet with score and kill criteria |

## Commands

| Command | What it does |
| --- | --- |
| `/grill [quick\|deep\|code\|business] <plan>` | start a grill session from your plan text |

## Compatibility

- `dsh` >= 0.2.2-rc.5 < 0.3.0, Node >= 20, MIT
- Zero dependencies, no network, session state lives in memory only

## Limits

It is a deterministic question bank and keyword scorer, not a domain expert. It asks; you decide.

---

If these questions saved you a bad build, a ⭐ on [github.com/liuhange789/dsh-grill](https://github.com/liuhange789/dsh-grill) helps others find it.

[中文说明](./README.zh.md)