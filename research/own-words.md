# What makes Pangram 4.2 see a person?

Onesec PMM with fngood Labs · 24 December 2026, comparison without the skill added on 25 December

**The writer’s own words on the subject. With those next to the AI draft, 74 of 77 edits came back 100% human in Pangram 4.2.** Claude scored just as well without the skill on the [16 jobs where we tried both](#what-happens-without-the-skill).

Pangram released version 4.2 on 23 December. It labelled all 12 edits we’d published from v1.2.1 as [100% AI](languages.md#what-changed-with-pangram-42). In those tests the AI edited an AI draft, with examples of how someone writes about other things. The sentences were still the AI’s.

So we changed the order of work. Version 1.3.0 writes a draft for the reader first, in its head. Then it looks up where the writer said the same thing and puts those words in. After that it trims, until about half of each paragraph is the writer’s and it still reads well. In a typical edit, six in ten words sat in phrases the writer had really used, four words or longer. The lowest was about two in ten and the highest nine in ten.

## What we tested

We collected 77 texts that people wrote or said themselves: answers on Stack Exchange, forum posts, business emails, blogs, reviews, job posts and two speeches from council meetings. Claude took the facts from each text and wrote a draft for a new job, in the fluent style you’d expect from AI. The jobs ranged from a speech and an FAQ page to a job ad and the explanation in a painter’s quote. Every job came with one extra fact to add.

Then we asked for an edit in a fresh chat, with the skill, the draft and the person’s own text. We kept the first answer and scanned it once. The skill never saw a score.

| What the skill got | Edited by | 100% human in Pangram 4.2 | The others |
| --- | --- | ---: | --- |
| Nothing. This is the AI draft itself, for the 27 new jobs | Nobody | 0 of 27 | 24 got 0%, the rest 2%, 23% and 46% |
| Own text, 77 jobs | Claude Opus 5.6 | **74 of 77** | 88%, 82%, 80% |
| Own text, the 27 new jobs | Claude Sonnet 5.6 | 25 of 27 | 91%, 48% |
| Own text, 10 of the new jobs | Gemini 4 | 10 of 10 | |
| Only the AI draft, 10 jobs | Claude Opus 5.6 | 0 of 10 | seven got 0%, the rest 11%, 16% and 50% |
| The same 10, after three answers in the writer’s own sentences | Claude Opus 5.6 | 9 of 10 | 98% |
| Own text, the 27 new jobs, with v1.2.4 | Claude Opus 5.6 | 17 of 27 | 0% to 87% |

We used 50 of the 77 jobs while we were still changing the skill. The other 27 were new. We fixed the version and set our limits before anyone wrote or scanned a word of them. On those 27, Claude Opus 5.6 got 26.

The 77 jobs cover English (46), Dutch (18), French (4), German (4), Spanish (3), Portuguese (1) and Russian (1). In the test with questions, one Dutch text of 144 words got “possibly human”, because Pangram is less sure about short texts. We count it as 100%.

[Download every score and text hash](own-words.csv). We don’t publish the texts. Real people wrote the originals and didn’t ask to be in our test.

## The 27 new jobs

The share of each text that Pangram 4.2 labelled human. Every text was scanned once.

| Job | Language | AI draft | v1.2.4 | v1.3.0, Opus | v1.3.0, Sonnet |
| --- | --- | ---: | ---: | ---: | ---: |
| Energy tips in a tenants’ newsletter | English | 0% | 100% | 100% | 100% |
| Page in internal design guidelines | English | 0% | 70% | 100% | 100% |
| Personal piece in a yearbook | English | 0% | 100% | 100% | 100% |
| Advice handout for teaching assistants | English | 0% | 86% | 100% | 100% |
| Explanation on a garage website | English | 0% | 100% | 100% | 100% |
| Beginner’s buying guide for a homebrew shop | English | 0% | 100% | 100% | 100% |
| LinkedIn post by a freelance designer | English | 0% | 100% | 100% | 100% |
| Page in an onboarding handbook | English | 0% | 100% | 100% | 100% |
| Email to a colleague who is moving abroad | English | 0% | 87% | 88% | 100% |
| Welcome email for a running group | English | 0% | 100% | 100% | 100% |
| Intranet tip for team leads | English | 0% | 15% | 100% | 100% |
| Open day flyer for a radio club | English | 0% | 86% | 100% | 100% |
| Article in a flying club newsletter | English | 2% | 100% | 100% | 100% |
| Handout for a knitting class | English | 0% | 77% | 100% | 48% |
| Script for a 90-second video | English | 0% | 65% | 100% | 100% |
| Restaurant review | English | 0% | 100% | 100% | 100% |
| Email to the boss asking for a decision | English | 0% | 100% | 100% | 100% |
| Crowdfunding page for a clothing line | Dutch | 0% | 38% | 100% | 100% |
| FAQ page about a payment service | Dutch | 23% | 100% | 100% | 100% |
| About page of a web shop | Dutch | 0% | 100% | 100% | 100% |
| LinkedIn post asking for opinions | Dutch | 0% | 24% | 100% | 100% |
| Book review in a staff magazine | Dutch | 0% | 100% | 100% | 100% |
| Article in a club magazine | German | 0% | 100% | 100% | 100% |
| Advice in an internal writing guide | French | 0% | 100% | 100% | 100% |
| Page in a developer team’s guide | Spanish | 0% | 0% | 100% | 91% |
| Social media post by a language teacher | Portuguese | 46% | 100% | 100% | 100% |
| Newsletter item for beginning programmers | Russian | 0% | 100% | 100% | 100% |

## What happens without the skill?

We should have asked this before we published. So we gave Claude Opus 5.6 the same request, the same AI draft and the same own text, without the skill.

Ten of the 16 jobs were drawn by lot from the 27 above. Six are extra jobs, from answers on Stack Exchange that we hadn’t used before. Every text is a first answer, scanned once.

| Job | Language | v1.3.0, Opus | No skill, Opus |
| --- | --- | ---: | ---: |
| Page in internal design guidelines | English | 100% | 100% |
| Explanation on a garage website | English | 100% | 100% |
| Page in an onboarding handbook | English | 100% | 92% |
| Email to a colleague who is moving abroad | English | 88% | 93% |
| Intranet tip for team leads | English | 100% | 100% |
| Open day flyer for a radio club | English | 100% | 100% |
| About page of a web shop | Dutch | 100% | 100% |
| LinkedIn post asking for opinions | Dutch | 100% | 100% |
| Book review in a staff magazine | Dutch | 100% | 100% |
| Social media post by a language teacher | Portuguese | 100% | 100% |
| Blog post on a flight school’s website | English | 100% | 100% |
| Blog article on a freelancer’s own site | English | 100% | 100% |
| Page in a travel guide about night trains | English | 100% | 100% |
| Piece in a newsletter for junior developers | English | 100% | 100% |
| Page about coffee beans on a coffee shop’s site | English | 100% | 100% |
| Buying advice on a camera shop’s site | English | 81% | 100% |

Both got 100% human on 14 of 16. With the writer’s own text next to the draft and a request to sound like them, Claude gets there by itself. So the 74 of 77 tells you what your own words do. It doesn’t show that you need the skill for it.

Then we compared the texts themselves, for all 27 new jobs.

| 27 new jobs, Claude Opus 5.6 | v1.3.0 | No skill |
| --- | ---: | ---: |
| Picked by two AI readers who didn’t know which was which | 23 of 54 | 31 of 54 |
| Texts where at least one of two AI checkers found a serious mistake | 0 of 27 | 5 of 27 |

The readers liked the texts without the skill a bit better. Those were often longer and kept more of the writer’s jokes and asides. Most choices were close. The mistakes were things like advice to somebody else that became “a few things that helped me”, or shops where you could already see the clothes, when the writer had only said that two shops wanted to start selling them.

We’d planned 12 extra jobs. The connection to Pangram’s site dropped after the first six, so the other six aren’t in the table.

## Is the text any good?

A score says nothing about that, so we checked the 27 new jobs in two other ways.

- **Which one would you send?** Claude Opus 5.6 and Claude Sonnet 5.6 read an edit by v1.3.0 next to one by v1.2.4, without knowing which was which. They picked v1.3.0 in 41 of 54 readings.
- **Is it true?** In those readings they marked 32 mistakes in the v1.2.4 edits and none in the v1.3.0 edits. They did miss something more often in v1.3.0, 21 times against 11. Sometimes that was a detail the writer never gave, such as an address.

The same two models also checked the facts in the 114 v1.3.0 edits made from own text. They found no serious mistakes in the 64 edits of new jobs. In the 50 older jobs, one of the two marked a serious mistake in four. We didn’t have people check them all. In one of them, advice a photographer once gave to somebody else had become “for this I use”. Read your text before you send it.

An earlier build scored just as well, 56 of 60. We didn’t release it, because four of 30 edits had a serious mistake. In two of them, advice had become a promise to the customer.

## When does it not work?

- **You have nothing of your own.** If all the skill gets is an AI draft, the edit still reads as AI. We tried 10 of those with v1.3.0. Seven scored 0% and the best got 50%. That’s why the skill asks two or three questions. Answer them the way you’d tell a friend.
- **Your own text was written by AI.** We checked the originals that were written after 2022. Three came back as 100% AI, so we left them out.
- **You wrote about something else.** Our texts covered the subject of the job. An old email about another subject helps with the tone, but it doesn’t give the skill any sentences to use.

## What this doesn’t tell you

- More than half of the originals came from Stack Exchange, where people explain things well. Your notes may be messier.
- The original writers didn’t read the edits, so we don’t know if they’d recognise themselves. AI played the writer who answers the questions and could only copy sentences from the original text. Those answers were about 180 words together. We don’t know how it does with three short lines.
- We compared with and without the skill on 16 jobs, only with Claude Opus 5.6. That’s too few to see a small difference.
- We haven’t tested v1.3.0 with GPT.
- We only used Pangram 4.2. Another detector can say something else, and so can the next version of this one. Nobody can promise you a score.

[Get Humanize Writer](../README.md#installation) · [Earlier rounds](iterations.md) · [Pangram 4.1 against 4.2](languages.md)
