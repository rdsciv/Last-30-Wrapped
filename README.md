# Last 30 Wrapped

<p align="center">
  <a href="https://rdsciv.github.io/Last-30-Wrapped/">
    <img src="assets/hero.svg" width="100%" alt="Last 30 Wrapped — see where your month really went" />
  </a>
</p>

<p align="center">
  <a href="https://rdsciv.github.io/Last-30-Wrapped/"><img src="https://img.shields.io/badge/Live-GitHub%20Pages-AEFF72?style=for-the-badge&labelColor=172216" alt="Live on GitHub Pages" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-f4f1e8?style=for-the-badge&labelColor=172216" alt="MIT license" /></a>
  <a href="https://agentskills.io"><img src="https://img.shields.io/badge/Format-Agent%20Skill-AEFF72?style=for-the-badge&labelColor=172216" alt="Agent Skill" /></a>
</p>

**A private, evidence-backed review of where your work really went over the last 30 days. Powered by the Timeglass MCP.**

```text
/my-last-30-days
```

Last 30 Wrapped finds the wins you forgot, the people you helped, the work your title did not capture, the patterns you repeated, and the friction worth fixing. It starts with the kind of observation that is obvious only after someone has assembled the evidence:

> For an Account Executive, you sure were asked to do a lot of management, customer success, training, mentorship, and enablement for other teams....

No scraping. No browser-history reconstruction. No public web search. The skill reads your private Timeglass work summaries and meeting context through MCP, then creates one grounded review in chat and a private local HTML report.

## Install

For Codex, Cursor, Gemini CLI, GitHub Copilot, and other [Agent Skills](https://agentskills.io) hosts:

```bash
npx skills add rdsciv/Last-30-Wrapped -g
```

For Claude Code:

```text
/plugin marketplace add rdsciv/Last-30-Wrapped
/plugin install my-last-30-days
```

The skill requires an active Timeglass MCP connection. If you are new to Timeglass, [create your account](https://app.timeglass.ai/sign-up) first.

> **Free forever for the first person at your company. [Sign up free →](https://app.timeglass.ai/sign-up)**
> No credit card required.

## What it reveals

| Signal | What you get |
|---|---|
| Wins you forgot | Shipped outcomes, decisions, saves, and progress that disappeared into the month |
| Invisible work | Mentorship, enablement, unblocking, glue work, and scope beyond your title |
| People you helped | Evidence-backed assists, reviews, coaching moments, and handoffs |
| Patterns that repeated | Strengths, allocation changes, role drift, and recurring work shapes |
| Friction worth fixing | Up to three loops, each paired with a practical next-month experiment |

## How it works

1. The skill queries daily user summaries from Timeglass MCP for the last 30 calendar dates.
2. It adds meeting reports and drills into lower-level activity only when a claim needs more evidence.
3. It synthesizes a role-aware review without inventing metrics or motivations.
4. It returns the review in chat and saves a self-contained private HTML copy locally.

If fewer than 30 days are available, the report labels the exact range. New accounts get an honest preview instead of a padded fake month.

## Privacy

- Private by default.
- Reads work data only through the connected Timeglass MCP.
- Does not scrape, browse the public web, or access raw screenshots for a broad review.
- Does not publish, email, or upload the report without a separate explicit request.
- Generates an offline HTML file with no JavaScript, trackers, remote fonts, or external requests.

Read Timeglass's current [Security & Data Access](https://timeglass.ai/security) practices for product-level details.

## Open source

MIT licensed. The runtime source of truth is [`skills/my-last-30-days/SKILL.md`](skills/my-last-30-days/SKILL.md).

---

<p align="center"><a href="https://rdsciv.github.io/Last-30-Wrapped/"><strong>See where your month really went →</strong></a></p>
