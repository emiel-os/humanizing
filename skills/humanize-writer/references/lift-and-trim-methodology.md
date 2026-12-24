# Lift-and-Trim results

**Since v1.3.0.** Write the piece for the reader first. Then lift the writer’s own sentences on the subject into it, trim, and weigh the two until about half of each paragraph is theirs and it still reads well. In Pangram 4.2, 74 of 77 edits made this way got 100% Human. The scores below are older. They come from Pangram 4.1 and describe the first version of the method.

Onesec PMM × fngood Labs · Pangram 4.1 · 5–8 December 2026

Compare rows 4 and 12 for the English interview, then rows 8 and 16 for the Dutch example. Both edits scored **100% Human Written**. These are detector labels for individual samples. The set includes controls, related versions of the same text and a public article of unknown origin. It cannot estimate success rates or prove authorship.

| # | Language | Sample | Words | Pangram result |
|---|---|---|---:|---|
| 1 | EN | B2B essay with editing rules | 690 | `100% AI` (`3/3` AI) |
| 2 | EN | Diagnostic guide with review | 726 | `100% AI` |
| 3 | EN | Homepage draft | 565 | `90% AI / 10% Human` (`21/24` AI) |
| 4 | EN | AI rewrite of the founder interview in row 11 | 257 | `100% AI` |
| 5 | EN | Draft from a 25 KB voice guide | 303 | `100% AI` |
| 6 | EN | AI strategy document | 476 | `100% AI` |
| 7 | EN | Public agency article, authorship unverified | 324 | `100% AI` |
| 8 | NL | AI rewrite of the Dutch copy in row 15 | 248 | `100% AI` |
| 9 | NL | Post generated from a voice profile | 250 | `100% AI` |
| 10 | EN | Public homepage control | 310 | `100% Human Written` |
| 11 | EN | Founder interview transcript | 381 | `100% Human Written` |
| 12 | EN | Lift-and-Trim edit of row 11 | 362 | `100% Human Written` (`0/7` AI) |
| 13 | EN | Verbatim social post and article opening | 297 | `98% Human Written` (`0/6` AI) |
| 14 | EN | Shortened business copy | 248 | `100% Human Written` |
| 15 | NL | Original Dutch B2B copy | 354 | `100% Human Written` |
| 16 | NL | Lift-and-Trim edit of row 15 | 347 | `100% Human Written` |

## Website field test

Across six pages on one Dutch B2B site, the drafts averaged 99.2% AI. Copying whole paragraphs made the site 92% longer. Selecting sentences instead reduced total word count by 27% relative to the original drafts. The edited pages ranged from 90% to 100% Human Written, averaging 96.2%.

## Short emails

One Dutch sequence scored 100% Human Written. Three English sequences assembled from short fragments scored AI or Possibly AI despite substantial word overlap. Restoring whole sentences in an English follow-up test yielded 79% Human Written.

## Comparing voice edits

The measurements above cover the original sentence selection method. Give each editor the same draft, approved samples and fixed ending. Have each model perform its own edit. Keep the original and the first result before making corrections. Check each paragraph against the brief for the same point, attribution, scope, examples and qualifications. Identify a concrete voice cue separately. A sentence may be entirely new and still meet both tests. Record missing claims, additions and CTA changes before comparing literal wording. Only report a detector result for the exact text that was checked.

## Comparing source-only cuts

Use one approved source. Keep a copy of the original, an AI rewrite and an edit made by selecting and trimming sentences. Hold the underlying claims constant and review the differences manually. Keep sample length, language, detector version and scoring date with each result. The local checker only measures text overlap and flags some changed numbers. It never calls Pangram.

## LinkedIn launch test · 15 December 2026

Three models each drafted an English LinkedIn post from the same brief. GPT 6.3 Astra edited all three with Lift-and-Trim and the same set of writing and speech samples. We kept the original Pangram 4.1 readings and saved all three edits before scanning any of them. The percentages below show the share of each full text Pangram labelled Human Written.

| Draft by | Original | Edited |
| --- | ---: | ---: |
| Claude Fable 5.2 | 0% | 100% |
| Claude Opus 5.5 | 0% | 100% |
| GPT 6.3 Astra | 0% | 100% |

One scan per text. Three drafts of a single post give us a small example of the method. These results cannot establish authorship, rank the models or predict the score of another edit.

[See what changed in each draft](https://www.onesecpmm.com/fngood-labs#results)
