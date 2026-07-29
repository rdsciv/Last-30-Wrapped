---
name: my-last-30-days
description: Review a person's real work from the last 30 days through the Timeglass MCP and turn it into a private, evidence-backed work retrospective. Use when someone asks where their month went, what they accomplished, which invisible work they carried, who they helped, how their actual role differed from their title, what patterns repeated, or which friction loops to fix next.
---

# My Last 30 Days

Turn the user's Timeglass work record into a candid monthly review that feels useful within the first paragraph. Lead with a surprising pattern supported by the record, then show the wins, invisible work, people, repeated behaviors, and friction worth fixing.

## 1. Verify access and scope

1. Confirm that the Timeglass MCP exposes `query_activity_summaries`, `query_work_records`, and `query_workspace_directory`.
2. If the tools are unavailable, stop and direct the user to connect Timeglass. Link to `https://app.timeglass.ai/sign-up` when they need an account.
3. Use the current user and team context supplied by the MCP. If the user names another workspace or team, resolve it with `query_workspace_directory` before querying work.
4. Treat the last 30 days as 30 calendar dates in the user's local timezone: start at 00:00 twenty-nine days ago and use tomorrow at 00:00 as the exclusive end.

## 2. Gather the evidence

1. Call `query_activity_summaries` with `scope="user"`, `duration="day"`, `includeDescription=true`, the calculated start and exclusive end, and the largest safe page size.
2. Paginate until the cursor is empty. Do not mistake the first page for the full month.
3. Call `query_work_records` with `entity="meetings"`, the same date range, and `includeDescription=true`. Paginate when necessary.
4. Use project summaries and meeting reports as the primary evidence. Query tasks or activity clusters only to close a specific evidence gap. Do not pull raw minutes, screenshots, or full transcripts for a broad monthly review.
5. If a query is empty, verify workspace/team context with `query_workspace_directory` before concluding that no data exists.

Do not use web search, scraping, browser history, or invented estimates. Timeglass MCP is the source of truth for work activity.

## 3. Build the review

Ground every statement in returned evidence. Prefer qualitative accomplishments over minute totals.

Start with **The pattern hiding in your month**: one direct, role-aware observation that makes the user think, “I did not realize that.” A good pattern connects repeated work to the person's stated or inferred role without pretending to know their job description. For example:

> For an Account Executive, you sure were asked to do a lot of management, customer success, training, mentorship, and enablement for other teams....

Then cover these sections:

1. **Month at a glance** — observed date range, active projects, meaningful meetings, and evidence coverage. Only show metrics the data supports.
2. **Wins you may have forgotten** — 3–7 concrete shipped outcomes, decisions, saves, or progress moments.
3. **Your role was bigger than your title** — recurring work outside the apparent core role, including invisible operational or emotional labor.
4. **People you helped** — named collaborators only when the evidence clearly connects the user to an assist, unblock, review, coaching moment, or handoff.
5. **Patterns that repeated** — durable strengths, allocation shifts, context switching, or recurring work shapes.
6. **Friction worth fixing** — no more than three loops, each with the evidence, likely cost, and one proportionate experiment for the next month.
7. **Protect next month** — 2–3 specific behaviors, blocks of work, relationships, or decisions worth preserving.

Use conversational language, not performance-review jargon. Distinguish facts from inference with phrases such as “the record suggests.” Never diagnose motivation, burnout, or performance from activity alone.

## 4. Handle incomplete history honestly

- With fewer than 30 days of records, label the exact observed range and never describe it as a full 30-day review.
- With 7–29 days, deliver a useful “month so far” review and invite the user to rerun after day 30.
- With fewer than 7 days, deliver a short preview: one early pattern, visible wins, and what the full review will reveal later.
- When work is sparse, say so plainly. Do not pad the report with generic advice.

## 5. Deliver chat and private HTML

Present the full review in chat first. Then create a private, self-contained HTML copy using `assets/report-template.html` as the visual source.

1. Escape all work-derived text before placing it in HTML, including `&`, `<`, `>`, `"`, and `'`.
2. Keep the file offline: inline CSS, no JavaScript, trackers, remote fonts, or external requests.
3. Save to `~/Documents/Timeglass/Last-30-Wrapped/YYYY-MM-DD-last-30-wrapped.html` when allowed. Otherwise ask for a writable destination.
4. Show the absolute path after saving.
5. Keep the artifact private by default. Do not upload, publish, email, or post it unless the user separately requests that action and approves the exact content.

End with one focused question: which insight do they want to act on next?

## Quality gate

Before responding, verify that:

- the stated date range matches the returned data;
- every named person, project, count, and conclusion is supported;
- the opening pattern is specific enough to be surprising;
- invisible work is separated from visible deliverables;
- recommendations are framed as experiments, not certainties;
- no private work detail is shared outside chat or the local HTML file.

Private by default means private by default.
