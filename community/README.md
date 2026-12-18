# Community operations

Announcements and campaigns that The Skipper may post on Discord. Every file here goes through human approval before the agent can publish it.

```
community/
  policy.md                 what The Skipper may do alone and what needs approval
  approval-states.md        draft / approved / retired, and the front matter rules
  templates/
    announcement.md         copy this to start an announcement
    campaign-brief.md       copy this to plan a campaign (audience, channels, limits...)
  drafts/                   work in progress (public! see below)
  approved/                 the only folder The Skipper publishes from
  retired/                  past or withdrawn content, kept for history
```

## Workflow

1. Copy a template into `drafts/` as `<yyyy-mm-dd>-<slug>.<en|bn>.md`.
2. Write the text. Every game claim must come from `knowledge/` and be listed in `sources`.
3. Open a pull request. The approval owner reviews it.
4. On approval, set `status: approved`, `approval_owner` and `approved_on`, and move the file to `approved/` in the same pull request.
5. When it expires or is withdrawn, set `status: retired` and `retired_on`, and move it to `retired/`.

`npm run check` enforces these rules (see [approval-states.md](approval-states.md)).

> **This repo is public.** Drafts and pull requests can be read by anyone. Plan unannounced events, rewards, prices, dates or features in the team's private space, and add them here only when they are ready to be made public.
