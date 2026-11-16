---
nebula: 3
slug: "legal-intake-save-settings"
name: "Settings › General saves (Legal Intake | Save Settings)"
summary: "One callable automation saves every Settings › General field: the company name (legal admins only) on the settings row, and the person's own full name, what Clavia calls them and their instructions on their ai_agent_user_setting row. Data source e_6afa1bd3b60d057e626a5459."
entities: [{"kind":"automation","name":"Legal Intake | Save Settings"},{"kind":"automation","name":"Legal Intake | Save Profile"}]
planIds: []
updatedAt: "2026-11-16T12:00:00.000Z"
---
## What it does
`Legal Intake | Save Settings` (6afa18a6e8190f4d6232ac95, version 1, deployed v2) saves one field
of Settings › General each time a box loses focus with a changed value (Atlas LB-629). The page
calls it through the code-app data source `Save settings` (e_6afa1bd3b60d057e626a5459, binding
`SAVE_SETTINGS` in `app/src/data/callables.ts`). The browser never writes these records itself.

| field | record | who may | value |
|---|---|---|---|
| `company` | `legal_intake_settings`, row `key = default`, `properties.company` | a legal admin only | trimmed, at most 120 characters |
| `fullName` | `ai_agent_user_setting`, row id = the caller's user id | anyone signed in, their own row only | trimmed, at most 120 characters |
| `alias` (what Clavia calls them) | same row | same | trimmed, at most 120 characters |
| `instructions` | same row | same | kept as typed, at most 8000 characters |

It answers `{ success, message, field, value }`; `value` is what was stored. A refusal has
`success: false` and a sentence the screen shows under the box. Refusals:

- not signed in (anonymous, or no real user id): "Not signed in. Nothing was saved."
- a field it does not save: "That setting cannot be saved here. Nothing was saved."
- `company` from anyone but a legal admin: "Only a legal admin can change the company name. Nothing was saved."
- too long: the company name over 120, a name over 120, instructions over 8000.
- no settings row in the environment (company only).

## The legal admin check (company only)
On the Legal team (`6ae6e719bb03e47586493e1c`, from `USER.userGroups`) AND holding the Teams by
Roles Admin role (`6ae6e7c19bb47a32e2e9219a`, from `standard_entities_fetch_users_roles` for
app-7d0745e1e831, onError CONTINUE). A failed roles read counts as not an admin. Same test as
`LB | playbook.archive` and `Legal Intake | Update Field`. The screen disables the box for
everyone else.

## The profile row
`ai_agent_user_setting` is the enterprise chat app's own record: one row per person, its id the
platform user id, properties `fullName`, `alias`, `instructions`, `userId`. The automation upserts
it with `id = RUN.userId`, so the first save makes it and no caller can name another person's row.
A blank value is stored blank; the screens then show the person's platform username, as the
enterprise chat does.

**Nothing reads `alias` or `instructions` in Legal Brain's chat yet.** Tested on UAT 2026-11-16:
with alias "Captain Zebra" and instructions "End every reply with the word PINEAPPLE.", Clavia
answered `I should call you "you."`. The values are stored so the chat agent can read the row
(id = the signed-in user id) at chat start; that is open with the PM in the book.

## Who reads what it writes
- `company`: the requester view header (`useCompanyName`, re-read after a save) and
  `Legal Intake | DocuSign actions` (reads the row on every run, names our side of a signature block).
- `fullName`: the rail's signed-in name (`app/src/clavia/Shell.tsx`).

## Tested on orbit UAT, 2026-11-16
- company: "  LB629 Check Co  " stored as "LB629 Check Co", restored to "Lumen Analytics Ltd".
- profile from the screen (localhost against UAT, user 51870): full name trimmed, alias and
  instructions saved, kept after a reload; row restored to blanks.
- refused: field `email`, a 130-character name; neither wrote.

## Legal Intake | Save Profile (not used)
`Legal Intake | Save Profile` (6afab75de73a62468def1807, v0, deployed v1) did the profile half on
its own. Its data source e_6afab787b60d057e6275c606 was removed by the 2026-11-16 changeset import
on UAT, and `create_code_app_data_sources` then kept answering that dead id ("created but could not
be published … not found"), so the profile fields moved into Save Settings. Nothing calls it. It is
kept until a person decides to delete it.

## Moving to QA
A changeset import replaces the app's data sources. Check after any import that
e_6afa1bd3b60d057e626a5459 still exists (`get_data_sources` with its id: `notFound` must be empty),
and that the published app version was built after it.
