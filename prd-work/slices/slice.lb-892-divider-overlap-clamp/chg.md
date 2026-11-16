---
slice: slice.lb-892-divider-overlap-clamp
title: "LB-892: the divider never lets the preview overlap the fields"
written_by: write_short_slice.py
---

```change
id: chg.2026-11-16.lb-892-divider-overlap-clamp
why: target text kept; the code must follow it (gap row rule-differs:legal-repository-document.r.the-divider-keeps-25-to-75-percent.no-pixel-floor-and-innerWidth-based)
decisions: []
added: []
changed: [legal-repository-document.r.the-divider-keeps-25-to-75-percent]
removed: []
```

LB-892: "On full stretch on the left side, the fields view messes up completely, with the
preview side overlapping text." The existing rule already fixes a 25%-75% bound; this PR adds a
pixel floor under each side on top of it (280px fields, 320px preview), engaging only when the
host is narrower than that bound would otherwise allow, and fixes the drag math to measure the
divider's own host rather than the whole window. At ordinary desktop widths the floors never
engage, so the already-agreed proof's own 90%-to-75%/10%-to-25% numbers are unaffected. A
write-prd pass should fold the two floors into the rule's own wording and decide whether the
proof needs a narrow-host case added.
