---
who: Harshal Kotti
date: 2026-11-16
kind: request
part: part-9-settings
source: said in a Claude Code session on 2026-11-16, for the Atlas LB-629 follow-up on Settings › General
---

# Request: Settings › General keeps a profile that saves, and a company name only a legal admin edits

Harshal Kotti, on the PM team, went through the Settings modal on 2026-11-16 and said what stays,
what goes, and where the profile is kept. His words, as given, in the order he said them:

remove the preference that app language field also from the settings remove the usage and memory tab

Okay, so workspace name is not used currently. And nothing related to it exists in PRD. If this is true, then remove the workspace name

Also in GitHub, an extensions remove the Chrome extension and desktop app and only add-in should be shown.

I guess full name used here is same as the username that user has ... Check from the enterprise search app

For non-admin role, the company name field should not be even editable. It should be disabled.

Okay, but I'll be at least writing whatever data that we feel in the settings record. So the backend agent can pick from there.

## How the words were read

- "GitHub, an extensions" is the tab Get App & Extension, as he meant it.
- "the enterprise search app" is the enterprise chat app of the same platform, whose Settings the
  modal was copied from (Atlas LB-780). Its profile is kept on its own record,
  `ai_agent_user_setting`, one row per person.
- "the settings record" is that same `ai_agent_user_setting` row: the profile is written there so
  the chat agent can read it later. He said this after a test showed Clavia's chat does not read
  the name or the instructions yet.
- Who edits the company name was already answered by the PM on 2026-11-03,
  pm:answers.md "the company name comes from Settings › General, editable by legal admins". His
  words above add that everyone else sees the box disabled.
