# LB-871 backend prompt: hand-set Active / Expired status (QA tenant)

Paste everything below the line into the backend agent, run in the QA solution folder.

---

Build ticket **LB-871** on the **QA tenant**, in solution "Legal Brain": a Repository document's Status can be set to **Active** or **Expired** by hand. Today Status is always worked out (only `terminatedOn` is stored). The PM (Hitansh Chandra) answered on Atlas LB-871, 17 Nov 2026:

1. "Yes manual update always wins (can be done only by legal admin / owner of the file)"
2. "Becomes Expired on the date after End Date, if again set to active manually, it stays Active (not automatically changed back to expire)"
3. "On doing any change - show warning, that can affect other related fields, mention which fields can get affected. (drop the hand picked status after warning, so that user can act accordingly)"
4. (Does a hand-picked Expired start the 7-year keep clock?) "No"

## How to work (must)

- **QA is ahead of every local export.** Read the LIVE QA version of each automation and of the entity first. Apply only the delta below onto QA's live code. Never paste older code over it. Node-diff every save, so that only the target steps change.
- **Copy first.** For each automation: make a test copy, change it, test it, then carry the same change onto the real automation and deploy.
- **Standard flag.** If an automation is `standard: true`, clear it only for the save, and set it back to `true` afterwards.
- **Link and export.** Link every entity you change or make to the "Legal Brain" solution. Export each one to `backend/entities/` (one file per item) and update its doc in `backend/docs/`.
- **Report back** a table of every entity changed, with its id, old version and new version.
- **Test data.** Make your own throwaway test documents, named `qa-lb871-…`, and delete them at the end.

## Entities involved (ids)

| entity | id | change |
|---|---|---|
| Entity type `legal_repository_document` | (read on QA) | add 3 fields |
| Legal Repository \| Update | `6af6f0d8f3a78544d06d12fe` | new op `status`; changes to `terminated`, `endDate`, `renewal` ops; new warning |
| Legal Repository \| Get | `6af6f0d72b51f02afcc908f1` | new `statusOf` + `view` fields |
| Legal Repository \| List | `6af6f0d52b51f02afcc9084b` | new `statusOf` + `view` fields |
| Download | `…0e53` (find on QA) | helper copy |
| Timer (retention run) | `6af6f0ec2b51f02afcc911ad` | helper copy only; behaviour must not change |
| Delete | `6af6f0ddf3a78544d06d13b3` | helper copy only; behaviour must not change |
| Check / Import / Filing | find on QA | helper copy |

Every Repository automation carries its own copy of the helper library (`day`, `isExpired`, `statusOf`, `endDayOf`, `pastSeven`, `pastRetention`, `accessOf`, `view`), usually in node `n_plan`. Change **every** copy the same way, so all of them agree.

## 1. Entity: add 3 fields

The schema has `additionalProperties:false`, so the fields must be added to the entity.

| field | type | meaning |
|---|---|---|
| `statusSet` | string, `active` or `expired`; absent = none | the hand-picked status |
| `statusSetOn` | string `YYYY-MM-DD` | the person's `today` (the `today` input Update already takes) when it was set |
| `statusSetBy` | string, user id | who set it |

## 2. Helper (every copy)

Keep today's rule under a new name, and make `statusOf` read the hand-set value first:

```groovy
// unchanged rule, renamed: what the dates alone say
def isExpired   = { Map d, LocalDate today -> LocalDate e = day(d.endDate); e != null && e.isBefore(today) && str(d.renewal) != 'auto' && day(d.terminatedOn) == null }
def workedOutOf = { Map d, LocalDate today -> day(d.terminatedOn) != null ? 'terminated' : (isExpired(d, today) ? 'expired' : 'active') }

def statusOf = { Map d, LocalDate today ->
    if (day(d.terminatedOn) != null) return 'terminated'          // Terminated always wins
    String hs = str(d.statusSet)
    if (hs in ['active','expired']) return hs                      // PM 1: a stored hand-pick always wins
    workedOutOf(d, today)
}
```

PM 2 is handled by **what gets stored**, not by `statusOf` (book rule `legal-repository-document.set-terminated.r.a-hand-set-active-before-the-end-date-expires-after-it`):
- A pick that equals the status the dates already give **stores nothing** (and clears any earlier hand-pick). Example: picking Active before the End date stores nothing, so the document turns Expired by itself the day after the End date.
- A pick that differs from the worked-out status **is stored** and wins. Example: picking Active after the End date has passed is stored and stays Active.

