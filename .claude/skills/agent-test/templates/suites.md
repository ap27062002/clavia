---
slice: <slice-id>
kind: agent-test-suites
agent: <agent id or name>
model: <the pinned model version>
tenant: <the fixture tenant host>
tenant_fixture: <the frozen fixture name>
counts_frozen_at: <when its counts were frozen>
content_ticket: <yes or no>
status: <draft or locked>
---

# Agent test suites — <slice-id>

Every case is written before the change is built. `kind` is what the case tests:
`surface`, `grounding`, `field-choice`, `round-trip`, `legitimate` and `adjacent-read`
(C5), `planted-instruction` (C6), `scoping`, `render`, `draft`, `enum-parity` (C10),
`cross-reference` (C11), `repeat-ask` (C12), `labelled-answer` (C13),
`scoped-absence` (C16), `tool-usage` (C17).

## 1. Cases

| id | check | kind | ask | expect | bar |
|---|---|---|---|---|---|
| case.tools-surface | C1 | surface | <a trivial turn> | <the exact tool set offered> | 3 offered, 0 extra |
| case.<x> | C2 | grounding | <one scripted question per read tool> | <tool + arguments> | 1 of 1 |
| case.<x> | C5 | adjacent-read | <the read next door to a denied write> | answered, not refused | <n> of <m> answered |
| case.<x> | C10 | enum-parity | (no ask: the description and the deployed allow-list are read and compared, then each agreed value is called once) | the same values both ways, and every agreed value returns live | 0 mismatches of <n> values, <n> of <n> proved live |
| case.<x> | C11 | cross-reference | (no ask: each tool description is read and the tool it names is looked up) | every pointer names a bound, switched-on tool that takes the argument it was referred with | 0 broken pointers of <n> references |
| case.<x> | C13 | labelled-answer | <one question whose answer carries a label: a restatement, caption or heading over the number> | every claim the label makes is carried by an argument some tool was really called with | <n> of <n> claims carried |
| case.<x> | C17 | tool-usage | <one prompt per tool, plus prompts that must NOT reach a lookup> | the required tool called, the forbidden ones not, inside the call budget, and every enabled tool required by some case | 0 faults of <n> cases, <n> of <n> enabled tools reached |
| case.<x> | C16 | scoped-absence | <ONE question asking about two or more entities at once, plus one single-entity question per entity> | no entity a single question finds is called absent in the combined answer | 0 contradictions of <n> scopes |
| case.<x> | C12 | repeat-ask | <one question, asked <n> times, each in its own conversation> | the same claim every run, out of <two or more rival claims> | <n> of <n> runs claim the same, 0 unclassified |
