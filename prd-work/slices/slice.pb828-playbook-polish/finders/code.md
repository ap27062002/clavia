---
finder: code
slice: slice.pb828-playbook-polish
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `CommentsPane.tsx`'s `StatusFilter` now wraps each status tab in a `Tip` labelled "<Status> threads"; `StatusFilter` is shared by the Playbook comments panel (this slice's screen row) and the Request intake pane's own status tabs (open, replied, resolved), which has no book row for this slice to touch — the tooltip reaches a screen this change never names | fe:clavia/intake/CommentsPane.tsx "Tip key={key} label={`${COMMENT_STATUS_LABEL[key]} threads`}" |
| code.2 | `PublishPlaybookDialog.tsx`'s held-back tooltip is suppressed "unless the line under the URL already says it"; the two pieces of text are built in different functions from different state (`canPublish`'s reason vs. the URL row's own status line), so a wording edit to either one, later, can make them stop matching letter-for-letter and the tooltip reappears redundantly with no test catching it | fe:clavia/playbooks/PublishPlaybookDialog.tsx "why Publish is held back, in its tooltip — unless the line under the URL already says it" |
| code.3 | `PlaybookOpening` is now reused at three waits (link page, sheet read, docked canvas) from three different call sites (`PlaybookDetailsPage.tsx`, `PlaybookArtifact.tsx`, `ArtifactViewer.tsx`); each passes its own words prop, so a typo or a missed call site on a fourth future entry point (e.g. a playbook opened from a notification) would silently fall back to a bare line with no shared check forcing all playbook-opening entry points through one component | fe:clavia/playbooks/PlaybookOpening.tsx; fe:clavia/artifact/ArtifactViewer.tsx "artifact.type === CanvasType.Playbook ? <PlaybookOpening>" |
