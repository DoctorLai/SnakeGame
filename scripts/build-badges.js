"use strict";

const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { badgen } = require("badgen");

function readRepository() {
  const since = new Date();
  since.setUTCDate(since.getUTCDate() - 30);
  const query = `query($owner: String!, $repo: String!, $since: GitTimestamp!) {
    repository(owner: $owner, name: $repo) {
      stargazerCount forkCount watchers { totalCount }
      issues(states: OPEN) { totalCount }
      pullRequests(states: OPEN) { totalCount }
      diskUsage
      defaultBranchRef {
        target { ... on Commit { committedDate history(since: $since) { totalCount } } }
      }
      languages(first: 100, orderBy: {field: SIZE, direction: DESC}) {
        totalCount totalSize edges { size node { name } }
      }
    }
  }`;
  const result = execFileSync("gh", [
    "api",
    "graphql",
    "-F",
    "owner={owner}",
    "-F",
    "repo={repo}",
    "-f",
    `since=${since.toISOString()}`,
    "-f",
    `query=${query}`
  ]);
  return JSON.parse(result).data.repository;
}

function buildBadges(repo, outDir) {
  const { languages } = repo;
  const head = repo.defaultBranchRef.target;
  const js = languages.edges.find(({ node }) => node.name === "JavaScript");
  const percentage = languages.totalSize ? (100 * (js?.size ?? 0)) / languages.totalSize : 0;
  const message = `${percentage.toFixed(1)}%`;

  fs.mkdirSync(outDir, { recursive: true });
  function write(name, label, status, color = "176ca4") {
    // Flat badges have no randomized SVG IDs, so unchanged stats produce no commit.
    const svg = badgen({ label, status: String(status), color, style: "flat" });
    fs.writeFileSync(path.join(outDir, `${name}.svg`), `${svg}\n`);
  }

  write("stars", "stars", repo.stargazerCount);
  write("forks", "forks", repo.forkCount);
  write("watchers", "watchers", repo.watchers.totalCount);
  write("last-commit", "last commit", head.committedDate.slice(0, 10), "237a42");
  write("commit-activity", "commits in 30 days", head.history.totalCount, "237a42");
  write("issues", "open issues", repo.issues.totalCount);
  write("pull-requests", "open pull requests", repo.pullRequests.totalCount);
  write("top-language", "top language", languages.edges[0]?.node.name ?? "none");
  write("language-count", "languages", languages.totalCount);
  write("repo-size", "repo size", `${(repo.diskUsage / 1024).toFixed(1)} MiB`);
  write("code-size", "code size", `${(languages.totalSize / 1024).toFixed(1)} KiB`);
  write("javascript", "JavaScript", message, "f1e05a");

  // Keep the original JSON endpoint available to existing consumers.
  const badge = { schemaVersion: 1, label: "JavaScript", message, color: "f1e05a" };
  fs.writeFileSync(path.join(outDir, "javascript.json"), `${JSON.stringify(badge)}\n`);
}

if (require.main === module) {
  buildBadges(readRepository(), path.resolve(__dirname, "../dist/badges"));
  console.log("Created dist/badges");
}

module.exports = { buildBadges };
