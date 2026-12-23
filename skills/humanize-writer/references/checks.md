# Local checks

From the skill folder, with Node available, keep receipts and drafts outside the source folder. Use one `--source` per approved file or `--sources-dir` for a clean single-author collection. Run the first command for any edit, whoever wrote the draft. Pass the original draft to `--brief` and the edited text to `--draft`. Keep the separate factual brief for the editorial review. Save the exact fixed final CTA as a separate plain text line when there is one. Omit `--cta-file` when there is none, or when the request adds or replaces that line, and check it by eye. Use the second command only when the author requests a close cut of original wording.

```sh
node bin/human-span-check.cjs check --brief original.txt --draft edit.txt --source examples.txt --cta-file cta.txt
node bin/human-span-check.cjs check --strict --draft edit.txt --source human-original.txt --cta-file cta.txt
```

When editing with `--brief`, list the protected wording **before** editing. That means sentences a person wrote, quotes you keep, agreed wording and lines the writer marked. Never list sentences only because an AI draft contains them. Leave out wording that requires correction, translation or a requested cut. If there are any to preserve, put them in a private UTF-8 file outside the source folder. If a sentence has a correction in it, put the unchanged words before it on one line and the unchanged words after it on the next. Use one exact passage per line and add `--keep-file keep.txt` to the first command. Keep the same list throughout the edit. The writer need not supply it.

The tool counts each distinct literal passage in the extracted original and edit. It ignores blank lines and surrounding whitespace in the list. It rejects missing wording, changes in punctuation or case, and changed occurrence counts. The check matches substrings. It cannot tell whether a passage moved, gained a misleading prefix or suffix, or now describes the wrong person. Read the surrounding text. Restore lost wording and repeat the check. If a requested correction changes how often an identical line occurs, take that line off the list and compare it by hand. If a factual correction invalidates a protected line, resolve the conflict first. Never restore an error to pass the check. If local checks are unavailable, compare the protected passages by hand.

With `--brief`, inspect added and missing quantities against the original, even if a number occurs in a voice example. Review every paragraph by meaning and voice. The nested strict wording check measures literal overlap only. A low overlap is fine for fresh phrasing. Never paste source paragraphs to improve the number. High overlap cannot certify a good edit or who wrote it. A fixed CTA must match the final line of both files. The checker excludes that line from the overlap measurement.

For source-only cuts, use the actual human passage being trimmed as the source. Inspect every flagged paragraph, including short ones. Strict mode requires 75% overlap, limits consecutive unmatched words to 15 and flags unfamiliar quantities. Keep unsupported facts out even on a pass. With fewer than 20 source words, no terminal or no original file, do the same editorial review manually. Use `--allow-short` for an edit under 15 words. Do not claim a check ran when it did not.

Use the same editorial checks in every language. The optional tool compares Unicode text, including combining marks and decimal digits. Its word boundaries are approximate, especially where words run together without spaces. It recognises some number words in Dutch and English. Read quantities, units and dates in the original language even when the tool finds no differences. Never translate a draft to run a check.

Read the output of the current run. If it reports an error, ignore any existing receipt. An input error can leave the file from a previous run in place.

The check cannot verify meaning, tone, attribution or detector results. Previous examples in lift-and-trim-methodology.md describe individual edits. Never promise a score or publish automatically.
