---
title: "Short internal title"
type: campaign
status: draft
language: en
audience: ""
channels: []
placement_authorization: []
schedule: ""
rate_limit: ""
stop_conditions: []
opt_out: ""
direct_messages: none
publish_on: YYYY-MM-DD
expires_on: YYYY-MM-DD
sources: []
approval_owner: ""
approved_on: ""
retired_on: ""
---

<!--
Copy to community/drafts/<yyyy-mm-dd>-<slug>.<en|bn>.md and delete these notes.
Every field below is required before approval. `npm run check` rejects an approved
campaign with any of them empty.

audience         Who it is for (e.g. "members of #new-players", "cricket fans in a partner server").
channels         Where The Skipper may post. STW channels: "#announcements".
                 Partner channels: "<Server name>/#channel", e.g. "Example Cricket Hub/#promotions".
placement_authorization
                 One entry per channel in `channels`, in one of these forms:
                   "stw-owned: #announcements"
                   "partner: Example Cricket Hub/#promotions - approved by server admin team on YYYY-MM-DD"
                 Partner approval must come from that server's owner or admins, name the
                 channel, and be dated on or before approved_on. Name a role or team, not a
                 person's private details; keep the evidence in the team's private space.
schedule         When posts go out, e.g. "2026-12-15 and 2026-12-18, 18:00 BST".
rate_limit       Maximum posts, e.g. "1 post per channel per day, 3 in total".
stop_conditions  When The Skipper stops, e.g. ["moderator asks", "expires_on reached",
                 "players report it as spam", "any fact in it turns out wrong"].
opt_out          Line included in every message, e.g. "Mute #announcements to stop
                 seeing these." (Bangla files need a Bangla opt-out line.)
direct_messages  `none` (default) or `reply-only` (only answer players who DM first).
approval_owner   Team member who signs off. approved_on: YYYY-MM-DD.

Not allowed, ever:
- Unsolicited, cold or bulk DMs, or messaging lists of users.
- Messaging, tagging or pinging individual server members to promote the campaign.
- Scraped, bought or imported contact lists, including partner server member lists.
- Posting in any server or channel without an stw-owned or partner-admin authorization.
- Rewards, prices, dates, events or features the team has not decided and made public.
-->

## Goal

[One sentence: what the campaign is for.]

## Messages

### Message 1

[Exact text to post. End with the opt-out line.]

## Notes for the approval owner

[Anything the reviewer should check, e.g. which knowledge pages back the claims.]
