# Research behind this skill

Two research passes, 2026-10-18. Part 1 is learning research from the web. Part 2 is what other explainer skills and tools on GitHub do.

---

## Part 1. How to build one web page that teaches a hard system well

Goal: one interactive page (HTML, inline SVG, CSS and JS motion). It teaches a hard technical system from start to end. The reader is an adult. English is their second language (B2 level). They must understand it deeply and remember it.

How to read each finding:
- **Claim**: what the research says.
- **Strength**: how sure we can be.
  - Strong = several meta-analyses (studies that combine many studies).
  - Medium = one meta-analysis, or many lab studies.
  - Weak = expert practice, essays, a few studies.
- **Source**: the URL.
- **Rule**: what the page builder must do.

"d" or "g" is effect size. 0.2 is small. 0.5 is medium. 0.8 is large.

---

## Part 1. Learning science

### 1.1 Cut everything that does not teach (coherence)
- **Claim**: People learn more when extra material is left out. Mayer: 23 of 23 tests agree, median d = 0.86. "Seductive details" (fun but off-topic facts and pictures) hurt learning. Rey 2012: transfer drops by g = -0.65 to -0.83. Visual extras hurt most.
- **Strength**: Strong.
- **Source**: https://www.cambridge.org/core/books/abs/cambridge-handbook-of-multimedia-learning/principles-for-reducing-extraneous-processing-in-multimedia-learning-coherence-signaling-redundancy-spatial-contiguity-and-temporal-contiguity-principles/CD5B7AE1279A9AB81F8EEBB53DBEC86E ; https://eric.ed.gov/?id=EJ986386 ; https://link.springer.com/article/10.1007/s10648-020-09522-4
- **Rule**: Every picture, sentence and motion must teach a step of the system. No stock icons, no fun side stories, no background motion. If you can delete it and the reader still learns the same, delete it.

### 1.2 Put words next to the thing they describe (spatial and temporal contiguity)
- **Claim**: Labels placed on or beside the picture beat a legend or text far away. Ginns 2006: 50 studies, d = 0.85. Gain is bigger for complex material (d = 0.78) than simple (d = 0.28). Noetel 2022 (29 reviews, 1,189 studies) puts contiguity among the largest effects, g = 0.74.
- **Strength**: Strong.
- **Source**: https://www.researchgate.net/publication/248498142_Integrating_information_A_meta-analysis_of_the_spatial_contiguity_and_temporal_contiguity_effects ; https://journals.sagepub.com/doi/10.3102/00346543211052329
- **Rule**: Write labels inside the SVG, next to each part. Put the step text right beside its diagram, not above a long scroll. When a step text says "the request goes to the queue", the queue lights up at the same moment.

### 1.3 Point at what matters (signaling)
- **Claim**: Cues that show what is important help. Schneider 2018: 103 studies, retention g = 0.53, transfer g = 0.33. It also lowers mental effort. It helps beginners and experts alike.
- **Strength**: Strong (size is debated; Noetel found it smaller).
- **Source**: https://www.learntechlib.org/p/204443/
- **Rule**: Use one highlight color for "this is what to look at now". Dim the rest of the diagram. Use headings that say the point ("The queue holds work until a worker is free"), not topic names ("Queue").

### 1.4 Small steps the reader moves through (segmenting)
- **Claim**: Learner-paced chunks beat one long run. Mayer: 10 of 10 tests, d = 0.79. Rey 2019: 56 studies, retention d = 0.42, transfer d = 0.35. Mayer and Chandler 2001: letting people press "continue" helps.
- **Strength**: Strong.
- **Source**: https://link.springer.com/article/10.1007/s10648-018-9456-4 ; https://www.cambridge.org/core/books/abs/multimedia-learning/segmenting-principle/37240877DDA0362355ADB39936027982
- **Rule**: Break the system into steps. One step shows one change. The reader presses Next to move on. Never move on by a timer.

### 1.5 Teach the names first (pre-training)
- **Claim**: People learn more when they already know the names and roles of the main parts. 13 of 16 tests, d = 0.75.
- **Strength**: Strong.
- **Source**: https://www.cambridge.org/core/books/abs/cambridge-handbook-of-multimedia-learning/principles-for-managing-essential-processing-in-multimedia-learning-segmenting-pretraining-and-modality-principles/DD24C2F48B9B1277CE59F78276110258
- **Rule**: Before the full flow, show a "meet the parts" section. Each part gets a name, a one-line job, and its shape in the diagram. Then the flow only has to teach how the parts work together.

### 1.6 Second-language readers need the text (modality and redundancy, turned around)
- **Claim**: For native speakers, picture + speech beats picture + printed text. But second-language learners gain from printed text. Noetel 2022 found captions on second-language video among the largest effects of all.
- **Strength**: Strong for captions; Medium for the general case.
- **Source**: https://journals.sagepub.com/doi/10.3102/00346543211052329 ; https://edtechbooks.org/online_tl_strategies/rethinkingmultimediaprinciples
- **Rule**: Always give the words as text. If you add audio, show the same words too. Do not hide text to "reduce redundancy". For this reader, text is support, not noise.

### 1.7 Mental effort has a hard limit (cognitive load theory)
- **Claim**: Working memory holds only a few new items at once. Hard material has many parts that must be held together ("element interactivity"). Good design matters most for hard material.
- **Strength**: Strong (theory with decades of tests; some replication debate).
- **Source**: https://leadinglearner.me/wp-content/uploads/2019/02/sweller2019_article_cognitivearchitectureandinstru.pdf ; https://journals.sagepub.com/doi/10.1177/0963721420922183
- **Rule**: Add at most 1 or 2 new ideas per step. Reuse what the reader already knows. Reading in a second language already uses memory, so keep steps smaller than you would for native readers.

### 1.8 Worked examples first, then fade them out
- **Claim**: Beginners learn more from studied, worked-out examples than from solving problems. Fading (remove one step at a time) beats a sudden switch to problems (Renkl).
- **Strength**: Strong.
- **Source**: https://www.researchgate.net/publication/226748784_The_expertise_reversal_effect_and_worked_examples_in_tutored_problem_solving ; https://leadinglearner.me/wp-content/uploads/2019/02/sweller2019_article_cognitivearchitectureandinstru.pdf
- **Rule**: Trace one real case through the whole system first, every step shown. Then trace a second case where the reader fills in the last step. Then a third where they fill in more.

