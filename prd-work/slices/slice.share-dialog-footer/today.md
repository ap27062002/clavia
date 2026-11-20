---
slice: slice.share-dialog-footer
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-share-dialog-footer
made_at: 2026-11-20T18:00:00Z
status: draft
slice_kind: bug
---

# Today: the Share dialogs' footer takes Publish Playbook's look

Read on branch fix/share-chat-footer (HEAD 1e1fd04e, "Share dialogs: the same footer as Publish
Playbook's"), merge base origin/main. The CSS change is already committed; it was read directly
from `git show 1e1fd04e -- app/src/clavia/clavia.css`, as a slice folder opened after the code is
already written must (slice.added-heading-look-and-section-numbers's today.md does the same).

## 1. The ask
> Sujal Aggarwal, PR #831 (fix/share-chat-footer), 20 Nov 2026: one CSS rule so the Share dialogs'
> footer (Share Chat, playbook Share, Repository Share) gets a top rule, 18/22/20px padding and a
> lone button at the right — matching Publish Playbook's footer.

| gap id | kind | book id | code does |
|---|---|---|---|
| sibling-differs:screen.share-playbook-dialog.copy-link.foot-look-differs-from-publish | sibling-differs | screen.share-playbook-dialog.copy-link | before this commit, `.sh-card-pub .sh-foot` (shared by all four of these dialogs) had no top rule and 16/22/18px padding; Publish Playbook's own footer (`.pbp .pbp-foot`) already had 18/22/20px padding and gained a top rule once published, so the two kinds of dialog read differently even though the book treats their footers as the same shape |

Seeds: the CSS rule itself (`.sh-card-pub .sh-foot`, `app/src/clavia/clavia.css`) and the four
dialogs that share the `sh-card-pub` class.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.share-playbook-dialog.copy-link | part-2-playbooks/00-screens... (screens/part-2-playbooks.md) | reads | names the foot's layout (alone on the first step, Cancel/Invite on the invite step); the row's words do not change, the CSS only changes the look, not which control shows where | t.01, t.02 |
| screen.repository-share-dialog.copy-link | screens/part-6-vault.md (and copied into every other part's reference table) | reads | same shape, "as screen.share-playbook-dialog.copy-link" | t.01, t.03 |
| screen.thread-screen.share | screens/part-1-chat.md | reads | the only book row for Share Chat; it says the dialog opens and what it grants, nothing about the foot's look | t.01, t.04 |
| screen.publish-playbook-dialog.publish-changes-publish | screens/part-2-playbooks.md | reads | the dialog whose look the other three now copy; its own row says nothing about padding or the rule either | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/clavia.css | HEAD 1e1fd04e | yes (this branch) | yes | `.sh-card-pub .sh-foot` changed from `padding: 16px 22px 18px; border-top: 0;` to `padding: 18px 22px 20px; border-top: 1px solid var(--line-soft);`, and a new rule `.sh-card-pub .sh-foot > :only-child { margin-left: auto; }` was added |
| fe:clavia/chat/ShareChat.tsx | HEAD 1e1fd04e | yes | yes | the main (non-invite) step's footer is `<footer className="sh-foot">{foot}</footer>` with `foot = copyBtn` — a single child, so the new `:only-child` rule now pushes it right; the invite step's footer has two children (`copyBtn` and a `sh-foot-end` wrapper), so the new rule does not apply there |
| fe:clavia/playbooks/playbookRowDialogs.tsx | HEAD 1e1fd04e | yes | yes | the share dialog's main-step footer is `<footer className="sh-foot">{copyBtn}</footer>`, one child — same effect as ShareChat's; the invite step's footer has `copyBtn` plus a `sh-foot-end` span, two children, unaffected |
| fe:clavia/repository/RepositoryShareDialog.tsx | HEAD 1e1fd04e | yes | yes | the same shape: `<footer className="sh-foot">{copyBtn}</footer>` on the main step, a two-child footer on the invite step |
| fe:clavia/playbooks/PublishPlaybookDialog.tsx | HEAD 1e1fd04e | yes | yes | `.pbp .pbp-foot { justify-content: flex-end; padding: 18px 22px 20px; border-top: 0; }` and `.pbp .pbp-foot.is-published { border-top: 1px solid var(--line-soft); }` are a MORE specific rule than `.sh-card-pub .sh-foot`, so this dialog's own footer is unchanged by this commit: it already had the 18/22/20 padding, and its top rule still only shows once `published` is true (`className={\`sh-foot pbp-foot${published ? ' is-published' : ''}\`}`). The new generic rule only reaches the three dialogs that carry no `pbp-foot` override |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The commit changes exactly one CSS rule block in `clavia.css`: `.sh-card-pub .sh-foot`'s padding and top border, plus a new `.sh-card-pub .sh-foot > :only-child` rule. No TSX file changed; no control, route or data flow changed. | none | fe:clavia/clavia.css ".sh-card-pub .sh-foot { padding: 18px 22px 20px; border-top: 1px solid var(--line-soft); }" | not-in-book |
| t.02 | `screen.share-playbook-dialog.copy-link`'s row says Copy Link sits "alone on the first step, and on the invite step at its left, with Cancel and Invite at its right". It says nothing about which edge the lone first-step button sits against. Before this commit it sat at the flex-start (left) by `.sh-foot`'s `justify-content: space-between` with one child; after, `:only-child { margin-left: auto }` pushes it to the right. The book's words are still true either way — "alone" does not name a side. | screen.share-playbook-dialog.copy-link | fe:clavia/playbooks/playbookRowDialogs.tsx "<footer className=\"sh-foot\">{copyBtn}</footer>" | yes |
| t.03 | `screen.repository-share-dialog.copy-link`'s row is "as screen.share-playbook-dialog.copy-link" — same reasoning as t.02 applies to the Repository Share dialog's main step. | screen.repository-share-dialog.copy-link | fe:clavia/repository/RepositoryShareDialog.tsx "<footer className=\"sh-foot\">{copyBtn}</footer>" | yes |
| t.04 | `screen.thread-screen.share`'s row says only that the control opens the Share Chat dialog and what it grants ("the book has no share action page yet"); it names no footer layout at all for Share Chat, so this commit's foot styling touches nothing the row claims. | screen.thread-screen.share | fe:clavia/chat/ShareChat.tsx "<footer className=\"sh-foot\">{foot}</footer>" | not-in-book |
| t.05 | Publish Playbook's own footer (`.pbp .pbp-foot`) is untouched by this commit: it is selected by a rule more specific than `.sh-card-pub .sh-foot`, and keeps its own padding and its own published-only top rule exactly as before. | screen.publish-playbook-dialog.publish-changes-publish | fe:clavia/playbooks/PublishPlaybookDialog.tsx ".pbp .pbp-foot { justify-content: flex-end; padding: 18px 22px 20px; border-top: 0; }" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | n/a: a CSS rule carries no stored id; nothing here is read from or written to a JSON field | 0 |
| used-by | grep for every component using the `sh-card-pub` class, so every dialog this rule reaches is listed | 4 |
| history | n/a: no history row is written by a footer's look | 0 |
| timer | n/a: no timer or clock is involved | 0 |
| shared-code | the changed selector, `.sh-card-pub .sh-foot`, is itself shared code: one rule read by 4 components | 1 |
| copy | n/a: nothing here is copied data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `.sh-card-pub` (clavia.css) | `ShareChat.tsx`, `playbookRowDialogs.tsx` (the Share dialog AND the Rename dialog, which does not use `sh-foot`), `RepositoryShareDialog.tsx`, `PublishPlaybookDialog.tsx` | nowhere stored; a class name in 4 component files | all 4 dialogs with a `sh-card-pub` card get the new padding and top rule on their `sh-foot`; only the 3 whose main-step footer has exactly one child (Share Chat, playbook Share, Repository Share) also get the new right-alignment, because `PublishPlaybookDialog.tsx`'s own footer always carries a second, more specific class (`pbp-foot`) that already set its own padding and wraps its button in `sh-foot-end`, so it never relies on `:only-child` | none: this is a shared CSS class, not a book-tracked link | fe:clavia/clavia.css ".sh-card-pub { max-width: 560px; }" |

## 6. Book and code disagree
None. No row of `screen.share-playbook-dialog.copy-link`, `screen.repository-share-dialog.copy-link`
or `screen.thread-screen.share` names a border, a padding value, or which edge a lone footer button
sits against. The commit changes only such values, so there is nothing for these rows to disagree
with (t.02, t.03, t.04).

## 7. Already true?
Answer: part
- The behaviour the book's rows describe (which controls exist, and their relative order once
  there is more than one) is unchanged and was already true before this commit (t.02, t.03, t.04):
  Copy Link is still alone on the first step and still left of Cancel/Invite on the invite step.
- What the commit actually changes — the exact padding, whether there is a top rule, and which
  edge a *lone* button sits against — is a question the book's screen rows never answer (t.02,
  t.03, t.04; section 6). So this is not "the book was wrong and the code now follows it"; the
  book simply does not reach this level of detail, and nothing here needs a book row to change.
  `chg.md` adds, changes and removes no row.

## 8. Open points for decide-cases
None. The commit touches no control, no who-may-do-it fact, no link, no stored data and no
history row — only a CSS value already outside what the book's screen rows record (section 7).
There is nothing here for a person to decide.
