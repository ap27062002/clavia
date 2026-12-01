---
slice: slice.lb-1735-drive-rows-plain-names-off
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1735-drive-rows-plain-names-off
made_at: 2026-12-01T13:55:00Z
status: draft
slice_kind: bug
---

# Today: the Add menu's four drive rows are still choosable

The book was read on origin/main after LB-1735's decision; the code was read on the same tree.

## 1. The ask
> LB-1735: in the chat input's Add (+) menu the four drive rows read only their names, SharePoint,
> Google Drive, OneDrive and Dropbox, and are all disabled for now — not choosable, no submenu, no
> picker, no Settings jump. Decided by Harshal Kotti (2026-12-01): we do not support these connectors
> yet.

The book has already been changed for it (dec.2026-12-01.the-drive-rows-are-plain-names-and-off, the
two rules of `part-1-chat/chat-thread/attach-context.md`, the `screens/part-1-chat.md` control rows
and the two `prd/proofs.md` rows). This slice builds the code that must follow it.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse.lb-1735 | rule-differs | chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | the Add menu draws the four drive rows with a › and a Recent/Browse submenu when the organization's connection is active, and as Connect and the drive's name when it is not, so each row is choosable and opens a picker or Settings (Atlas LB-1735) |
| rule-differs:chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections.lb-1735 | rule-differs | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | the Add menu's drive rows are shaded by the organization's connection status and the three drive rows are named Connect and the drive's name (Atlas LB-1735) |

Seeds given to find_touched.py: chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse, chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.attach-context | part-1-chat/chat-thread/attach-context.md | reads | the action whose Add menu draws the rows | t.01 |
| chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | part-1-chat/chat-thread/attach-context.md | changes | seed: the rule that now says the four rows read their names and are off; the code must follow it | t.01 |
| chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | part-1-chat/chat-thread/attach-context.md | changes | seed: the rule that no longer draws Connect in the Add menu; the code must follow it | t.02 |
| chat-thread.attach-context.k.read-cap | part-1-chat/chat-thread/attach-context.md | reads | names the first rule; the read it caps is not reached from the menu while the rows are off | t.01 |
| chat-thread.attach-context.k.who-may | part-1-chat/chat-thread/attach-context.md | reads | names the second rule; unchanged | t.02 |
| chat-thread.attach-context.k.outside | part-1-chat/chat-thread/attach-context.md | reads | names the second rule in its reason; unchanged | t.02 |
| chat-thread.attach-context.x.grace-sees-the-four-drive-rows-plain-and-off | part-1-chat/chat-thread/attach-context.md | changes | the first rule's example, rewritten for the rows being off | t.01 |
| chat-thread.attach-context.x.grace-the-drives-go-through-the-organizations-connection | part-1-chat/chat-thread/attach-context.md | changes | new example for the connection rule, which lost its own | t.02 |
| screen.composer.drive-row | screens/part-1-chat.md | changes | the control row now reads the four plain names, with no › and no submenu | t.01 |
| screen.composer.drive-recent-file | screens/part-1-chat.md | changes | added by reader: the screen row is marked removed by this change, because the submenu it named is no longer reached | t.01 |
| screen.composer.drive-browse | screens/part-1-chat.md | changes | added by reader: the screen row is marked removed by this change, because the picker it named is no longer reached | t.01 |
| screen.settings.connectors-connected | screens/part-9-settings.md | reads | names the connected row; Settings is unchanged | t.03 |
| screen.settings.connectors-not-connected | screens/part-9-settings.md | reads | names the not-connected row; its text no longer points at the Add menu's Connect rows | t.03 |
| dec.2026-12-01.the-drive-rows-are-plain-names-and-off | decisions/dec.2026-12-01.the-drive-rows-are-plain-names-and-off.md | reads | the decision this slice serves | t.01 |
| dec.2026-12-01.the-drives-are-the-organizations-connections | decisions/dec.2026-12-01.the-drives-are-the-organizations-connections.md | reads | the connections the menu no longer reaches | t.03 |
| q.chat-composer-the-drive-rows-are-off-until-supported | part-1-chat/feature-chat-composer.md | reads | the answered question the first rule names | t.01 |
| q.settings-app-cloud-drives-are-the-organizations | part-9-settings/feature-settings-app.md | reads | answered; the second rule names it | t.03 |
| chat-thread | part-1-chat/chat-thread/00-about.md | not touched | the thing of the two seed rules; no field, link or state of it changes | n/a: nothing about the chat changes |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/CloudFilePicker.tsx | n/a | n/a | yes | `CloudMenuRows` draws one Add-menu row per drive from `cloudRowState`, disabled only while loading, unavailable, or the box is full, and hands a connected row a submenu; the removed screen row named it |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | draws the SharePoint row and `<CloudMenuRows>`, and the `DriveSubmenu` beside an open one; `hasSub` is `newChat && !disabled && rowHasSub(...)` |
| fe:clavia/chat/useCloudDrives.ts | n/a | n/a | yes | builds each row's state from the organization status read and, on a press, opens the picker or `openSettings('connectors', ...)` |
| fe:data/cloudDrives.ts | n/a | n/a | yes | `cloudRowState` maps the organization status to `add` / `connect` / `unavailable` / `loading`; `CLOUD_TEXT.connect` and `CLOUD_TEXT.add` name the two words a row can read |
| fe:data/plusMenu.ts | n/a | n/a | yes | `cloudRowHasSub` (state `add`) and `sharePointRowHasSub` (row `add`) decide which row opens a submenu |
| fe:data/sharePoint.ts | n/a | n/a | yes | `sharePointRow` and `SHAREPOINT_ROW_TEXT`: the SharePoint row can read `Connect SharePoint` or the greyed reason |
| fe:clavia/chat/DriveSubmenu.tsx | n/a | n/a | yes | the submenu itself, mounted only from `Composer.tsx` for a row with `hasSub` |
| fe:data/organizationConnections.ts | n/a | n/a | yes | the status read the rows are shaded from |
| fe:data/connectors.ts | n/a | n/a | yes | added by reader: `askAdmin` is the words Settings › Connectors shows on a drive's row, which this change does not touch |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository's "Add from" row, which shares `useSharePoint` and keeps reading SharePoint |
| fe:data/plusMenu.ts | n/a | n/a | yes | read above: the flag the rows are turned off with |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: `touched.json` lists it as naming the legal_template table; no drive row or connection reads it |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names the legal_template table; not the drive status or copy automation |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names the legal_template table |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: names the legal_template table |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: names the legal_template table |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names the legal_template table |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names the legal_template table |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names the legal_template table |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names the legal_template table |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names the legal_template table |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | no | skipped: names the legal_template table |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | no | skipped: names the legal_template table |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names the legal_template table |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names the legal_template table |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names the legal_template table |

