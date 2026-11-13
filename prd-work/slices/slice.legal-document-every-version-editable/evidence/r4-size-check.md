# Evidence: size check, round 4

Read by the round-4 size checker (S5) under the plan as written in tasks.md, judged hash
a608a219d70219b859cd664f54d216468093bca872a9d32d44fe41afa93c01c0.

```evidence
id: ev.size-check-count.4
proof: none (a plan reading, not a proof run)
kind: stored
counts: task rows in section 3, distinct task ids, tasks by kind
tool: python3 (a local parse of tasks.md, escaped pipes kept inside cells)
call: count lines starting "| task:" and split column 3
seen:
  - 150 task rows, 150 distinct ids
  - 27 backend, 16 frontend, 107 test
  - range in section 1: 78 to 251; 150 is inside it
at: 2026-11-11T08:00:00+05:30
```

```evidence
id: ev.size-check-reconnect.4
proof: none (a plan reading, not a proof run)
kind: stored
counts: highest SharePoint workflow version; places in app/src that run the platform's connection sign-in
tool: ls, grep -n
call: ls backend/entities/WORKFLOW_DEFINITION | grep 6ae5fdc8bd879d1920878b09; grep -nEi "authori[sz]e|oauth|connection" app/src/clavia/chat/useSharePoint.ts
seen:
  - highest SharePoint version is still 6ae5fdc8bd879d1920878b09_26.json (v26), the one task:sharepoint-reconnect-catches-up-each-version names
  - useSharePoint.ts lines 1-4: reads the person's SharePoint connection "through the platform's connection-auth automation; and the connect popup when they have none (useHandleCreateConnection)"; imports OAUTH_CHANNEL; so a platform sign-in flow the band's Reconnect can reuse exists
  - tasks.md line 231 part (a): every SharePoint sync run that meets an expired or revoked token "marks that session paused on the version's editor file entry"
  - tasks.md line 256: Reconnect "first sends the person through the platform's own sign-in for the request's SharePoint connection ... and, once it comes back authorised, calls SharePoint's reconnect op"
  - tasks.md line 497 (section 6): if no in-app re-authorise flow exists, the proof goes back to write-proofs
at: 2026-11-11T08:00:00+05:30
```
