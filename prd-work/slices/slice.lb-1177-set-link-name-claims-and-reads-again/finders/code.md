---
finder: code
slice: slice.lb-1177-set-link-name-claims-and-reads-again
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | Two claims that both pass the first check both write, and both then see the other on the read again; `LB \| playbook.publish` refuses whenever it sees another holder, so both could lose. | Exactly one must keep the name, so the read again needs an order, and the platform's own row time is the only claim time on the row. | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "the earlier claim keeps it" | closed: the earlier modifiedTime keeps it, then the smaller playbook key on the same millisecond; QA runs 6b0dae3ec73272301076398f and 6b0dae3fc732723010763f95 claimed 1 ms apart and only the earlier kept it; a review asked that a tie lose, but v43 then refused both of a same-millisecond pair (6b0db2db3ee89566aa22d080, 6b0db2dbfd2bcc271eed8ea4), so v44 breaks a tie on the key (6b0db3273ee89566aa22e8e4 kept it, 6b0db3273ee89566aa22e8e5 refused). Left: a claim that reads back in the same millisecond before the other's write lands can still keep the name beside it; only a unique index on the store closes that, and that is a stored-data door for a person |
| code.2 | A fetch that names `fields` returns no modifiedTime, so the order read nothing and fell back to the key alone. | A key-only order lets a later claim with a smaller key keep a name an earlier claim already won. | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "the earlier claim keeps it" | closed: the read again takes whole rows; a time that cannot be read loses |
| code.3 | The same name sent again on a playbook that already holds it must still answer ok and write nothing (LB-1175). | A claim on every call would look at an old duplicate and refuse a name the playbook already has. | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "once stored, a different name is refused;" | closed: the claim runs only while no name is stored |
| code.4 | QA's `LB \| playbook.edit` and `LB \| playbook.publish` had been put back at 14:23 to 14:25 IST on 30 Nov to versions older than PR #1002, flagged standard. | The fix had to start from the merged v37 and v33, or LB-1174, LB-1175, LB-1176 and LB-1299 would stay undone on QA. | be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Refuse: the address is taken; no version, the playbook stays a draft" | closed: both unflagged and saved from the merged code; publish v36 is v33's code |
