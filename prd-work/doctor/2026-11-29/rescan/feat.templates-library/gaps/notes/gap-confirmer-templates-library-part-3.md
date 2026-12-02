# gap-confirmer-templates-library-part-3 notes (2026-11-29)

All 5 rows on the list were confirmed. None were dropped, none added, no one-way-door rows.

## Code read
- fe:clavia/templates/TemplatePage.tsx: the only Publish code. The button shows only while `t.status === 'draft'` and the in-memory status is set to `live` with a toast. There is no box, no hover, no version, no suggestions count and no stored write.
- fe:clavia/railNav.ts HIDDEN_THIS_PHASE hides '/templates', so nobody reaches the page. Kept as keep_near on every row.
- Nothing in app/src draws "suggested change(s) is/are still waiting" or "Publish v".

## Slices
- Four open-publish-box rows: slice.legal-template-version-open-publish-box (find.py's suggestion; the book has no slices.md, R2).
- publish.r.the-version-and-the-status-land-together: slice.legal-template-version-publish.
- All five rows: feat.templates-library.scope.publish.

## For join / book work
- prd-work/gaps/gaps.json still holds three rows under the old publish ids that the split moved to open-publish-box (old_ids on the open-publish-box page):
  missing-action:legal-template-version.publish.r.a-restored-draft-is-published-with-publish,
  ...publish.r.one-suggestion-waiting-words, ...publish.r.the-words-for-a-restored-draft.
  The new rows replace them. Retire the old ids when joining, or each gap shows up twice under two slices.
- The three main rules of open-publish-box (r.the-button-follows-the-state, r.the-box-says-what-publishing-does,
  r.publish-with-suggestions-waiting-warns) have no rows of their own on this list. The action row covers them, because the code has none of the box.
- Both slices name the same feature (feat.templates-library.scope.publish). That is allowed, since each slice has only one feature.

## Ids I could not place
- None.
