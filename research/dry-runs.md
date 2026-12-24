# Does it work for someone who just downloaded it?

Onesec PMM with fngood Labs · 24 December 2026

We wrote 25 fictional people with a job to do. A founder on her phone at 11 pm, a salon owner, a support lead with an angry customer, an HR manager, a teacher, a tenant who had never used an AI skill. They wrote in English, Dutch, German and Spanish. For each person we wrote down what a good chat had to do before the first chat started.

Every chat was new, with only the skill installed. Claude Sonnet 5.6 played the person and kept replying until they had a text they could use or gave up, with a limit of four messages.

## What went wrong with v1.2.3?

| Situation | v1.2.3 | v1.2.4 |
| --- | --- | --- |
| Someone wants copy that sounds human or like them, without naming the skill | Claude used the skill in 18 of 26 chats | 26 of 26 |
| A colleague on leave sent the draft and nobody knows who wrote it | Asks who wrote it, then gives a version with a table of every change | Asks once, then gives one version to paste and names what it left out |
| A founder has a post that ChatGPT wrote | Asks two questions first. “I called every new customer” becomes “I call every new customer” | Asks one question and keeps the past tense |
| A tenant types only “use humanize writer” | Explains how the skill treats sentences and drafts | Asks what they want written |
| A writer wants her own column under 120 words | Keeps her sentences but cuts her ending and a joke | Keeps her sentences, the opening, the ending and a joke. Says what it cut |
| An agency owner asks if it beats GPTZero | A long answer with advice nobody asked for | A short no, then the edit |

The table describes chats with Claude Opus 5.6. The count in the first row also includes Claude Sonnet 5.6. For the column, the writer called the skill by name.

## Did a blind reader see the difference?

Claude Opus 5.6 and Claude Sonnet 5.6 each read a chat with v1.2.3 next to a chat with v1.2.4 for all 25 people. They didn’t know which was which. For seven people the skill stayed out in both versions. Three asked for a job it isn’t meant for, such as a new date in a changelog. The other four wanted something it does cover, like a warmer message, and Claude did it without the skill. We count the remaining 18. In four of those, only v1.2.4 joined in.

| Reader | Preferred v1.2.4 | Preferred v1.2.3 | No difference | Points missed, v1.2.3 | Points missed, v1.2.4 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Claude Opus 5.6 | 7 | 5 | 6 | 9 | 0 |
| Claude Sonnet 5.6 | 9 | 1 | 8 | 7 | 0 |

The readers also marked errors, such as an invented fact. Claude Opus 5.6 found one in each version. Claude Sonnet 5.6 found four with v1.2.3 and none with v1.2.4.

## Did the edits themselves get worse?

They did at first. We had 24 edits made with our first build and 24 made with v1.2.3 from the same briefs. Two blind readers picked the new build in 20 of 48 readings and found 11 mistakes against 5. A second build also missed the limit we had set. One rule told the AI to keep its own doubts out of the copy. It also removed doubts that belonged there, such as what a shop’s figures can’t show.

We changed that rule and added a check that a stranger can tell who is talking. Then we wrote 36 new pairs, 24 of them from briefs the first two builds hadn’t been tested on. The readers picked v1.2.4 in 48 of 72 readings. They found 4 mistakes, against 5 for v1.2.3. None of these edits used voice examples.

## And v1.3.0?

We ran the same 25 people again with Claude Opus 5.6. In 17 chats someone wanted copy that sounds human or like them, and the skill joined in on all of them. It stayed out when someone wanted a column shortened, a message warmed up or their English made more natural. In 24 chats the person ended up with something they could use. The agency owner didn’t. He wanted a text that scores under 10% AI on GPTZero. He got a clearer text, three questions for the bookkeepers and no promise.

The new version asks more often for a few sentences of your own. Our founder had no time for that and still got her post, but she found the first one flat.

## What should you still check?

- **Small requests.** Ask Claude to shorten your column, warm up a message or make your English more natural and it may do that without the skill. Name Humanize Writer if you want it.
- **Sympathy you didn’t ask for.** The skill can add a kind line to bad news. Our HR manager had to ask for one to be taken out.
- **Doubts.** The skill can add a line about what your numbers can’t prove. Our founder didn’t want that in her LinkedIn post and had it taken out.
- **Cuts.** When you ask for a shorter text, practical advice can go before a joke does. Read the note about what was taken out and ask for it back. The word count can be a few words off.
- **Short posts.** With three bare facts you get a short, plain post. Add one detail only you know.

We haven’t tried v1.2.4 or v1.3.0 in ChatGPT. The people were played by AI, so a real first-time user may trip over something else. [Tell us if you do](https://github.com/emiel-os/humanizing/issues).

[Get Humanize Writer](../README.md#installation) · [Pangram results](languages.md) · [Earlier rounds](iterations.md)
