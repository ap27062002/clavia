---
finder: code
slice: slice.lb-1261-url-copy-failure-words
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | `copyPlaybookLink` says both outcomes through one callback: `LINK_COPIED` (line 367) as well as `CLIPBOARD_FAILED` (line 370), and the row's tick is the success feedback. | Toasting every `say` would double the success signal: the icon already tips Copied, and the Share dialog's own copy toasts nothing on a write that landed. | fe:data/playbookAccess.ts "say(LINK_COPIED)" · fe:clavia/playbooks/playbookRowDialogs.tsx "() => toast('Could not reach the clipboard.')" | closed: the row's `say` toasts only `CLIPBOARD_FAILED`, so the tick stays the single success feedback and the failure gets the Share dialog's words |
| code.2 | `copyPlaybookLink` has a second caller, the Playbooks list's `copyRowLink`, which already passes a `say` that toasts what happened. | Changing the shared helper to toast by itself would change the other caller's words and toast a success there too. | fe:clavia/playbooks/playbookListRules.ts "copyPlaybookLink(row.unique_name, say)" | closed: the shared helper and the list caller are untouched; only the dialog passes a callback that says something |
| code.3 | The words are the app's own constant, `CLIPBOARD_FAILED` in `@/data/playbookAccess`, and the Share dialog spells the same sentence as a literal. | Writing a second copy of the sentence in the dialog would let the two drift. | fe:data/playbookAccess.ts "export const CLIPBOARD_FAILED = 'Could not reach the clipboard.'" | closed: the dialog imports and compares against `CLIPBOARD_FAILED`, so it says the constant's words, not a second copy of them |
| code.4 | The dialog's copy is driven by the button in `UrlField`, drawn only once the playbook has a link name (`copyName`), and the tick clears itself after `COPIED_FOR_MS`. | A check has to open the dialog past a first publish to reach the button, and read the icon's `aria-label` before the tick clears. | fe:clavia/playbooks/PublishPlaybookDialog.tsx "disabled={!copyName} onClick={() => void copy()}>" | closed: the dom check draws the dialog on a published row and reads the button's `aria-label` straight after the click |
