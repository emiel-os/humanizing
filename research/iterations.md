# Would I use the version that scored 100%?

Onesec PMM with fngood Labs · December 2026 · Pangram 4.1 unless we say otherwise

The product page about a dining table got 100%. It also left a question I wouldn’t want to have to answer in a demo. If I can see how much room I’ve got left, where do I click to get that in centimetres? The brief only promised a visual comparison.

That’s why the skill now checks what a reader might reasonably think your product can do. We revised the instructions, examples and editorial checks. We did not train or fine-tune a language model. We used Pangram for the scans listed here. The skill itself sends nothing to Pangram.

## Would you keep the first draft?

In our [English and Dutch follow-up](languages.md), the first recording guide scored 10% Human and the prototype edit scored 100%. The edit turned a possible comment into one the client had already left. In a blind read before the release, an AI reviewer chose the draft in all six English cases and three of the six Dutch cases. That review did not include the release.

After that review we tried all twelve briefs again with an instruction to keep good lines and check implied claims. [Read the four versions of each piece](languages.md) or [download the results](languages.csv).

## What we tried

| December | Question | What happened |
| --- | --- | --- |
| 5–8 | Could we start with real sentences? | In [16 early readings](../skills/humanize-writer/references/lift-and-trim-methodology.md), a rewritten founder interview got 0% Human and the tighter cut of the transcript got 100%. The set includes controls and related versions. |
| 5–8 | Would that work for a whole website? | On [six Dutch pages](launch-post-test-2026-12-15.md#the-website-that-grew-by-92), lifting paragraphs made the site 92% longer. Selecting sentences instead reduced the total word count by 27% relative to the original drafts. The edited pages averaged 96.2% Human. |
| 15 | Could the AI write something new? | Three models drafted the [same launch post](launch-post-test-2026-12-15.md#all-nine-readings). The originals scored 0%, 0% and 0% Human. The first edits got 100%, 43% and 68%. The second edits got 100% each. GPT 6.3 Astra edited all three. |
| 16 | Were the examples enough on their own? | For [eight briefs](../FIELD-NOTES.md), 0/8 drafts with the brief alone, 5/8 with examples and a short prompt, and 7/8 with examples and the skill got 100% Human. On the PDF post, the short prompt beat the skill, 74% to 0%. |
| 21 | How often would we keep the edit? | On [12 English and Dutch briefs](twelve-edits.md), nine edits and no originals got 100% Human. A separate AI reviewer saw the shuffled texts without scores. It would have published six edits and seven originals unchanged. The internal third set of edits on those same briefs got 7/12 at 100% and 2/12 unchanged. |
| 22 | Could we catch a misleading claim even when the words sound good? | On four deliberately flawed drafts, the edits removed or qualified all four planted claims. Two edits scored worse in Pangram. The texts were short. [Read the four pairs](four-edits.md). |
| 24 | Would the scores hold in Pangram 4.2? | No. We scanned the [12 drafts and 12 release edits](languages.md#what-changed-with-pangram-42) again. All 24 came back as 100% AI, including six edits that got 100% Human in 4.1. Of 24 newer edits made with v1.2.3, one got 100% Human and 21 got 0%. |
| 24 | Does it work for someone who just downloaded it? | We had Claude play [25 fictional people](dry-runs.md) in fresh chats. v1.2.3 often stayed out of the chat or asked too much. v1.2.4 fixes most of that. |
| 24 | What if the sentences really come from the writer? | On [77 jobs in seven languages](own-words.md), 74 edits made with v1.3.0 got 100% Human in Pangram 4.2. The skill had the writer’s own text on the subject next to the AI draft. On the 27 new jobs, v1.3.0 got 26 and v1.2.4 got 17. |
| 25 | Does it take the skill to get there? | No. Claude Opus 5.6 got 100% Human on [14 of 16 jobs](own-words.md#what-happens-without-the-skill) without the skill, and so did v1.3.0. AI checkers found a serious mistake in five of 27 texts without the skill and in none with it. |

The task, length, model and material changed between experiments. Some briefs cover similar topics. Adding the rows up would count retries as new evidence.

## How did an earlier Labs page score?

The excerpt from the earlier page begins with the headline area and ends after the research table and its closing paragraph. We left the installation tabs, buttons and FAQ out of every scan in this series. The 35 text blocks are in the same order. Pangram counts the words. Each wording was scanned once.

| Selection | Words | Human | AI |
| --- | ---: | ---: | ---: |
| Earlier draft | 493 | 35% | 65% |
| First revision | 595 | 71% | 29% |
| [22 December, version 1, selected](page-text.txt) | 606 | 87% | 13% |
| 22 December, version 2 | 636 | 69% | 31% |
| 22 December, version 3 | 626 | 72% | 28% |
| 22 December, version 4 | 634 | 69% | 31% |

We used feedback from previous scans while editing and selected the highest score among the four versions. Pangram also displayed a paraphrase or rewrite notice on versions 1 and 4. These are development results. They cannot predict what the skill will score on your next draft.

A previous, different page went through three scans of 838, 914 and 1,024 words. It scored 20%, 40% and 100% Human respectively. Those inputs included the app instructions and expanded FAQ. The 100% belonged to a page we subsequently rewrote. In Pangram 4.2 the same three texts scored 2%, 2% and 0% Human.

Pangram’s [4.1 model card](https://www.pangram.com/research/model-card/pangram-4-1) describes limits for instructions and tables. The scores reflect detector labels for the text submitted. They cannot establish who wrote it, whether the facts are right or whether a reader recognises your voice.

[Full test inputs and scores for 16 December](scores.csv) · [22 December scan log](december-22.csv) · [Get Humanize Writer](../README.md#installation)
