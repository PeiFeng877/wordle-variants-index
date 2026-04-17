import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");

const dataPath = path.join(repoRoot, "data", "games.json");
const readmePath = path.join(repoRoot, "README.md");
const docsDataPath = path.join(repoRoot, "docs", "assets", "catalog.json");
const docsIndexPath = path.join(repoRoot, "docs", "index.html");

const OWNED_SITE_URL = "https://www.dontwordle.top";
const EXPLAINER_URL = "https://www.dontwordle.top/blog/what-is-dont-wordle";
const GENERATED_START = "<!-- GENERATED:START -->";
const GENERATED_END = "<!-- GENERATED:END -->";

/**
 * @typedef {"web" | "ios" | "android" | "multi"} Platform
 * @typedef {"active" | "stale" | "offline"} Status
 *
 * @typedef {{
 *   slug: string;
 *   name: string;
 *   url: string;
 *   description: string;
 *   category: string;
 *   platform: Platform;
 *   owned: boolean;
 *   featured: boolean;
 *   lastVerified: string;
 *   status: Status;
 *   tags: string[];
 * }} GameEntry
 */

const categoryOrder = [
  "reverse/anti-wordle",
  "geography",
  "trivia",
  "image/media",
  "logic/grid",
  "math/number",
  "niche fandom",
];

const platformLabel = {
  web: "Web",
  ios: "iOS",
  android: "Android",
  multi: "Multi-platform",
};

const statusLabel = {
  active: "Active",
  stale: "Stale",
  offline: "Offline",
};

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

/**
 * @param {GameEntry[]} games
 */
function validateGames(games) {
  assert(Array.isArray(games), "data/games.json must contain an array.");
  assert(games.length >= 13 && games.length <= 21, "Catalog must contain 13-21 total entries.");

  const featuredGames = games.filter((game) => game.featured);
  assert(featuredGames.length === 1, "Exactly one entry must be featured.");
  assert(
    featuredGames[0].owned && featuredGames[0].slug === "dont-wordle-pro",
    "The featured entry must be the owned Dont wordle pro entry.",
  );

  const slugs = new Set();

  for (const game of games) {
    assert(typeof game.slug === "string" && game.slug.length > 0, "Each game needs a slug.");
    assert(!slugs.has(game.slug), `Duplicate slug found: ${game.slug}`);
    slugs.add(game.slug);

    assert(typeof game.name === "string" && game.name.length > 0, `Missing name for ${game.slug}`);
    assert(typeof game.url === "string" && game.url.startsWith("https://"), `${game.slug} url must start with https://`);
    assert(typeof game.description === "string" && game.description.length > 24, `${game.slug} needs a usable one-sentence description.`);
    assert(categoryOrder.includes(game.category), `${game.slug} has unsupported category ${game.category}`);
    assert(["web", "ios", "android", "multi"].includes(game.platform), `${game.slug} has unsupported platform ${game.platform}`);
    assert(typeof game.owned === "boolean", `${game.slug} owned must be boolean`);
    assert(typeof game.featured === "boolean", `${game.slug} featured must be boolean`);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(game.lastVerified), `${game.slug} needs YYYY-MM-DD lastVerified`);
    assert(["active", "stale", "offline"].includes(game.status), `${game.slug} has unsupported status ${game.status}`);
    assert(Array.isArray(game.tags) && game.tags.length > 0, `${game.slug} needs tags`);
  }
}

