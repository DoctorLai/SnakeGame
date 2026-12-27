"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { buildBadges } = require("../scripts/build-badges");

test("every repository badge in the README has a generated SVG", () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "readme-badges-"));
  try {
    buildBadges(
      {
        stargazerCount: 4,
        forkCount: 1,
        watchers: { totalCount: 1 },
        issues: { totalCount: 0 },
        pullRequests: { totalCount: 2 },
        diskUsage: 2048,
        defaultBranchRef: {
          target: { committedDate: "2026-01-02T10:00:00Z", history: { totalCount: 5 } }
        },
        languages: {
          totalCount: 2,
          totalSize: 400,
          edges: [
            { node: { name: "HTML" }, size: 300 },
            { node: { name: "JavaScript" }, size: 100 }
          ]
        }
      },
      out
    );

    const readme = fs.readFileSync(path.join(__dirname, "../README.md"), "utf8");
    const [, section] = readme.match(
      /<summary>Repository activity and languages<\/summary>([\s\S]*?)<\/details>/
    );
    const images = Array.from(section.matchAll(/src="([^"]+)"/g), (match) => match[1]);
    const base = "https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/";
    const files = fs.readdirSync(out).filter((name) => name.endsWith(".svg"));
    expect(images.sort()).toEqual(files.map((file) => base + file).sort());
    expect(fs.readFileSync(path.join(out, "top-language.svg"), "utf8")).toContain("HTML");
    expect(fs.readFileSync(path.join(out, "javascript.svg"), "utf8")).toContain("25.0%");
    expect(JSON.parse(fs.readFileSync(path.join(out, "javascript.json"))).message).toBe("25.0%");
  } finally {
    fs.rmSync(out, { recursive: true, force: true });
  }
});
