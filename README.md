# Humanize Writer

**Write about a new subject in the words you use at work.**

Give your AI posts, support replies, voice notes or transcripts of your team explaining things. Humanize Writer helps you build a private voice bank from real passages. Start with a brief or an AI draft. The AI can work out a new example even if you've never written about the subject before.

**In our 21 December test, Pangram 4.1 marked 9 of 12 edits as 100% Human Written.** The glossary page scored 3%. On 22 December the highest of four landing page edits scored 87% Human. [See every round, including the short texts that scored worse](research/iterations.md).

<p align="left">
  <a href="https://github.com/emiel-os/humanizing/releases/latest/download/humanize-writer.zip">
    <img src="https://img.shields.io/badge/Download_Skill-.zip-76FF02?style=for-the-badge&labelColor=000000" alt="Download Skill (.zip)" />
  </a>
  <a href="#claude">
    <img src="https://img.shields.io/badge/Use_with-Claude_Desktop-111111?style=for-the-badge&logo=anthropic&logoColor=FFFFFF" alt="Use with Claude Desktop" />
  </a>
  <a href="#claude-code">
    <img src="https://img.shields.io/badge/Install_in-Claude_Code-111111?style=for-the-badge&logo=anthropic&logoColor=76FF02" alt="Install in Claude Code" />
  </a>
  <a href="#chatgpt">
    <img src="https://img.shields.io/badge/Use_with-ChatGPT-111111?style=for-the-badge&logo=openai&logoColor=FFFFFF" alt="Use with ChatGPT" />
  </a>
  <a href="#codex-and-other-editors">
    <img src="https://img.shields.io/badge/Works_with-Codex_%7C_Cursor_%7C_Antigravity-262626?style=for-the-badge" alt="Works with Codex, Cursor, Windsurf, Antigravity" />
  </a>
</p>

