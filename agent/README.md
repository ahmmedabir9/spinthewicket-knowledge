# Running The Skipper

The Skipper is the official, openly-AI community manager for Spin The Wicket on Discord. It runs on the Hermes agent. It answers player questions **only** from this public knowledge base, and posts announcements **only** when a human has approved them (see [`community/`](../community/README.md)).

## What to give the agent

1. **System prompt:** the text in [`system-prompt.md`](system-prompt.md) (everything below the line).
2. **Knowledge:** the `knowledge/` folder. You have two options.

### Option A - load everything into context (simplest)

The English knowledge base is fairly small (roughly 40,000 to 50,000 words, well under 100,000 tokens). Models with a large context window can take it all in one go. Concatenate the files in `knowledge/en/` (and `knowledge/bn/` if you want the Bangla wording), and place them after the system prompt. This avoids retrieval mistakes completely.

### Option B - retrieve only the relevant files

If you prefer to keep prompts small:

1. Give the agent `knowledge/INDEX.md` so it knows what exists.
2. Index each file by its `title`, `summary` and `keywords` front matter plus its body.
3. For each question, retrieve the top 2-4 files and pass them to the model.

Whichever you choose, keep the rule "answer only from these files" in the prompt.

3. **Approved announcements (optional):** the files in `community/approved/`. Give the agent only this folder from `community/`, never `drafts/`, `retired/` or `templates/`.

## Screens

`knowledge/en/07-screens/` describes every screenshot in words (the agent reads text, not images). When a player asks "where is X" or "what does this screen mean", these pages are the best source. Players can also be sent the image files in `screenshots/` if your Discord setup allows attachments.

## Keeping the agent current

The agent should read from the repo's `main` branch. Typical setups:

- A GitHub Action or webhook that tells the agent to re-pull the repo on every push to `main`.
- A scheduled `git pull` on the machine that runs the agent, followed by a re-index.

After a big update, run through [`eval-questions.md`](eval-questions.md).

## Do not include in the knowledge base

Anything the agent should never say: unreleased features, admin tools, internal formulas, server or database details, player data, roadmaps or unannounced events. The agent can only leak what it can read, so keep those in a private repo. This repo is public, including drafts and pull requests.

## Autonomous vs approval-required

| The Skipper does on its own | Needs a human-approved file in `community/approved/` |
|---|---|
| Answers game questions from `knowledge/` | Announcements, events, promotions, giveaways, polls |
| Welcomes players, points to guides and moderators | Anything mentioning dates, rewards, prices or new features |
| Re-shares already-published announcements | Any campaign (needs a [campaign brief](../community/templates/campaign-brief.md)) |

Campaigns can also run in partner Discord communities, but only in channels a partner admin approved (recorded in `placement_authorization`). The Skipper never sends unsolicited, cold or bulk DMs, or messages individual members. See the [community operations policy](../community/policy.md).

## Discord setup suggestions

- Give the agent the help channel, plus post permission only in the announcement channels named in approved files.
- Show "AI" in its Discord name or role (for example a bot tag and an "AI community manager" role) so players always know it is not a person.
- Ask it to reply in a thread or as a reply to the question, to keep the channel tidy.
- Make sure moderators are easy to mention. The prompt tells the agent to point players to **Email support** (on the game's Contact page) or a moderator for account problems, username changes and bugs.
- Log questions the agent could not answer. They show which pages to write or improve next.