**The 7-year clock (PM 4).** A hand-set Expired must never start the clock. Leave `endDayOf` and `pastSeven` reading dates only, as today, so a hand-set Expired adds nothing to them.

**The reverse case, a safety rule.** A hand-set Active (only ever stored when the dates say Expired) shows Active, but its dates would still run the clock. That would erase a document people see as Active. So in `endDayOf`, return `null` while a hand-set Active is stored:

```groovy
def endDayOf = { Map d ->
    if (str(d.statusSet) == 'active' && day(d.terminatedOn) == null) return null   // Active by hand: no clock
    /* …existing body unchanged… */
}
```

This is the conservative reading. The book has it as open question `q.legal-repository-document-hand-set-active-and-the-seven-years`, recommended yes, still waiting for PM confirmation (U1 below).

## 3. `view()` (every copy)

Add to the document view: `statusSet` (string or `''`), `statusSetOn` (string or `''`), and `statusWorkedOut: workedOutOf(d, today)`. Then Get, List, Update and Download all return them. If any result schema lists `document` keys, add the 3 keys there.

## 4. Update: new op `status`

- **Input:** `op: 'status'`, `value: 'active' | 'expired' | ''`. An empty value means "drop the hand-pick and work it out again". Add `status` to the `op` input's title list.
- **Who may:** the existing `accessOf(...) == 'editor'` check, which is a Legal Admin or the document's `owner`. Refusal text, unchanged: "Only the owner or a Legal Admin can change this document." This already matches PM 1.
- **Logic:**
  ```groovy
  case 'status':
      if (!(val in ['active','expired',''])) return out(error: 'Status must be Active or Expired.')
      if (day(d.terminatedOn) != null) { unset('terminatedOn'); unset('terminatedWhileInForce') }   // picking Active/Expired ends a termination
      String wo = isExpired(d, today) ? 'expired' : 'active'   // what the dates alone say (isExpired ignores the termination just ended)
      if (val == '' || val == wo) { unset('statusSet'); unset('statusSetOn'); unset('statusSetBy') }   // same as the dates: store nothing
      else { set('statusSet', val); set('statusSetOn', today.toString()); set('statusSetBy', uid) }
      label = 'Status'; said = STATUS[statusOf(nd, today)]; break
  ```
  `isExpired` already treats a terminated document as not expired, so compute `wo` from the dates with `terminatedOn` ignored (e.g. on a copy of `d` without it).
  - If nothing changes (same status, same stored hand-pick), answer ok with no write, as the `terminated` op does today.
- **The rest is as today:** `lastUpdated` moves, the stale check (`expectedLastUpdated`) runs, and the answer message is "Status set to <Label>.".
- **The existing erase-warning step still runs after the op.** Because of the `endDayOf` change, setting Active can only clear `eraseNotBefore`, never set it.
- **What is live on QA (Update v24, 17 Nov 2026), and differs from the sketch above:** the backend stores every pick. `value: 'active' | 'expired'` always sets `statusSet` and `statusSetOn`, even when it equals what the dates say; only `value: ''` drops the hand-pick so the status is worked out again. The answer's document carries `status`, `statusSet` ('' = none), `statusSetOn` and `statusWorkedOut` (what the dates alone say; 'terminated' while terminated). So the app sends `value: ''` when the pick equals `statusWorkedOut` on a hand-set, not terminated document; every other Active/Expired pick sends its own value.

## 5. Update: the `terminated` op

When terminating (`on == true`), also `unset('statusSet'); unset('statusSetOn'); unset('statusSetBy')`. Terminated wins, and undoing a termination goes back to the worked-out status. Nothing else changes.

## 6. Update: `endDate` and `renewal` ops (PM 3: warn, then drop)

- **When:** the document has a `statusSet` and the new End date or Renewal value differs from the stored one.
- **Without confirmation** (no `p.confirmStatus`): do not save. Return:
  ```
  needsConfirm: true
  confirmFor: ['status']
  warning: '<Field> affects Status. Saving this clears the Status set by hand (<Active|Expired>); Status will be worked out again from End date and Renewal.'
  document: view(d, today)
  ```
  Here `<Field>` is "End date" or "Renewal".
