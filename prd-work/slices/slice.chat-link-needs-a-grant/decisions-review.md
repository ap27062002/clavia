---
id: decisions-review.chat-link-needs-a-grant
kind: decisions-review
slice: slice.chat-link-needs-a-grant
status: done
---

# Decisions review: slice.chat-link-needs-a-grant

No new one-way door. The rule this slice fixes code against is already decided:

- chat-thread.r.only-the-starter-may-read-it — decided, dec.2026-10-27.pm-is-the-reference.
- Its mechanism (three roles, link access, who may share, a link with no access quietly opening a
  new chat) — decided, dec.2026-10-31.chat-sharing-follows-the-enterprise-chat.

This slice changes no stored shape, sends no message to a real person, changes nothing for anyone
part way through a run, deletes no data, and touches no money. The one door it comes near — the
platform's app-wide role still granting VIEW on every chat record — was already put to the person
who owns that call (Sujal Aggarwal), who decided explicitly: fix the UI only, do not change any
backend role or automation for this piece of work. That stands as the decision for this slice; the
platform gap itself is carried forward as a finding (f.2026-11-17-chat-role-still-grants-view-on-every-chat), not reopened here.

No question is written to the PM team by this slice.
