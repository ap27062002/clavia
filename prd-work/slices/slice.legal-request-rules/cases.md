---
id: cases.legal-request-rules
kind: cases
slice: slice.legal-request-rules
change: chg.2026-11-24.a-person-reads-the-requests-they-are-on
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Cases: slice.legal-request-rules

## 1. What changes
a person reads only the requests they are on, an Admin reads all, and the legal side no longer widens the read (dec.2026-11-23.a-level-narrows-which-requests-a-person-reads)

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team | legal-activity | domain | its page points at legal-request.r.who-may-read-a-request | yes |
| legal-document.update | legal-document | update | its page points at legal-request.r.who-may-read-a-request | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | the request keeps its thread and gains one line; who may read that thread now follows legal-request.r.who-may-read-a-request, which the narrowed reads apply at read time, so nothing on the thread is rewritten | none | two-way | see legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once |
| legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member | ripple | legal-request.l.deal-team-member | keep | keep | the user is not changed; only the request's entry is added or taken away, and with the legal side no longer widening the read, taking a lawyer off the deal team now takes the request away from them too (legal-activity.legal-intake-change-deal-team.r.a-removal-takes-the-request-away), because List Requests reads the live dealTeam array | none | two-way | be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "field: 'properties_dealTeam_userId', values: [uid]" |
| legal-activity.legal-intake-change-deal-team~legal-request.l.assignee | ripple | legal-request.l.assignee | clear | clear | taking the assignee off the deal team still clears the assignee (legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns); since the assignee now counts in the base read test, the cleared assignee loses the read unless they are an Admin or still the submitter | none | two-way | be:docs/access-rollout/after/6ae72a5f6c50a7193ca4b114_v22.ts "field: 'properties_assignee', values: [uid]" |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team~legal-activity.history.thread | history | legal-activity.history.thread | copies legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions; personal legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions | copy | (dec.2026-10-29.kept-for-ever-and-only-free-text-masked) the thread line the deal team change writes is kept as it was; the narrowed read changes who may open the thread, never what a line holds, and a reader the change takes the request away from stops seeing those lines at once; the personal copies a line holds are kept for ever and never masked, as the PM already decided (dec.2026-10-29.kept-for-ever-and-only-free-text-masked), and this change does not reopen that | q.obj-lb-request-embedded-people-kept-for-ever | one-way | see legal-activity.history.thread |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.update.k.ungated-reads-follow-the-rule | other | legal-request.r.who-may-read-a-request | the base test is the requests a person is on, legal included | new-for-all | Get Request (not gated), Request Summary and Refresh Summary copy the old test and must follow the decided rule for every reader at once; Get Request also needs the assignee branch; nothing new is chosen here, the same three groups and the Admin level the PM settled in dec.2026-11-23.a-level-narrows-which-requests-a-person-reads are applied to three more reads, for a submitted request; who reads a draft through them (today the whole legal side gets it) is not decided here and waits with legal-document.update.k.a-draft-is-read-by on q.legal-request-who-reads-a-draft | none | two-way | be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json "boolean seesAll = legal \|\| (signedIn" |
| legal-document.update.k.a-draft-is-read-by | other | legal-request.r.who-may-read-a-request | the base test is the people on a request; the rule is silent on a draft | unknown | Get Request refuses a draft to its assignee and deal team while List Activity, List Documents and List Comments let them in (hp.a-draft-is-read-by-different-people); and Get Request (not gated), Request Summary and Refresh Summary give a draft to the whole legal side; who reads a draft is the PM's to say | q.legal-request-who-reads-a-draft | one-way | be:docs/access-rollout/after/6ae72c41bd879d1920d323be_v24.ts "if (draft ? (all \|\| mine) :" |

## 8. Questions
```question
id: q.legal-request-who-reads-a-draft
ask: Who reads an unsent draft request, its thread, its documents and its comments? Get Request gives a draft only to the person who started it or an Admin, while the thread, documents and comments reads also let in a draft's assignee and deal team; Get Request (not gated), Request Summary and Refresh Summary give a draft to anyone on the legal side; the rule says a person on a request reads it and a draft has no number yet.
options: [only the person who started it and an Admin, in every read (recommended); everybody on it, as the thread reads do today; everybody on it and the whole legal side, as the three ungated reads do today]
recommended: only the person who started it and an Admin, in every read
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
blocks: [legal-document.update.k.a-draft-is-read-by]
level: main
status: open
```
