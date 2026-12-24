# How did the release compare with the prototype?

Onesec PMM with fngood Labs · December 2026

**Update, 24 December 2026.** Pangram released version 4.2 a day after we published these scores. In 4.2 all 12 drafts and all 12 release edits below come back as 100% AI. [See what changed](#what-changed-with-pangram-42) and [how v1.3.0 does in 4.2](own-words.md). The other scores on this page come from Pangram 4.1.

**In 4.1, the release scored lower than the prototype on six texts, the same on four and higher on two.** Against the earlier skill it scored lower on five, tied on five and scored higher on two. Compared with the original AI draft, it scored higher on ten texts. The other two stayed at 0%.

GPT 6.3 Astra wrote 12 drafts from fictional product briefs. We gave the model the same original drafts to edit with three versions of Humanize Writer. Every edit started from the draft, with the same writer’s approved examples in the target language. Each column shows a separate attempt.

## The 48 texts

The percentages show the share of each text Pangram 4.1 labelled human. AI wrote every version. Open a row for the brief, the original and the release edit, followed by both earlier edits.

| Text · language | AI draft | Earlier skill | Prototype | Humanize Writer v1.2.1 |
| --- | ---: | ---: | ---: | ---: |
| [Bookshop support reply · EN](writing-en01.md) | 0% | 0% | 100% | 0% |
| [Onboarding LinkedIn post · EN](writing-en02.md) | 0% | 100% | 76% | 68% |
| [Recording help article · EN](writing-en03.md) | 10% | 33% | 100% | 100% |
| [Floor plan product page · EN](writing-en04.md) | 11% | 100% | 99% | 100% |
| [Repair café email · EN](writing-en05.md) | 0% | 30% | 100% | 29% |
| [Chapter release note · EN](writing-en06.md) | 0% | 100% | 100% | 50% |
| [Bike repair email · NL](writing-nl01.md) | 0% | 75% | 83% | 100% |
| [Podcast LinkedIn post · NL](writing-nl03.md) | 0% | 100% | 100% | 100% |
| [CSV import help article · NL](writing-nl05.md) | 14% | 100% | 100% | 42% |
| [Drawing comparison product page · NL](writing-nl07.md) | 0% | 100% | 100% | 0% |
| [Class transfer support reply · NL](writing-nl09.md) | 0% | 100% | 100% | 100% |
| [Course feedback newsletter · NL](writing-nl11.md) | 17% | 100% | 100% | 100% |

Pangram gave 100% Human Written to **0 of 12** original drafts, **8 of 12** edits with the earlier skill, **9 of 12** with the prototype and **6 of 12** with the release.

[Download the scores and text hashes](languages.csv) · [Read the blind review](four-way-reading.csv) · [Earlier tests](iterations.md)

## What changed with Pangram 4.2

Pangram released [version 4.2](https://www.pangram.com/research/model-card/pangram-4-2) on 23 December 2026. On the morning of 24 December we scanned 72 texts with it, once each. We chose v1.2.4 before we scanned its edits.

| Texts | Scanned | 100% Human | Partly human | 0% Human |
| --- | ---: | ---: | ---: | ---: |
| AI drafts in the table above | 12 | 0 | 0 | 12 |
| v1.2.1 edits in the table above, by GPT 6.3 Astra | 12 | 0 | 0 | 12 |
| AI drafts from 12 newer briefs | 12 | 0 | 1 (8%) | 11 |
| v1.2.3 edits of those drafts, by GPT 6.3 Astra | 12 | 1 | 2 (54% and 18%) | 9 |
| v1.2.3 edits of those drafts, by Claude Opus 5.6 | 12 | 0 | 0 | 12 |
| v1.2.4 edits of those drafts, by Claude Opus 5.6 | 12 | 0 | 1 (20%) | 11 |

Six of the twelve v1.2.1 edits scored 100% human in 4.1. The texts are the same to the letter, so the detector is what changed. AI wrote all 72 texts, and Pangram 4.2 labelled 67 of them 100% AI. We don’t have 4.1 scores for the newer briefs. Those briefs are fictional and we haven’t published them. The v1.2.3 edits had one writer’s voice examples to work with and the v1.2.4 edits had none, so don’t compare those rows with each other.

In all these tests the AI came up with the sentences. After this we rebuilt the skill to use sentences the writer already has. With those, [74 of 77 edits made with v1.3.0 got 100% Human in 4.2](own-words.md). Nobody can promise a score. Judge an edit by the facts and by whether it sounds like the writer.

[Download the 4.2 scores and text hashes](pangram-4-2.csv). The file also lists three texts of an [earlier Labs page](iterations.md#how-did-an-earlier-labs-page-score).

## What changed between the versions?

- **AI draft.** GPT 6.3 Astra worked from the brief alone.
- **Earlier skill.** The model also had examples of one writer’s speech and writing. We used the [21 December build for Dutch](twelve-edits.md) and [v1.2.0 for English](https://github.com/emiel-os/humanizing/tree/v1.2.0). The two languages used different builds in this column.
- **Prototype.** We asked the model to find examples where the writer was doing a similar job for a similar reader.
- **Humanize Writer v1.2.1.** The [release](https://github.com/emiel-os/humanizing/tree/v1.2.1) added [two instructions](language-instructions.diff). Keep a good sentence when a rewrite delays the answer. Check assumptions in the original as well as in the edit.

Those instructions tell us what changed between the two runs. We ran each version once per brief, so we can’t separate the effect of those instructions from variation between generations. These scores don’t tell us whether the writer recognised their own voice.

## Which would you send?

In the [repair café email](writing-en05.md), Pangram gave the prototype 100% and the release 29%. The release made one detail explicit.

> We haven’t decided what to do in August yet.

That mattered to the reviewer. The organiser was considering an experiment and had yet to agree to it. Claude Opus 5.6 picked the 29% email.

The [bookshop reply](writing-en01.md) also fell, from 100% to 0%. The manager had already sent 70 invitations. Would sending a new date cost another 70 credits? The first draft got the answer right.

> No, you won’t spend another 70 credits to let readers know the reading has moved from 6 May to 13 May.

The release gave the answer its own sentence.

> No, you won’t spend another 70 credits.

The rest of the reply matters. Only the owner can send the free correction. For this brief the reviewer preferred the earlier skill’s reply, which also scored 0%.

### The blind read

Claude Opus 5.6 saw the brief and four shuffled texts per assignment. We hid the version names, scores and private examples. It had to pick one text even if all four needed work. It judged accuracy and instructions first, followed by usefulness and naturalness.

It picked **seven AI drafts, one edit with the earlier skill, none with the prototype and four with the release**. That is one AI editor’s preference. [See the order, picks and editing notes](four-way-reading.csv).

An [earlier review](blind-reading.csv) helped us decide what to change before release. It compared three versions in English and two in Dutch. The reviewer picked the draft on all six English briefs and three of the six Dutch briefs. The release was absent from that comparison.

The release still needs an editor. The [recording guide](writing-en03.md) assumes the producer can replace an excerpt with a different section. The [Dutch CSV guide](writing-nl05.md) assumes the other file has no errors. I’d check both before sending.

## How to read the data

We ran each of the 48 texts through Pangram 4.1 once. We reused 12 Dutch scans from 21 December (AI draft and earlier skill) and 18 English scans from 22 December (AI draft, earlier skill and prototype). We scanned the six Dutch prototype edits and all twelve release edits in shuffled order. The six Dutch drafts also appear in the earlier trial. They count once here.

The release scored 100% on two of six English texts and four of six Dutch ones. We used different topics in each language, so those counts can’t establish a language effect.

The original CSV files retain their column codes for reproducibility. “Draft” means the AI draft, “Early” the earlier skill, “Next” the prototype tested before release and “Current” v1.2.1. Each row in the scan log includes the SHA-256 of the UTF-8 text without a final newline. The notice column includes any range shown by Pangram alongside its point estimate.

## What we counted

In a separate check, we looked at the first 80 words of 2,000 published texts. We counted a passage once if it contained at least one of the listed forms, even if a word occurred several times. A match can appear inside a quotation.

| Collection | Openings with a match | Words or forms |
| --- | ---: | --- |
| [GitHub Docs, English, December 2021](https://github.com/github/docs/tree/4e0f66b76fecde18bcc9b4a71d30e99b00dff18a/content) | 939 of 1,000 | you, your, yours, you’ll, you’d, you’ve, you’re |
| [Statistics Netherlands, Dutch news before 2022](https://www.cbs.nl/nl-nl/nieuws) | 30 of 1,000 | je, jij, jouw, jou, u, uw, jullie |

We stripped document markup, ignored case and counted alphabetic words, including contractions. We removed duplicate openings and ordered the remaining 1,114 English and 5,447 Dutch openings by the SHA-256 of their normalized text. We took the first 1,000 per collection. [Counting script](sample-openings.py) · [Sample counts and fingerprints](openings.json)

These two collections differ in language, publisher and purpose. We can’t isolate any one of those factors or verify every author. This was an analysis of writing patterns. We didn’t train a model, run the skill on the 2,000 originals or add them to anyone’s private examples. We did the count after the writing trial.

### How much does the situation matter?

In an earlier check we looked at the same speaker reading prepared remarks and answering questions. That let us hold the language and speaker constant.

In 27 [Federal Reserve press conferences](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm) between 2018 and 2021, the same person delivered an opening statement and took questions. Here’s [one full transcript](https://www.federalreserve.gov/mediacenter/files/FOMCpresconf20211215.pdf). We also looked at [GitHub’s English documentation in December 2021](https://github.com/github/docs/tree/4e0f66b76fecde18bcc9b4a71d30e99b00dff18a/content).

| English passages containing the word | “I” | “you” | “if” |
| --- | ---: | ---: | ---: |
| 200 opening statement passages | 55 | 6 | 25 |
| 200 replies by the same speaker | 169 | 185 | 67 |
| 200 product documentation passages | 4 | 192 | 128 |

We counted a word once per passage, ignoring case. “You know” counts as “you”. We split opening statements into consecutive 140-word passages and took the first 140 words of eligible replies and documentation pages. After removing duplicates we sorted by the SHA-256 of each passage and kept the first 200 in each group. Several passages come from a single event. Prepared statements may have several authors. These figures describe those samples. [Sampling procedure](sample-english.py)

The useful question turned out to be “What was this person doing when they said it?” To answer a customer, look for a time the writer explained something to a customer. A keynote on the same subject might be a worse example. We use that observation to choose examples. There’s no quota for “I”. We used aggregate observations only. The public texts never entered the writer’s voice bank, the detector or a training run.

## Which languages did we try?

We designed the instructions to work in the requested language. When we only have examples in another language, the AI can borrow a habit like answering the question first and find fresh wording in the target language. We tried English and Dutch here. For v1.3.0 we also [tried five other languages](own-words.md).

We also tried four small language choices with fictional material. The AI wrote in English from a Dutch request, in Dutch from an English request, kept the draft’s English when asked in Dutch to shorten it, and wrote both languages for a bilingual request. It preserved the fixed button labels and closing sentence. These were checks on language choice. We didn’t measure how well a native speaker thought the style matched.

[Get Humanize Writer](../README.md#installation) · [Earlier rounds](iterations.md)
