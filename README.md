# Humanize Writer

**Make your AI sound like you.**

Give it a pile of emails, posts and transcripts of you or your team talking. Humanize Writer uses those examples to write about something you’ve never covered before.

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

**Pick examples that fit the job.** For a support email, the skill looks at replies you’ve actually sent. It can borrow a turn of phrase or the order you explain things in. Then it writes a new reply from the facts in your brief and cuts what gets in the way.

**Keep what you wrote.** Your own sentences stay as they are unless you ask for a change. Name Humanize Writer when you ask for a shorter version. It takes out whole sentences and tells you which ones. If you don’t say who wrote a draft, the skill asks first. From an AI draft, it keeps the facts and the points that help your reader. Then it writes new sentences around them. If the draft says “We may try it in August”, the edit can’t promise an August launch. A better detector score is never a reason to change a fact or make something up. Review the result before you send it.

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

### Pangram 4.2 labels all 12 edits as AI.

GPT 6.3 Astra wrote six drafts in English and six in Dutch. We tried emails, LinkedIn posts, help articles, product pages, support replies, a release note and a newsletter. We asked the same model to edit each draft with Humanize Writer v1.2.1.

Pangram 4.1 scored 10 of the 12 edits higher than the draft. Six edits got 100% Human Written. Pangram released version 4.2 on 23 December, so we scanned the same 24 texts again the next morning.

**All 12 drafts and all 12 edits came back as 100% AI. That includes the six edits that scored 100% human in 4.1.**

AI wrote both versions, so Pangram 4.2 labelled every one of them correctly. Use Humanize Writer to make AI copy sound like you. Don’t count on it to get a text past a detector.

We also scanned 24 edits made with v1.2.3 from 12 newer briefs. GPT 6.3 Astra made half of them and Claude Opus 5.6 the other half. One edit got 100% Human Written, two got 54% and 18%, and 21 got 0%. Of 12 edits Claude Opus 5.6 made with v1.2.4, one got 20% and the rest 0%. The v1.2.4 edits were made without voice examples. [See the 4.2 scores](research/languages.md#what-changed-with-pangram-42).

The table below shows the 4.1 scores, as the share of each text Pangram labelled human. In 4.2 every text in it scored 0%. Open a row to read the pair.

| Text · language | AI draft, 4.1 | With skill, 4.1 |
| --- | ---: | ---: |
| [Bookshop support reply · EN](research/writing-en01.md) | 0% | 0% |
| [Onboarding LinkedIn post · EN](research/writing-en02.md) | 0% | 68% |
| [Recording help article · EN](research/writing-en03.md) | 10% | 100% |
| [Floor plan product page · EN](research/writing-en04.md) | 11% | 100% |
| [Repair café email · EN](research/writing-en05.md) | 0% | 29% |
| [Chapter release note · EN](research/writing-en06.md) | 0% | 50% |
| [Bike repair email · NL](research/writing-nl01.md) | 0% | 100% |
| [Podcast LinkedIn post · NL](research/writing-nl03.md) | 0% | 100% |
| [CSV import help article · NL](research/writing-nl05.md) | 14% | 42% |
| [Drawing comparison product page · NL](research/writing-nl07.md) | 0% | 0% |
| [Class transfer support reply · NL](research/writing-nl09.md) | 0% | 100% |
| [Course feedback newsletter · NL](research/writing-nl11.md) | 17% | 100% |

In Pangram 4.1, the earlier skill reached 100% on eight of these drafts and the prototype on nine. Version 1.2.1 reached it on six. Before that release, we added instructions to keep good sentences and check claims against the brief. We can’t tell from one run per draft whether that explains the difference. Later we ran the same 12 drafts through v1.2.2. In 4.1 its six English edits scored between 0% and 10%. In Dutch, three edits reached 100% and the others scored 75%, 17% and 0%.

[Compare all 48 texts](research/languages.md) · [Download the 4.1 scores](research/languages.csv) · [Download the 4.2 scores](research/pangram-4-2.csv) · [Test history](research/iterations.md)

## Does it work for someone who just downloaded it?

Before v1.2.4 we had Claude play 25 fictional people in fresh chats. A founder on her phone at 11 pm. A volunteer of 67 with a newsletter. A pharmacist with a leaflet, and a student whose own thesis got flagged as AI.

- **It joins in when you need it.** In 26 chats, someone wanted copy that sounds human or like them and didn’t name the skill. Claude used v1.2.3 in 18 of them and v1.2.4 in all 26.
- **It asks less.** One question if it matters who wrote the draft. If nobody knows, you still get a version you can use.
- **It’s clear about detectors.** Ask whether it gets a text past one and you get a short answer. Nobody can promise that.

[Read what went wrong and what still does](research/dry-runs.md).

## Can I write in another language?

Ask for the language you want. Examples in that language work best. With examples in another language, the skill can still pick up habits like answering a customer’s question first. We tested English and Dutch. If you ask in Dutch to shorten an English email, the email stays in English unless you ask for a translation.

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
