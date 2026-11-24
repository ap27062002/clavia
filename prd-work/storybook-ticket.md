# Ticket draft: Storybook for every Legal Brain UI component

> **Out of date. Do not file.** Step 2 of `design-system-plan.md` (23 Nov 2026) already wrote
> 217 stories for `components/ui` and `components/blocks`. What is left from this ticket: move
> to Storybook 10, the accessibility and story-test addons, and running them in CI (step 3 of
> the plan). Rewrite it around those before filing.

**Covers:** the React app in `app/` only. The prototype in `prototype/` is plain JavaScript
and is left out.

| field | value |
|---|---|
| Book id | none. This is a tool for developers. It changes no behaviour the user sees. |
| Area | none. Areas are book parts, and this work is in none of them. |
| Severity | Normal |
| Priority | medium (from Normal) |
| Type | Feature |
| Dev Category | UI |
| Assignee | Sujal Aggarwal (from UI) |
| Size | about 11–12 developer days, in 5 sub-tickets |

## Why

The `teamwork` repo has Storybook for all its UI: 175 stories. Every story also runs as a
browser test with an accessibility check. Developers see and test a component without
running the whole app or a tenant. Legal Brain should work the same way.

## What we have today

- `app/.storybook/` exists. It runs on Storybook 8 and builds (checked 23 Nov 2026).
- It loads the real styles and wraps every story in `.cv-app`.
- It has **6 stories** for **192 components**.
- 25 of the components are base parts in `components/ui` (button, dialog, select, ...).
  None has a story.
- 42 components load data through the app-builder SDK. The other 125 take props only.
- No addons. Stories do not run as tests. CI does not build Storybook.

**How the 6 stories handle data.** They never mock the SDK. They render the pure pieces of a
screen, which take data and callbacks as props. `CommentsPane.stories.tsx` says why: a
mocked write "is a story about the mock". This ticket keeps that way of working.

## What teamwork has that we lack

| teamwork | Legal Brain today | this ticket |
|---|---|---|
| Storybook 9 | Storybook 8 | move to Storybook 10 (latest, 10.6.8, works with our vitest 5) |
| Accessibility check that fails on serious problems | none | add |
| Stories run as tests in a real browser | none | add |
| Phone, tablet and laptop sizes | none | add |
| Wrappers for translations and React Query | none | add |
| A fake backend (MSW) for data screens | none | leave out (see open question 2) |
| Light and dark theme switch | none | leave out: Legal Brain is light only |

## Sub-tickets

1. **Set up (1.5 days).** Move to Storybook 10. Add the accessibility and test addons, and
   screen sizes. Add wrappers for React Query and translations. Turn telemetry off. Add a
   `test-storybook` script.
2. **Base parts (2 days).** One story file for each of the 25 parts in `components/ui`.
   Show each variant, size and state (normal, disabled, error).
3. **Clavia parts that take props (4 days).** Stories for the 125 components that load no
   data. Show the normal, empty and error state where the part has them.
4. **Screens that load data (3 days).** For the 42 components that load data, story their
   pure pieces, as the 6 stories do today. Where a screen has no pure piece, move the
   drawing part out into one first.
5. **CI (1 day).** Build Storybook and run the story tests on every pull request.

## Done means

- `bun run storybook` opens with stories for all 25 base parts and every Clavia part.
- `bun run test-storybook` passes, with no serious accessibility problem.
- No story calls a real backend or the SDK.
- CI runs both on every pull request.

## Open questions

1. **No book id.** The project rule says every ticket names book ids, and
   `sync_atlas.py` may refuse a ticket without one. My pick: file it as developer tooling
   that changes no behaviour, and say so in the ticket.
2. **Fake backend.** Teamwork renders whole data screens against MSW. That would add about
   3 days and goes against the reason the current stories give. My pick: leave it out.
3. **Every component, or the main ones?** My pick: all of them. Stopping after sub-ticket 3
   saves about 4 days, but leaves the screens people change most without stories.
