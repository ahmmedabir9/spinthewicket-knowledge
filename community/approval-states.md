# Approval states

Every file in `drafts/`, `approved/` and `retired/` has a `status` that must match its folder.

| Status | Folder | Meaning | The Skipper may publish? |
|---|---|---|---|
| `draft` | `drafts/` | Being written or reviewed | No |
| `approved` | `approved/` | Signed off by the approval owner | Yes, within `publish_on` / `expires_on` |
| `retired` | `retired/` | Expired, replaced or withdrawn | No (kept for history) |

## Front matter

```yaml
---
title: "Short internal title"
type: announcement          # or: campaign
status: draft               # draft | approved | retired
language: en                # en | bn
channels: ["#announcements"]
publish_on: 2026-12-15      # YYYY-MM-DD
expires_on: ""              # optional, YYYY-MM-DD
sources: []                 # knowledge/ files that back every game claim
approval_owner: ""          # required when approved
approved_on: ""             # required when approved, YYYY-MM-DD
retired_on: ""              # required when retired, YYYY-MM-DD
---
```

Campaign briefs add the fields listed in [templates/campaign-brief.md](templates/campaign-brief.md).

## Rules checked by `npm run check`

- `status` matches the folder; `language` is `en` or `bn`; dates are `YYYY-MM-DD`.
- Every path in `sources` exists.
- `approved` needs `approval_owner` and `approved_on`; `retired` needs `retired_on`.
- Campaigns in `approved/` must fill in audience, channels, placement authorization, schedule, rate limit, stop conditions and opt-out text, and set `direct_messages` to `none` or `reply-only`.
- Every channel of an approved campaign needs exactly one matching `placement_authorization` entry, and every entry must name a listed channel (drafts only have their entry format checked):
  - `stw-owned: #channel` for STW's own server, or
  - `partner: <Server name>/#channel - approved by <partner admin role or team> on YYYY-MM-DD` for a partner community, with the date on or before `approved_on`.

  Partner channels must use the `<Server name>/#channel` form, and `stw-owned` entries cannot name another server. Approval is from the partner server's owner or admins only; keep the evidence privately, not in this repo.
- Warning when an approved file has passed `expires_on` (move it to `retired/`).

## Changing approved content

Any edit to an approved file sends it back to review: set `status: draft`, clear `approved_on`, move it to `drafts/`, and re-approve. Fixing a typo counts as an edit.
