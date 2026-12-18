#!/usr/bin/env node
/**
 * Validate community content (announcements and campaign briefs).
 *
 *   node scripts/validate-community.js
 *
 * Errors (exit code 1):
 *   - status not matching the folder (drafts/approved/retired)
 *   - language not en/bn, or not matching the file name (<slug>.<lang>.md)
 *   - dates not in YYYY-MM-DD format
 *   - sources that do not exist
 *   - approved files without approval_owner / approved_on / publish_on
 *   - retired files without retired_on
 *   - approved campaigns with missing brief fields or a DM policy other than none/reply-only
 *   - campaign channels without a matching placement_authorization entry
 *     ("stw-owned: #channel" or "partner: Server/#channel - approved by ... on YYYY-MM-DD")
 * Warnings:
 *   - approved files past their expires_on date
 */
const fs = require("fs");
const path = require("path");
const { ROOT, markdownFiles, parseFrontMatter } = require("./lib");

const COMMUNITY = path.join(ROOT, "community");
const FOLDERS = { drafts: "draft", approved: "approved", retired: "retired" };
const TYPES = ["announcement", "campaign"];
const DATE_FIELDS = ["publish_on", "expires_on", "approved_on", "retired_on"];
const CAMPAIGN_FIELDS = ["audience", "channels", "placement_authorization", "schedule", "rate_limit", "stop_conditions", "opt_out"];
const DM_POLICIES = ["none", "reply-only"];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const STW_OWNED_RE = /^stw-owned:\s*(#[^\s/]+)$/;
const PARTNER_RE = /^partner:\s*(\S[^/]*\/#\S+)\s+-\s+approved by\s+\S.*\s+on\s+(\d{4}-\d{2}-\d{2})$/;

const errors = [];
const warnings = [];
const today = new Date().toISOString().slice(0, 10);
const empty = (v) => v === undefined || v === "" || (Array.isArray(v) && !v.length);

/** Each entry must be STW-owned or partner-admin approved; approved campaigns need one per channel. */
function checkPlacements(data, status, err) {
  const entries = data.placement_authorization;
  if (entries === undefined || entries === "") return; // reported above when approved
  if (!Array.isArray(entries)) return err(`placement_authorization must be a list`);
  const authorized = new Set();
  for (const entry of entries) {
    const stw = String(entry).match(STW_OWNED_RE);
    const partner = String(entry).match(PARTNER_RE);
    if (!stw && !partner) {
      err(`placement_authorization entry not recognised -> ${entry}`);
      continue;
    }
    const channel = (stw || partner)[1];
    if (authorized.has(channel)) err(`placement_authorization lists ${channel} more than once`);
    authorized.add(channel);
    if (partner && DATE_RE.test(String(data.approved_on)) && partner[2] > String(data.approved_on)) {
      err(`partner approval for ${channel} (${partner[2]}) is after approved_on`);
    }
  }
  if (status !== "approved") return;
  const channels = Array.isArray(data.channels) ? data.channels : [];
  channels.filter((c) => !authorized.has(c)).forEach((c) => err(`channel ${c} has no placement_authorization entry`));
  [...authorized].filter((c) => !channels.includes(c)).forEach((c) => err(`placement_authorization names ${c}, which is not in channels`));
}

let count = 0;
for (const [folder, status] of Object.entries(FOLDERS)) {
  for (const file of markdownFiles(path.join(COMMUNITY, folder))) {
    count++;
    const rel = path.relative(ROOT, file);
    const { data } = parseFrontMatter(fs.readFileSync(file, "utf8"));
    if (!data) {
      errors.push(`${rel}: missing front matter`);
      continue;
    }
    const err = (msg) => errors.push(`${rel}: ${msg}`);

    if (data.status !== status) err(`status "${data.status}" does not match folder "${folder}" (expected "${status}")`);
    if (!TYPES.includes(data.type)) err(`type must be one of ${TYPES.join(", ")}`);
    if (!["en", "bn"].includes(data.language)) err(`language must be "en" or "bn"`);
    else if (!file.endsWith(`.${data.language}.md`)) err(`file name must end in .${data.language}.md`);
    if (empty(data.title)) err(`title is missing`);
    if (!Array.isArray(data.sources)) err(`sources must be a list (use [] if there are no game claims)`);
    else data.sources.filter((s) => !fs.existsSync(path.join(ROOT, s))).forEach((s) => err(`source not found -> ${s}`));
    for (const key of DATE_FIELDS) {
      if (!empty(data[key]) && !DATE_RE.test(String(data[key]))) err(`${key} must be YYYY-MM-DD`);
    }

    if (status === "approved") {
      for (const key of ["approval_owner", "approved_on", "publish_on", "channels"]) {
        if (empty(data[key])) err(`approved content needs "${key}"`);
      }
      if (!empty(data.expires_on) && String(data.expires_on) < today) {
        warnings.push(`${rel}: expired on ${data.expires_on}; move it to retired/`);
      }
    }
    if (status === "retired" && empty(data.retired_on)) err(`retired content needs "retired_on"`);

    if (data.type === "campaign") {
      if (!DM_POLICIES.includes(data.direct_messages)) err(`direct_messages must be one of ${DM_POLICIES.join(", ")}`);
      if (status === "approved") {
        for (const key of [...CAMPAIGN_FIELDS, "expires_on"]) {
          if (empty(data[key])) err(`approved campaign needs "${key}"`);
        }
      }
      checkPlacements(data, status, err);
    }
  }
}

if (warnings.length) {
  console.log(`Warnings (${warnings.length}):`);
  warnings.forEach((w) => console.log("  - " + w));
}
if (errors.length) {
  console.error(`\nErrors (${errors.length}):`);
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log(`\nOK: ${count} community files checked.`);
