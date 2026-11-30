---
slice: slice.lb-1157-gated-submit-and-route-fixes
kind: bugs
---

# Bugs: slice.lb-1157-gated-submit-and-route-fixes

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.lb-1157-clavia-line-deleted | build | The gated submit deleted the Clavia line Create Request wrote, and Route Request wrote its line as the asker (LB-1157, LB-1158, LB-1325) | gaps | code | book is right: legal-intake-settings.legal-intake-create-request.r.writes-two-lines | chg.2026-11-30.lb-1157-gated-submit-and-route-fixes | n/a: a code error |
| bug.lb-1154-legal-from-old-team | build | The gated submit read who is legal from the old Legal team, not the side roles (LB-1154, LB-1155, LB-1248) | gaps | code | book is right: legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once | chg.2026-11-30.lb-1157-gated-submit-and-route-fixes | n/a: a code error |
| bug.lb-1140-browser-names-another | build | A browser call could file a request in another person's name (LB-1140, LB-1141) | gaps | code | book is right: legal-intake-settings.legal-intake-create-request.r.the-run-resolves-who-is-calling-and-refuses-a-stranger | chg.2026-11-30.lb-1157-gated-submit-and-route-fixes | proof.legal-intake-a-browser-naming-somebody-else-files-as-the-signed-in-person |
| bug.lb-1308-count-reads-zero | build | The count stayed 0 after the gated submit added the papers (LB-1308) | gaps | code | book is right: legal-request.f.document-count | chg.2026-11-30.lb-1157-gated-submit-and-route-fixes | proof.legal-intake-the-count-is-the-papers-the-request-holds |
| bug.lb-1229-no-default-due | build | With no rule and no date asked, no due date was stored (LB-1229) | gaps | code | book is right: dec.2026-10-30.part-1-ships-with-the-rules-switched-off | chg.2026-11-30.lb-1157-gated-submit-and-route-fixes | proof.legal-intake-with-no-rule-that-fits-a-request-is-due-in-three-working-days |
