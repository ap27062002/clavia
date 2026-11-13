# Evidence: size check, test twins, round 1

Read by the size checker (S5) under the plan as written in tasks.md, judged hash
e0e8d68660e6629f8802e8117965eabc2e980bb58f5b2497770cf968ccfbc5d7.

```evidence
id: ev.size-check-test-twins.1
proof: none (a plan reading, not a proof run)
kind: stored
counts: test tasks in section 3 of tasks.md, grouped by the proof each names; for each proof with a -stored and a -screen task, whether the two task cells are the same words once the fixed opening of each is taken off and the Re-checks tail is cut
tool: python3 (a local parse of tasks.md section 3, pipes in cells un-escaped)
call: parse every "| task:" row of tasks.md section 3; group layer=test rows by the proofs cell; for each pair strip "A test run on the test tenant reads the stored rows and the API answers: " and "A screen test on the request page shows: ", cut at " Re-checks ", compare
seen:
  - 148 task rows; 107 of layer test; 54 proofs named by tests
  - 53 proofs have two test tasks (one ua:automation-agent -stored, one ua:test-author-agent -screen); 1 proof (proof.a-comparison-takes-v1-as-it-stands) has one
  - 53 of 53 pairs carry the same expected words in both twins, screen parts and stored parts alike
  - example: task:test-a-delete-takes-the-runs-screen (ua:test-author-agent) is told to check "stored: 0 OBJ_lb_contract rows name the Northwind NDA"; task:test-a-delete-takes-the-runs-stored (ua:automation-agent) is told to check "screen: ... no side pane of the NDA is open"
at: 2026-11-11T06:20:00+05:30
```
