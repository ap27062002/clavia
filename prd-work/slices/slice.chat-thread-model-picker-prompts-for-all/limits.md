---
slice: slice.chat-thread-model-picker-prompts-for-all
kind: limits
---

# Read limits in the code this change touches

Made by find_limits.py from 62 code files cited on the pages of: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library, and read in today.md section 3.
A row is a candidate only. The scale finder judges if the number can decide something wrong.
Touched action runs it: yes 1, same file 16, not shown 29. 'yes' means a touched action's page cites a line within 40 lines; read those rows first. A 'not shown' row matters only when you can trace a call from a touched action to it.

| file | line | number | reads | loop words near it | touched action runs it | quote |
|---|---|---|---|---|---|---|
| proto:chat-input-v1/chat-input.html | 2507 | 50 | unknown | yes | yes: chat-thread.attach-context | `#plmenu .pr .acts{position:absolute;right:6px;top:50%;transform:translateY(-50%)` |
| fe:clavia/chat/prompts/PromptEditor.tsx | 170 | 200 | unknown | yes | same file: chat-thread.use-the-prompt-library | `const a = await list.call({ search: base.name, cursor: '', limit: 200 })` |
| proto:chat-input-v1/chat-input.html | 169 | 50 | unknown | yes | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.sbox svg{position:absolute;left:8px;top:50%;width:16px;height:16px;transform:tr` |
| proto:chat-input-v1/chat-input.html | 427 | 52 | unknown | yes | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.pd-l{position:sticky;top:52px;align-self:start;height:calc(100vh - 52px);overfl` |
| proto:chat-input-v1/chat-input.html | 439 | 50 | unknown | yes | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.og{position:absolute;top:50%;width:14px;height:14px;margin-top:-7px;color:var(-` |
| proto:chat-input-v1/chat-input.html | 480 | 72 | unknown | no | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.cls2{scroll-margin-top:72px;padding:22px 0 6px;border-top:.5px solid var(--line` |
| proto:chat-input-v1/chat-input.html | 507 | 52 | unknown | no | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.dhd{position:sticky;top:52px;z-index:3;display:flex;align-items:center;gap:8px;` |
| proto:chat-input-v1/chat-input.html | 659 | 50 | unknown | no | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.pedge::after{left:calc(100% + 8px)!important;bottom:auto!important;top:50%;tran` |
| proto:chat-input-v1/chat-input.html | 719 | 100 | unknown | yes | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.msg.u .mact{position:absolute;top:100%;right:-6px;margin:2px 0 0}` |
| proto:chat-input-v1/chat-input.html | 927 | 50 | unknown | yes | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.rt .c.nm .ga{position:absolute;right:10px;top:50%;transform:translateY(-50%);ba` |
| proto:chat-input-v1/chat-input.html | 966 | 50 | unknown | yes | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.rt .r.fold .c.fh .ga{position:absolute;right:12px;top:50%;transform:translateY(` |
| proto:chat-input-v1/chat-input.html | 1123 | 52 | unknown | no | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.td-l{position:sticky;top:52px;align-self:start;height:calc(100vh - 52px);overfl` |
| proto:chat-input-v1/chat-input.html | 1181 | 64 | unknown | yes | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.td-nav{position:sticky;top:64px;z-index:3;display:flex;justify-content:center;h` |
| proto:chat-input-v1/chat-input.html | 1189 | 52 | unknown | no | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `.td-r{position:sticky;top:52px;align-self:start;height:calc(100vh - 52px);displa` |
| proto:chat-input-v1/chat-input.html | 1388 | 50 | unknown | no | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `#rv .rt .c.nm .ga.ic{position:absolute;right:8px;top:50%;transform:translateY(-5` |
| proto:chat-input-v1/chat-input.html | 1404 | 50 | unknown | yes | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `#rv .rt .v .ha{position:absolute;right:-6px;top:50%;transform:translateY(-50%);d` |
| proto:chat-input-v1/chat-input.html | 2077 | 50 | unknown | yes | same file: chat-thread.attach-context, chat-thread.pick-a-model, chat-thread.use-the-prompt-library | `#rv .rt .c.nm .reup{position:absolute;right:8px;top:50%;transform:translateY(-50` |
| fe:clavia/clavia.css | 911 | 50 | unknown | yes | not shown | `position: absolute; right: calc(100% + 5px); top: 50%;` |
| fe:clavia/clavia.css | 996 | 100 | unknown | yes | not shown | `position: absolute; top: 100%; margin-top: 1px;` |
| fe:clavia/clavia.css | 1871 | 50 | unknown | yes | not shown | `position: absolute; top: 50%; margin-top: -11px;` |
| fe:clavia/clavia.css | 1911 | 50 | unknown | yes | not shown | `position: absolute; left: 27px; top: 50%; width: 14px; height: 20px; margin-top:` |
| fe:clavia/clavia.css | 1993 | 100 | unknown | yes | not shown | `.pbv-bar-sub { position: absolute; left: 0; right: 0; top: 100%; height: 52px; m` |
| fe:clavia/clavia.css | 2181 | 50 | unknown | yes | not shown | `position: absolute; top: 50%; width: 22px; height: 24px; margin-top: -12px;` |
| fe:clavia/clavia.css | 2709 | 50 | unknown | yes | not shown | `position: absolute; left: 0; right: 0; top: 50%;` |
| fe:clavia/clavia.css | 4114 | 50 | unknown | yes | not shown | `.rqp-dc.is-drop-on::after { content: attr(data-drop); position: absolute; right:` |
| fe:clavia/clavia.css | 5227 | 50 | unknown | no | not shown | `.mx-cmp-col.is-old::after { content: ''; position: absolute; left: -19.5px; top:` |
| fe:clavia/clavia.css | 5434 | 50 | unknown | no | not shown | `.lb-quill-slot .cq.cq-s-work { position: absolute; left: 50%; top: 50%; width: 1` |
| fe:clavia/clavia.css | 6358 | 50 | unknown | no | not shown | `position: absolute; right: 6px; top: 50%; transform: translateY(-50%);` |
| fe:clavia/clavia.css | 6408 | 50 | unknown | yes | not shown | `.hx-more { position: absolute; right: -4px; top: 50%; transform: translateY(-50%` |
| fe:data/bindings.ts | 113 | 200 | unknown | no | not shown | `export function pageInput(limit = 200, offset = 0) {` |
| fe:data/chatModels.ts | 45 | 50 | unknown | no | not shown | `limit: 50,` |
| be:docs/features/chat-input/automations/prompt-list.ts | 125 | 5000 | unknown | no | not shown | `limit: 5000,` |
| be:docs/features/chat-input/automations/prompt-list.ts | 157 | 5000 | unknown | no | not shown | `limit: 5000,` |
| be:docs/features/chat-input/automations/prompt-list.ts | 260 | 50 | unknown | yes | not shown | `code: "// ---- shared by every LB \| Prompt automation: helpers, the caller gate,` |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 838 | 500 | legal_request | no | not shown | `"limit": 500,` |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 938 | 50 | legal_template | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 992 | 50 | legal_template | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 1041 | 50 | service_hub_attachment | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 1347 | 200 | OBJ_lb_routing_rule | no | not shown | `"limit": 200,` |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 4275 | 100 | legal_activity | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 148 | 50 | legal_template | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 464 | 50 | legal_template | no | not shown | `"limit": 50,` |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 4219 | 100 | legal_activity | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 545 | 100 | legal_template | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 203 | 100 | legal_template | no | not shown | `"limit": 100,` |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 330 | 100 | legal_template | no | not shown | `"limit": 100,` |