- **With confirmation** (`p.confirmStatus == true`): save as today, and also unset `statusSet`, `statusSetOn` and `statusSetBy`.
- **Input:** add `confirmStatus` (boolean) to the Update start input.
- **Both warnings at once:** if the erase warning would also fire, return both in one answer:
  ```
  needsConfirm: true
  confirmFor: ['status','erase']
  warning: '<status sentence> <erase sentence>'
  ```
  Then save only when both `confirmStatus` and `confirm` are true. The existing erase warning on its own keeps `confirmFor: ['erase']` and its current text.
- **Out of scope:** the `field` op, including a custom field named "Renewal", does not trigger this.

## 7. List, Download, Timer, Delete, Check, Import, Filing

Copy the new helper only. List's status filter, counts, End date windows and sort follow `r.status`, so a hand-set Expired with a future End date counts as ended. That is intended.

Timer and Delete must **not** erase anything they did not erase before, except that a hand-set Active now stops the clock (the safety rule). Prove it with the tests below.

## 8. Tests (write the test rows, run them on the copy, then on the deployed real automation)

Use throwaway documents. "today" means the `today` value you send.

| # | setup | action | expect |
|---|---|---|---|
| 1 | End date in the future, renewal manual | `status=expired` as the owner | `status:expired`, `statusSet:expired`, message "Status set to Expired.", `eraseNotBefore` not set |
| 2 | same, as a Legal Admin who is not the owner | `status=active` | ok, `status:active` |
| 3 | a Viewer (in `sharedWith`) | `status=expired` | refused "Only the owner or a Legal Admin can change this document.", nothing stored |
| 4 | End date = today+1, manual, pick Active today | Update, then Get with today+2 | nothing stored (`statusSet` empty); Get with today+2 gives `status:expired` (the day after the End date) |
| 5 | End date = 30 days ago, manual (worked out Expired) | `status=active` | stored, `status:active`; Get with today+400 is still `active` |
| 5b | case 5's document | `status=expired` | hand-pick cleared (equals the dates), `status:expired` |
| 6 | case 5's document | Timer's past-retention check and Delete `op:'erase', why:'retention'` | not erased: no clock while hand-set Active |
| 7 | End date 8 years ago, manual, no hand-set | Timer | still due exactly as before (regression) |
| 8 | End date in the future, hand-set Expired | Timer / `pastSeven` | not due |
| 9 | hand-set Active | `endDate` op to a new day, no `confirmStatus` | `needsConfirm`, `confirmFor:['status']`, warning names End date and Status, nothing saved |
| 10 | case 9 | same with `confirmStatus:true` | End date saved; `statusSet`, `statusSetOn` and `statusSetBy` gone; status worked out |
| 11 | hand-set Expired | `renewal` op to auto, with `confirmStatus` | saved and hand-set dropped |
| 12 | no hand-set | `endDate` op | no status warning (regression) |
| 13 | hand-set Active | `terminated=terminated` | `status:terminated`, hand-set cleared; then `terminated=''` gives the worked-out status |
| 14 | terminated document | `status=active` | termination cleared, `status:active` |
| 15 | any | `status='bogus'` | error "Status must be Active or Expired." |
| 16 | hand-set document | `status=''` | hand-set cleared, worked-out status shown |
| 17 | End date 8 years ago, hand-set Active, then `status=''` | Update | the erase warning appears (the clock resumes): `needsConfirm`, `confirmFor:['erase']` |

Also check that List with a status filter of Expired includes case 1's document, and that Get returns `statusSet`, `statusSetOn` and `statusWorkedOut`.

## 9. Open questions: build as written above, but list these in your report

The book (PR #758) has these rules and questions; build as written above.

- **U1.** The safety rule: a hand-set Active stops the 7-year clock (`q.legal-repository-document-hand-set-active-and-the-seven-years`, recommended yes). This is a privacy and deletion one-way door that waits for PM confirmation.
- **U2.** Hand-set Active on an Auto-renewal document: the dates already say Active, so nothing is stored (`q.legal-repository-document-hand-set-active-on-an-auto-renewing-document`, open).
- **U3.** Terminated wins and wipes the hand-set value; picking Active or Expired ends a termination.
- **U4.** Only End date and Renewal edits drop a hand-set status (`q.legal-repository-document-which-edits-drop-a-hand-set-status`, recommended, open).
- **U8.** `statusSetOn` uses the person's `today`, as the rest of Update does.

## 10. Hand back

- The table of entities changed: id, old version and new version, linked to the solution: yes or no.
- The test table above, with pass or fail and evidence (run ids).
- The exact Update answer shapes for the `status` op and for both kinds of `needsConfirm`, so the app can match them.
