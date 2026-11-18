# gap-confirmer-lb-920

Judged against the code on origin/main (this branch already carries the LB-920 fix).

## Rows
- seed:screen-composer-box-only-the-box -> screen.composer.box, confirmed. origin/main Composer.tsx fit effect: `if (!mini || !el) return`; only the docked box grows.
- seed:screen-request-page-ask-clavia-the -> screen.request-page.ask-clavia, confirmed. origin/main RequestPage.tsx `type="text"` input with `e.key === 'Enter' && askClavia()`; AskAboutRequest.tsx `<input` with `if (e.key === 'Enter') ask()`.
- seed:screen-request-page-tab-comments-the -> screen.request-page.tab-comments, confirmed. origin/main PopMenu.tsx `const flip = innerHeight - r.bottom < m.offsetHeight + 16`; `.menu` has no max-height; the cmtdoc PopMenu passes no cap.

Source quotes name lines present in both origin/main and the working tree (the origin/main deciding lines are gone from the working tree after the fix, so R1 could not find them); code_does quotes the origin/main lines.

## Feature (book work)
The slice needs one feature (G12). All three rows name feat.chat-ask.scope.composer. It fits the first row well and the second fairly (the request page's ask box is a chat box that sends with Enter; feat.intake-work.scope.ask-clavia is the closer home for it). The third row (the Comments tab's document switcher list) does not honestly sit under any chat feature: its nearer home is feat.every-version-editable.scope.comments or an intake-work row. No `in` row covers "every chat box and menu in the app" across parts. Book work: either a cross-part look-and-feel feature row, or split the slice (composer rows under chat-ask, the switcher under a part-4 feature).

## Severity
All normal: look and behaviour of text boxes and a menu; no stored data, no message to a person, no access or privacy. No one-way door.

## Not placed
None.
