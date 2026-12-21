#!/usr/bin/env node
/**
 * Sync the in-app help guides into this knowledge base.
 *
 * Usage:
 *   node scripts/sync-guides.js path/to/informationModules.ts [--date YYYY-MM-DD]
 *
 * The app's informationModules.ts is the source of truth for the guides listed in
 * scripts/guide-meta.json. This script turns each module into a markdown file with
 * front matter in knowledge/en/ and knowledge/bn/. Files whose body did not change
 * are left alone, so `last_updated` only moves when the guide really changed.
 *
 * The guides import numbers from other app files, so a .ts source is bundled
 * with the esbuild that the web app already has installed (its node_modules);
 * this repo needs no install of its own. A .cjs/.js file that exports
 * INFORMATION_MODULE_CONTENT, or a .json file of it, is read as it is.
 */
const fs = require("fs");
const path = require("path");

const [, , srcArg, ...rest] = process.argv;
if (!srcArg) {
  console.error("Usage: node scripts/sync-guides.js path/to/informationModules.ts [--date YYYY-MM-DD]");
  process.exit(1);
}
const dateIdx = rest.indexOf("--date");
const today = dateIdx >= 0 ? rest[dateIdx + 1] : new Date().toISOString().slice(0, 10);

const root = path.resolve(__dirname, "..");
const meta = JSON.parse(fs.readFileSync(path.join(__dirname, "guide-meta.json"), "utf8"));

/** The nearest folder at or above `dir` that holds a package.json. */
function projectRoot(dir) {
  for (let d = dir; ; d = path.dirname(d)) {
    if (fs.existsSync(path.join(d, "package.json"))) return d;
    if (path.dirname(d) === d) return null;
  }
}

/** Read INFORMATION_MODULE_CONTENT from the app source (see the header). */
function loadModules(file) {
  if (file.endsWith(".json")) return JSON.parse(fs.readFileSync(file, "utf8"));
  if (file.endsWith(".cjs") || file.endsWith(".js")) return require(file).INFORMATION_MODULE_CONTENT;

  const appRoot = projectRoot(path.dirname(file));
  let esbuild;
  try {
    esbuild = require(require.resolve("esbuild", { paths: [appRoot || path.dirname(file)] }));
  } catch {
    console.error(
      "Could not find esbuild next to " + file + ".\n" +
        "Run `npm install` in the web app first, or pass a .cjs/.json export of INFORMATION_MODULE_CONTENT.",
    );
    process.exit(1);
  }
  // The app imports with "@/..." for its src folder.
  const result = esbuild.buildSync({
    entryPoints: [file],
    bundle: true,
    write: false,
    format: "cjs",
    platform: "node",
    logLevel: "silent",
    alias: appRoot ? { "@": path.join(appRoot, "src") } : {},
    loader: { ".png": "empty", ".jpg": "empty", ".svg": "empty", ".webp": "empty" },
  });
  const mod = { exports: {} };
  new Function("module", "exports", "require", result.outputFiles[0].text)(mod, mod.exports, require);
  return mod.exports.INFORMATION_MODULE_CONTENT;
}

const modules = loadModules(path.resolve(srcArg));
if (!modules) {
  console.error("No INFORMATION_MODULE_CONTENT export found in " + srcArg);
  process.exit(1);
}

const quote = (s) => JSON.stringify(s);

function frontMatter(m, key, lang, date) {
  return [
    "---",
    `title: ${quote(m.title)}`,
    `summary: ${quote(m.summary)}`,
    `keywords: [${m.keywords.map(quote).join(", ")}]`,
    `language: ${lang}`,
    "audience: players",
    "source: in-app-guide",
    `source_key: ${key}`,
    `last_updated: ${date}`,
    "---",
    "",
  ].join("\n");
}

const NOTE =
  "<!-- This file is generated from the in-app help guide by scripts/sync-guides.js. " +
  "Do not edit it by hand: change the guide in the app, then re-run the script. -->\n\n";

let written = 0;
let unchanged = 0;
const missing = [];

for (const [key, m] of Object.entries(meta)) {
  const mod = modules[key];
  if (!mod) {
    missing.push(key);
    continue;
  }
  for (const lang of ["en", "bn"]) {
    const body = (mod[lang] || "").trim() + "\n";
    if (!mod[lang]) {
      missing.push(`${key} (${lang})`);
      continue;
    }
    const out = path.join(root, "knowledge", lang, `${m.path}.md`);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    let date = today;
    if (fs.existsSync(out)) {
      const old = fs.readFileSync(out, "utf8");
      const oldBody = old.split("-->\n\n").slice(1).join("-->\n\n");
      if (oldBody === body) {
        // Same guide text: keep its date, but still pick up a new title,
        // summary or keywords from guide-meta.json.
        const oldDate = (old.match(/^last_updated: (.+)$/m) || [])[1];
        if (oldDate) date = oldDate;
        if (old === frontMatter(m, key, lang, date) + NOTE + body) {
          unchanged++;
          continue;
        }
      }
    }
    fs.writeFileSync(out, frontMatter(m, key, lang, date) + NOTE + body);
    written++;
  }
}

const unmapped = Object.keys(modules).filter((k) => !meta[k]);
console.log(`Written: ${written}, unchanged: ${unchanged}`);
if (missing.length) console.log("Missing in source:", missing.join(", "));
if (unmapped.length) console.log("Modules in the app with no entry in scripts/guide-meta.json:", unmapped.join(", "));
