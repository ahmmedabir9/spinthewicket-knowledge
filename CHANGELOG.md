# Changelog

Record every change to the knowledge base here, newest first. When the game itself changes, say which game update the change belongs to.

## Unreleased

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
