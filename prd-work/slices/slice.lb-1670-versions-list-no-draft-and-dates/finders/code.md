---
finder: code
slice: slice.lb-1670-versions-list-no-draft-and-dates
status: done
---

# Hard parts found by reading: code

1. **Two lists draw the Draft row, and both must lose it.** `ServerVersions` draws it behind
   `seeDraft` (`versionsEntries.tsx` "{seeDraft && <VerRow words=\"Draft\""), and `VersionsList` draws
   it from `versionsFor`'s `draft` for the page-held case. Both feed `VersionPicker` as well as
   Name ▾ → Versions ▸, so leaving one in shows a Draft row in the beside-chat picker.
2. **`versionsFor` also decides who may open a version.** Its `draft` flag is what lets who sees the
   draft open a version Clavia saved that no Publish put in use; removing the Draft row must not
   change that filter, only the row (`versionsEntries.tsx` "const draft = maySeeDraft(ctx.t, ctx.viewer.person)").
3. **`fmtDate` is shared by the list, the band and the Details tab.** One format serves all three, so
   padding the day fixes the version rows, the band and Created/Last updated together
   (`dates.ts` "return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`").
4. **The month is already the short month, not `toLocaleDateString`.** The app writes its own
   `MONTHS` list, so the leading zero is `String(d.getDate()).padStart(2, '0')` and nothing about the
   month or the year changes; a locale-formatted date would have differed by browser.
5. **Existing tests pin the old text.** `versions.test.ts` asserts "5 Sep 2026" and the dom test
   asserts the Draft row in the list; both are the decided behaviour's own rows and follow the change.
