# Changelog

Record every change to the knowledge base here, newest first. When the game itself changes, say which game update the change belongs to.

## Unreleased

### Bangla for every page

- Every English page now has a Bangla version. New Bangla pages: what is Spin The Wicket, how the game works, new player guide, player roles and ratings, squad and league rules, pool quotas, friendly matches, Challenge lobby and profile, match formats and scoring, tournaments and seasons, app navigation, FAQ, glossary, Golden League Pass, not yet documented, sharing, and all seven `07-screens` pages.
- Bangla pages that linked to English pages now link to their Bangla versions.

### December 2026 refresh (game state of 21 Dec 2026, including the latest update: training to L20 and Golden League market switches)

- **Tooling:** `scripts/sync-guides.js` works again. The app's guide file now imports numbers from other files, so the script bundles it with the web app's esbuild. It also writes title, summary or keyword changes from `guide-meta.json` even when a guide's text is unchanged.
- **In-app guides re-synced** (English and Bangla) after the app's own copy was corrected first: Quick Match (monthly seasons, energy, stars, ladder), League Match (Ready steps, Skip, Defensive/Balanced/Aggressive, Auto Play takeover, Match chat), Playing XI, Match Preparation, Signing Market, Stadiums and Pitches. **New:** Auction Draw, Trade Centre, Challenge.
- **Retention is gone:** `02-market/retention-and-releases` is replaced by `02-market/quota-release` (the over-quota release, its deadline, locks and refund).
- **Rewritten:** transfers and selling (Trade Centre; selling refunds the full base price), training (Training Lab slots, tokens, timers, up to L20), XP and levels, not yet documented, FAQ, glossary.
- **New pages:** account and sign-in, where to play, getting into a league, getting-started checklist, support and contact, Golden League Pass, game modes, The Global Cup, friendly matches, deadlines and Auto Play, match rewards, Challenge lobby and profile, sharing, compare/records/trophies.
- **Bangla:** new Bangla pages for account and sign-in, where to play, getting into a league, getting-started checklist, support and contact, quota release, transfers and selling, training, XP and levels, game modes, The Global Cup, deadlines and Auto Play, match rewards.
- **Updated:** what is Spin The Wicket, how the game works, new player guide, player roles and ratings (home boost removed), squad and league rules (squad cap 25 everywhere, five bowlers with bowling level 20+), pool quotas, match formats and scoring (Super Over repeats until there's a winner), tournaments and seasons (Playoff Cup, prizes), app navigation and all `07-screens` pages. Outdated screenshots are captioned as older versions or removed from pages.
- **Opponents:** pages now say plainly which opponents are computer-controlled (Quick Match, Global Cup clubs that fill empty places, Challenge when no one else is queuing, the other clubs in a first league).
- **Agent:** `agent/system-prompt.md` has the current app words, the support route, honest wording about computer-controlled opponents and new limits (no username changes, no account deletion, no beta access, no links outside the knowledge base, never asks for emails or passwords). `agent/eval-questions.md` has new questions and must-not checks. `docs/open-questions.md` marks the answered questions resolved.

### Earlier

- Added a scoring-runs FAQ answer and search aliases from the weekly public-help audit.
- Rebranded the Discord agent as The Skipper, the official AI community manager. It stays openly AI, answers only from the knowledge base, and posts only human-approved announcements.
- Added `community/`: operations policy, draft/approved/retired approval states, announcement and campaign brief templates, and `scripts/validate-community.js` (part of `npm run check`). Campaigns may run in approved partner Discord communities; each channel needs a `placement_authorization` entry (STW-owned or partner-admin approved).
- Added a best-team FAQ answer and English/Bangla search aliases for common Playing XI questions.
- Added FAQ entries for The Global Cup, increasing player OVR, and whether OVR changes automatically at season end.
- Added 80 app screenshots (compressed WebP, names blurred; account, settings and chat screens left out) and six screen pages in `07-screens/` with a written description of every image.
- Corrected pages using what the screenshots showed: new teams can start with 20M (not always 2,000,000); player ratings reach the mid-90s (no 94 ceiling); tournament types now list Bilateral Series, Tri-series and Knockout Cup, the four-step creation wizard and the fixed fixture list.
- Updated "Not yet documented": the mode picker has six modes (Quick Match and The Global Cup identified); Training Lab screen described.

## 2026-10-02 - Initial release

- Created the knowledge base structure (English `en/`, Bangla `bn/`).
- Added the in-app guides in English and Bangla: Quick Match, League Match, Match Preparation, Playing XI, Field Setting, Stadiums and Pitches, Signing Market.
- Added hand-written pages: What is Spin The Wicket, How the game works, New player guide, Squad and league rules, Player roles and ratings, Pool quotas, Retention and releases, Transfers and selling, Match formats and scoring, Training, XP and levels, Tournaments and seasons, Glossary, App navigation, FAQ, Not yet documented.
- Added the help agent system prompt and a test question set.
- Added scripts to sync the in-app guides, build the index and validate the files.
