---
id: dec.2026-11-29.a-playbook-opened-by-its-link-closes-to-the-playbooks-list
kind: decision
title: Closing a playbook opened by its link goes to the Playbooks list, not to the chat home
status: agreed
---

# Closing a playbook opened by its link goes to the Playbooks list, not to the chat home

## 1. Question
On a playbook opened full screen by its own link (`/playbooks/<name>/details`), the header's lead
button is called Home. Where does it go?

## 2. Choice

```decision
id: dec.2026-11-29.a-playbook-opened-by-its-link-closes-to-the-playbooks-list
question: On a playbook opened by its link, where does the header's Home button go?
options: [the Playbooks list, as one opened from a list does, so a full-screen canvas always leaves to the list | the chat home, the app's start page, as the code does today]
chosen: the Playbooks list, as one opened from a list does, so a full-screen canvas always leaves to the list
reason: engineering (Harshal Kotti) on Atlas LB-1335, 2026-11-29: the rule canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list already says a playbook opened full screen from a list or from its link goes back to the Playbooks list, and the button keeps its word Home
door: two-way
decided_by: person: Harshal Kotti, 2026-11-29
date: 2026-11-29
answers: []
changes: [canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list, canvas.close.t.close, canvas.close.t.back]
may_change_if: the PM wants the link page's Home to mean the app's own start page
```

## 3. Why
The rule already said it; the code did not follow (`if (open.page) navigate(open.fromList ? '/playbooks' : '/')`),
so the link page's Home went to `/` while its Back went to the list. Harshal Kotti settled it on Atlas
LB-1335 on 2026-11-29: both go to the Playbooks list. The rule's text is unchanged and it is now
`decided`; only its code quotes move with the shared close (`closeTo` in
fe:clavia/artifact/viewers/PlaybookArtifact.tsx). The button keeps the word Home and nothing else about
the header changes; canvas.close.t.close already said the link page goes to the list.
