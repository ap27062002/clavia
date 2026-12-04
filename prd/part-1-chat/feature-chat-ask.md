---
id: feat.chat-ask
kind: feature
title: Ask Clavia
part: part-1-chat
depth: full
status: draft
actors: [actor.lawyer, actor.clavia]
---

# Ask Clavia

## 1. Job
When I have a legal question and do not know which of our playbooks, templates or vaults holds the answer, I want to ask it in my own words and see what was read to answer it, so I can trust the answer enough to act on it or spot that I cannot.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-ask.scope.no-model | in | that there is nothing answering: a reply is one of eight written-out turns picked by the first regular expression that matches the lowercased message, and the ninth is a written fallback | this is the single most important fact about the surface, and the code says it in its own words. A reader who takes a reply for a model's answer will trust a sentence nobody wrote for their question | fe:clavia/chat/chatStore.ts "There is no model behind this" · fe:clavia/chat/planner.ts "PLANS.find((p) => p.match.test(q))?.turn ?? FALLBACK" |
| feat.chat-ask.scope.trace | in | the steps under a reply, each naming where it looked and how many results it found, and the citations that point back into them | the trace is what the surface offers instead of an answer you have to take on faith, and it is the reason to prefer this over a general chat | fe:clavia/chat/types.ts "export type SourceKey =" · fe:clavia/chat/types.ts "steps: TraceStep[]" |
| feat.chat-ask.scope.trace-is-written-out | in | that every step, count and citation in a trace is a literal in the same file as the reply it belongs to, so it describes nothing that was read | a count that looks measured and is typed is worse than no count, and chat-thread.ask.r.the-trace-is-written-into-the-code is where the book says so | fe:clavia/chat/planner.ts "PLANS.find((p) => p.match.test(q))?.turn ?? FALLBACK" |
| feat.chat-ask.scope.composer | in | the composer: what you type, the pills a menu adds in front of it, and sending with the button or with Enter. Since 2026-11-28 what this box becomes is feat.chat-composer, which replaces it (dec.2026-11-28.the-new-composer-replaces-the-old-one) | one place to say a thing, on the home screen and inside a conversation, from one component | fe:clavia/chat/Composer.tsx "const [pills, setPills] = useState<Pill[]>([])" |
| feat.chat-ask.scope.pills-are-only-words | in | that a pill is flattened into the message's own text and then thrown away, so nothing downstream knows an agent was picked. Two pills are the exceptions: a skill rides as its own chip whose id is sent with the message, so Clavia loads it (chat-thread.ask.r.a-picked-skill-is-loaded), and a Web search or Deep research tick also turns that tool on for the message, as the platform's own defaultTools (chat-thread.ask.r.pills-are-flattened-into-the-text, dec.2026-12-02.web-search-and-deep-research-reach-the-agent) | the menus read as routing and are decoration, except the skill library, which the agent actually reads, and the two tool ticks, which the agent runs | fe:clavia/chat/Composer.tsx "const [pills, setPills] = useState<Pill[]>([])" |
| feat.chat-ask.scope.suggestions | in | the follow-up suggestions under a reply, and that pressing one asks it | they are how a person who does not know the words gets to a second question | fe:clavia/chat/ThreadScreen.tsx "setSuggestUsed(true)" |
| feat.chat-ask.scope.two-at-once | out | that two replies can be running at once | out since 2026-11-29: engineering decided on Atlas LB-1148 that only the newest reply shows follow-ups and they go when the next message is sent, so no press under an older reply can start a second reply, and now nothing starts one while another runs. The guard that refuses a second typed message is in the composer alone, which is why this row was written the other way; the decided rule closes the way round it (chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs, dec.2026-11-29.a-suggestion-is-not-refused-while-a-reply-runs) | fe:clavia/chat/ThreadScreen.tsx "toast('Clavia is still answering — send that once it lands.')" · fe:clavia/chat/ThreadScreen.tsx "{m.suggest?.length && !suggestUsed ? (" |
| feat.chat-ask.scope.nothing-survives | in | that nothing of this is stored: close the tab and the question, the reply and the trace are gone | it is the first thing a person discovers and the last thing the screen admits; q.chat-is-not-stored is the one-way door under it | fe:clavia/chat/chatStore.ts "export const useChatStore = create<ChatStore>((set, get) => {" |
| feat.chat-ask.scope.cost | in | the price shown against a turn and the running total against a chat's budget | both are arithmetic over the length of a written-out sentence, against a rate table of two tiers, and which two is the trap: the cheaper tier is named sonnet, which is one of the six models a person really can pick, while opus is offered nowhere. Picking Sonnet changes nothing, which is q.chat-model-picker-does-nothing, and the cheaper tier is the default branch, taken unless the reply carded something or claimed more than four rows — so the commonest case prices at the tier whose name the person just chose, and confirms a belief that the choice took effect. Whether a money figure, a measure of use, or nothing at all is shown for a reply is now an open choice the developers hold, handed to them by the PM on 2026-10-29, so this book records what the figure is today and must not say what replaces it | fe:clavia/chat/cost.ts "sonnet: { in: 3, out: 15 }" · pm:answers.md "the model picker and the Apps menu both come out with it" · fe:clavia/chat/cost.ts "? TIER.opus : TIER.sonnet" · fe:clavia/chat/cost.ts "Under $2 is well inside the $5 a chat gets" |
| feat.chat-ask.scope.model-picker | out | the model picker beside the composer | out of scope since 2026-11-28: the PM replaced this box with feat.chat-composer and took the picker out with it (dec.2026-11-28.the-new-composer-replaces-the-old-one), which answered q.chat-model-picker-does-nothing by deleting the control rather than making it work. chat-thread.ask.r.the-model-choice-never-reaches-the-turn is kept for its history | pm:answers.md "the new composer replaces the old one and the model picker and the Apps menu both come out with it, which closes q.chat-model-picker-does-nothing" |
| feat.chat-ask.scope.apps | out | the Apps menu and its "connected" count | out of scope since 2026-11-28: the same ruling took the Apps menu out with the old composer (dec.2026-11-28.the-new-composer-replaces-the-old-one), so no tick claims anything about the workspace any more. chat-thread.ask.r.the-apps-menu-connects-nothing is kept for its history | pm:answers.md "the new composer replaces the old one and the model picker and the Apps menu both come out with it, which closes q.chat-model-picker-does-nothing" |
| feat.chat-ask.scope.reply-parts | in | the Chat PRD's reply, drawn in five parts, with a running, a failed and an empty reply (chat-turn.draw-a-reply) | it is how every agent reply looks, and nothing builds it yet | pm:request-2026-11-18-chat-prd.md "**Reply anatomy.** Every AI reply follows the same pattern:" |
| feat.chat-ask.scope.follow-ups | in | the Chat PRD's follow-ups under a reply, sent as the person's own message about their own output (chat-turn.press-a-suggestion) | today's suggestions ask the written-out planner, and the target sends them to the agent about the right output | pm:request-2026-11-18-chat-prd.md "Suggestions should carry their target document." |
| feat.chat-ask.scope.create-targets | out | the Projects ask box's Create a document, presentation, sheet, app and routine | out of scope: picking one adds a pill with a placeholder hint and nothing else, and these are surfaces this book does not contain in that box. In the box where Clavia's agent answers, the Add menu's Create section (Document, Presentation and Sheet — App came out on 2026-12-01, dec.2026-12-01.create-sends-its-type) came in under feat.chat-composer.scope.create-targets; this row stays out for the other boxes | fe:clavia/chat/Composer.tsx "const [pills, setPills] = useState<Pill[]>([])" |
| feat.chat-ask.scope.copilot | out | the other chat screen, the one at /assistant that does save a conversation | out of scope: the PM confirmed the master chat is the target. Neither screen was retired: the code names a decision that gave the other one Submit with AI and left this one every other chat, and feat.chat-flows.scope.which-surface-survives carries the split as its own row | fe:App.tsx "opens this route since LB-99" · fe:App.tsx "/chat stays for the other" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-ask.step.ask-from-home | type the question on the home screen and send it | screen.home-screen.send | chat-thread.start |
| feat.chat-ask.step.ask-again | ask the next question inside the conversation | screen.composer.send | chat-thread.ask |
| feat.chat-ask.step.read-the-trace | open the steps under the reply to see what was looked at | screen.trace.toggle | n/a: the trace opens and closes on the screen and writes nothing |
| feat.chat-ask.step.follow-a-suggestion | press one of the suggested follow-ups | screen.bot-turn.suggestion | chat-thread.ask |
| feat.chat-ask.step.press-a-follow-up | press a follow-up under an agent reply, the target | screen.bot-turn.follow-up | chat-turn.press-a-suggestion |
| feat.chat-ask.step.pick-a-model | choose which model should answer | screen.composer.model | n/a: the choice is held in the composer and never read again, which is q.chat-model-picker-does-nothing |
| feat.chat-ask.step.scope-to-apps | tick the apps the question should reach | screen.composer.apps | n/a: the tick is held in the composer and reaches nothing, which is q.chat-apps-toggles-connect-nothing |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.chat-ask.work.draw-a-reply | draw each agent reply in five parts as it runs, the target | actor.clavia | chat-turn.draw-a-reply |

Today nothing answers on its own. The pace a reply appears at is a display decision inside one turn, not a timer that starts anything, which is chat-thread.ask.r.the-pace-is-a-display-decision.

## 5. Targets
None: no target is written for part-1 this run. The page that holds them, part-0-front/goals-duties-cost.md, is not in the 2026-10-29 run, and no number on this surface is worth a target while nothing measured produces one.

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-29 run.

## 7. Questions about scope
Depth is settled: the PM chose full for all four Chat features on 2026-10-29, under q.chat-depth on [features.md](../part-0-front/features.md). This page was written at medium, so what full adds to it is still owed; the scope of that is in prd-work/notes/front-pages.md. No scope row of this page is open any more. Three of them — the cost figure, the model picker and the Apps menu — were settled on 2026-10-29 by the PM handing the choice to the developers rather than making it, so each row says what the control does today and says the choice is theirs. None of the three may be written as though its outcome were known.
