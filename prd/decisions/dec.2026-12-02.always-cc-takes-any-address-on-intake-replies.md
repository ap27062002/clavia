---
id: dec.2026-12-02.always-cc-takes-any-address-on-intake-replies
kind: decision
title: Always CC takes any valid address, outside the company too, on Clavia's replies to asks in that mailbox only
status: agreed
---

# Always CC takes any valid address, outside the company too, on Clavia's replies to asks in that mailbox only

## 1. Question
May Always CC hold addresses outside the company, and which emails does it copy?

## 2. Choice

```decision
id: dec.2026-12-02.always-cc-takes-any-address-on-intake-replies
question: May Always CC hold addresses outside the company, and which emails does it copy?
options: [Any address, intake only | company addresses only | any address, every email]
chosen: Any address, intake only
reason: pm:request-2026-12-02-settings-plugins.md "Any address, intake only (Recommended)"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: [q.legal-intake-settings-gmail-always-cc]
changes: [legal-plugin.set-always-cc.r.the-cc-picker, legal-plugin.set-always-cc.r.who-is-copied-and-on-what, legal-intake-settings.connect-gmail-mailbox.r.always-cc, legal-plugin.f.always-cc]
may_change_if: legal wants outside addresses kept off
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-12-02. Plainly, this is a privacy
door she took: an address outside the company on Always CC reads every reply Clavia sends to asks in
that mailbox, with what it says about a contract. It copies nobody on digest or assignment emails.