### 1.9 What helps beginners can slow experts (expertise reversal)
- **Claim**: Detailed help that beginners need becomes extra noise for people who already know the topic.
- **Strength**: Strong.
- **Source**: https://en.wikipedia.org/wiki/Expertise_reversal_effect ; https://link.springer.com/article/10.1007/s11251-009-9102-0
- **Rule**: Make help easy to skip. Put deep detail behind "Show more". Let the progress map jump to any step. Offer a short "check yourself" at the start so a reader who knows the basics can skip ahead.

### 1.10 Testing yourself beats reading again (retrieval practice)
- **Claim**: Recalling an answer makes memory stronger than re-reading. Roediger and Karpicke 2006: after one week, 61% vs 40%. Adesope 2017 (188 experiments): g = 0.51 vs re-study. Multiple-choice tests did well (g = 0.70). Feedback makes it stronger.
- **Strength**: Strong.
- **Source**: http://psychnet.wustl.edu/memory/wp-content/uploads/2018/04/Roediger-Karpicke-2006_PPS.pdf ; https://eric.ed.gov/?id=EJ1141817
- **Rule**: After each section, ask 1 to 3 quick questions. Multiple choice is fine. Give feedback right away that says why each answer is right or wrong.

### 1.11 Guess before you learn (pretesting, predict then reveal)
- **Claim**: Guessing an answer before being taught helps, even when the guess is wrong (Richland, Kornell, Kao 2009). Predicting data before seeing it improves recall and understanding (Kim, Reinecke, Hullman 2017, CHI best paper; the NYT "You Draw It" idea).
- **Strength**: Medium to Strong.
- **Source**: https://www.researchgate.net/publication/26809136_The_Pretesting_Effect_Do_Unsuccessful_Retrieval_Attempts_Enhance_Learning ; https://link.springer.com/article/10.1007/s10648-023-09814-5 ; https://www.semanticscholar.org/paper/Explaining-the-Gap:-Visualizing-One's-Predictions-Kim-Reinecke/eea27124377394792d42e4b3c573c5356eba01cd
- **Rule**: Before a key step, ask "What do you think happens next?" Let the reader pick. Then run the step and show the gap between their guess and the truth.

### 1.12 Ask "why?" (elaborative interrogation and self-explanation)
- **Claim**: Explaining why a fact is true helps memory. Dunlosky 2013 rated elaborative interrogation "moderate". Self-explanation prompts: Bisra 2018, 64 reports, g = 0.55. Prompts about the concept beat prompts about one's own planning.
- **Strength**: Medium to Strong.
- **Source**: https://www.whz.de/fileadmin/lehre/hochschuldidaktik/docs/dunloskiimprovingstudentlearning.pdf ; https://gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf
- **Rule**: At key steps, add a "Why?" prompt: "Why does the system wait here instead of sending now?" The reader thinks, then opens the answer.

### 1.13 Come back to ideas later (spacing inside one page)
- **Claim**: Spreading practice over time beats massing it. Cepeda 2006: 317 experiments. Growing gaps worked better than equal gaps.
- **Strength**: Strong for spacing across days. Weak for spacing inside one page (little direct study).
- **Source**: https://escholarship.org/uc/item/3rr6q10c
- **Rule**: Quiz an idea right after it is taught. Ask about it again 2 sections later. Ask once more in the final review, mixed with other ideas. Offer a short review sheet the reader can come back to tomorrow.

### 1.14 Concrete first, then diagram, then abstract (concreteness fading)
- **Claim**: Start with a real, concrete case. Move to a simpler picture. End with the general rule or symbol. This helps people link symbols to meaning and transfer it (Fyfe, McNeil, Son, Goldstone 2014).
- **Strength**: Medium (mostly math and science teaching).
- **Source**: https://link.springer.com/article/10.1007/s10648-014-9249-3
- **Rule**: For each big idea, use 3 layers. Layer 1: a named, real example ("Maria fills a form on Tuesday"). Layer 2: the same thing as boxes and arrows. Layer 3: the general rule in one sentence.

### 1.15 Give a map before the trip (advance organizers)
- **Claim**: A short overview before the lesson gives new ideas a place to attach. Luiten 1980, 135 studies: small but steady gain (learning d = 0.21, retention d = 0.26).
- **Strength**: Medium (small effect, many studies).
- **Source**: https://eric.ed.gov/?id=EJ233231
- **Rule**: Open with one simple picture of the whole system. Say in 3 sentences what it does. Keep that picture as the progress map for the rest of the page.

