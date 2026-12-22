# Would you send the edit that got 100%?

Onesec PMM with fngood Labs · 22 December 2026

A recording studio sends a client a two-minute excerpt. The client wants to comment 45 seconds in. Where will the producer see that comment?

The AI draft began, “If your client leaves a comment at 00:45 on the second excerpt, look for it at 13:15 on the original recording.”

The new edit began, “Your client left a comment at 00:45 on the second excerpt.”

The arithmetic still works. The excerpt starts at 12:30. But in the space of a sentence a client who wanted to leave a comment had apparently gone ahead and done it. Pangram gave the full edit 100% Human Written. I’d keep the “if”.

[Read the recording guide in all four versions](writing-en03.md)

## Six English briefs, 18 scans

GPT 6.3 Astra drafted six fictional pieces from briefs. Two fresh sessions of the same model independently edited those drafts. Both had the same briefs and the same writer’s approved English posts and dictation. One used the [previous release](https://github.com/emiel-os/humanizing/tree/v1.2.0) and one used the new instructions for choosing voice examples. The candidate is the version we tested before making one more editorial change.

We froze all 18 texts before scanning them once each in shuffled order. The numbers are the percentage of each full text Pangram 4.1 labelled human. AI produced every draft and edit.

| Open the brief and all versions | Draft | Previous skill | Candidate |
| --- | ---: | ---: | ---: |
| [Bookshop support reply](writing-en01.md) | 0% | 0% | 100% |
| [Onboarding post](writing-en02.md) | 0% | 100% | 76% |
| [Recording guide](writing-en03.md) | 10% | 33% | 100% |
| [Floor plan page](writing-en04.md) | 11% | 100% | 99% |
| [Repair café email](writing-en05.md) | 0% | 30% | 100% |
| [Chapter release note](writing-en06.md) | 0% | 100% | 100% |

Pangram gave four of the six candidate edits 100%. The previous skill got three. The candidate scored higher on three briefs, lower on two and the same on one. On the first recording guide Pangram gave a range of 80% to 100% AI around its estimate of 90% AI.

## Which would an editor send?

Claude Opus 5.6 saw the brief and the texts in a different random order per case. It had no version labels, detector scores or private examples. [See the order and picks](blind-reading.csv). Asked to pick the most useful and natural wording, it chose the first draft on all six English briefs. This was one AI reviewer. It could judge clarity against a brief. It couldn’t tell us whether the writer recognised their own voice.

Here are the changes we’d want before using these experiments as product copy.

| Piece | What to watch |
| --- | --- |
| Bookshop | The manager already sent 70 invitations. Keep that fact. Only the event owner can see the recipient count. The required last line assumes the reader can check it. |
| Onboarding | The team removed the example project and offered a walkthrough. The groups themselves could differ too. The brief leaves open whether the walkthrough involved another person. |
| Recording | Keep a future comment hypothetical. Replacing an excerpt doesn’t establish that its start time can change. |
| Floor plan | Anyone with a forwarded link can open it. Make that easy to spot. How many different links can stay active at once is unspecified. |
| Repair café | Both months had nine unfilled slots by Friday. The reminder’s channel is unknown. The draft called it an email. Both capacity and reminders changed. |
| Chapter | Restoring puts a chapter last. The brief says to check the order. It never explains how the editor could rearrange the chapters. |

## Did the same instructions work in Dutch?

We reused six Dutch drafts and briefs from [21 December](twelve-edits.md) with the writer’s Dutch examples. The same reviewer chose between the draft and the new candidate edit for each. No Dutch text went to Pangram in this round.

| Open the Dutch examples | Blind pick | What needed attention |
| --- | --- | --- |
| [Prijsopgave](writing-nl01.md) | Edit | The quote expires after 48 hours without approval. The repair stays open. |
| [Podcast](writing-nl03.md) | Draft | Be specific about what happens to comments when the link is revoked. |
| [CSV-bestand](writing-nl05.md) | Draft | The first file can still have errors of its own. Only the administrator confirms the import. |
| [Tekeningen](writing-nl07.md) | Draft | A side-by-side view can help someone judge a gap. It needn’t give measurements. |
| [Cursusgroep](writing-nl09.md) | Edit | The old grades remain visible. The brief doesn’t name every viewer. |
| [Evaluatie](writing-nl11.md) | Edit | Only people who attended get the survey. A trainer needs four responses to see averages. |

These were different tasks, with three choices in English and two in Dutch. Comparing the win counts wouldn’t tell us which language the skill handles better.

## What made us change the skill?

In 27 [Federal Reserve press conferences](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm) between 2018 and 2021, the same person delivered an opening statement and took questions. Here’s [one full transcript](https://www.federalreserve.gov/mediacenter/files/FOMCpresconf20211215.pdf). We also looked at [GitHub’s English documentation in December 2021](https://github.com/github/docs/tree/4e0f66b76fecde18bcc9b4a71d30e99b00dff18a/content).

| English passages containing the word | “I” | “you” | “if” |
| --- | ---: | ---: | ---: |
| 200 opening statement passages | 55 | 6 | 25 |
| 200 replies by the same speaker | 169 | 185 | 67 |
| 200 product documentation passages | 4 | 192 | 128 |

We counted a word once per passage, ignoring case. “You know” counts as “you”. We split opening statements into consecutive 140-word passages and took the first 140 words of eligible replies and documentation pages. After removing duplicates we sorted by the SHA-256 of each passage and kept the first 200 in each group. Several passages come from a single event. Prepared statements may have several authors. These figures describe those samples. [Sampling procedure](sample-english.py)

The useful question turned out to be “What was this person doing when they said it?” To answer a customer, look for a time the writer explained something to a customer. A keynote on the same subject might be a worse example. We use that observation to choose examples. There’s no quota for “I”. We used aggregate observations only. The public texts never entered the writer’s voice bank, the detector or a training run.

## What’s in the download?

One set of instructions works in the requested language. When the examples are in another language, the AI can borrow a decision, like answering a customer’s question first, while writing fresh sentences. It keeps names, button labels and required endings as instructed. We’ve exercised this in English and Dutch. Other languages remain untested.

The blind review prompted [one last change](language-instructions.diff). Keep a good sentence when a rewrite merely slows the reader down. Check implied steps against the brief even if they came from the first draft.

We gave GPT 6.3 Astra the same twelve first drafts and briefs in a fresh session with the release instructions. Each case above includes that extra edit. All twelve kept the requested language, the exact last line and the 155 to 180 word range. We haven’t scored those follow-ups in Pangram or repeated the blind comparison.

There’s still editing to do. The [bookshop reply](writing-en01.md) now says “You invited 70 people.” It puts the owner condition right before the closing line. The [repair café email](writing-en05.md) leaves the reminder’s channel open. The [recording guide](writing-en03.md) still assumes the producer can replace an excerpt with a different section. And the [Dutch CSV example](writing-nl05.md) assumes the other file has no errors. I’d check both before sending.

We also tried four small language choices with fictional material. The AI wrote in English from a Dutch request, in Dutch from an English request, kept the draft’s English when asked in Dutch to shorten it, and wrote both languages for a bilingual request. It preserved the fixed button labels and closing sentence. These were checks on language choice. We didn’t measure how well a native speaker thought the style matched.

This is a small development exercise. Each version had one attempt per brief. The examples, drafts and prompts within each case overlap. A detector label can’t establish authorship, accuracy or voice.

[All text hashes and scan results](languages.csv) · [Earlier rounds](iterations.md) · [Get Humanize Writer](../README.md#installation)
