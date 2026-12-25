# Humanize Writer

**Make your AI sound like you.**

Give it an AI draft and something you’ve written or said about the subject. An old email or a messy voice note will do. Humanize Writer builds the text around sentences you really wrote or said.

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

## Try it on your next text

> “Here are a few emails I sent to customers and a transcript of my last demo. Use Humanize Writer to turn the release notes into an email I’d send. Keep the dates and prices exactly as they are.”

Save the examples you like in a private project. Next time, just ask for Humanize Writer and give it the new brief or draft. Use material you have permission to share. Leave sensitive details out. Your AI app’s data settings apply.

## How we built Humanize Writer

### Lift-and-Trim

**Start with what you’ve already said.** Have you written or said something about this subject before? The skill first works out what your reader needs to know. Then it looks up how you put it and uses your sentences wherever they fit. “I was thinking of maybe adding a second evening” becomes “I may add a second evening”. What doesn’t help the reader goes.

**No words of your own yet?** The skill writes a first version from your brief and asks two or three questions. Answer them the way you’d tell a friend, typed or spoken. Your answers go into the text. For the tone, it looks at how you’ve handled a similar job, such as a support reply you really sent.

**Did you write the draft yourself?** Then your sentences stay as they are unless you ask for a change. Name Humanize Writer when you ask for a shorter version. It takes out whole sentences and tells you which ones. If you don’t say who wrote a draft, the skill asks first. From an AI draft, it keeps the facts and the points that help your reader. Then it writes new sentences around them. If the draft says “We may try it in August”, the edit can’t promise an August launch. A better detector score is never a reason to change a fact or make something up. Review the result before you send it.

In a test of v1.2.1, a bookshop had to move a reading. Would sending the new date cost another 70 credits? The draft had the answer. The edit cut the opening sentence from 21 words to seven and moved the dates further down.

> **AI draft** “No, you won’t spend another 70 credits to let readers know the reading has moved from 6 May to 13 May.”
>
> **With skill** “No, you won’t spend another 70 credits.”

[Read all four replies](research/writing-en01.md).

After the writing tests, we wanted to see how much the wording varies across different kinds of work. In the first 80 words of 2,000 published texts, how often did the writer say “you”?

- **939 of 1,000** GitHub documentation pages from December 2021 used “you”, “your” or a related form.
- **30 of 1,000** Dutch news articles published by Statistics Netherlands before 2022 used a form like “je” or “u”.

