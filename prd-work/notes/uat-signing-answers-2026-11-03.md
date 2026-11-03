# Two UAT signing questions, answered by the PM — 2026-11-03

Raised from UAT testing of the send flow; answered in chat and relayed to the dev side in the group
DM (delivery verified by reading the channel back).

## 1. Settings › Signing names nobody for "us" (Lumen Analytics Ltd)

**The block is correct behaviour, and who signs is an admin-set Settings value, not a product
constant.** Spec §14.3 requires at least one person on Signing's Everything-else row, so "Nobody is
set to sign for Lumen Analytics Ltd" blocking Send is the spec working. On UAT, the senior legal
persona is set (the demo lineage uses Grace Coleman, then Tom Fisher — the spec's own §16.3
example); on real tenants it is a legal-ops setup item.

**Shape note for the devs**: the `signing` column on `legal_intake_settings` is one of the two
free-shape objects the PM deferred to the Settings chapter
(`q.legal-intake-settings-free-shape-objects`). Whoever builds this screen is defining that shape as
they go — it should hold signer levels with then/and/or joins plus the service, per spec §17. This
does not reopen the deferred question; it is the Settings chapter arriving through the build.

## 2. DocuSign or Clavia e-sign, and is DocuSign connected?

**DocuSign stays the default** — ruled 2026-10-30 (senior lead), reaffirmed 2026-11-02 (PM, "for now
there is no rule to be followed docusign is default"). The artifact's "Sent with Clavia e-sign"
footer is its recorded divergence.

**The PM says the DocuSign connection IS on the tenant — "docusign is there tell the dev" — so the
ask is wiring, not connecting**: SG-1 against the existing connection (create the envelope from the
chosen versions, recipients in Clavia's signing order, sign/decline events back, the signed PDF
saved as the Signed-copy version — spec §11.3–11.5). No Clavia e-sign interim on UAT.

**A correction to the book's earlier phrasing, worth keeping**: this repo's entity exports cannot
see platform-level connections, so earlier statements that DocuSign "is not connected" were beyond
the evidence — what the exports prove is only that the signing automation calls nothing external
(`provider: str(p.provider) ?: 'clavia'`, no HTTP or connector node). The connection's existence is
the platform's fact, and the PM has stated it. Findings that say "no DocuSign flow exists" remain
true of the *code path*; they say nothing about the tenant's connections.
