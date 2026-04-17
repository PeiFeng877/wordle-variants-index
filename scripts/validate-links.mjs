import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");
const dataPath = path.join(repoRoot, "data", "games.json");

const ACCEPTED_STATUS = new Set([200, 301, 302, 307, 308]);

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function checkUrl(url) {
  const methods = ["HEAD", "GET"];

  for (const method of methods) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);

      const response = await fetch(url, {
        method,
        redirect: "follow",
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (ACCEPTED_STATUS.has(response.status)) {
        return {
          ok: true,
          status: response.status,
          finalUrl: response.url,
          method,
        };
      }
    } catch {
      // Fall through to the next method.
    }
  }

  return {
    ok: false,
    status: 0,
    finalUrl: url,
    method: "GET",
  };
}

async function main() {
  const games = JSON.parse(await readFile(dataPath, "utf8"));
  const failures = [];

  for (const game of games) {
    const result = await checkUrl(game.url);
    const line = `${game.slug}\t${result.status}\t${result.finalUrl}\t${result.method}`;
    console.log(line);

    if (!result.ok) {
      failures.push(game.slug);
    }
  }

  assert(failures.length === 0, `Failed URL checks: ${failures.join(", ")}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
