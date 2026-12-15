# Let AI write like you.

Already happy with what your AI draft says? Give it to Lift-and-Trim with one email you wrote. It keeps the argument, facts and order, then uses your examples to write new sentences. The email can be about something else entirely.

**Try it.** “Humanize this draft. Keep the example, the caveat and the last line. Here’s how I explained something else to a customer.”

<p align="left">
  <a href="https://github.com/emiel-os/humanizing/releases/latest/download/humanize-lift-and-trim.zip">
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

**[Download the free skill ZIP](https://github.com/emiel-os/humanizing/releases/latest/download/humanize-lift-and-trim.zip)** · [Installation](#installation) · [Pangram results](#pangram-results)

## What if you’ve never written about this before?

Suppose you’re announcing a feature. Here’s the **AI draft**.

> Starting Monday, reviewers will have the ability to reopen resolved comments for up to seven days. This functionality is initially available exclusively on the web.

Here’s a **sent email** about a completely different subject.

> You know that slightly awkward moment when you send someone a calendar invite and then realise you’re the one who can’t make it? That was me this morning. Tuesday any good?

**The edited post**

> You know that comment you marked as resolved a bit too early? As of Monday, if you’re the reviewer, you’ve got seven days to reopen it. Just on the web for now.

The model borrowed the way the writer starts with a familiar mistake. The date, time limit and web restriction came from the draft. The calendar story stayed in the email.

**Now ask for homepage copy** using the same inputs.

> **Marked a comment as resolved too soon?**
>
> Starting Monday, reviewers have seven days to reopen it. Web only for now.

Both examples are fictional. You can reuse the same voice for a new subject, or ask for an edit using only your original words. Lift-and-Trim keeps AI drafts and summaries out of the voice examples. Tell it which material is yours when the source is mixed.

## Pangram results

These are earlier tests of edits made by selecting and trimming sentences. They predate the new voice editing workflow in 1.4. A detector label describes a particular text. It cannot tell you if the text sounds like you.


| Source | AI rewrite | Lift-and-Trim |
| --- | --- | --- |
| Dutch B2B copy | 100% AI | **100% Human Written** |
| English founder interview | 100% AI | **100% Human Written** |
| Dutch website, six pages¹ | 99.2% AI | 96.2% Human Written |

¹ A separate field test. These are averages across six pages, with 27% fewer words overall after editing. The first two comparisons use individual samples. Results vary. A detector label cannot establish who wrote a text.

[All 16 examples, the site test and the short emails](skills/humanize-lift-and-trim/references/lift-and-trim-methodology.md) · Pangram 4.1, December 2026.

## Installation

### Claude

[Download the ZIP](https://github.com/emiel-os/humanizing/releases/latest/download/humanize-lift-and-trim.zip). In Claude, open **Customize → Skills → + → Create skill → Upload a skill**. Choose the ZIP and enable it. [Claude instructions](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

### ChatGPT

If your workspace supports [ChatGPT Skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), open **Skills → Add → Upload from your computer**. Otherwise, add [SKILL.md](skills/humanize-lift-and-trim/SKILL.md) as a file in a private Project. In Project instructions, write “Use the attached SKILL.md when editing my copy. Compare the edits manually if you cannot run the checker.” Keep approved examples in the same project.

### Claude Code

```sh
npx skills add emiel-os/humanizing -a claude-code
```

Alternatively use the Claude Code plugin commands:

```text
/plugin marketplace add emiel-os/humanizing
/plugin install humanize-lift-and-trim@emiel-os
```

### Codex and other editors

```sh
npx skills add emiel-os/humanizing
```

Choose your installed agent. For a manual Codex install, unzip the folder into `~/.agents/skills/`. Start a new session and ask for `humanize-lift-and-trim`.

## Keep your voice for next time

Ask the skill to save a private profile with the original excerpts. Use your own voice notes, emails, comments, support replies or transcripts. Keep separate folders for each author or business. When those files are available next time, the skill goes straight to the edit. It asks for missing material only when needed.

Use material you can share with your AI provider. Remove personal and confidential details first. Keep notes and check reports outside public repos. Only the optional checker runs entirely locally. No detector subscription is required.

## Check the edit locally

With Node 20 or later, run this from the repository root. Store the files outside your public repository. Replace the example paths with your own.

```sh
node skills/humanize-lift-and-trim/bin/human-span-check.cjs check \
  --brief ../original.txt --draft ../edit.txt --source ../email.txt \
  --cta-file ../cta.txt
```

- A fixed call to action goes on its own final line in both versions. Save that line in the CTA file. Leave out `--cta-file` if you have no fixed ending.
- `--brief` compares quantities with the original. Check additions and omissions, including repetitions. The report always requires an editorial review. A successful command means the comparison ran without quantity changes. Read the two texts side by side to check attribution, dates, scope and meaning. Even a score assigned to the wrong product can contain exactly the right numbers.
- `literal_check` shows wording shared with the voice samples, paragraph by paragraph. A low overlap can be appropriate when the author is covering a new subject. For a close cut of a human text, use `check --strict --draft ../edit.txt --source ../human-original.txt`. Point the source at the actual human passage you are trimming. Leave the AI draft out of the source set. The original `check` and `audit` commands remain available.

The checker recognises common digits, suffixes and some English and Dutch number words. It cannot check every unit or infer how a phrase sounds. Run `npm test` to test or `npm run bundle` to rebuild the ZIP.

Created by [Emiel Heinsbroek](https://github.com/emiel-os), founder of [Onesec PMM](https://www.onesecpmm.com), with fngood Labs. [MIT license](LICENSE).
