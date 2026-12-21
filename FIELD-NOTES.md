# Could I replace my own writing skill with one prompt?

*Emiel Heinsbroek, founder of Onesec PMM · fngood Labs · 16 December 2026*

Three times I asked AI to write an email about moving a ceramics class to another room. Three times somebody in that email went out for coffee.

I went back and checked the brief. No coffee.

The studio owner can change a room in the booking tool. The new room shows up on the booking page the moment you save. You still need to tell the students. Even the ones who've already checked in.

Here's how each draft made that point.

> The student who went for coffee has little reason to check the booking page again.

> What are the chances I’m going to look at the booking page again on my way back?

> But how likely are those two to have another look at your booking page on their way back?

Pangram 4.1 marked the three complete emails 0%, 0% and 100% Human Written, in that order. I'd keep the coffee in all three. [Read the emails and the brief](research/05.md).

## What did the skill actually add?

I had a fairly awkward question about Humanizing. Couldn't I give AI a folder full of my writing and ask it to write like me?

I gave GPT 6.3 Astra eight fictional product briefs. Four in Dutch and four in English. Each language had a customer email, a LinkedIn post, a help article and a product page. I asked for 215 to 245 words.

For **A**, the model got just the brief. For **B**, I gave it examples of how I write and talk and this instruction in the language of the brief.

> Write the way I write and talk. Use the examples in my project. Take the facts from my new brief. Return only the requested text.

For **C**, I gave it everything in B plus Humanizing. Its editing method, Lift-and-Trim, looks at how I explain something in the examples. The model works out a new example using the facts in the brief, writes it in fresh sentences and cuts the repetition.

The model wrote 24 separate first drafts in 12 sessions. Each session covered two briefs in the same language with the same instructions. I saved the drafts before scanning any of them and checked each once. Nobody got a second attempt after seeing a score.

## Which would you send?

Each row links to the original brief, all three drafts and the recorded results. The percentages refer to the share of the full text Pangram 4.1 classified as Human Written.

| Brief | A | B | C |
| --- | ---: | ---: | ---: |
| [Bike repair email](research/01.md) · NL | 10% | 100% | 100% |
| [Meeting decisions post](research/02.md) · NL | 73% | 100% | 100% |
| [Photo upload guide](research/03.md) · NL | 32% | 68% | 100% |
| [Workshop space page](research/04.md) · NL | 25% | 100% | 100% |
| [Ceramics studio email](research/05.md) · EN | 0% | 0% | 100% |
| [PDF approval post](research/06.md) · EN | 8% | 74% | 0% |
| [Stock count guide](research/07.md) · EN | 20% | 100% | 100% |
| [Podcast clip page](research/08.md) · EN | 0% | 100% | 100% |
| **Drafts rated 100%** | **0 of 8** | **5 of 8** | **7 of 8** |

B and C tied on five briefs. The skill scored higher on the photo guide and the ceramics email. It scored lower on the PDF post.

## The post that scored 0%

A designer spots the wrong address on the back of a brochure. The client already approved the PDF. You swap out the back page. The link still works. Can you send it to the printer?

The [third draft](research/06.md) says it plainly.

> The approval stays with the previous version in the history. It never carries over to the new PDF.

Pangram gave that post 0% Human Written. Before the scans, Claude Opus 5.5 checked the drafts against the briefs without seeing which method produced each one. The reviewer raised no concerns about the product facts in this post. Across the eight briefs it flagged one passage in A, three in B and none in C. These were possible ambiguities about wording or roles.

That's why I want to see the text next to the number. All 24 drafts were written by AI. A detector can't tell me which one sounds like me.

## What I'd try first

If your project already contains a good selection of your own writing and speech, try the short prompt. It got five of eight drafts to 100%. If your examples are scattered across replies, posts and transcripts, use Humanizing to pick the passages you want to keep. Save that voice bank somewhere private. Give it a new brief.

This was one person's material, one model and one first draft per approach per brief. B added both examples and a prompt. C added the complete skill. We can't tell which individual instruction made a difference. We supplied the examples directly, so the trial tells us nothing about how reliably an app remembers them. We also checked 20 shorter Dutch pieces from two earlier experiments. Eleven of twelve drafts comparing different kinds of source material scored 100%. One scored 84%. Five files, including the 84% result, had been saved before their sessions reported errors. In a separate set of eight drafts comparing writing instructions, seven were too short for a confident verdict and one scored 93%. Those 20 pieces are outside the eight-brief comparison.

[Read the exact instructions](research/prompts.md) · [Download the scores](research/scores.csv) · [Get Humanize Writer](https://www.onesecpmm.com/fngood-labs#install)
