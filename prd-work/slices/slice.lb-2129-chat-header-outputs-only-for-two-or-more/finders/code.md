# Code finder: slice.lb-2129-chat-header-outputs-only-for-two-or-more

| file | line | what | change |
|---|---|---|---|
| app/src/clavia/chat/CaseChatHeader.tsx | ~18, ~141 | draws Outputs and files for any outputs given | draws it only when showsOutputs (two or more); the empty-list toast and the sonner import go, as no button shows for none |
| app/src/clavia/chat/CaseChatHeader.quickLink.dom.test.ts | end | renders the header | three cases: one item (Open only), two (both), none |

Callers of `outputs` (`git grep "outputs=" app/src`): the template chat only (the playbook chat stopped passing it in LB-2021).