function latestVerification(games) {
  return [...games]
    .map((game) => game.lastVerified)
    .sort((left, right) => right.localeCompare(left))[0];
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * @param {GameEntry[]} games
 */
function buildReadmeBlock(games) {
  const featured = games.find((game) => game.featured);
  assert(featured, "Featured game missing.");

  const recent = games.filter(
    (game) =>
      !game.owned &&
      game.status === "active" &&
      game.tags.some((tag) => tag === "launched-2024" || tag === "launched-2025" || tag === "launched-2026"),
  );

  const grouped = categoryOrder
    .map((category) => ({
      category,
      entries: games.filter((game) => game.category === category),
    }))
    .filter((group) => group.entries.length > 0);

  const counts = {
    total: games.length,
    nonOwned: games.filter((game) => !game.owned).length,
    active: games.filter((game) => game.status === "active").length,
  };

  return `
## Featured Reverse Wordle

**${featured.name}** is the maintainer's featured reverse-wordle pick in this directory. It keeps
the anti-wordle tension, but pushes the format toward a larger legal word bank and more believable
survival paths.

- Explainer: [How reverse Wordle works](${EXPLAINER_URL})
- Positioning note: this repo is editorial first, product second. ${featured.name} is disclosed as
  the maintainer's pick rather than blended invisibly into the rest of the list.

## Recently Verified

These are active games in this catalog with launch-era tags from 2024-2026, then verified again on
\`${latestVerification(games)}\`.

| Game | Category | Platform | Notes |
| --- | --- | --- | --- |
${recent
  .map(
    (game) =>
      `| [${game.name}](${game.url}) | ${game.category} | ${platformLabel[game.platform]} | ${game.description} |`,
  )
  .join("\n")}

## Directory

Catalog scope today: **${counts.total}** total entries, **${counts.nonOwned}** non-owned games,
and **${counts.active}** links currently marked active.

${grouped
  .map(
    (group) => `### ${group.category}

${group.entries
  .map((game) => {
    const meta = `${platformLabel[game.platform]} · ${statusLabel[game.status]} · Last verified ${game.lastVerified}`;
    return `- [${game.name}](${game.url}) — ${game.description} _${meta}_`;
  })
  .join("\n")}`,
  )
  .join("\n\n")}

## Contribute

Pull requests are welcome, but keep the repo useful as a maintained directory instead of a raw link
dump.

- Add or edit entries only in \`data/games.json\`
- Include a real one-sentence description
- Include \`lastVerified\` in \`YYYY-MM-DD\` format
- Keep categories and platforms inside the published schema
- Do not add extra links that point unrelated rows at the maintainer's own product

## Local Workflow

\`\`\`bash
npm run generate
npm run validate:links
\`\`\`
`.trim();
}

async function updateReadme(block) {
  const readme = await readFile(readmePath, "utf8");
  const start = readme.indexOf(GENERATED_START);
  const end = readme.indexOf(GENERATED_END);

  assert(start !== -1 && end !== -1 && end > start, "README markers are missing or malformed.");

  const next = `${readme.slice(0, start + GENERATED_START.length)}\n${block}\n${readme.slice(end)}`;
  await writeFile(readmePath, next);
}

async function writeDocsPayload(games) {
  const payload = {
    generatedAt: new Date().toISOString(),
    lastDirectoryVerification: latestVerification(games),
    featuredSlug: "dont-wordle-pro",
    ownedSiteUrl: OWNED_SITE_URL,
    explainerUrl: EXPLAINER_URL,
    categories: categoryOrder.filter((category) => games.some((game) => game.category === category)),
    games,
  };

  await writeFile(docsDataPath, `${JSON.stringify(payload, null, 2)}\n`);
}

function buildDocsIndex(games) {
  const items = games
    .map(
      (game) => `        <article class="item">
          <h2 class="item-title"><a href="${escapeHtml(game.url)}" rel="noreferrer" target="_blank">${escapeHtml(game.name)}</a></h2>
          <p class="item-description">${escapeHtml(game.description)}</p>
          <p class="item-meta">${escapeHtml(game.category)} · ${platformLabel[game.platform]} · Last verified ${escapeHtml(game.lastVerified)}</p>
        </article>`,
    )
    .join("\n");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Latest Wordle Variants & Reverse Word Games</title>
    <meta
      name="description"
      content="A current editorial catalog of Wordle variants, reverse-wordle experiments, and adjacent daily browser games."
    />
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <main class="page-shell">
      <header class="page-head">
        <h1>Wordle Variants &amp; Reverse Word Games</h1>
        <p class="page-intro">A simple list of playable games.</p>
      </header>

      <p class="list-meta">${games.length} games · Last updated ${latestVerification(games)}</p>
      <div class="list">
${items}
      </div>
    </main>
  </body>
</html>
`;
}

async function main() {
  /** @type {GameEntry[]} */
  const games = JSON.parse(await readFile(dataPath, "utf8"));
  validateGames(games);

  const readmeBlock = buildReadmeBlock(games);
  await updateReadme(readmeBlock);
  await writeDocsPayload(games);
  await writeFile(docsIndexPath, buildDocsIndex(games));
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
