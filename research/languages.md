# 12 drafts. 36 edits.

Onesec PMM with fngood Labs · December 2026

We gave GPT 6.3 Astra six English briefs and six Dutch ones. It wrote emails, LinkedIn posts, help articles, product pages, support replies, a release note and a newsletter. Three versions of Humanize Writer each took a fresh pass at the same 12 drafts.

Early edits used the writer’s examples. Next, we asked the AI to find examples that fit the situation. The current skill also checks for claims the brief can’t support and leaves good sentences alone.

AI wrote every version. The numbers show the share Pangram 4.1 labelled human. ★ marks Claude Opus 5.6’s blind pick. “Read” links to a version we haven’t scored. Open any row for the fictional brief, an editing note and the four complete texts.

| Text · language | Draft | Early | Next | Current |
| --- | ---: | ---: | ---: | ---: |
| [Bookshop support reply · EN](writing-en01.md) | 0% | 0% ★ | 100% | [Read](writing-en01.md#current--unscored) |
| [Onboarding LinkedIn post · EN](writing-en02.md) | 0% ★ | 100% | 76% | [Read](writing-en02.md#current--unscored) |
| [Recording help article · EN](writing-en03.md) | 10% ★ | 33% | 100% | [Read](writing-en03.md#current--unscored) |
| [Floor plan product page · EN](writing-en04.md) | 11% ★ | 100% | 99% | [Read](writing-en04.md#current--unscored) |
| [Repair café email · EN](writing-en05.md) | 0% | 30% | 100% | [Read](writing-en05.md#current--unscored) ★ |
| [Chapter release note · EN](writing-en06.md) | 0% ★ | 100% | 100% | [Read](writing-en06.md#current--unscored) |
| [Bike repair email · NL](writing-nl01.md) | 0% | 75% | [Read](writing-nl01.md#next--unscored) | [Read](writing-nl01.md#current--unscored) ★ |
| [Podcast LinkedIn post · NL](writing-nl03.md) | 0% ★ | 100% | [Read](writing-nl03.md#next--unscored) | [Read](writing-nl03.md#current--unscored) |
| [CSV import help article · NL](writing-nl05.md) | 14% ★ | 100% | [Read](writing-nl05.md#next--unscored) | [Read](writing-nl05.md#current--unscored) |
| [Drawing comparison product page · NL](writing-nl07.md) | 0% ★ | 100% | [Read](writing-nl07.md#next--unscored) | [Read](writing-nl07.md#current--unscored) |
| [Class transfer support reply · NL](writing-nl09.md) | 0% | 100% | [Read](writing-nl09.md#next--unscored) | [Read](writing-nl09.md#current--unscored) ★ |
| [Course feedback newsletter · NL](writing-nl11.md) | 17% | 100% | [Read](writing-nl11.md#next--unscored) | [Read](writing-nl11.md#current--unscored) ★ |

[All 48 records and text hashes](languages.csv) · [The 2,000 openings](#what-we-counted) · [Earlier tests](iterations.md)

## What changed between versions?

- **Draft** is the original GPT 6.3 Astra text based on the brief alone.
- **Early** adds approved examples of one writer’s speech and writing. The Dutch texts come from the [21 December trial](twelve-edits.md). The English texts used [v1.2.0](https://github.com/emiel-os/humanizing/tree/v1.2.0) on 22 December. This column represents the earlier skill for each language, across two builds.
- **Next** is the candidate that asked for examples where the writer was doing a similar job for a similar reader. The tests used the writer’s examples in the target language.
- **Current** uses [v1.2.1](https://github.com/emiel-os/humanizing/tree/v1.2.1). After the blind read we [added two checks](language-instructions.diff). Keep a good sentence when a rewrite delays the answer. Check assumptions in the original as well as in the edit.

Each edit started with the original draft and brief. We used one run per version. The 48 records cover 12 topics. The Dutch originals also appear in the earlier trial. Counting them again would overstate the number of assignments.

## Which would you send?

The bookshop manager has already sent 70 invitations. The date changes. Do they have to pay again?

> No, you won’t spend another 70 credits to let readers know the reading has moved from 6 May to 13 May.

The [current reply](writing-en01.md) puts the answer in its own sentence.

> No, you won’t spend another 70 credits.

The rest of the reply matters. Only the owner can send the free correction. An employee reading the first sentence alone could miss that condition.

The [recording guide](writing-en03.md) went from 10% in the draft to 100% in the candidate. A possible future comment became something a client had already done. That’s a reason to keep the “if”, regardless of the score.

We asked Claude Opus 5.6 which version it would send. It saw the brief and four shuffled texts, with the scores and version names hidden. It chose the draft seven times, the early edit once and the current edit four times.

That’s one AI editor making a forced choice for each brief, even when the pick still needed work. It judged accuracy and instructions first, followed by usefulness and naturalness. It had no access to the private examples. [See the order, picks and editing notes](four-way-reading.csv).

An earlier blind read helped us decide what to change in the skill. In that read, Claude Opus 5.6 saw shuffled copies without version labels, scores or private examples. It chose the draft for all six English briefs and three of the six Dutch briefs. In English it chose among Draft, Early and Next. In Dutch it chose between Draft and Next. We added Current later. Those earlier choices are separate from the stars in the table. [Earlier blind reading order and picks](blind-reading.csv)

There’s still editing to do. The [bookshop reply](writing-en01.md) now says “You invited 70 people.” It puts the owner condition right before the closing line. The [repair café email](writing-en05.md) leaves the reminder’s channel open. The [recording guide](writing-en03.md) still assumes the producer can replace an excerpt with a different section. And the [Dutch CSV example](writing-nl05.md) assumes the other file has no errors. I’d check both before sending.

## How to read the numbers

We have Pangram 4.1 results for 30 of the 48 texts. Each measured text went through once. We reused 12 Dutch scans from 21 December (Draft and Early) and 18 English scans from 22 December (Draft, Early and Next). The detector also showed ranges of 80–100% AI on the first recording guide and 80–90% AI on the first CSV guide. Each CSV row contains a SHA-256 of the UTF-8 text with no final newline.

One writer, one model and one set of edits make this a development test. The model wrote all versions, even those labelled 100% Human Written. We haven’t measured how often an author recognises their own voice.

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

We designed the instructions to work in the requested language. When we only have examples in another language, the AI can borrow a habit like answering the question first and find fresh wording in the target language. We’ve tried English and Dutch.

We also tried four small language choices with fictional material. The AI wrote in English from a Dutch request, in Dutch from an English request, kept the draft’s English when asked in Dutch to shorten it, and wrote both languages for a bilingual request. It preserved the fixed button labels and closing sentence. These were checks on language choice. We didn’t measure how well a native speaker thought the style matched.

[Get Humanize Writer](../README.md#installation) · [Earlier rounds](iterations.md)
