*Historical note: earlier 15 December 2026 launch-post trial. See [FIELD-NOTES.md](../FIELD-NOTES.md) for the eight-brief comparison.*

# I built a tool to make AI sound like me. Then I had to announce it.

*By Emiel Heinsbroek, founder of Onesec PMM · fngood Labs · 15 December 2026*

I gave three AI models the same job. Write a LinkedIn post announcing a free skill that makes AI sound human.

I ran the posts through Pangram 4.1. All three came back 100% AI.

Fair enough. I’d written the brief. I’d left the writing to them.

Here’s a bit of the Claude Opus draft. It’s trying to convince you there’s very little risk in trying the skill.

> If it sounds like you, keep it. If not, you've lost very little.

Here’s the same bit after I put the draft through Lift-and-Trim.

> Sounds like you? Keep it. Worst case you bin it.

“Worst case you bin it” is only one word shorter than “If not, you've lost very little.” I can picture someone binning a draft. That’s the bit I’d keep.

## What went wrong with the voice guide

In early December we tried giving AI a 25 KB writing guide based on a founder interview. It produced 303 words. Pangram labelled the whole thing AI.

We had the interview itself. What would happen if we worked with the founder’s actual words?

| What we gave Pangram | Words | Share labelled Human Written |
| --- | ---: | ---: |
| The interview transcript | 381 | 100% |
| An AI rewrite of the interview | 257 | 0% |
| A draft written from the voice guide | 303 | 0% |
| A tighter edit of the transcript | 362 | 100% |

That gave me a pretty good way to edit an interview. It also left me with a problem. What if I want to write about something I’ve never said before?

## The website that grew by 92%

On a six-page Dutch website, we tried lifting whole paragraphs. That made the site 92% longer. Imagine asking someone to tighten up your homepage and getting almost twice as much copy back.

We went back and picked individual sentences. That cut the total word count by 27% compared with the original drafts. Across the six pages, the average share Pangram marked as human was 96.2%.

Then we tried assembling short English sales emails out of little pieces of real sentences. Pangram flagged all three sequences as AI or possibly AI. In a follow-up, we kept longer sentences together. That one reached 79% Human Written.

There’s only so far you can get cutting up old copy. At some point you need a new sentence.

## What I changed

I gave the AI two different jobs. Get the point of the piece from my brief. Work out how I’d put it by reading things I’ve actually written or said.

Now I can give it a folder of emails, posts and transcripts. It can pick up how I open a story in a post, how I explain a problem on a call and how I wrap things up in an email. It can use all three in a piece about a completely different subject.

That’s the **lift**. The **trim** is what goes when you read it back and realise you’ve spent half a paragraph getting to the point.

## Back to the launch post

I kept the same three drafts. GPT 6.3 Astra did the editing in both rounds. Here are two more passages from the originals and the final edits.

### Claude Fable 5.2

**Draft**

> The trick is that it barely writes anything.

**Edit**

> How much writing did I actually leave up to Claude?
>
> Very little. I called it Lift-and-Trim.

It’s a better question than it is an answer. “Very little” made sense for the interview. For a brand-new piece, AI can write every sentence. I’d cut that answer before publishing the post.

### GPT 6.3 Astra

**Draft**

> Claude gets to use its reasoning to pick the angle. The AI draft serves as a brief.

**Edit**

> I do want Claude to think along with me. What’s the angle here? It can use the whole AI draft for that.

I’d keep “What’s the angle here?” That’s the bit I’d ask a colleague.

### All nine readings

Pangram 4.1 scored the **full posts**, once per text. The percentages show how much of each post it classified as Human Written. I kept the original readings for both comparisons. We saved all three final edits before scanning any of them.

| First draft by | Original | First edit | Final edit |
| --- | ---: | ---: | ---: |
| Claude Fable 5.2 | 0% | 100% | 100% |
| Claude Opus 5.5 | 0% | 43% | 100% |
| GPT 6.3 Astra | 0% | 68% | 100% |

Three drafts of one post. One editor model. One detector. That’s as far as the numbers go. Pangram can’t tell you who wrote a piece, or whether I’d put my name under it.

The Fable edit got 100%. I’d still change it.

[Try Lift-and-Trim with your own writing](https://www.onesecpmm.com/fngood-labs#install) · [Test log with 16 earlier measurements, 5–8 December](../skills/humanize-lift-and-trim/references/lift-and-trim-methodology.md)
