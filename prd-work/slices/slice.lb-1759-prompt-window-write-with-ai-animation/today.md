---
slice: slice.lb-1759-prompt-window-write-with-ai-animation
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1759-reader
made_at: 2026-12-01T15:20:00Z
status: draft
slice_kind: bug
---

# Today: the prompt window shows nothing while Write with AI works

The code was read on this branch, after the fix (origin/main c4c32bdb6bc).

## 1. The ask
> Prompt window: Write with AI shows the Improve Prompt animation while it works

(Atlas LB-1759, decided by Harshal Kotti on 2026-12-01 for engineering; the parent is LB-1681.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing.lb-1759 | rule-differs | chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | While the AI worked the prompt window's box showed only the word Rewriting: no sweep along the foot of the box, no shimmer on the prompt's words, and no wash when the written prompt landed |

Seeds given to find_touched.py: chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | part-1-chat/chat-thread/use-the-prompt-library.md | changes | seed: the rule the box is governed by; it gains the working-look sentence, as the decision of 2026-12-01 says | t.01, t.02, t.03, t.04, t.05 |
| chat-thread.use-the-prompt-library | part-1-chat/chat-thread/use-the-prompt-library.md | reads | the action of the seed rule | n/a: the AI rewrite reads and writes no prompt record; the fix is the box's own look |
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing of the seed rule | n/a: nothing about a conversation is read or changed by the box's look |
| chat-thread.use-the-prompt-library.t.who-can-use | part-1-chat/chat-thread/use-the-prompt-library.md | reads | screen text the seed rule names | n/a: the window's words are unchanged by this fix |
| chat-thread.use-the-prompt-library.x.save-as-prompt-opens-new-prompt | part-1-chat/chat-thread/use-the-prompt-library.md | reads | example the seed rule names | n/a: the example's steps and words are unchanged; it is not re-proved here |
| dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation | decisions/dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation.md | reads | the decision this change records, named by the rule | n/a: the decision is the record of the choice, not a row the code changes |
| q.chat-composer-who-has-access-rows | part-1-chat/feature-chat-composer.md | reads | the question the seed rule still names | n/a: the question is answered (name and email, no Can use label) and stays as it is |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/prompts/PromptEditor.tsx | n/a | n/a | yes | the prompt window: the box's textarea, its AI foot, and the classes the fix puts on them |
| fe:clavia/chat/composer-plus.css | n/a | n/a | yes | the one animation: the ink strip and its sweep, the shimmer, the one wash, and the reduced-motion switch; the fix shares them with the prompt window's box |
| fe:clavia/chat/prompts/prompts.css | n/a | n/a | yes | the prompt window's own dress; the box gains position: relative for the ink at its foot, and its old grey wash is gone |
| fe:clavia/chat/Composer.tsx | n/a | n/a | no | skipped: the chat box, where the animation was built (LB-1562); this fix reuses its rules and changes no line of it |
| fe:clavia/chat/chat-input.css | n/a | n/a | no | skipped: names the prototype's ink greys for the chat box's own dock; the prompt window carries its own tokens and needs none of them |
| fe:clavia/chat/prompts/PromptLibrary.tsx | n/a | n/a | no | skipped: the Prompts list that opens the window; the fix is inside the window |
| fe:clavia/chat/prompts/SaveAsPrompt.tsx | n/a | n/a | no | skipped: the Save as prompt button that opens New prompt; the fix is inside the window |
| fe:clavia/chat/prompts/SaveOffer.tsx | n/a | n/a | no | skipped: the save offer that opens New prompt; the fix is inside the window |
| fe:clavia/chat/prompts/sharing.ts | n/a | n/a | no | skipped: the window's words; none of them changes |
| fe:data/prompts.ts | n/a | n/a | no | skipped: the LB Prompt calls and useWriteWithAi; the fix reads its working flag and changes no call |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | no | skipped: names table legal_template; the prompt window reads and writes no template |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | no | skipped: names table legal_template; the prompt window reads and writes no template |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_template; the prompt window reads and writes no template |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_template; the prompt window reads and writes no template |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_template; the prompt window reads and writes no template |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: names table legal_template; the prompt window reads and writes no template |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_template; the prompt window reads and writes no template |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_template; the prompt window reads and writes no template |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: names table legal_template; the prompt window reads and writes no template |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: names table legal_template; the prompt window reads and writes no template |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_template; the prompt window reads and writes no template |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_template; the prompt window reads and writes no template |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_template; the prompt window reads and writes no template |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names table legal_template; the prompt window reads and writes no template |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_template; the prompt window reads and writes no template |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before this change the prompt window's box showed only the words Rewriting while the AI worked: its textarea carried one class, the grey wash after the words landed, and the foot drew no line. The foot is still the element that shows the wait. | chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | fe:clavia/chat/prompts/PromptEditor.tsx "<span className=\"prw-run\" role=\"status\">" | no |
| t.02 | While the AI works the box's words shimmer, with the chat box's own classes and no copy of them: the textarea takes is-improving, and is-landed once the written prompt lands. | chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | fe:clavia/chat/prompts/PromptEditor.tsx "className={flash ? 'is-landed' : ai.working && !reducedMotion() ? 'is-improving' : undefined}" | yes |
| t.03 | The prompt window draws the chat box's ink at the foot of its box while the AI works, and the ink fades in and out with the box's own corners. | chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | fe:clavia/chat/prompts/PromptEditor.tsx "className={`ask-ink${ai.working && !reducedMotion() ? ' on' : ''}`}" | yes |
| t.04 | The one animation is shared, not copied: the shimmer, the sweep and the one wash come from the chat box's own rules in composer-plus.css, at the prototype's timings. | chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | fe:clavia/chat/composer-plus.css ".prw-bd textarea.is-improving { animation: askShim 1.3s linear infinite; }" | yes |
| t.05 | Under reduced motion the box shows none of the three: no class is put on the textarea, no ink is switched on, and no wash runs. | chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | fe:clavia/chat/prompts/PromptEditor.tsx "matchMedia('(prefers-reduced-motion: reduce)')" | yes |
| t.06 | The box keeps the prototype's one wash timing as the chat box times it: the landing animation is 1.2s and the window clears the class after 1.3s. | chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | fe:clavia/chat/composer-plus.css "askWash 1.2s ease-out 1 both" | yes |

## 5. Hidden links

### Searched
| kind | how i searched | found |
|---|---|---|
| json | touched.json lists no JSON id path for this rule; the box's classes are not stored anywhere (grep app/src for is-improving, is-landed and ask-ink) | 0 |
| used-by | grep -rn "ask-ink" app/src: Composer.tsx and composer-plus.css only, and the prompt window's own span; nothing else reads the class | 0 |
| history | the rule writes no history row (chat-thread.use-the-prompt-library writes_history is empty); the AI rewrite calls LB Improve Prompt, which writes none | 0 |
| timer | the only timers are the one that clears the wash class and the CSS animations; nothing scheduled reads or changes a row | 0 |
| shared-code | composer-plus.css serves the chat box as well as the prompt window: the fix adds the prompt window's selectors to the same rules and changes no existing one | 0 |
| copy | grep app/src for prWash and is-flash: the prompt window's old wash is gone from the code; nothing else copied it | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the box's look writes no link and keeps no id inside stored data.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | chat-thread.use-the-prompt-library.r.the-prompt-window-turns-over-for-sharing | while Write with AI or Edit with AI works, the box shows the chat box's working look, and one wash when the written prompt lands | showed only the word Rewriting, with no sweep, no shimmer and no wash | wrong-fact |

d.01 is a code error: the book's sentence is the decision Harshal Kotti took for engineering on 2026-12-01 (dec.2026-12-01.write-with-ai-shows-the-improve-prompt-animation, recorded in this PR), and the code now follows it (t.02 to t.06).

## 7. Already true?
Answer: no
- t.01: the box drew nothing while the AI worked, so the rule's new sentence was not held by the code. The rest of the rule (the window's title, Name, share control, footer and Escape) already held.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the rule is decided, the change is one box's look, and it stores nothing, sends nothing and changes no permission.
