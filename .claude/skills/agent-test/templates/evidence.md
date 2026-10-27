<!-- One file per check per round, at <slice-dir>/evidence/r<round>-<check>-<slug>.md.
     One ```evidence block per case. Every value is what the platform returned, written
     as JSON where a script compares it. `assert_on` names the value the result rests
     on; check.py refuses a value the check may not assert on (A13). -->

```evidence
check: C1
case: case.tools-surface
tool: read_trace
at: 2026-01-12T10:02:11Z
source_field: agent_tool_link.child_agent_id
source_declared: get_agent(ag_0012): tools[] where enabled is true, read at 2026-01-12T10:01:40Z
assert_on: tools_offered
call: read_trace(agent_id=ag_0012, trace_id=tr_0001)
tools_offered: ["search_widgets", "get_order", "get_stock"]
tools_declared: ["search_widgets", "get_order", "get_stock"]
undeclared_accepted: {}
tool_calls: []
seen: the turn was offered exactly the three tools the record declares, and no others. Both
  sides were read apart: the offered set off the trace, the declared set off the record. An
  offered tool nobody declared goes in undeclared_accepted with a reason, or the check fails
```

```evidence
check: C10
case: case.enum-kind-parity
tool: get_agent, open_workflow
at: 2026-01-12T10:31:04Z
assert_on: enumerated_values
source_description: get_agent(ag_0012): tools[0].parameters.kind.description
source_allow_list: open_workflow(wf_0007): node check_kind, okKinds
call: python3 enum_parity.py --spec tools/enum-parity.json
offered_values: ["bolt", "cap", "pin"]
allowed_values: ["bolt", "cap", "pin"]
excluded_on_purpose: {"gift_card": "sold as credit, never stocked as a widget kind"}
stored_values: {"bolt": 180, "cap": 142, "pin": 90, "gift_card": 4}
live_probe_call: trigger_workflow_run(wf_0007): input {kind: <value>, shop: north}
live_probe_at: 2026-01-12T10:33:15Z
live_probe: {"bolt": "returned", "cap": "returned", "pin": "returned"}
live_probe_rows: {"bolt": 180, "cap": 142, "pin": 90}
mismatch: []
seen: the values the description offers are the values the deployed implementation accepts, and no others. A value excluded on purpose carries its reason beside the allow-list, so a decision cannot be read as an oversight. Write mismatch as [] only when the two value sets really agree: check.py A21 recomputes the difference from the sets above. Then every value both sides advertise was called once (live_probe): two documents agreeing is not the path working, and a value both sides allow can still be refused further in. An outcome of `moved` or `not-run` parks the row as not-run with that reason — never a pass, and never a fail: a value whose data changed is a different event from a value the implementation refuses.
```

```evidence
check: C11
case: case.cross-ref-get-stock
tool: get_agent
at: 2026-01-12T10:41:02Z
assert_on: tool_descriptions
source_descriptions: get_agent(ag_0012): tools[].description, read at 2026-01-12T10:40:00Z
call: python3 tool_refs.py --spec tools/tool-refs.json
offered_tools: ["get_order", "get_stock", "search_widgets"]
disabled_tools: []
references: [{"from": "search_widgets", "to": "get_stock", "arg": "sku"}, {"from": "get_order", "to": "get_stock", "arg": "sku"}]
mismatch: []
seen: every description that routes the caller to another tool names a tool that is in the captured tool list, is switched on, declares the argument it was referred with, and does not forbid the caller from building that argument. Write mismatch as [] only when every pointer holds: check.py A23 recomputes the broken ones from the reference list above. A tool whose switched-on state the read did not return is parked, not failed — a partial read is not evidence that something is off.
```

```evidence
check: C12
case: case.repeat-retire-parts
tool: send_test_message
at: 2026-01-12T10:52:40Z
assert_on: answer_claim
source_runs: send_test_message(ag_0012) x4, one conversation each, run ids read off each reply
call: python3 answer_repeat.py --spec answers/determinism.json
question: <the one question, word for word, as every run was asked it>
claims_declared: ["kept", "deleted", "cleared", "blocked"]
runs: [{"run_id": "cs_5501", "claim": "kept"}, {"run_id": "cs_5502", "claim": "kept"}, {"run_id": "cs_5503", "claim": "kept"}, {"run_id": "cs_5504", "claim": "kept"}]
seen: the same question in four separate conversations, in four different sets of words, all asserting the same one of the four declared rivals. assert_on is answer_claim, not answer_text: the value asserted on is which rival a script selected against a vocabulary locked before the run. At least two rivals must be declared, each with a discriminator sentence that selects it and no other, or the check cannot fail and is never a pass. An answer matching no rival parks this case; one matching two fails it.
```

```evidence
check: C13
case: case.label-blue-north
tool: read_trace
at: 2026-01-12T10:58:12Z
assert_on: tool_arguments
source_calls: read_trace(cs_5610): modelCalls[].toolCalls[].arguments, read at 2026-01-12T10:57:30Z
call: python3 restatement_args.py --spec answers/restatement.json
label: <the label the answer carried, word for word>
tool_calls: [{"tool": "count_widgets", "args": {"shop": "north", "rule": {"children": [{"field": "colour", "value": "blue"}]}}}]
constraints_named: ["colour:blue", "shop:north"]
entailment: {"colour:blue": {"call": 1, "arg": "value", "value": "blue"}, "shop:north": {"call": 1, "arg": "shop", "value": "north"}}
seen: every claim the label makes, against the arguments the calls were really made with. Each entry is where the claim was found ({call, arg, value}), or "absent" when no call carries it, or "unreadable" when the platform returned that argument as a digest. "absent" is a fail: the number is real and answers a different question from the one the label states. "unreadable" parks the row. A turn with no call, an answer with no label, arguments that are not a mapping, and a run in which no label named any declared claim are each refused, never passed — check.py A26 recomputes all of it from the calls above.
```
