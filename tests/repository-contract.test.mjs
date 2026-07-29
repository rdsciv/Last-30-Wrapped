import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("repository ships every public and runtime surface", async () => {
  const required = [
    "README.md",
    "index.html",
    "styles.css",
    "script.js",
    "assets/hero.svg",
    "skills/my-last-30-days/SKILL.md",
    "skills/my-last-30-days/agents/openai.yaml",
    "skills/my-last-30-days/assets/report-template.html",
    ".claude-plugin/marketplace.json",
    ".claude-plugin/plugin.json",
    ".codex-plugin/plugin.json",
    ".github/workflows/pages.yml",
    "LICENSE"
  ];

  await Promise.all(required.map(read));
});

test("landing page communicates the product and conversion promise", async () => {
  const [html, css, script] = await Promise.all([
    read("index.html"),
    read("styles.css"),
    read("script.js")
  ]);

  assert.match(html, /See where your month really went\./);
  assert.match(html, /\/my-last-30-days/);
  assert.match(html, /Free forever for the first person at your company\./i);
  assert.match(html, /https:\/\/app\.timeglass\.ai\/sign-up/);
  assert.match(html, /No credit card required/i);
  assert.match(html, /Private by default/i);
  assert.match(html, /management, customer success, training, mentorship, and enablement for other teams\.\.\.\./i);
  assert.match(html, /<main[\s>]/);
  assert.match(html, /<footer[\s>]/);
  assert.match(html, /aria-label=/);
  assert.match(html, /data-copy=/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(script, /navigator\.clipboard\.writeText/);
  assert.match(script, /aria-live/);
});

test("README is an installable, conversion-oriented GitHub landing page", async () => {
  const readme = await read("README.md");

  assert.match(readme, /^# Last 30 Wrapped/m);
  assert.match(readme, /npx skills add rdsciv\/Last-30-Wrapped -g/);
  assert.match(readme, /\/my-last-30-days/);
  assert.match(readme, /app\.timeglass\.ai\/sign-up/);
  assert.match(readme, /Free forever for the first person at your company/i);
  assert.match(readme, /Timeglass MCP/i);
  assert.doesNotMatch(readme, /\b(?:TODO|TBD)\b/);
});

test("skill uses Timeglass MCP as its evidence source and degrades honestly", async () => {
  const skill = await read("skills/my-last-30-days/SKILL.md");

  assert.match(skill, /^---\nname: my-last-30-days\ndescription: .+\n---/s);
  assert.match(skill, /query_activity_summaries/);
  assert.match(skill, /query_work_records/);
  assert.match(skill, /query_workspace_directory/);
  assert.match(skill, /exclusive end/i);
  assert.match(skill, /paginate/i);
  assert.match(skill, /fewer than 30 days/i);
  assert.match(skill, /Private by default/i);
  assert.match(skill, /report-template\.html/);
  assert.doesNotMatch(skill, /\b(?:TODO|TBD)\b/);
});

test("host metadata declares the Timeglass MCP dependency", async () => {
  const [openai, codex, claudeMarketplace] = await Promise.all([
    read("skills/my-last-30-days/agents/openai.yaml"),
    read(".codex-plugin/plugin.json"),
    read(".claude-plugin/marketplace.json")
  ]);

  assert.match(openai, /value: "timeglass"/);
  assert.match(openai, /type: "mcp"/);
  assert.match(openai, /\$my-last-30-days/);
  assert.doesNotThrow(() => JSON.parse(codex));
  assert.doesNotThrow(() => JSON.parse(claudeMarketplace));
});

test("GitHub Pages workflow deploys the static root safely", async () => {
  const workflow = await read(".github/workflows/pages.yml");

  assert.match(workflow, /actions\/configure-pages@v5/);
  assert.match(workflow, /actions\/upload-pages-artifact@v3/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.match(workflow, /pages: write/);
  assert.match(workflow, /id-token: write/);
  assert.match(workflow, /path: ['"]?\./);
});
