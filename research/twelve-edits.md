# I asked AI to edit the same twelve texts I'd just asked it to write

21 December 2026 · Onesec PMM · fngood Labs

What happens when the writer's examples have nothing to say about CSV imports? I gave the model a rule about a warehouse upload. Forty product rows fit in one file. Does a file with 41 rows fit?

The first draft opened with the limit.

> In één CSV-bestand passen maximaal 40 regels met artikelen. De kopregel met de namen van de kolommen telt niet mee.

The edit started with the file on the reader's screen.

> Heb je een bestand met 41 regels en staan op de eerste regel de namen van de kolommen? Dan kun je dat bestand gewoon in één keer aanbieden.

Both answers are right. The header occupies a row and doesn't count towards the limit. The question was whether Humanize Writer could use a habit from other writing, like opening with a customer's question, on an unfamiliar subject.

## What we measured

GPT 6.3 Astra wrote twelve drafts from fictional product briefs. In a separate session it edited each draft once with Humanize Writer and one writer's approved examples in the same language. Both versions had the same facts, word range and exact closing line. Only the finished copy went to Pangram 4.1. Each text got one scan. This comparison covers those 24 texts.

Pangram marked nine edits and none of the originals as 100% Human Written. The percentages below show the share of the text it labelled human. All the drafts and edits were made with AI.

| Text | Original | Humanize Writer |
| --- | ---: | ---: |
| NL · Bike repair quote, email | 0% | 75% |
| EN · Bakery pickup slot, email | 0% | 100% |
| NL · Podcast guest link, LinkedIn | 0% | 100% |
| EN · Workshop vote, LinkedIn | 0% | 100% |
| NL · CSV import, help article | 14% | 100% |
| EN · Photo upload, help article | 29% | 100% |
| NL · Drawing comparison, product page | 0% | 100% |
| EN · Translation glossary, product page | 0% | 3% |
| NL · Group transfer, support reply | 0% | 100% |
| EN · Ticket resend, support reply | 99% AI¹ | 100% |
| NL · Course feedback, newsletter | 17% | 100% |
| EN · Invoice export, release note | 28% | 52% |

¹ For this original the detector displayed an AI estimate only. We kept that label instead of inventing a human percentage.

## Where it fell short

The English glossary page scored 3% after editing. It described a client looking up a word in either language, then explained what the client could see. The edit implied a second reader could use the same link. The brief said nothing about that. I would check that detail before publishing, regardless of the score. The invoice release note reached 52%.

## Would I publish it?

I also had a separate AI reviewer read all three versions per brief, including an internal edit. The reviewer saw the brief and shuffled labels, with the method and Pangram scores hidden. It judged seven of the twelve originals and six of the twelve Humanize Writer edits ready to publish. The rest needed light editing. This was a single editorial read. We did not ask the writer’s audience which text sounded most like them.

The drawing comparison scored 100%. The Dutch edit said the client could see “hoeveel ruimte” was left by the table. The product shows two drawings side by side. Whether it measures the gap is a different question. I’d keep the scene and change the claim to “Je klant ziet de twee tekeningen naast elkaar en kan de ruimte rond de tafel vergelijken.”

This is one writer, one model, one run and a small set of briefs. The edited versions had both examples and instructions. This test cannot separate their contributions or establish who wrote a text. For an earlier comparison with an examples-only prompt, see [the eight-brief experiment](../FIELD-NOTES.md).

For your own test, put the two drafts next to each other. Check the facts first. Which opening would you actually keep?