### 1.16 Analogies must map part to part
- **Claim**: A good analogy carries the links between parts, not just surface looks (Gentner's structure-mapping). Good analogies share many features that matter. Teachers should say where the analogy breaks (Glynn).
- **Strength**: Medium.
- **Source**: https://home.csulb.edu/~cwallis/382/readings/482/GenterMarkman.pdf ; https://link.springer.com/article/10.1023/A:1002987126719
- **Rule**: If you use an analogy, show a small two-column table: "post office" next to "message queue", one row per part. Add one row: "Where this breaks." Use one analogy for the whole page, not a new one each section.

### 1.17 Animation is not better by default
- **Claim**: Tversky 2002: when animation seemed to win, the animated version had more information or more interaction than the static one. Two tests: congruence (the picture's change matches the idea's change) and apprehension (people can see and follow it). Höffler and Leutner 2007 (26 studies) found a medium gain, d = 0.37. Gains grow when the animation shows the content (not decoration) and when it teaches a how-to.
- **Strength**: Strong.
- **Source**: https://dl.acm.org/doi/10.1006/ijhc.2002.1017 ; https://www.semanticscholar.org/paper/Animation:-can-it-facilitate-Tversky-Morrison/2786061c9d7e0e16621a66caf7fc305cf2c8f89a ; https://eric.ed.gov/?id=EJ780451
- **Rule**: Animate only things that really move or change in the system (data flowing, a state changing). Keep it slow and simple enough to follow. Show a still "before" and "after" frame too.

### 1.18 Animation works when the reader controls it
- **Claim**: Learners who can pause, replay and change speed learn faster and better. Schwan and Riempp 2004: they used the controls more as the task got harder. Lowe: people watching fast motion notice what moves most, not what matters most.
- **Strength**: Medium.
- **Source**: https://link.springer.com/article/10.1007/s10648-007-9045-4 ; https://link.springer.com/article/10.1007/s11251-009-9119-4 ; https://www.ascilite.org/conferences/sydney06/proceeding/pdf_papers/p140.pdf
- **Rule**: Every animation has Play, Pause, Back, Next and Replay. Each step is one short move. The most important change must also be the most visible motion.

---

## Part 2. Explorable explanations craft

### 2.1 Bret Victor: reading should be active
- **Claim**: "Explorable explanations" let the reader play with the system inside the text. "Reactive documents" let readers change an input and see the result.
- **Strength**: Weak (expert essay, very influential).
- **Source**: http://worrydream.com/ExplorableExplanations/
- **Rule**: Where a number or choice drives the system, let the reader change it in place and see the effect at once.

### 2.2 Bret Victor: move up and down the ladder of abstraction
- **Claim**: Start with one concrete case. Then control time (pause, step, rewind). Then control inputs. Then show all cases at once to see patterns. Then step back down to explain a pattern. "Stepping down is as important as stepping up."
- **Strength**: Weak (expert essay).
- **Source**: http://worrydream.com/LadderOfAbstraction/
- **Rule**: Each section climbs: one case, then step-through, then "try other inputs", then a summary view. After the summary, return to the one case to tie it down.

### 2.3 Nicky Case: question first, ground, climb, open end
- **Claim**: "Make them love your question." Start on the ground with something to touch. Climb step by step, using BUT and THEREFORE to link steps. Add surprises. End with a sandbox and the reader's own questions.
- **Strength**: Weak (expert practice, many famous pieces).
- **Source**: https://blog.ncase.me/how-i-make-an-explorable-explanation/
- **Rule**: Open with a puzzle the reader cares about. Link each step to the last with "but" or "so". End with a free play mode.

### 2.4 Amit Patel (Red Blob Games): let readers change inputs, see outputs
- **Claim**: His most common interaction: the reader changes the inputs, the page shows the outputs. He uses SVG with DOM tools. Small polish (feedback, styling) gives a lot for little work.
- **Strength**: Weak (expert practice).
- **Source**: https://www.redblobgames.com/making-of/line-drawing/ ; https://www.redblobgames.com/
- **Rule**: Use inline SVG for diagrams. Make inputs draggable or clickable. Give instant visual feedback on every change.

### 2.5 Bartosz Ciechanowski: let readers hold the parts
- **Claim**: His pieces let readers rotate, move and replay models forwards and backwards. It feels like holding the part in your hand.
- **Strength**: Weak (expert practice).
- **Source**: https://ciechanow.ski/ ; https://ciechanow.ski/gps/
- **Rule**: Put a small interactive figure at each idea, not one big one at the end. Each figure shows only the one idea of its paragraph.

### 2.6 Distill: explaining well is real work (research debt)
- **Claim**: Bad explanations pile up a cost for everyone who comes later. Good "distillation" is worth real effort.
- **Strength**: Weak (essay).
- **Source**: https://distill.pub/2017/research-debt/
- **Rule**: Budget real time for the explanation. Test it on a real reader and rewrite.

### 2.7 Hohman et al. 2020: what interactive articles can do, and the limits
- **Claim**: Five strengths: connect people to data, make systems playful, prompt reflection (predict first), let each reader go at their pace, cut load with "details on demand". Limits: many readers do not interact; evidence is mixed; hard to make accessible; costly to build.
- **Strength**: Medium (review of many fields).
- **Source**: https://distill.pub/2020/communicating-with-interactive-articles/
- **Rule**: Use "overview first, details on demand". The page must teach fully even if the reader never touches an interactive part.

### 2.8 Interaction has a cost
- **Claim**: NYT readers interact with only about 10-15% of graphics (Archie Tse). Every click is a cost to the reader (Matuschak).
- **Strength**: Medium (industry data, essays).
- **Source**: https://www.fastcompany.com/3069008/the-problem-with-interactive-graphics ; https://notes.andymatuschak.org/z179DabP631i5Mjf2DBMwoS
- **Rule**: Never hide the key fact behind a click. Interaction is for deeper play, not for the main message.

### 2.9 Maggie Appleton: the picture carries the argument
- **Claim**: "A good visual essay doesn't just decorate text; it serves as the primary load-bearing structure." Visual metaphors make unseen programming ideas real.
- **Strength**: Weak (expert practice).
- **Source**: https://maggieappleton.com/drawinginvisibles1 ; https://egghead.io/case-studies/maggie-appleton
- **Rule**: Draw one main picture of the system. Every later picture is that same picture, zoomed or with a part lit up.

### 2.10 Scrollytelling: good when done gently, bad when it takes control
- **Claim**: Bostock's 5 rules: prefer scrolling to clicking; allow quick, small, reversible scrolling; give instant feedback; avoid surprises; support the keyboard. One study found scrollytelling gave better experience and lower load but the same understanding as plain text. Another found slideshow layouts beat scroll layouts. Critics: unclear length, no jumping, mismatch between smooth scroll and discrete steps. Steppers (numbered Next buttons) are clearer.
- **Strength**: Medium.
- **Source**: https://bost.ocks.org/mike/scroll/ ; https://pudding.cool/process/responsive-scrollytelling/ ; https://eagereyes.org/blog/2016/the-scrollytelling-scourge ; https://dl.acm.org/doi/10.1145/3772318.3790704
- **Rule**: For step-by-step system flows, use a stepper (Next and Back buttons) beside a fixed diagram. Normal page scrolling stays normal. Show "Step 3 of 9".

---

## Part 3. Plain language for second-language readers

### 3.1 Short sentences, common words
- **Claim**: Plain language means the reader understands it the first time. Average sentence 15-20 words. Understanding drops when the average goes over 25. Plain language helps second-language readers.
- **Strength**: Medium (guidelines built on readability research).
- **Source**: https://wid.org/wp-content/uploads/2022/03/FederalPLGuidelines.pdf ; https://www.nngroup.com/articles/international-usability-details-differ/
- **Rule**: Keep sentences under 20 words. One idea per sentence. Active voice. Use common words; check against a list like the Oxford 3000.

### 3.2 One term, one meaning
- **Claim**: Federal guidelines: use the same term for the same thing every time. Do not give a common word a new meaning. Define needed technical terms on first use.
- **Strength**: Medium.
- **Source**: https://wid.org/wp-content/uploads/2022/03/FederalPLGuidelines.pdf
- **Rule**: Pick one word for each part ("queue", never also "buffer" or "line"). The label in the diagram, the glossary and the text must all match.

### 3.3 Glossary on hover or tap
- **Claim**: Digital glosses (word help shown on demand) give a medium gain in second-language reading comprehension and a large gain in word learning (Abraham 2008, 11 studies).
- **Strength**: Medium.
- **Source**: https://www.researchgate.net/publication/240511228_Computer-mediated_glosses_in_second_language_reading_comprehension_and_vocabulary_learning_A_meta-analysis
- **Rule**: Mark technical terms with a dotted underline. On hover, tap or keyboard focus, show a plain one-line meaning. It must work on touch screens and with a keyboard.

### 3.4 People scan
- **Claim**: Most web readers scan instead of reading word by word (NN/G).
- **Strength**: Medium.
- **Source**: https://media.nngroup.com/media/reports/free/Usability_Guidelines_for_Accessible_Web_Design.pdf
- **Rule**: Headings say the point. Put the key sentence first in each block. Use short lists.

---

## Part 4. Design patterns, built from the findings above

| Pattern | What it is | Built on |
|---|---|---|
| Story-led opening | A real person with a real problem goes through the system | 2.3, 1.14 |
| Progress map | The whole-system picture, small, fixed at the side or top. The current step is lit. Click to jump | 1.15, 1.9, 2.10 |
| Meet the parts | Name, one-line job and shape for each part, before the flow | 1.5 |
| Step-through diagram | Fixed diagram, text beside it, Next and Back buttons, one change per step | 1.2, 1.4, 1.18 |
| Predict then reveal | "What happens next?" pick an answer, then the step plays | 1.11 |
| Why? prompt | A question, the reader thinks, then opens the answer | 1.12 |
| Hover glossary | Dotted terms, plain meaning on hover, tap or focus | 3.3 |
| Quick check | 1-3 multiple-choice questions with feedback that says why | 1.10 |
| Spaced return | Old questions come back later, mixed with new ones | 1.13 |
| Recap card | 3-5 lines that sum up a section, with the small map | 1.10, 1.15 |
| One mental model | One main drawing, reused, zoomed and lit, never redrawn in a new style | 2.9, 1.3 |
| Cause-and-effect motion | A dot or token travels along an arrow; the box it reaches changes state | 1.17 |
| Reduced motion | With `prefers-reduced-motion: reduce`, swap motion for instant state changes or fades | WCAG below |

### Motion and accessibility rules
- **Claim**: WCAG 2.2.2 (Level A): motion that starts by itself and lasts over 5 seconds needs a pause, stop or hide control. WCAG 2.3.3 (AAA): motion from interaction must be able to be turned off unless essential. Motion can cause dizziness and nausea for people with inner-ear problems. `prefers-reduced-motion` tells the page the user's choice.
- **Strength**: Strong (standard).
- **Source**: https://dequeuniversity.com/resources/wcag2.1/2.3.3-animations-from-interactions ; https://bati-itao.github.io/learning/esdc-self-paced-web-accessibility-course/module9/animation-motion.html
- **Rule**: Respect `prefers-reduced-motion`. No autoplay over 5 seconds. Every motion has a pause.

---

## Part 5. Things to avoid

| Avoid | Why | Source |
|---|---|---|
| Decorative motion and pictures | Seductive details hurt transfer, worst when visual | 1.1, Rey 2012 |
| Wall of text | People scan; no segments; no signals | 1.4, 3.4 |
| Autoplay | Takes away pace control; breaks WCAG 2.2.2 | 1.18, WCAG |
| Scroll-jacking | Hurts control, discoverability, attention and task success (NN/G testing) | https://www.nngroup.com/articles/scrolljacking-101/ |
| Too many new ideas at once | Working memory limit; worse in a second language | 1.7 |
| Fast, busy animation | People follow what moves most, not what matters | 1.18 Lowe |
| Key facts only inside an interaction | Most readers do not interact | 2.7, 2.8 |
| Many analogies, or one that is never "broken" | Mixed mental models; false beliefs | 1.16 |
| Two words for one thing | Second-language readers think they are two things | 3.2 |
| Legend far from the diagram | Split attention | 1.2 |

---

## Checklist: 35 rules for building the page

**Structure**
1. Open with a short story: a real person, a real problem, a clear question.
2. Show one picture of the whole system and say what it does in 3 sentences.
3. Keep that picture as a progress map. Light the current step. Let readers click to jump.
4. Add a "meet the parts" section: name, one-line job, and shape for each part.
5. Trace one real case through every step before showing any general rule.
6. For each big idea, go concrete, then diagram, then one-sentence rule.
7. After each idea, step back down to the real case once.
8. End with a free play mode and a one-page recap.

**Steps and diagrams**
9. Use a stepper: fixed diagram, text beside it, Next and Back buttons, "Step 3 of 9".
10. Each step shows one change and adds at most 1-2 new ideas.
11. Never move on by timer. The reader presses Next.
12. Put labels inside the SVG next to each part. No far-away legends.
13. When text names a part, light that part at the same moment.
14. Use one highlight color for "look here now". Dim the rest.
15. Draw one main picture. Every later figure reuses it, zoomed or lit.

**Motion**
16. Animate only things that really move or change in the system.
17. Show cause and effect: a token moves along an arrow, then the target box changes.
18. Every animation has Play, Pause, Replay, Back and Next.
19. Keep motion slow and short. The most important change is the most visible.
20. Show a still "before" and "after" for each animated step.
21. Respect `prefers-reduced-motion`: swap motion for instant changes or soft fades.
22. No autoplay. No motion over 5 seconds without a pause button.
23. Never change how the page scrolls.

**Thinking and memory**
24. Before key steps, ask "What happens next?" and let the reader guess first.
25. Add "Why?" prompts at key steps, with a hidden answer to open.
26. End each section with 1-3 multiple-choice questions.
27. Feedback says why each answer is right or wrong, not only "correct".
28. Bring back 1-2 old questions in later sections, mixed with new ones.
29. In a second worked case, let the reader fill in the last step. In a third, more steps.
30. End each section with a recap card of 3-5 lines.

**Words**
31. Sentences under 20 words. One idea each. Active voice. Common words.
32. One term for each thing. Same word in the diagram, text and glossary.
33. Dotted underline on technical terms. Plain meaning on hover, tap and keyboard focus.
34. Headings state the point, not just the topic. Key sentence first.
35. Keep all words as text, even if you add audio.

**Cut and check**
36. Delete any picture, motion or sentence that does not teach a step.
37. The page must teach fully even if the reader never touches an interactive part.
38. Put deep detail behind "Show more" so readers who already know can skip it.
39. One analogy at most, with a part-to-part table and a "where it breaks" row.
40. Test with one real B2 reader. Watch where they stop or guess wrong. Rewrite those steps.

---

## Part 2. GitHub research: skills and tools for a single-file interactive learning page

Goal: what helps an AI skill make one HTML page that teaches a complex system with text, inline SVG diagrams, and motion.

Date checked: 2026-10-18. Stars are from the GitHub API on that day.

---

## 1. Agent skills that make explainers, courses, or walkthroughs

### nicobailon/visual-explainer — 10,506 stars, MIT
https://github.com/nicobailon/visual-explainer (skill at `plugins/visual-explainer/SKILL.md`)

What it does: an agent skill that writes one HTML page (or slides, or an MP4) for a system, a diff, a plan, or a concept. The page is built from figures. Text is a caption.

Ideas worth copying:
- **Rules for figures.** "One claim per figure", with a `<figcaption>` that states the claim in one sentence. "Draw the mechanism, not the name": draw the request path through the cache, not a box called "cache". Every arrow gets a verb (`writes`, `polls 30s`).
- **The first screen is the answer.** The main idea as a picture plus one sentence. No hero for decoration.
- **A page shape for each kind of page.** For a concept: question → simple picture → mechanism (step-through) → edge cases → what to remember.
- **A table from content type to figure type.** Flow or state → hand-drawn SVG with steps. Cases → small multiples (the same mini diagram once per case). Numbers → a dimension line, bars, or a waffle. A setting to feel → a live figure with a slider.
- **Plan the SVG on a grid.** Sketch it in ASCII first, then turn columns and rows into x/y numbers. Boxes 40+ units apart. Right-angle edges (`M x y H x V y`). SVG text does not wrap, so about 18 characters per line.
- **Shape says what a thing is.** Rect = service, cylinder = data store, rect with 3 dividers = queue, dashed = optional. Solid edge = sync call, dashed = async, thick accent = the path this figure is about.
- **Stepper contract.** Parts carry `data-s="N"` and appear at step N. Paths with `pathLength="1"` draw in. It opens on the last step (the full picture). Play replays from step 1. Never autoplay. Something visibly changes at every step.
- **Replay a state machine one event per step.** The caption says what happened and why, and cites the line of code: `miss → fetch, because the TTL expired (cache.ts:48)`. Never invent the "because".
- **Tokens move on paths** with CSS `offset-path`, not a library.
- **Linked highlighting.** A word in the text, a node, and an edge share `data-ref`. Hovering one lights all. 2 to 4 per figure, not every noun.
- **Words:** "about 80% of the way to ASD-STE100": answer first, headings state the takeaway ("Cache hits skip Postgres"), one idea per sentence, under 20 words.
- **A check script, not the agent's word.** `kit/render.mjs` opens the page in a headless browser at several widths. It fails on console errors, an SVG with no `aria-label`, labels that touch lines, headings too close to the next block. It prints a sheet of screenshots that the agent looks at once. Then the agent makes small edits, never a full rewrite.
- **An eval folder.** `eval/judge.md` is a blind pairwise judge: two pages from the same prompt, scored 1 to 5 on "pictures over words", "look", "correctness", "specific to the topic". It must open the page (1280 px and 390 px, light and dark) and step through every stepper. It must never read the source.
- **A "never" list** for the look: Inter/Roboto as the only font, violet accents, neon, glass, gradient text, emoji markers, everything centred.

### zarazhangrui/codebase-to-course — 5,693 stars
https://github.com/zarazhangrui/codebase-to-course

What it does: turns a codebase into an interactive HTML course for people who cannot code. Scroll-based modules, animated data flow, quizzes, code shown next to plain English.

Ideas worth copying:
- **Start from what the learner already did.** Module 1 traces one user action: "You know that button you click? Here's what happens after." Then zoom in, layer by layer.
- **A menu of modules, not a checklist.** 4 to 6 modules: what it does → meet the actors → how they talk → the outside world → the clever tricks → when things break → the big picture. Pick what fits.
- **Fixed parts in every module.** 3 to 6 screens, at least one code↔English block, at least one interactive element, one or two "aha" boxes, one quiz at the end.
- **Hard text limits.** Max 2 to 3 sentences per text block. Every screen at least 50% visual. A list of 3+ items becomes cards. A sequence becomes step cards or a flow diagram.
- **Code is copied exactly.** Never trim or "clean up" real code. Pick short real snippets (5 to 10 lines) instead. The learner can open the file and find the same lines.
- **Quizzes test use, not memory.** Best: "what would you do?" for a new case. Then: debugging ("where would you look first?"), design choices, tracing. Never "what does API stand for".
- **Glossary tooltips on every term, first use per module.** The tooltip uses `position: fixed` and is added to `document.body`, so `overflow: hidden` boxes do not cut it off. They call this "the #1 bug in every build".
- **Never regenerate CSS and JS.** `styles.css` (35 KB) and `main.js` (20 KB) are copied as they are. The agent writes only the content sections. `build.sh` joins them into `index.html`.
- **Wire interaction with `data-*` attributes.** A flow animation is `<div class="flow-animation" data-steps='[{"highlight":"flow-actor-1","label":"...","packet":true,"from":"actor-1","to":"actor-2"}]'>`. The shared JS reads it. Warning in their notes: an apostrophe in a label breaks the JSON.
- **Briefs for parallel writing.** For a big codebase, the main agent writes one brief per module (hook, metaphor, the exact code snippets with file and line, which elements to build, what the modules before and after cover). Sub-agents write modules from the brief only. They never read the codebase.
- **A gotchas file** of real failures, checked before "done": too few tooltips, walls of text, the same metaphor twice, edited code, memory quizzes, `scroll-snap: mandatory` trapping the reader (use `proximity`).

### duolahypercho/explain-ladder — 3 stars
https://github.com/duolahypercho/explain-ladder (skill at `explain-ladder/SKILL.md`)

What it does: explains any topic at one of four levels (clear text, diagram, interactive page, narrated video), after Karpathy's post on output formats.

Ideas worth copying:
- **Write the 4 to 8 key ideas first, in order, before any visual.** Each key idea = one sentence + one concrete example or number. "A diagram of a weak explanation is still weak."
- **Pick one diagram type from the shape of the ideas:** flow, cycle, hierarchy, comparison, or map. Max 9 boxes. Every arrow gets a verb. Add "how to read this" in 1 to 3 sentences.
- **Interactive page shape:** hero (topic + one-line summary) → one section per key idea, each with one interactive element (slider, step button, hover reveal, small chart, animated diagram) → recap list. "If an element only decorates, cut it."
- **Video level:** write the script first, then make each visual appear when its words are spoken (`cue(id, "phrase")`), then render stills as a contact sheet and fix overlaps before the full render.

### Royal-lobster/code-explainer — 100 stars, MIT
https://github.com/Royal-lobster/code-explainer

What it does: walks a person through a feature in VS Code, one code segment at a time, with highlights and optional voice.

Ideas worth copying:
- **Steps in order:** scout (map files and the call chain, no writing) → plan (a list of segments) → write segments in parallel → join → walk through.
- **Tag each segment by weight:** `[core]` = explain fully, `[wiring]` = go fast, `[supporting]` = brief. Skip loops, imports, and null checks. Always say the *why* before the *how*.
- **Segment size limits:** max 40 lines for a deep dive, 6 to 12 highlights of 1 to 4 lines each.
- **Each segment opens with one line that links it to the one before.**

### Axect/skills (concept-explainer) — 3 stars, MIT
https://github.com/Axect/skills/tree/main/concept-explainer

What it does: rigorous Markdown teaching notes for math, physics, ML.

Ideas worth copying:
- **"Define before use" and "no forward references".** A term cannot appear before the section that explains it.
- **List assumptions in one box at the top.** Say when one is dropped later.
- **Ban hedge words:** "obviously", "clearly", "trivially". If a step is one line, write the line.
- **Every caption says what to look at,** not only what the figure contains.
- **Pick the right tool for the picture:** box-and-arrow diagrams and data plots are made by different tools. Never one for the other.

### The-Pocket/PocketFlow-Tutorial-Codebase-Knowledge — 12,708 stars, MIT
https://github.com/The-Pocket/PocketFlow-Tutorial-Codebase-Knowledge (prompts in `nodes.py`)

What it does: turns a repo into a beginner tutorial, one chapter per main idea.

Ideas worth copying:
- **Five fixed steps:** find the main ideas (5 to 10) → find how they link (each link has a label) → order the chapters → write each chapter → join.
- **Chapter order rule:** "first the most important or user-facing ideas and entry points, then lower-level details."
- **Each chapter gets a summary of the chapters before it,** so it does not repeat them and can link back.
- **Chapter shape:** a link back to the last chapter → the problem this solves, through one use case → split into small ideas → how to use it, with input and output → what happens inside, first as a sequence diagram (max 5 actors) → then the code → a summary and a link to the next chapter.
- **Code blocks under 10 lines,** each followed by a plain explanation. (Note: it simplifies code. codebase-to-course says never do that. We should copy the "real code only" rule.)

### anthropics/skills (web-artifacts-builder, frontend-design) — 181,919 stars
https://github.com/anthropics/skills

What it does: official skills. `web-artifacts-builder` builds a React + Tailwind + shadcn app and bundles it into one HTML file with Parcel.

Idea worth copying:
- **The "no AI look" rule** shows up here too: avoid many centred layouts, purple gradients, the same rounded corners everywhere, and Inter.
- Not worth copying: the React build step. It is heavy for a learning page and adds a bundle step our page does not need.

### modem-dev/sideshow — 625 stars, MIT
https://github.com/modem-dev/sideshow

What it does: a local viewer where an agent publishes diagrams, diffs, and HTML explainers while it works. The user comments under each one.

Idea worth copying:
- **Send only content, not the design system, each time.** A shared shell supplies the chrome. Same idea as codebase-to-course's copied CSS/JS. It saves tokens and keeps the look the same.

---

## 2. Explorable explanation frameworks and examples

### Bret Victor, "Explorable Explanations" (essay, 2011)
https://worrydream.com/ExplorableExplanations/

The three ideas everything else builds on:
- **Reactive document:** the reader changes an assumption in the text (a number) and every number that depends on it updates.
- **Explorable example:** a small working model the reader can play with, shown in more than one view at once.
- **Contextual information:** look something up without leaving your place (our glossary tooltip).

### blob42/awesome-explorables — 1,055 stars, CC0
https://github.com/blob42/awesome-explorables

A list by subject (math, algorithms, ML, systems). Most useful entries for us: Setosa "Explained Visually", Seeing Theory, Primer on Bézier Curves, Nicky Case's work, Red Blob Games.

Idea worth copying: a single page per idea, with the figure always next to the text that talks about it.

### Nicky Case — ncase/trust (6,311 stars), ncase/loopy (1,752), ncase/polygons (1,360), all CC0
https://github.com/ncase/trust · https://blog.ncase.me/explorable-explanations-4-more-design-patterns/

Ideas worth copying:
- **"Place your bets":** ask the reader to guess before you show the answer. The guess makes the answer stick.
- **"Puzzle it out":** a small task the reader must solve before going on.
- **"Sandbox" last:** guided steps first, then a free-play model at the end.
- **"Role play":** put the reader in a choice with no clear right answer.
- In *The Evolution of Trust*, each new rule is added one at a time, and the reader plays it before the next is added.

### Red Blob Games (Amit Patel) — site, no main GitHub repo
https://www.redblobgames.com/making-of/line-drawing/ · https://www.redblobgames.com/making-of/little-things/

Ideas worth copying:
- **Order of work:** diagram first → make the real algorithm work → let the reader change the *inputs* and see the *outputs* → break it into steps → split into layers → polish.
- **Keep the logic and the drawing apart.** One function computes, one function draws.
- **Use the same colours in text, code, and diagram.** Put a tiny inline SVG swatch in the sentence (`<svg width="3em" height="1em">`) as the legend.
- **Draggable handles and "scrubbable" numbers** (drag a number in the text to change it).
- **Larger invisible hit areas** than the visible shape. Remember where the drag started so the shape does not jump.
- **Show variants side by side** instead of making the reader toggle.
- **No build step,** so the page still works in 10 years. **It must still make sense with JavaScript off.**

### Bartosz Ciechanowski — https://ciechanow.ski/ (no public source)

Pattern: a paragraph, then a figure, then a paragraph. Each figure adds one new idea to the last one. Controls are a time slider, a few parameter sliders, direct dragging, and a "reset view" button. Colours keep one meaning for the whole article (one colour for measurements, one for each body).

Idea worth copying: **each figure is the previous figure plus one thing.** The reader never meets two new ideas at once.

### idyll-lang/idyll — 2,043 stars, MIT
https://github.com/idyll-lang/idyll

A Markdown-like language for interactive essays, with variables shared between text and figures. Last push: 2023-02. Mostly not maintained.

Idea worth copying: **one set of named variables drives the text and the figures together** (Victor's reactive document). Do not use the tool itself: it needs a build step and is not active.

### distillpub/template — 1,005 stars, Apache-2.0
https://github.com/distillpub/template

The Distill journal's page template. Last push: 2022-12.

Ideas worth copying:
- **Layout classes for figure width:** body width, page width, full screen, and a side margin for notes. Wide figures break out of the text column.
- **Footnotes and notes in the margin** instead of in the main text.
- **A fixed appendix** at the end (sources, how it was made).

### russellsamora/scrollama — 6,000 stars, MIT, v3.2.0
https://github.com/russellsamora/scrollama · https://pudding.cool/process/how-to-implement-scrollytelling/

Scroll-triggered steps with `IntersectionObserver`.

Ideas worth copying:
- **Sticky graphic pattern:** the figure stays fixed with CSS `position: sticky`, the text steps scroll past, and each step that crosses 50% of the screen sets the figure's state.
- **Never scroll-jack** (never change how the scroll itself moves).
- **On phones use a pixel offset,** not a percent, so steps do not jump.

### Other strong examples
- **poloclub/transformer-explainer** (9,002 stars, MIT) and **poloclub/cnn-explainer** (9,082, MIT): an overview of the whole model; click any part to zoom into it, with the overview still visible. Idea: **overview plus detail, on one screen.**
- **aws-samples/aws-mlu-explain** (944 stars): ML scrollytelling articles. Idea: one running example dataset through the whole article.
- **joshwcomeau/waveforms** (1,481 stars, MIT): starts with one wave, then adds one control at a time. Idea: **add controls only when the text needs them.**

---

## 3. Light libraries from cdn.jsdelivr.net/npm or cdnjs

Sizes measured on 2026-10-18 by downloading from jsDelivr and running gzip -9.

| Library | Version | Raw | Gzip | License | Use for | Verdict |
|---|---|---|---|---|---|---|
| scrollama | 3.2.0 | 4.8 KB | 2.1 KB | MIT | scroll steps | fine, but 20 lines of `IntersectionObserver` do the same |
| gsap core | 3.15.0 | 73 KB | 28 KB | GSAP "Standard no-charge" (not open source) | timelines | strong, but see license note |
| gsap ScrollTrigger | 3.15.0 | 45 KB | 18 KB | same | scroll-linked | — |
| gsap MotionPath | 3.15.0 | 22 KB | 9.7 KB | same | dot along a path | CSS `offset-path` does this free |
| motion (full UMD) | 14.3.0 | 154 KB | 52 KB | MIT | animate, scroll, spring | big as UMD; small parts via ESM |
| anime.js | 4.5.0 | 118 KB | 41 KB | MIT | timelines | fine, no reason over CSS |
| mermaid | 11.17.2 | 3.6 MB | 976 KB | MIT | text → diagram | too big, little control over layout |
| d3 (full) | 7.9.0 | 280 KB | 92 KB | ISC | data-driven SVG | only for real data charts |
| rough.js | 4.6.6 | 28 KB | 8.9 KB | MIT | hand-drawn look | optional, nice for a sketch look |
| rough-notation | 0.5.1 | 11 KB | 4.0 KB | MIT | animated hand-drawn underline/circle on text | good small extra |
| dagre | 1.1.8 | 97 KB | 29 KB | MIT | auto-layout graphs | only if over ~12 nodes |
| elkjs | 0.9.3 | 1.6 MB | 467 KB | EPL-2.0 | auto-layout | too big |
| KaTeX | 0.16.47 | 273 KB | 76 KB | MIT | math | only when there is math |
| Prism | 1.30.0 | 20 KB | 7.4 KB | MIT | code colouring | good, small |
| highlight.js | 11.12.0 | 129 KB | 43 KB | BSD-3 | code colouring | bigger than Prism |
| Chart.js | 4.5.1 | 209 KB | 71 KB | MIT | charts | only for many series |
| petite-vue | 0.4.1 | 17 KB | 7.1 KB | MIT | small reactive state | nice for "reactive document" |
| Alpine.js | 3.17.4 | 56 KB | 20 KB | MIT | small reactive state | bigger than petite-vue |

**GSAP license note.** Since April 2025 Webflow made all of GSAP free, all plugins too, for commercial use. But it is not an open-source license. It bans use "in tools that allow users to build visual animations without code" that compete with Webflow. A skill that *generates* animated pages is close to that line. Safer to avoid GSAP. Source: https://gsap.com/standard-license

**Mermaid note.** visual-explainer uses Mermaid only when the user asks or gives Mermaid source. It turns Mermaid into plain SVG at build time, not in the browser. We should do the same or skip it. At 976 KB gzip it is 30 times bigger than everything else we need.

### Is pure CSS + inline SVG + small vanilla JS enough?

Yes, for this kind of page. Both big skills above (10,506 and 5,693 stars) ship no animation library. What each need costs:

- **Step-through figure:** `data-step` on SVG parts + a CSS class per step + about 30 lines of JS for Next, Back, Play, and a range slider.
- **Line drawing in:** `pathLength="1"` + `stroke-dasharray: 1` + a transition on `stroke-dashoffset`. No library.
- **Dot moving along an edge:** CSS `offset-path: path('M…')` + `offset-distance` from 0% to 100%. Supported in all main browsers. No library.
- **Scroll-triggered steps:** `IntersectionObserver` (in every browser) + `position: sticky`. About 20 lines. This is all scrollama does.
- **Scroll-linked motion with no JS:** CSS `animation-timeline: view()`. Works in Chrome, Edge, and Safari 26. Not on by default in Firefox yet, so use it only as an extra, never for meaning.
- **Linked highlight:** `data-ref` + one `mouseover` handler on the document.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` shows the last step and stops loops.
- **Glossary tooltip:** about 40 lines, `position: fixed`, added to `body`.

---

## 4. Code tour and onboarding generators

### microsoft/codetour — 4,593 stars, MIT
https://github.com/microsoft/codetour

A VS Code extension. A tour is a JSON file of steps. Each step points at a folder, a file and line, or a selected range, and has a Markdown description.

Ideas worth copying:
- **Content steps** (no file) for intros and links between parts, mixed with steps that point at real code.
- **Tours in a series:** title with a number (`1 - …`, `2 - …`) or set `nextTour`. The last step of one tour shows "Next tour".
- **One primary tour** for newcomers. The rest are optional.
- **A `when` rule** to show a tour only to some readers (for us: a "go deeper" section only for engineers).
- **Steps pinned to a git ref,** so the tour still points at the right lines after the code changes.

### AsyncFuncAI/deepwiki-open — 18,222 stars
https://github.com/AsyncFuncAI/deepwiki-open

Makes a wiki for a repo, with Mermaid diagrams, and a chat on top. Idea: a table of contents first, then one page per part. Less useful for teaching: it is reference docs, not a path to learn.

### The-Pocket tutorial (see section 1) is the best example of learning order: user-facing first, then the parts under it.

---

## What our skill should copy

1. **Write the key ideas first, before any HTML.** 4 to 8 ideas in order, each one sentence + one real example from the system (explain-ladder).
2. **Order them outside-in.** Start from one thing the reader already does on the screen and trace it down (codebase-to-course, PocketFlow, Red Blob).
3. **Each idea adds exactly one new thing** to the figure before it. Never two new ideas at once (Ciechanowski, Nicky Case, waveforms).
4. **No term before its section.** Define before use. A glossary tooltip on first use per section (concept-explainer, codebase-to-course).
5. **The first screen is the answer:** one picture of the whole system + one sentence (visual-explainer).
6. **One claim per figure.** The caption states it in one sentence and says what to look at (visual-explainer, concept-explainer).
7. **Draw the mechanism, not a labelled box.** Every arrow has a verb. Shape tells the kind of thing (visual-explainer).
8. **Plan SVG on a grid.** ASCII sketch → x/y numbers, 40+ units between boxes, right-angle edges, max 9 to 12 boxes per figure, about 18 characters per label line (visual-explainer, explain-ladder).
9. **Step-through figures, never autoplay.** Open on the full picture; Play replays from step 1; something changes at every step; each step caption says what happened *and why*, with the real file and line (visual-explainer).
10. **Use the same colour for one thing everywhere:** text, code, diagram. Put a tiny colour swatch in the sentence as the legend (Red Blob).
11. **Show cases side by side** (small multiples), not behind a toggle (visual-explainer, Red Blob).
12. **Make the reader guess before showing** at least once per page ("place your bets") (Nicky Case).
13. **Quizzes ask "what would you do" for a new case,** never definitions. Kind feedback that teaches (codebase-to-course).
14. **Real code only.** Pick short real snippets of 5 to 10 lines. Never edit them (codebase-to-course).
15. **Hard text limits:** 2 to 3 sentences per block, at least half of each screen visual, plain words, one idea per sentence (codebase-to-course, visual-explainer's ASD-STE100 rule).
16. **Copy a fixed CSS + JS shell; the agent writes only content.** Interaction is wired with `data-*` attributes. The agent never rewrites the shell (codebase-to-course, sideshow).
17. **For big systems, write a brief per section,** with the exact snippets, then let sub-agents write sections from the brief alone (codebase-to-course).
18. **A script decides "done", not the agent.** Open the page headless at 390 px and 1280 px, light and dark. Fail on console errors, sideways scroll, SVG with no `aria-label`, labels crossing lines, every stepper step reachable. Then the agent looks once at a screenshot sheet and makes small edits (visual-explainer).
19. **A blind judge eval.** Two versions, same prompt, scored on pictures-over-words, look, correctness, and specific-to-topic; the judge must use the page, not read the source (visual-explainer `eval/judge.md`).
20. **Works with JS off and with reduced motion:** the static page shows the final step of every figure (Red Blob, visual-explainer).

---

## Library pick

**Pick: no animation or diagram library. Inline SVG + CSS + about 150 lines of our own vanilla JS, in a fixed shell the agent copies.**

Why:
- Both top skills (10,506 and 5,693 stars) work this way. They use zero animation libraries.
- Every motion we need has a built-in browser way: `stroke-dashoffset` to draw lines, `offset-path` to move dots, `IntersectionObserver` + `position: sticky` for scroll steps, CSS classes for steps.
- Hand-placed SVG gives exact layout. Mermaid (976 KB gzip) and ELK (467 KB) give little control and are 30 to 100 times bigger.
- Nothing to load means the page works offline and in 10 years (Red Blob's rule).

Allowed extras, from jsDelivr, only when the page needs them:
- **Prism** (7.4 KB gzip, MIT) for code colouring.
- **rough-notation** (4.0 KB gzip, MIT) for a hand-drawn underline or circle that draws in on a key word.
- **rough.js** (8.9 KB gzip, MIT) only if we want a sketch look for the whole diagram style.
- **petite-vue** (7.1 KB gzip, MIT) only for a "reactive document" with a slider that updates several numbers in the text.
- **KaTeX** (76 KB gzip) only when there is math. **d3** (92 KB gzip) only for a real data chart.

Avoid:
- **GSAP:** free, but not open source, and its license bans use in no-code animation-building tools that compete with Webflow. A page-generating skill is too close to that line.
- **Mermaid in the browser:** too big. If a user gives Mermaid source, turn it into SVG at build time.
- **Idyll and the Distill template:** not maintained since 2022-2023, and both need a build step. Copy their ideas, not their code.
- **React + bundler** (anthropics web-artifacts-builder): a build step we do not need for a learning page.
