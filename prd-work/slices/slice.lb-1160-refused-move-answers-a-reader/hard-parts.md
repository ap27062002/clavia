---
id: hard-parts.slice.lb-1160-refused-move-answers-a-reader
kind: hard-parts
slice: slice.lb-1160-refused-move-answers-a-reader
change: chg.2026-11-30.lb-1160-refused-move-answers-a-reader
status: done
---

# Hard parts: slice.lb-1160-refused-move-answers-a-reader

| id | hard part | why | becomes | status |
|---|---|---|---|---|
| hp.privacy | handing the request to every refused caller would show a request to somebody who may not read it | a lawyer not on the request no longer reads it (LB-1023) | the gate answers the request only when the gated read's own test lets the caller read it, and strips portalToken | done |
| hp.two-copies | the read test now lives in two automations, Get Request (gated) and this gate | a change to who may read a request in one and not the other would let them drift | today.md h.02 names it; the code comment names the rule ids, so a search for them finds both | open, for whoever changes who may read a request |
| hp.standard-flag | Update Field is standard on QA, and a later import can put the old code back | QA config sync overwrote standard automations before (qa-config-sync-restore) | flag cleared through helper 6af873796201ab116dd82039 only for the save and restored after deploy; export saved here | done |
| hp.compiler-drift | the v55 code no longer compiled: a Groovy string held two open braces, and channel_call was typed string while its pill is a boolean | today's compiler is stricter than the one that saved v55 | the string is built as '{' + '{' (same text), and the gate's channel_call input is typed boolean (the gate reads it as text 'true' either way) | done |
