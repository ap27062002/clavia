---
who: Vinay Khatri
date: 2026-12-02
kind: request
part: part-3-templates
feature: feat.template-page
source: answered on Atlas LB-1670 on 2026-12-02, on a card that showed the Versions list's order and its draft row, and the template page's dates
authority: Vinay Khatri decides for the PM team (as in request-2026-11-26-templates.md). His words decide what is new here
---

# Request: the Versions list keeps newest first, shows no draft row, and the template page's dates carry a leading zero

## His words, word for word

Answer (Vinay Khatri, 2 Dec): neither option as written. 1. Order: keep newest first.
2. Draft row: do not show the draft in the Versions list.
The list holds only published versions.
3. Date: day with a leading zero, short month, full year, for example '02 Dec 2026'.
4. Version mark, row height and highlight: as the design draws them.
Change the three book rules on the Versions list order, the draft row and the template page dates to match, decided by Vinay Khatri.

(Atlas LB-1670, comment e_6b0fb2957d3f8f173dc30b18, on the ticket "Templates UI: The Versions list
looks different".)

## What he was shown (the book on main before this request)

- legal-template-version.r.how-many-versions-the-list-reads said Versions ▸ "list the draft and every
  published version, newest first", and legal-template-version.r.every-published-version-is-kept-and-opens-read-only
  said the same list held "them and the draft". The app drew a Draft row at the list's top, and the
  design (the prototype the book quotes, `proto:src/artifacts.js` titleMenu `ver-row`) draws no draft
  row.
- legal-template.r.dates-on-the-template-page said every date on the template page reads "D Mon YYYY",
  so 5 Sep 2026 with no leading zero.

## The plain reading (the coordinator's, from his words)

- Versions ▸ keeps newest first and draws no Draft row: the draft is what the page already shows, and
  it stays reachable as the page's own state (Back to latest, and opening the page). Every version,
  published or saved by Clavia, is still listed, as legal-template-version.r.who-sees-a-clavia-version
  says.
- Every date on the template page reads "DD Mon YYYY", the day padded with a leading zero: 02 Dec 2026.
  That fixes the version rows and the band too.
- The version number's round tag, the row's height and the current row's highlight stay as the design
  draws them (prototype/src/artifacts.css `.ver-row`, `.ver-row-tag`, `.ver-row.is-on`).

## The second answer on this ticket, on a template that holds no version yet

The build raised a card on Atlas LB-1670 (2026-12-02), because the book did not say what Versions ▸ shows on a
template that holds no version yet (a clone before its first Publish). The card asked: on a template that holds
no version yet, is Versions ▸ offered (showing an empty list), or hidden as it is today?

- Option 1 (recommended): hidden, as the design draws it and as the code does today.
- Option 2: offered, with an empty list and a line that there is no version yet.

His answer, word for word:

1

The plain reading (the coordinator's, from his words): on a template that holds no version yet, Name ▾ shows no
Versions entry at all: hidden, as the design draws it and as the code does today.