`touched.json` names these because both seed rules sit on an action page whose thing's table is
`legal_template`; none of them draws the Add menu or reads a drive connection.

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Add menu's drive rows are drawn with a chevron and open a Recent/Browse submenu once the organization's connection is active, and are disabled only while the status is being read, the read failed, or the box is full. | chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | fe:clavia/chat/CloudFilePicker.tsx "const hasSub = DRIVE_ROWS_ENABLED && !!sub" | no |
| t.02 | A drive row whose organization connection is not active reads Connect and the drive's name and opens Settings › Connectors on that row, so the row is choosable. | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | fe:clavia/chat/useCloudDrives.ts "if (state === 'connect') openSettings" | no |
| t.03 | The SharePoint row can read Connect SharePoint, and reads SharePoint only once its token is read and its tenant is known. | chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | fe:data/sharePoint.ts "connect: SHAREPOINT_TEXT.connect" | no |
| t.04 | The pickers themselves (Google Drive, OneDrive, Dropbox, SharePoint) still open from the menu and still copy a picked file into the chat. | chat-thread.attach-context.r.every-attachment-is-the-same-chip | fe:clavia/chat/CloudFilePicker.tsx "export function CloudMenuRows({" | yes |
| t.05 | Settings › Connectors still lists the four connections and reads Connected or Not connected with Ask your admin to set this up., and offers no connect page. | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | fe:data/connectors.ts "askAdmin: 'Ask your admin to set this up.'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | read `touched.json`'s `json_paths` (0) and grepped the code roots for `cloudRowState`, `SHAREPOINT_ROW_TEXT`, `driveSub` | 0 |
| used-by | grep -rn for `CloudMenuRows`, `cloudRowHasSub`, `sharePointRowHasSub`, `useCloudDrives`, `DriveSubmenu` across app/src | 1 |
| history | nothing here writes a history row: a drive row draws and opens a picker, and a picked file lands as a chip | 0 |
| timer | no timer reads a drive row | 0 |
| shared-code | `sharePointRow` / `useSharePoint` are shared with the Repository's Upload menu (`RepositoryListScreen.tsx`), which is not this change | 1 |
| copy | the four words are drawn in the menu only; `CLOUD_TEXT.add` also names the picker's own title, which is not the row | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | chat-thread.attach-context | screen.repository-upload-menu | `fe:clavia/repository/RepositoryListScreen.tsx` | `useSharePoint` and `SHAREPOINT_ROW_TEXT` also draw the Repository's "Add from" row, which keeps reading SharePoint (LB-730); only the Add menu's four rows change | none | fe:clavia/repository/RepositoryListScreen.tsx "const sp = useSharePoint(!!anchor)" |
| h.02 | used-by | chat-thread.attach-context | screen.composer.drive-browse | the picker opens from `cloud.pick(app, 'add')` and from `DriveSubmenu` | with the four rows off, neither path is reached from the Add menu; the picker components stay for a later connector | chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | fe:clavia/chat/useCloudDrives.ts "else if (state === 'add') setOpen(app)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | all four rows read only their own names and are disabled: no submenu, no picker, no Settings jump | each row is choosable, carries a › when the connection is active, and opens a submenu or Settings | wrong-fact |
| d.02 | t.02 | chat-thread.attach-context.r.the-drives-go-through-the-organizations-connections | no Add-menu row is drawn as connected, unavailable or Connect; the connection is read through by a list or a copy | `cloudRowState` shades each row as `connect` / `unavailable` / `add` and the row reads Connect and the drive's name | wrong-fact |
| d.03 | t.03 | chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse | the four rows read SharePoint, Google Drive, OneDrive and Dropbox, each only its own name | the SharePoint row can read Connect SharePoint or the greyed reason | wrong-fact |

## 7. Already true?
Answer: no
- t.01, t.02 and t.03: the four drive rows are still choosable and can still open a submenu, a picker
  or Settings. Code error: the book is right (Harshal Kotti, 2026-12-01) and the fix is the code.
- t.04 and t.05 are already true and stay: the pickers and Settings are not this change.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Do the four pickers and the submenu components stay in the bundle, unused, or are they removed until a connector is supported? The decision says the rows are off, not that the pickers go | no | t.01, t.04 |
| o.02 | Does a disabled row say why on hover (a title), or read as a plain name with nothing else at all? A bare `disabled` attribute gives the person no reason | no | t.01 |