**[Download the free skill ZIP](https://github.com/emiel-os/humanizing/releases/latest/download/humanize-writer.zip)** · [Installation](#installation) · [Pangram results](#pangram-results)

## Can I write in another language?

Yes. Ask for the language you want. If you ask in Dutch for a shorter version of an English email, the email stays in English. If you ask for Dutch, the skill writes in Dutch. It looks for a similar email you actually wrote in that language first.

Only have examples in another language? It can still pick up how you handle a problem. Say you usually tell a customer whether they’ll be charged before explaining why. That decision travels better than a literal translation of your favourite expression.

We tested English and Dutch. In our [six new English tests](research/languages.md), Pangram marked four candidate edits as 100% Human Written. A blind AI reviewer preferred all six first drafts. We added an instruction to keep a good line and edited all twelve English and Dutch drafts again. Those final edits have no Pangram score and weren’t part of the blind review.

## How Lift-and-Trim works

Imagine your product now lets a studio move a class to a different room. Your AI gets the product facts from the brief. It gets ideas about how to explain them from examples of how you or your team write and talk.

**Lift.** Find how you make a point. Maybe you start with the question a customer asks when something goes wrong. Keep the original examples available so the AI can see how you do it.

**Write.** Use that habit on a new subject. In our test, two students check in for a ceramics class and go for coffee. While they're out, the class moves. The booking page now lists the new room.

> But how likely are those two to have another look at your booking page on their way back?

**Trim.** Cut the repeated explanation. Keep the click the owner needs to make.

> We only let your students know if you choose 'Notify students'.

[Read all three versions of this email](research/05.md). Someone goes for coffee in every one of them.

## Would you publish the one that scored 100%?

A Dutch product page in our test lets you compare two floor plans. The edit says you can see how much room is left to walk past the dining table. Could you click to get that in centimetres? The brief never said so.

We kept the dining table in the example and changed the advice. Describe what the customer can compare. Leave the measuring tool out. The original edit still has its 100% Pangram label in the [test record](research/twelve-edits.md).

Humanize Writer now checks what a reader could infer from a result. It looks for an example of how you explain a similar choice and keeps the numbers with the right test. [See how the skill changed](research/iterations.md).

## Try it on your next text

Add a few examples you trust to a private project. Decide which passages you want to keep. Use only material you're allowed to share. Leave out confidential details, AI drafts, summaries and other speakers. Choose either your own voice or your team's.

> Use Humanize Writer. Build a voice bank from the passages I wrote or said myself. Show me what you'd keep. Once I approve the selection, use it to turn the brief below into a customer email. Keep the facts, the exception and the deadline.

Already have your examples in a project? Try [the short prompt](research/prompts.md) too.

## Pangram results

[See the December test log](research/iterations.md) · [Read all twelve results](research/twelve-edits.md) · [Read the scored page text](research/page-text.txt)

### Earlier experiment with eight briefs

GPT 6.3 Astra wrote separate first drafts for eight briefs in Dutch and English. A received the brief alone. B added a short prompt and the writer's examples. C added the skill to B. Each percentage is the share of the entire draft Pangram 4.1 marked Human Written.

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

All 24 texts were written by AI. The scores cover one person's examples and one model. [See the method, full texts and the post that scored 0%](FIELD-NOTES.md).

## Installation

Upgrading from `humanize-lift-and-trim`? Install `humanize-writer` and disable the older skill to avoid duplicate suggestions. Your private voice bank stays where you saved it.

[Choose Claude, ChatGPT, Claude Code, Gemini or Microsoft Copilot](https://www.onesecpmm.com/fngood-labs#install). You can also copy the instructions into a chat.

### Claude

[Download the skill ZIP](https://github.com/emiel-os/humanizing/releases/latest/download/humanize-writer.zip). In Claude, open **Customize**, then **Skills**, choose **Add** and select **Upload skill**. Upload the ZIP and turn the skill on.

If your sidebar shows **Plugins** without **Upload skill**, open **Plugins**, choose **Add** and select **Add marketplace**. Enter `emiel-os/humanizing` and add `humanize-writer`. [Claude custom skill guide](https://claude.com/docs/skills/how-to#upload-the-skill) · [Claude plugins guide](https://claude.com/docs/plugins#find-and-add-a-plugin)

### ChatGPT

If your workspace supports [ChatGPT Skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), open **Plugins**, choose **Skills**, then **Add** and **Upload from your computer**. Otherwise, add [SKILL.md](skills/humanize-writer/SKILL.md) as a file in a private Project. In Project instructions, write “Use the attached SKILL.md when editing my copy. Compare the edits manually if you cannot run the checker.” Keep approved examples in the same project.

### Claude Code

```sh
npx skills add emiel-os/humanizing -a claude-code
```

You can also use the Claude Code plugin commands.

```text
/plugin marketplace add emiel-os/humanizing
/plugin install humanize-writer@emiel-os
```

### Codex and other editors

```sh
npx skills add emiel-os/humanizing
```

Choose your installed agent. For a manual Codex install, unzip the folder into `~/.agents/skills/`. Start a new session and ask for `humanize-writer`.

## Keep your voice for next time

Ask the skill to save a private profile with the original excerpts. Use your own voice notes, emails, comments, support replies or transcripts. Keep separate folders for each author or business. When those files are available next time, the skill goes straight to the edit. It asks for missing material only when needed.

Use material you can share with your AI provider. Remove personal and confidential details first. Keep notes and check reports outside public repos. The optional checker runs locally. No detector subscription is required.

After your first draft with a new private voice bank, you may see one optional feedback link outside the copy. Ignore it and there is no reminder. Where permitted, the skill remembers the offer with an empty file at `~/.humanize-writer/feedback-offered` or a private app preference. Without reliable private storage it skips the question.

The skill sends no usage reports. Opening the link visits the Onesec site with its usual web analytics. If you choose **Yes**, **Almost** or **No** there, the page counts that choice in Framer Analytics. No draft, source file, account or written explanation is required.

## Check the edit locally

With Node 20 or later, run this from the repository root. Store the files outside your public repository. Replace the example paths with your own.

```sh
node skills/humanize-writer/bin/human-span-check.cjs check \
  --brief ../original.txt --draft ../edit.txt --source ../email.txt \
  --cta-file ../cta.txt
```

- A fixed call to action goes on its own final line in both versions. Save that line in the CTA file. Leave out `--cta-file` if you have no fixed ending.
- `--brief` compares quantities with the original. Check additions and omissions, including repetitions. The report always requires an editorial review. A successful command means the comparison ran without quantity changes. Read the two texts side by side to check attribution, dates, scope and meaning. Even a score assigned to the wrong product can contain exactly the right numbers.
- `literal_check` shows wording shared with the voice samples, paragraph by paragraph. A low overlap can be appropriate when the author is covering a new subject. For a close cut of a human text, use `check --strict --draft ../edit.txt --source ../human-original.txt`. Point the source at the actual human passage you are trimming. Leave the AI draft out of the source set. The original `check` and `audit` commands remain available.

The checker recognises common digits, suffixes and some English and Dutch number words. It cannot check every unit or infer how a phrase sounds. Run `npm test` to test or `npm run bundle` to rebuild the ZIP.

Created by [Emiel Heinsbroek](https://github.com/emiel-os), founder of [Onesec PMM](https://www.onesecpmm.com), with fngood Labs. [MIT license](LICENSE).
