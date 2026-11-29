# gap-confirmer-tpl-2 notes (part-3-templates-2)

60 candidates, all `missing-action` on legal-template actions and their rules. All 60 confirmed, severity normal, none dropped, none added.

## How the code was read
- Backend: no saved automation writes `legal_template`. The 7 that name it (6adca356_49, 6adcfd7f_41, 6add049c_42, 6add0927_18, 6ae4fdc7_19, 6af4cc5a_3, 6b041a7c_6) only search it (`properties_live` / `properties_key` filters).
- Frontend: `app/src/clavia/templates/*` and `app/src/clavia/data/templateStore.ts` keep a browser-only list from `SEED_TEMPLATES`. Duplicate, Delete, typing, Open in Word (a .doc download) and Publish all change that list only. The book already knows this (legal-template.conflict.screens-read-another-store, dec.2026-10-31.legal-template-is-the-library), so the `ours: no-code-yet` marks hold for the stored actions. I did not mark any as `marked-not-built`: the browser stubs are not the book's actions (nothing stored, no rights, no Activity). Each row quotes the stub as the nearest code.
- `/templates` sits in `HIDDEN_THIS_PHASE` (app/src/clavia/railNav.ts), so the browser screens cannot be reached today.

## Gap of another part (part-1-chat), for that part's agent
- `chat-thread.r.a-hidden-section-address-opens-new-chat` (decided, dec.2026-11-26.templates-is-in-the-menu-now) and screen.rail say Templates is in the rail between Playbooks and Intake for everyone and its addresses open as addressed. Code: `fe:clavia/railNav.ts "new Set(['/templates', '/agents', '/requests', '/projects'])"` still hides it and sends /templates to New Chat. Home feature would be `feat.templates-list.scope.menu-item` (part 3). No candidate in any list holds it; not added here because its book id is a part-1 rule.

## Book work
- None found that blocks these rows. The screens page (screen.template-page.open-in-word) already says the button "today ... only downloads".

## Ids I could not place
- None.