The language, publisher and purpose all varied. We can’t say which explains the gap. We used these texts for the count alone. [Sources and method](research/languages.md#what-we-counted).

## Pangram results

### 74 of 77 edits came back 100% human in Pangram 4.2.

Pangram released version 4.2 on 23 December. It labelled all 12 edits we’d published from v1.2.1 as 100% AI. That was fair, because AI had written every sentence. So we rebuilt the skill around sentences the writer already has.

We took 77 texts that people really wrote or said, in seven languages. AI wrote a draft for a new job with the same facts, such as a speech, an FAQ page, a job ad or a complaint. Then Humanize Writer v1.3.0 edited that draft with the person’s own text next to it. We scanned the first answer, once. We used 50 of the 77 jobs while building the skill. The other 27 were new.

| What the skill got | Edited by | 100% human in Pangram 4.2 |
| --- | --- | ---: |
| Nothing. The AI draft itself, for 27 jobs | Nobody | 0 of 27 |
| The writer’s own text, 77 jobs | Claude Opus 5.6 | **74 of 77** |
| The 27 new jobs | Claude Opus 5.6 | 26 of 27 |
| The same 27 | Claude Sonnet 5.6 | 25 of 27 |
| The same 27 with the previous version, v1.2.4 | Claude Opus 5.6 | 17 of 27 |
| 10 of those 27 | Gemini 4 | 10 of 10 |
| Only an AI draft, 10 jobs | Claude Opus 5.6 | 0 of 10 |
| The same 10 after three answers. AI played the writer and copied sentences from the original text | Claude Opus 5.6 | 9 of 10 |
| 16 new jobs with the skill, 10 of them from the 27 | Claude Opus 5.6 | 14 of 16 |
| The same 16 **without the skill**, with the same draft and own text | Claude Opus 5.6 | 14 of 16 |

**You need something of your own.** An old email, a post or a voice note about the subject. If you only have an AI draft, the skill asks two or three questions and uses your answers. Skip those and the text will still read as AI. We tried that on 10 jobs. Seven got 0% human and the best got 50%.

**The score comes from your words, not from the skill.** Claude Opus 5.6 without the skill, given the same texts, scored the same: 14 of 16 each. Two AI readers compared 27 pairs without knowing which was which, and picked the text without the skill 31 times out of 54. The difference was in the facts. Two AI checkers found a serious mistake in five of the 27 texts without the skill, such as a tip for somebody else that became something the writer had done. With the skill they found none. [See the comparison](research/own-words.md#what-happens-without-the-skill).

In a typical edit, six in ten words sat in phrases the writer had really used. Nobody can promise you a score, and the next version of Pangram may judge differently. We haven’t tested v1.3.0 with GPT.

[Read how we tested, and where it goes wrong](research/own-words.md) · [Download the scores](research/own-words.csv) · [The older tests, with Pangram 4.1](research/languages.md) · [Test history](research/iterations.md)

## Does it work for someone who just downloaded it?

We had Claude play 25 fictional people in fresh chats, for v1.2.4 and again for v1.3.0. A founder on her phone at 11 pm. A volunteer of 67 with a newsletter. A pharmacist with a leaflet, and a student whose own thesis got flagged as AI.

- **It joins in when you need it.** In 26 chats, someone wanted copy that sounds human or like them and didn’t name the skill. Claude used v1.2.3 in 18 of them and v1.2.4 in all 26. With v1.3.0 we ran 17 of those chats again and it joined in on every one.
- **It asks when it has to.** One question if it matters who wrote the draft. If you have nothing of your own, two or three about the subject. Skip them and you still get a version you can use.
- **It’s clear about detectors.** Ask whether it gets a text past one and you get a short answer. Nobody can promise that.

[Read what went wrong and what still does](research/dry-runs.md).

## Can I write in another language?

Ask for the language you want. Examples in that language work best. With examples in another language, the skill can still pick up habits like answering a customer’s question first. We tested English and Dutch most, plus four texts each in German and French, three in Spanish and one each in Portuguese and Russian. If you ask in Dutch to shorten an English email, the email stays in English unless you ask for a translation.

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
- `--brief` compares quantities with the original. Check additions and omissions, including repetitions. The report always requires an editorial review. A successful command means the checker found no differences in the quantities it recognises or in any passages you protected. Read the two texts side by side to check attribution, dates, scope and meaning. Even a score assigned to the wrong product can contain exactly the right numbers.
- With `--brief`, add `--keep-file ../keep.txt` to protect wording. Put one exact sentence or heading from the original on each line. The checker counts exact text matches in both versions and flags any difference in count. Read the surrounding words too. “Eligibility” still matches “Eligibility exceptions”.
- `literal_check` shows wording shared with the voice samples, paragraph by paragraph. A low overlap can be appropriate when the author is covering a new subject. For a close cut of a human text, use `check --strict --draft ../edit.txt --source ../human-original.txt`. Point the source at the actual human passage you are trimming. Leave the AI draft out of the source set. The original `check` and `audit` commands remain available.

The checker recognises common digits, suffixes and some English and Dutch number words. It cannot check every unit or infer how a phrase sounds. Run `npm test` to test or `npm run bundle` to rebuild the ZIP.

Created by [Emiel Heinsbroek](https://github.com/emiel-os), founder of [Onesec PMM](https://www.onesecpmm.com), with fngood Labs. [MIT license](LICENSE).
