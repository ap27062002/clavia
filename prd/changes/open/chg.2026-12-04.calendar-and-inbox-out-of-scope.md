---
id: chg.2026-12-04.calendar-and-inbox-out-of-scope
kind: change
title: The renewal calendar and the actionables inbox leave this phase, and nothing of them is deleted
status: open
---

# The renewal calendar and the actionables inbox leave this phase, and nothing of them is deleted

## 1. Why
`q.chat-turn-calendar-and-inbox-are-built-as` offered three ways to build the two panels: a page of Legal
Brain's own, the platform's interactive HTML artifact, or a view-only sheet. The sheet removes every live
button and with it the point of both panels. Build_App is switched off, so that reading is blocked on
somebody else. A page of our own was the recommendation, and it is a surface Legal Brain does not have —
with stored state of its own, per `dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload`.

Apoorva Ankit took a fourth reading: not this phase. Her first words were "these are out of scope for
today", which reads two ways; asked which she meant, she confirmed the phase rather than the day.

**Nothing is deleted.** Seventeen rules are `status: removed` with every sentence, id and source kept; the
four scope rows are `out` with a `later:` reason; the four action pages are `status: removed`; the two
journeys become notes naming what they ran; the two panel-surface kinds say both are out of the phase. The
work can be picked up by reading this book, not by asking the PM again.

**Four answers of the same day settle work that is no longer live, and they were kept on purpose.**
`dec.2026-12-04.a-renewal-with-no-period-is-checked-by-hand`,
`dec.2026-12-04.a-notice-is-pre-filled-from-the-notices-clause` and
`dec.2026-12-04.the-inbox-leaves-the-app-with-the-message-words` were all answered earlier on 2026-12-04,
before this one, and all three are about these two panels. Asked what should become of them, she chose to
keep the decisions and move the tickets out of scope. Each of those pages now carries a note saying so, and
`dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload` carries one saying two of its six panels left.

**Four agreed proof rows now test work that is not in the phase.** They are not touched here, because only
write-proofs may change an agreed row. `F-2026-12-04-620107` records them.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase | added | decisions/ | her fourth-option answer of 2026-12-04 |
| q.chat-turn-calendar-and-inbox-are-built-as | changed | part-1-chat/chat-turn/build-a-calendar.md | `status: answered`, with the fourth option added |
| feat.chat-flows.scope.job-renewal-calendar, .job-my-actionables, .output-calendar, .output-inbox | changed | part-1-chat/feature-chat-flows.md | `in` to `out`, each with its `later:` reason |
| chat-turn.build-a-calendar, chat-turn.build-an-actionables-inbox, chat-thread.build-a-renewal-calendar, chat-thread.gather-my-actionables | changed | part-1-chat/ | the four action pages are `status: removed` |
| 17 rules on those four pages | changed | part-1-chat/ | `status: removed`, naming the new decision; every sentence and source kept |
| kind.panel-surface.calendar, kind.panel-surface.actionables-inbox | changed | part-1-chat/kinds-panel-surface.md | both say the panel is out of this phase |
| chat-turn.conflict.the-agent-has-no-way-to-open-a-calendar-or-an-inbox, chat-thread.conflict.the-agent-reads-none-of-the-outside-places | changed | part-1-chat/ | they name rules that are now removed |
| journey.the-calendar-opens-and-is-narrowed, journey.the-inbox-opens-and-an-ask-is-answered | removed | journeys.md | replaced by notes saying what each ran and where its rules are |
| journey.ana-runs-the-chat-jobs-on-one-nda | changed | journeys.md | steps 22 to 25 dropped; a stale also-check naming step 21 went with them |
| dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload and the three decisions of 2026-12-04 about these panels | changed | decisions/ | each notes that the work it settles is not live this phase |
| ans.q.chat-turn-calendar-and-inbox-are-built-as | added | data/answers.json | her answer row |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.calendar-and-inbox-out-of-scope
decisions: [dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase]
added: [dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase]
changed: [feat.chat-flows.scope.job-renewal-calendar, feat.chat-flows.scope.job-my-actionables, feat.chat-flows.scope.output-calendar, feat.chat-flows.scope.output-inbox, chat-turn.build-a-calendar, chat-turn.build-an-actionables-inbox, chat-thread.build-a-renewal-calendar, chat-thread.gather-my-actionables, kind.panel-surface.calendar, kind.panel-surface.actionables-inbox]
removed: [journey.the-calendar-opens-and-is-narrowed, journey.the-inbox-opens-and-an-ask-is-answered]
why: pm:answers.md "the renewal calendar and the actionables inbox are out of scope for this phase"
```
