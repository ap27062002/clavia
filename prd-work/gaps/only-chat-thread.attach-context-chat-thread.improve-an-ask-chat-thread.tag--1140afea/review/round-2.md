# Gap review, round 2

Reviewer: a fresh gap-reviewer that confirmed or dropped no row of this scan and did not write round 1.
Target book: prd. As-built: none. Code: fe = app/src. Every sampled row quotes the frontend only, so no automation version check against inventory.json applies.

- Rows in the sample: 5
- Rows checked: 5
- Rows upheld: 5
- Rows refuted: 0

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| r2.01 | rule-differs:chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | upheld | fe:clavia/chat/Composer.tsx "{!noModel && <div className=\"mdl\">" draws the model picker; only clavia/projects/ProjectPage.tsx and clavia/playbooks/PlaybookCreateScreen.tsx pass `noModel`, and fe:clavia/chat/ThreadScreen.tsx "copilot={agent?.agentId ? { agentId: agent.agentId } : undefined}" renders the thread box without it. fe:clavia/chat/Composer.tsx "const DICTATION = false" hides the mic; no Tag or Improve Prompt control. fe:clavia/chat/Composer.tsx "(!cp \|\| ((keepSend \|\| canSend) && !dictation.listening))" makes Send appear only with text in the agent box, against "shall not move any control while the person types". Book rule is decided (dec.2026-11-28.the-new-composer-replaces-the-old-one); target_says matches, trimmed of the docked-bar sentence, which the code also does not follow. Kind, severity normal, slice slice.chat-thread-attach-context and feature feat.chat-composer.scope.one-chip right. | no |
| r2.02 | missing-action:chat-thread.attach-context | upheld | fe:clavia/chat/Composer.tsx "row('attach', 'Add photos & files', null" and "row('folderup', 'Upload folder', null" plus the SharePoint button are the whole agent + menu; the other menu's fe:clavia/chat/Composer.tsx "toast('File upload comes with the Vault, in a later phase.')" attaches nothing, and fe:clavia/chat/Composer.tsx "{ id: 'drive', name: 'Google Drive', on: false }" is only an app toggle. No Repository, OneDrive or Dropbox anywhere in Composer.tsx. Page front matter feature feat.chat-composer.scope.one-chip, started_from screen.composer.add, as target_says. Labels right. | no |
| r2.03 | missing-action:chat-thread.improve-an-ask | upheld | fe:clavia/chat/Composer.tsx "@ for an agent and / for a skill, and the model picker" describes the bar; a search of app/src for "improve prompt", "five-part" and a `key === 'j'` handler finds nothing in the chat code. Page chat-thread.improve-an-ask, feature feat.chat-composer.scope.improve-prompt, started_from screen.composer.improve, matches target_says. Labels right. | no |
| r2.04 | missing-action:chat-thread.tag-in-an-ask | upheld | fe:clavia/chat/Composer.tsx "const AGENTS_IN_CHAT = false" selects the regex "/(^\|\s)(\/)([^@/\s]{0,24})$/", so @ opens nothing; with the flag on, @ lists agents ("@ for an agent (when AGENTS_IN_CHAT)"), not thread people or resources. No Tag control. Page feature feat.chat-composer.scope.inline-tagging, started_from screen.composer.tag. Labels right. | no |
| r2.05 | missing-action:chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy | upheld | fe:clavia/chat/Composer.tsx "+ menu (sources that stay ticked, apps, Skills / Agents / Projects that" is the nearest code; app/src has no "house prompt", "prompt library" or saved-prompt code. Rule is decided (dec.2026-10-27.pm-is-the-reference), level edge, words as target_says. Slice slice.chat-thread-use-the-prompt-library shared with the action's own row; normal fits. | no |

## Round 1 findings re-checked

| round 1 id | gap row id | now |
|---|---|---|
| r1.04 | rule-differs:chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | fixed: gaps.json and done/part-1-chat.json now give slice.chat-thread-attach-context, feature feat.chat-composer.scope.one-chip |
| r1.06 | rule-differs:chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | fixed: same slice and feature, and code_does now names the Send-appears-with-text break that round 1 said was missed (r2.01) |

## After my own pass: what the confirm notes say

Not needed for any verdict: no row was refuted, and both round 1 slice findings are closed in the rows themselves.
