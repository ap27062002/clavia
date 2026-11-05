# One working card for every wait

`working-card.html` is the PM's artifact, exported as sent
(claude.ai/artifact/Ubhu4ZhbciLkr2cDNtDEyV, 5 Nov 2026).

It is the loading state for every flow in the app: whenever Clavia does
something that takes more than a moment, one card opens in the space where the
result will appear — a quill mark, a title, a subtitle, and a stepped list
(pending → working → done, with a detail after a middle dot; a long wait adds a
line under the step; a failure turns the step red and offers Try again and
Close, resuming from the failed step).

In the prototype, the behaviour and the copy come from this artifact; the look
is translated into the house design system (tokens.css, Geist, the quill from
quill.js). The shared component is `src/working-card.js` + `src/working-card.css`
(`wc-` prefix), called with `runWorkingCard(mount, { title, sub, steps, … })`.
