---
id: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
kind: decision
title: Disconnect stops Clavia hearing and posting; Re-authorize starts fresh, and nothing is replayed
status: agreed
---

# Disconnect stops Clavia hearing and posting; Re-authorize starts fresh, and nothing is replayed

## 1. Question
What does Disconnect do, what happens to people part way through, and what does Re-authorize bring back?

## 2. Choice

```decision
id: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
question: What does Disconnect do, what happens to people part way through, and what does Re-authorize bring back?
options: [Stop; nothing replayed | queue what came in and answer it after Re-authorize]
chosen: Stop; nothing replayed
reason: pm:request-2026-12-02-settings-plugins.md "Stop; nothing replayed (Recommended)"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: [q.legal-intake-settings-what-disconnect-does, q.legal-intake-settings-channel-switch, q.legal-intake-settings-resume-or-retry]
changes: [legal-intake-settings.disconnect-channel.r.disconnect-stops-listening, legal-intake-settings.disconnect-channel.r.an-ask-already-open, legal-intake-settings.disconnect-channel.r.what-is-kept, legal-plugin.re-authorize.r.what-each-kind-asks, legal-plugin.re-authorize.r.back-as-it-was, legal-plugin.re-authorize.r.starts-fresh, legal-plugin.refresh.r.re-checks-and-renews, legal-plugin.refresh.r.a-rejected-token-disconnects, legal-plugin.r.no-delete, legal-plugin.set-reach.r.dimmed-while-disconnected]
may_change_if: people lose asks they sent while a plugin was off
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-12-02. The doc gives the rest:
Disconnect asks first, revokes or drops the stored tokens and keeps everything else; it is the only
way to stop a plugin, with no switch and no delete; Re-authorize brings it back as it was; Refresh
re-checks the tokens, and a rejected one disconnects. While Disconnected Clavia hears and posts
nothing; after Re-authorize nothing sent meanwhile is picked up and asks waiting on a yes stay
unraised.
