---
who: Apoorva Ankit
date: 2026-11-11
kind: request
part: part-4-requests
source: said in chat, the change to the DocuSign flow and the answer to what survives it
---

# Request: the Send dialog hands off to DocuSign

The PM's words, as given. First message:

thre is a change in docusign flow
currently now after opening the modal of send docs for signature we do not have to give option to input signers or dummy signers inside the app, this will be all handled by the docusign we just have to handoff the doc selected by the user in the modal to docusign and redirect the user to https://apps.docusign.com/send/prepare/9d19711f-56e5-8af7-8134-d140eead0efa?isNew=true a page like this where user would want to input their details and send for signature

Second message, answering "After the handoff, does Clavia still track the envelope and manage it —
status, declines, Remind/Void/Change signer, the signed copy and certificate? (The prepare URL
carries an envelope id, so Clavia can know it and follow it by webhook.)":

rest all the flows remain same

## The plain reading

The Send for signature dialog picks documents and versions, and nothing else. No signer fields, no
our-side signer, no seeded dummy signers. Pressing its action hands the chosen documents to
DocuSign, which makes a draft envelope, and sends the person to DocuSign's own prepare-and-send page
for that envelope — `https://apps.docusign.com/send/prepare/<envelopeId>?isNew=true` is the shape she
gave — where they name the signers, place the fields and press send.

Her second message settles the rest: everything after that is unchanged. Clavia keeps the envelope's
id, follows it, and the whole surface the book already has stands — the status move, a decline, a
bounce, Void with its reason, Remind, Change signer, one envelope per pick, the certificate beside
the signed copy, the notifications, the locks while an envelope is out, and legal closing a signed
request by hand.

## What she overruled, all of it her own

Eight rules are withdrawn, every one of them her own answer of 2026-11-03 or later: the
per-counterparty signer memory, our workspace signer defaults, the send blocked while nobody signs
for us, our side locked in the dialog, envelopes keeping their signers behind a settings change,
signature fields at anchor text, the no-signing-order promise, and the company name travelling from
Settings › General. Settings › Signing is narrowed rather than withdrawn: it keeps the service,
reminders and link expiry, and loses the default signers, the signing order and the seeded dummy
signers.

## What she did not say

- **A person who is redirected and never sends.** The handoff makes a draft envelope at DocuSign and
  Clavia holds its id, but nothing is out until the person presses send there. Whether the request
  shows anything meanwhile, and whether anything ever clears a draft that is abandoned, she did not
  say. The plain reading is that nothing is out, so no status moves and nothing locks — but that is
  a reading, not her word, and it is asked as q.legal-request-a-handoff-that-is-never-sent.
- **When the status moves.** The plain reading is when DocuSign reports the envelope sent, not at
  the handoff, since nothing is out until the person sends. Not said in her words.
- **Same tab or a new one** for the redirect: the developers'.
- **Whether Settings › Signing keeps anything else** beyond the service, reminders and link expiry.
