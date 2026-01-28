/**
 * Claude Code ドキュメント取得スクリプト
 *
 * Usage: bun run scripts/fetch-docs.ts
 *
 * Note: These URLs redirect to code.claude.com
 */

const DOC_SOURCES = [
  {
    name: "settings",
    url: "https://code.claude.com/docs/en/settings",
  },
  {
    name: "terminal-config",
    url: "https://code.claude.com/docs/en/terminal-config",
  },
  {
    name: "memory",
    url: "https://code.claude.com/docs/en/memory",
  },
  {
    name: "statusline",
    url: "https://code.claude.com/docs/en/statusline",
  },
  {
    name: "hooks",
    url: "https://code.claude.com/docs/en/hooks",
  },
] as const;

async function fetchDoc(name: string, url: string): Promise<void> {
  console.log(`Fetching ${name}...`);
  console.log(`  URL: ${url}`);
  console.log(`  (Manual fetch required - visit URL in browser)`);
}

async function main() {
  console.log("Claude Code Documentation URLs\n");
  console.log("These pages need to be fetched manually or via WebFetch tool:\n");

  for (const { name, url } of DOC_SOURCES) {
    await fetchDoc(name, url);
    console.log();
  }

  console.log("Documentation index: https://code.claude.com/docs/llms.txt");
}

main();
