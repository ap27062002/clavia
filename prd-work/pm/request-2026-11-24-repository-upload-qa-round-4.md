---
who: Hitansh Chandra
date: 2026-11-24
---

Hitansh Chandra's QA comment on LB-906, 24 Nov 2026 (build index-BJ9NZMLf.js), the "To change" part, word for word:

1. Only one failure group: open it by default. When Upload details has a single reason group (for example only "Not signed by all parties · 3 documents failed"), show its files straight away instead of folded. With two or more groups, keep them folded as today.
2. Failure group icon: 14 px (it's 16 px), for both the red × and the amber !.
3. Notice close ×: #9A968E (it's #6B6862).
4. Hidden card comes back on refresh. After × hides the progress card, reloading the Repository page shows the card again while the upload is still running. Today it stays hidden in that tab until the upload ends. On other pages, the notice works as it does today. This changes the hide rule in the PRD (r.hiding-the-card), so please update it there too.
