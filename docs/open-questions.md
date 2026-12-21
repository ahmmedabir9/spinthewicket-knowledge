# Open questions

Things to check with the game team before relying on them in the knowledge base. **This file is for maintainers; the help agent should not read it.**

## Still open

| # | Topic | What we know | Used in the knowledge base | To do |
|---|---|---|---|---|
| 12 | "Choose for me" and first leagues | The first-league path (the **Choose for me** bar on Explore Leagues) can be switched on or off for the whole game. | Documented, per the owner's decision, in Getting into a league, the first-launch screens, the FAQ and the glossary. | Confirm it is switched on for players before pointing people to it. If it isn't, the pages need a note that not everyone sees it. |
| 13 | Quick Match season rewards | The monthly season-end rewards (star bonus and leaderboard prizes) are paid only if season settlement is switched on. | Documented in Quick Match (generated from the in-app guide). | Confirm season settlement is on. |
| 14 | "Try quick match first" | The link on the sign-in screen opens **Challenge**, not Quick Match. | Pages say "Despite its name, it opens Challenge". | Rename the link in the app (for example "Try Challenge first"), then update Account and sign-in and the first-launch screens. |
| 15 | Signing Market guide wording | The in-app Signing Market guide still says the market closes at the "finale or retention stage". There is no retention stage any more. | The generated page repeats it, because it is copied from the app. | Fix the guide text in the app, then re-run the guide sync. |
| 16 | Sell Players fee | Selling refunds the full base price. The fix that removes the old "10% Fee" label from the Sell Players screen is not live yet. | Full base price everywhere. | Deploy the web fix; until then players may see a 10% label that doesn't match what they get back. |
| 17 | Two "Golden Ball"s | **Golden Ball** is both the Challenge tie-break and the tournament award for the top wicket-taker. | The glossary lists both meanings. | Consider renaming one in the app. |
| 18 | "Team balance" vs "Team Balance" | The Playing XI card (10 boxes) and the coin popup from the top bar share a name. | The glossary separates them. | Consider renaming one in the app. |
| 19 | Pitch boost range | The in-app Stadiums guide says pitch boosts run from -2 to +3. The December 2026 audit described them as up to ±3. | The generated Stadiums page says -2 to +3; hand-written pages avoid the number. | Confirm the range and fix whichever source is wrong. |
| 20 | Challenge daily limit | Only a set number of Challenge matches per player each UTC day count toward stats and leaderboards. | Not mentioned. | Decide whether players should know the number. |
| 21 | League admin guide | League Settings and Members have no full walkthrough. | Listed in Not yet documented. | Decide whether it belongs in this public repo or a separate admin repo. |

## Resolved (December 2026 audit)

These were answered by checking the game in December 2026. The answers are in player words and are now in the knowledge base.

| # | Topic | Answer | Where it is documented |
|---|---|---|---|
| 1 | Squad size cap | Every club can hold up to **25 players**, in every league. Leagues don't set it. | Squad and league rules, Signing Market |
| 2 | Signing Market model | The market is continuous: offers on free agents, with 5-20 minute decision windows when clubs compete. A league admin can also run optional **auction rounds** in pre-season, ending in a live draw. | Signing Market, Auction Draw |
| 3 | Training | The Training Lab uses **training tokens**, the player's **performance points** and time, in **4 slots**, up to **level 20**. Coins are only for finishing a training early. | Training |
| 4 | Play style names | Two separate settings. **Play style** (Defensive / Balanced / Aggressive, DEF / BAL / AGG on a phone) is what you pick before each ball in a live match. **Batting approach** (Conservative / Standard / Attacking) on the Playing XI is how your batters play when you aren't choosing each ball: on Auto Play or in a simulated match. | League Match, Playing XI, Glossary |
| 5 | Quick Match stats | Quick Match doesn't count toward career stats and has no Player of the Match. Players still earn performance points from it. | Quick Match, Match rewards |
| 6 | Autoplay scoring | Nothing for players to worry about: playing on Auto Play doesn't change how the match or its players' performances are scored. | League Match, Deadlines and Auto Play |
| 7 | Starting balance | It depends on the league's level (1 million coins per level, at least 5 million and at most 40 million). A first league starts every club on 20 million. | Squad and league rules, Getting into a league |
| 8 | Squad cap seen as 17 | Same answer as #1: the cap is 25 for everyone. | Squad and league rules |
| 9 | Match expiry | A league match that isn't played by its deadline is auto-played to a full result at the daily reset (00:00 UTC, 06:00 in Bangladesh). It isn't a forfeit. Leagues on relaxed pace wait for their managers instead. | Deadlines and Auto Play |
| 10 | Second reward icon | It's **training tokens**: 500 for a league or Global Cup win, 200 for a loss, none for a tie. | Match rewards, Training |
| 11 | Tournament rewards | Every tournament (Global Cup included) pays the winner a coin prize and 800 XP and the runner-up a smaller coin prize and 400 XP. Each coin prize is a fixed amount plus a bonus that grows with the points their players earned in the tournament, which is why the 1,775,900 seen isn't a round number. The app shows only the total, so the knowledge base gives no base amount. | Match rewards, Tournaments and seasons |

**Details confirmed at the same time:**

- **Tied Super Over:** another Super Over is played, again and again, until there is a winner. (Match formats and scoring)
- **Pool shape:** the "1 / 1 / 2 / 3 / rest" shape is the smallest number of different ratings each of pools A to D covers; pool E takes the rest. (Pool quotas)
- **Mode picker:** six modes: Quick Match, Friendly, Series & Cups, Championship, The Global Cup and Challenge. (Game modes)
- **League level requirement:** players see it as **Level Required** on a player who needs a higher league level. (XP and levels, Signing Market)
- **Transfer tile:** replaced by the **Trade Centre**, with its own rules for timing and limits. (Trade Centre)

## Features to keep out until they ship

Anything designed but not yet live (check your internal feature tracker) must stay out of the knowledge base until it ships, because the agent can repeat whatever it reads. Don't list unreleased feature names in this repo if it is public.

## Ideas for next pages

- League admin guide (see #21)
- Stadium list with each ground's pitch type
- Full list of career cards and their goals
- Bangla versions of the new and rewritten hand-written pages
