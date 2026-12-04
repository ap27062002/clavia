---
slice: slice.lb-1408-settings-tab-stays-inside
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1408-reader
made_at: 2026-12-03T13:05:00Z
status: draft
slice_kind: bug
---

# Today: Tab leaves the Settings window after the last box on General

The code was read on origin/main (289cebdd3).

## 1. The ask
> A lawyer using only keys in Settings General goes past the last box and lands outside the Settings window. Keep Tab inside the Settings window, since it is marked as one that holds focus.

(Atlas LB-1408, from the automated QA run of 2026-11-28, case qa.ui.settings-app.keyboard-tab-order-and-escape, played as actor.lawyer.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.settings.k.keyboard.lb-1408 | rule-differs | screen.settings.k.keyboard | after the last box on General (#sm-notes) Tab leaves the Settings window and lands on the page body, though the window marks aria-modal=true and traps no Tab |

Seeds given to find_touched.py: screen.settings.k.keyboard, screen.settings.general-company-name (the gap row's book id and the control row it is checked against).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.settings.k.keyboard | screens/part-9-settings.md | reads | seed: "Tab moves through them, leaving a box with Tab saves it, and Escape closes the modal"; kept as written, the code now follows it | t.01, t.02, t.03, t.04, t.05 |
| screen.settings.general-company-name | screens/part-9-settings.md | reads | seed: "Greyed and disabled, with a not-allowed pointer, for anyone who is not a legal admin"; the disabled box is already out of the Tab order, and it stays that way | t.04 |
| feat.settings-app.scope.general | part-9-settings/feature-settings-app.md | reads | added by reader: the home feature of General, the tab whose boxes the Tab order walks; it is not changed | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/ClaviaDialog.tsx | n/a | n/a | yes | the shared window: dims the page, handles Escape on the window in the capture phase, and marks the box aria-modal="true"; it has no Tab handling at all |
| fe:clavia/settings/SettingsModal.tsx | n/a | n/a | yes | draws Settings through ClaviaDialog and never calls the focus trap; its own controls are the four nav buttons, Close and the General boxes |
| fe:clavia/settings/SettingsTabs.tsx | n/a | n/a | yes | the General tab: Full Name (#sm-full-name), What should Clavia call you? (#sm-call-me), Instructions for Clavia (#sm-notes) and the Company name box (#sm-company), disabled for a non-admin |
| fe:clavia/shared/useFocusTrap.ts | n/a | n/a | yes | the standard window keys (LB-1331, engineering): Tab and Shift+Tab go round the open window's own controls and never leave it, and on close the focus goes back to what opened it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The window's only key handler answers Escape and returns on every other key, so Tab is never taken and the browser walks the focus out of the window into the page body. | screen.settings.k.keyboard | fe:clavia/shared/ClaviaDialog.tsx "if (e.key !== 'Escape') return" · fe:clavia/shared/ClaviaDialog.tsx "addEventListener('keydown', key, true)" | no |
| t.02 | A shared trap for the standard window keys already exists and is used by other windows, and the Settings window does not call it. | screen.settings.k.keyboard | fe:clavia/shared/useFocusTrap.ts "export function useFocusTrap(" | no |
| t.03 | Settings draws its window through the shared dialog and moves the focus to the open tab as it opens, so the keyboard starts inside the window and only the walk out of it is unguarded. | screen.settings.k.keyboard | fe:clavia/settings/SettingsModal.tsx "autoFocus={key === tab}" | yes |
| t.04 | The Company name box is disabled for anyone who is not a legal admin, so a lawyer's Tab order never stops at it. | screen.settings.general-company-name | fe:clavia/settings/SettingsTabs.tsx "disabled={!admin} {...companyBox}" | yes |
| t.05 | Escape closes the window: the capture listener stops the event and runs the close, unless a menu opened from the window claims Escape first. | screen.settings.k.keyboard | fe:clavia/shared/ClaviaDialog.tsx "if (onEscape) onEscape(close)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON id path; the focus order of a window writes no record and no address | 0 |
| used-by | grep app/src for useFocusTrap: the six pickers and the shared test; SettingsModal.tsx and ClaviaDialog.tsx are absent | 0 |
| history | the window writes no history row; General's boxes save the profile and the settings row through their own hooks | 0 |
| timer | grep ClaviaDialog.tsx and SettingsModal.tsx for setTimeout/setInterval: only the 150ms fade before onClose | 0 |
| shared-code | ClaviaDialog.tsx is the one window for every dialog in the app, so the change must be made where every caller keeps its own keys | 0 |
| copy | grep app/src for the trap call: no other file copies it, and each window that needs it calls the hook itself | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the focus order stores nothing and no other code reads it.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.settings.k.keyboard | "Tab moves through them, leaving a box with Tab saves it, and Escape closes the modal", on a window the book's own screen row marks as the one that holds focus | the window answers Escape only and traps no Tab, so after the last box on General the focus lands on the page body | wrong-fact |
| d.02 | t.02 | screen.settings.k.keyboard | Tab moves through the window's own controls; the standard window keys were settled by engineering on LB-1331 | the shared trap exists and other windows call it, but the Settings window calls it nowhere, so its Tab is untrapped | wrong-fact |

Both are code errors: the book's row is right — Tab moves through the window's controls — and the code now follows it. Nothing the book says today is made wrong.

## 7. Already true?
Answer: part
- t.04: the turned-off Company name box is already out of the Tab order and never takes focus; the order Full Name, What should Clavia call you?, Instructions for Clavia already holds.
- t.05: Escape already closes the window.
- t.01, t.02, t.03: the walk out of the window after the last box is still there, which is the part this slice builds.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the standard window keys were settled by engineering on LB-1331, and this change stores nothing, sends nothing to anybody and deletes nothing.
