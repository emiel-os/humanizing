#!/usr/bin/env node
'use strict';

// Built-in local sentence checker for humanize-writer (no external API needed).
// Built by Emiel Heinsbroek (Onesec PMM + fngood Labs). MIT License.
// Node.js 20 built-ins only. Every subcommand prints one JSON object.
// Exit codes: 0 = ok / pass, 1 = rewrite / no_human_source / error, 2 = usage error.

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

// Standalone reader-copy extractor (inlined so this CLI has zero external dependencies).
const WEBCOPY_MARKER_RE = /<!--\s*webcopy:\s*(begin|end)\s*-->/gi;
const FRONTMATTER_RE = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/;
const JSON_SKIP_KEYS = new Set([
  "id", "pageId", "slug", "href", "url", "src", "path", "route", "canonical",
  "icon", "kind", "key", "factKey", "variant", "accent", "theme", "shader",
  "tone", "status", "wave", "type", "target", "rel", "method", "action",
  "className", "style", "width", "height", "format", "mime", "hash", "sha256",
]);

function countSimpleWords(text) {
  const trimmed = String(text || "").trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function collectJsonCopyStrings(node, out, keyName = "") {
  if (node === null || node === undefined) return;
  if (typeof node === "string") {
    if (JSON_SKIP_KEYS.has(keyName)) return;
    const trimmed = node.trim();
    if (!trimmed) return;
    if (/^(https?:\/\/|\/|mailto:|tel:|#|#[0-9a-f]{3,8}$)/i.test(trimmed)) return;
    if (countSimpleWords(trimmed) < 3 && !/[.!?]$/.test(trimmed)) return;
    out.push(trimmed);
    return;
  }
  if (Array.isArray(node)) {
    for (const item of node) collectJsonCopyStrings(item, out, keyName);
    return;
  }
  if (typeof node === "object") {
    if (typeof node.fact === "string" && Object.keys(node).length <= 2) return;
    for (const [k, v] of Object.entries(node)) {
      if (JSON_SKIP_KEYS.has(k)) continue;
      collectJsonCopyStrings(v, out, k);
    }
  }
}

function extractCopy(rawInput, { rawMode = false, filePath = "" } = {}) {
  if (typeof rawInput !== "string") {
    return { ok: false, reason: "invalid_text", message: "Input must be a UTF-8 string." };
  }
  if (rawInput.includes("\u0000")) {
    return { ok: false, reason: "invalid_text", message: "Input contains NUL bytes and looks binary." };
  }
  const clean = rawInput.replace(/^\uFEFF/, "");
  if (rawMode) {
    const text = clean.trim();
    return { ok: true, text, extraction: "raw", block_count: text ? 1 : 0, text_sha256: sha256Hex(text) };
  }

  const ext = filePath ? path.extname(filePath).toLowerCase() : "";
  if (ext === ".json") {
    let parsed;
    try {
      parsed = JSON.parse(clean);
    } catch (err) {
      return { ok: false, reason: "invalid_json", message: `Failed to parse JSON copy file: ${err.message}` };
    }
    const parts = [];
    collectJsonCopyStrings(parsed, parts);
    const text = parts.join("\n\n").trim();
    return { ok: true, text, extraction: "json-copy", block_count: parts.length, text_sha256: sha256Hex(text) };
  }

  WEBCOPY_MARKER_RE.lastIndex = 0;
  const markers = [];
  let markerMatch;
  while ((markerMatch = WEBCOPY_MARKER_RE.exec(clean)) !== null) {
    markers.push({
      kind: markerMatch[1].toLowerCase(),
      start: markerMatch.index,
      end: markerMatch.index + markerMatch[0].length,
    });
  }
  if (markers.length > 0) {
    const blocks = [];
    let openStart = -1;
    for (const marker of markers) {
      if (marker.kind === "begin") {
        if (openStart !== -1) {
          return {
            ok: false,
            reason: "malformed_webcopy_markers",
            message: "Nested <!-- webcopy: begin --> marker before closing previous block. Fix markers or pass --raw.",
          };
        }
        openStart = marker.end;
      } else {
        if (openStart === -1) {
          return {
            ok: false,
            reason: "malformed_webcopy_markers",
            message: "Unexpected <!-- webcopy: end --> marker without a matching begin. Fix markers or pass --raw.",
          };
        }
        const body = clean.slice(openStart, marker.start).trim();
        if (body) blocks.push(body);
        openStart = -1;
      }
    }
    if (openStart !== -1) {
      return {
        ok: false,
        reason: "malformed_webcopy_markers",
        message: "Unclosed <!-- webcopy: begin --> marker. Fix markers or pass --raw.",
      };
    }
    if (blocks.length === 0) {
      return {
        ok: false,
        reason: "empty_webcopy_markers",
        message: "Found webcopy markers but no text inside them.",
      };
    }
    const text = blocks.join("\n\n");
    return { ok: true, text, extraction: "webcopy-markers", block_count: blocks.length, text_sha256: sha256Hex(text) };
  }

  if (FRONTMATTER_RE.test(clean)) {
    const text = clean.replace(FRONTMATTER_RE, "").trim();
    return { ok: true, text, extraction: "markdown-body", block_count: text ? 1 : 0, text_sha256: sha256Hex(text) };
  }

  const text = clean.trim();
  return { ok: true, text, extraction: "plain", block_count: text ? 1 : 0, text_sha256: sha256Hex(text) };
}

const DEFAULT_MIN_RETENTION = 0.50;
const DEFAULT_MAX_UNANCHORED_RUN = 30;
const FLOOR_MIN_RETENTION = 0.40;
const FLOOR_MAX_UNANCHORED_RUN = 35;
const STRICT_MIN_RETENTION = 0.75;
const STRICT_MAX_UNANCHORED_RUN = 15;
const DEFAULT_MIN_NGRAM = 3;
const MIN_DRAFT_WORDS = 15;
const MIN_SOURCE_WORDS = 20;
const SHORT_STRUCTURAL_MAX_WORDS = 10;
const INTACT_SPAN_MIN_WORDS = 8;
const MOSAIC_MIN_BODY_WORDS = 40;
const MOSAIC_MIN_LONGEST_SPAN = 10;
const MOSAIC_MIN_MEAN_SPAN = 5.5;

const DEFAULT_SOURCE_EXTS = new Set(['.md', '.mdx', '.txt', '.json', '.vtt', '.srt', '.eml', '.csv']);
const DEFAULT_DRAFT_EXTS = new Set(['.md', '.mdx', '.txt', '.json']);
const QUARANTINE_DIRS = new Set(['quarantine', '_quarantine']);
const IGNORED_DIRS = new Set(['.git', 'node_modules', '.next', '.astro', 'dist', 'build', '.cache', '.vercel', ...QUARANTINE_DIRS]);
const IGNORED_JSON_NAMES = new Set([
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'jsconfig.json',
  'manifest.json',
  'plugin.json',
  'marketplace.json',
  'config.json',
]);
const IGNORED_SOURCE_META_NAMES = new Set([
  'readme.md',
  'voice-profile.md',
  'voice-profile.json',
  'profile.json',
]);

// Pure spoken hesitation fillers trimmed in a secondary source index so removing "um"/"uh"/"eh"
// during Lift-and-Trim does not break a contiguous verbatim human span.
const HESITATION_TOKENS = new Set([
  'uh', 'uhh', 'um', 'umm', 'uhm', 'erm', 'eh', 'ehm', 'mm', 'hmm', 'mhm',
]);

const WORD_RE = /'?[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:'[\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;

function sha256Hex(text) {
  return crypto.createHash('sha256').update(String(text || ''), 'utf8').digest('hex');
}

function round4(n) {
  return Math.round(n * 10_000) / 10_000;
}

function makeExcerpt(text, maxChars = 220) {
  const flat = String(text || '').replace(/\s+/g, ' ').trim();
  if (flat.length <= maxChars) return flat;
  return `${flat.slice(0, maxChars - 3)}...`;
}

function cleanSourceText(raw, filePath = '') {
  let text = String(raw || '').replace(/^\uFEFF/, '');
  const ext = filePath ? path.extname(filePath).toLowerCase() : '';

  if (ext === '.json') {
    const extracted = extractCopy(text, { filePath });
    if (extracted.ok) text = extracted.text;
  } else if (ext === '.vtt' || ext === '.srt') {
    text = text
      .replace(/^WEBVTT[^\n]*\n?/i, '')
      .replace(/^NOTE[\s\S]*?(?:\r?\n\r?\n|$)/gim, '\n')
      .replace(/^\d+\r?$/gm, '')
      .replace(/^\d{1,2}:\d{2}(?::\d{2})?[.,]\d{3}\s*-->\s*\d{1,2}:\d{2}(?::\d{2})?[.,]\d{3}[^\n]*$/gm, '')
      .replace(/<[^>]+>/g, ' ');
  } else if (ext === '.eml') {
    const headerSplit = text.match(/\r?\n\r?\n/);
    if (headerSplit && headerSplit.index !== undefined) {
      const headers = text.slice(0, headerSplit.index);
      if (/^(?:from|to|subject|date|mime-version|received):/im.test(headers)) {
        const subjectMatch = headers.match(/^subject:\s*(.+)$/im);
        const body = text.slice(headerSplit.index + headerSplit[0].length);
        text = subjectMatch ? `${subjectMatch[1]}\n\n${body}` : body;
      }
    }
  }

  // Strip speaker timestamp prefixes common in interview transcripts, e.g. "[00:12:34] Speaker:" or "00:12:34 - Name:"
  text = text.replace(/^\s*(?:\[?\d{1,2}:\d{2}(?::\d{2})?\]?\s*[-–—]?\s*)?(?:[A-Z][\p{L}\p{N}._-]{0,24}(?:\s+[A-Z][\p{L}\p{N}._-]{0,24}){0,2}):\s+/gmu, '');

  return stripMarkdownSyntax(text);
}

function stripMarkdownSyntax(text) {
  return String(text || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*$/gm, ' ')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/[`*_~]/g, '')
    .replace(/https?:\/\/\S+/g, ' ');
}

function normalizeQuotes(text) {
  return String(text || '')
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"');
}

function tokenizeWithOffsets(text) {
  const normalized = normalizeQuotes(text);
  const tokens = [];
  WORD_RE.lastIndex = 0;
  let match;
  while ((match = WORD_RE.exec(normalized)) !== null) {
    tokens.push({
      norm: match[0].toLowerCase().normalize('NFC'),
      raw: match[0],
      start: match.index,
      end: match.index + match[0].length,
    });
  }
  return tokens;
}

const EN_NUMBER = 'zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million';
const NL_UNITS = 'een|twee|drie|vier|vijf|zes|zeven|acht|negen';
const NL_TENS = 'twintig|dertig|veertig|vijftig|zestig|zeventig|tachtig|negentig';
const NL_NUMBER = `nul|één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|dertien|veertien|vijftien|zestien|zeventien|achttien|negentien|(?:(?:${NL_UNITS})[eë]n)?(?:${NL_TENS})|honderd|duizend|miljoen`;
const AMOUNT = /[+−-]?\p{Sc}?\p{Nd}+(?:[.,٫٬]\p{Nd}+)*(?:[ \t\u00a0\u202f]?[％%٪]|k|m|bn|mln|kg|km|ms|gb|mb|eur|usd)?/u;
const QUANTITY = new RegExp(String.raw`(?<![\p{L}\p{M}\p{N}])(?:${AMOUNT.source}|${EN_NUMBER}|${NL_NUMBER})(?![\p{L}\p{M}\p{N}])`, 'gu');

// Flag unfamiliar quantities for review. A matching number does not verify its meaning.
function quantities(text) {
  const values = [];
  for (const match of text.normalize('NFC').toLowerCase().matchAll(QUANTITY)) {
    values.push(match[0].replace(/\s/g, ''));
  }
  return values;
}

function buildSourceIndex(sourceEntries, minNgram = DEFAULT_MIN_NGRAM) {
  const sourceQuantities = new Set();
  const ngrams = new Map(); // ngram key -> Set of source indices
  let totalSourceWords = 0;
  const loaded = [];

  const addStream = (wordNorms, sourceIdx) => {
    if (wordNorms.length < minNgram) return;
    for (let i = 0; i <= wordNorms.length - minNgram; i++) {
      const key = wordNorms.slice(i, i + minNgram).join(' ');
      let hit = ngrams.get(key);
      if (!hit) {
        hit = new Set();
        ngrams.set(key, hit);
      }
      hit.add(sourceIdx);
    }
  };

  sourceEntries.forEach((entry, idx) => {
    const cleaned = cleanSourceText(entry.raw, entry.source);
    for (const value of quantities(cleaned)) sourceQuantities.add(value);
    const tokens = tokenizeWithOffsets(cleaned);
    const norms = tokens.map((t) => t.norm);
    totalSourceWords += norms.length;
    addStream(norms, idx);

    const noFillers = norms.filter((w) => !HESITATION_TOKENS.has(w));
    if (noFillers.length !== norms.length) {
      addStream(noFillers, idx);
    }

    loaded.push({
      source: entry.source,
      word_count: norms.length,
      sha256: sha256Hex(entry.raw),
    });
  });

  return {
    ngrams,
    sourceQuantities,
    total_source_words: totalSourceWords,
    sources_loaded: loaded,
    min_ngram: minNgram,
  };
}

function scoreTokenArray(tokens, rawText, sourceIndex, { minRetention, maxUnanchoredRun, minNgram }) {
  const n = tokens.length;
  const anchored = new Array(n).fill(false);
  const matchedSourceIds = new Set();

  if (n >= minNgram) {
    for (let i = 0; i <= n - minNgram; i++) {
      let key = tokens[i].norm;
      for (let j = 1; j < minNgram; j++) key += ` ${tokens[i + j].norm}`;
      const hit = sourceIndex.ngrams.get(key);
      if (hit) {
        for (let j = 0; j < minNgram; j++) anchored[i + j] = true;
        for (const sid of hit) matchedSourceIds.add(sid);
      }
    }
  }

  let anchoredCount = 0;
  for (let i = 0; i < n; i++) {
    if (anchored[i]) anchoredCount += 1;
  }

  const runs = [];
  let runStart = -1;
  const anchoredRuns = [];
  let anchoredStart = -1;
  for (let i = 0; i <= n; i++) {
    const isUnanchored = i < n && !anchored[i];
    if (isUnanchored && runStart === -1) {
      runStart = i;
    } else if (!isUnanchored && runStart !== -1) {
      const runEnd = i - 1;
      const len = runEnd - runStart + 1;
      const slice = rawText.slice(tokens[runStart].start, tokens[runEnd].end);
      runs.push({
        start_word: runStart,
        end_word: runEnd,
        word_count: len,
        excerpt: makeExcerpt(slice, 200),
      });
      runStart = -1;
    }

    const isAnchored = i < n && anchored[i];
    if (isAnchored && anchoredStart === -1) {
      anchoredStart = i;
    } else if (!isAnchored && anchoredStart !== -1) {
      anchoredRuns.push(i - anchoredStart);
      anchoredStart = -1;
    }
  }

  runs.sort((a, b) => b.word_count - a.word_count || a.start_word - b.start_word);
  const longestUnanchoredRun = runs.length > 0 ? runs[0].word_count : 0;
  const runsOverLimit = runs.filter((r) => r.word_count > maxUnanchoredRun);
  const retentionRatio = n > 0 ? round4(anchoredCount / n) : 0;

  const pass = retentionRatio >= minRetention && longestUnanchoredRun <= maxUnanchoredRun;

  return {
    pass,
    draft_words: n,
    anchored_words: anchoredCount,
    unanchored_words: n - anchoredCount,
    retention_ratio: retentionRatio,
    longest_unanchored_run: longestUnanchoredRun,
    unanchored_runs_over_limit: runsOverLimit.length,
    unanchored_excerpts: (runsOverLimit.length > 0 ? runsOverLimit : runs.filter((r) => r.word_count >= 6)).slice(0, 10),
    anchored_runs: anchoredRuns,
    matched_source_indices: Array.from(matchedSourceIds).sort((a, b) => a - b),
  };
}

function evaluateDraftAgainstIndex(draftText, sourceIndex, opts = {}) {
  const minRetention = opts.minRetention ?? DEFAULT_MIN_RETENTION;
  const maxUnanchoredRun = opts.maxUnanchoredRun ?? DEFAULT_MAX_UNANCHORED_RUN;
  const minNgram = sourceIndex.min_ngram || opts.minNgram || DEFAULT_MIN_NGRAM;
  const strictMode = Boolean(opts.strict);

  const cleanedDraft = stripMarkdownSyntax(draftText);
  const draftTokens = tokenizeWithOffsets(cleanedDraft);

  if (draftTokens.length === 0) {
    return {
      ok: false,
      verdict: 'empty_draft',
      reason: 'empty_draft',
      message: 'No readable prose tokens extracted from draft.',
    };
  }

  if (!opts.allowShort && draftTokens.length < MIN_DRAFT_WORDS) {
    return {
      ok: false,
      verdict: 'too_short',
      reason: 'too_short',
      draft_words: draftTokens.length,
      min_draft_words: MIN_DRAFT_WORDS,
      message: `Draft has ${draftTokens.length} words (minimum ${MIN_DRAFT_WORDS}). Pass --allow-short to check shorter snippets.`,
    };
  }

  const rawParagraphs = String(draftText || '')
    .split(/\r?\n\s*\r?\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const perParagraph = [];
  const allParagraphRuns = [];
  const allAnchoredRuns = [];
  const bodyAnchoredRuns = [];
  const matchedSourceIds = new Set();
  let totalWords = 0;
  let totalAnchored = 0;
  let bodyWords = 0;
  let bodyAnchored = 0;

  rawParagraphs.forEach((rawPara, index) => {
    const cleanPara = stripMarkdownSyntax(rawPara).trim();
    const paraTokens = tokenizeWithOffsets(cleanPara);
    if (paraTokens.length === 0) return;

    const scored = scoreTokenArray(paraTokens, cleanPara, sourceIndex, {
      minRetention,
      maxUnanchoredRun,
      minNgram,
    });
    totalWords += scored.draft_words;
    totalAnchored += scored.anchored_words;
    for (const sid of scored.matched_source_indices) matchedSourceIds.add(sid);

    const isShortStructural = paraTokens.length <= SHORT_STRUCTURAL_MAX_WORDS;
    if (!isShortStructural) {
      bodyWords += scored.draft_words;
      bodyAnchored += scored.anchored_words;
    }

    for (const len of scored.anchored_runs) {
      allAnchoredRuns.push(len);
      if (!isShortStructural) bodyAnchoredRuns.push(len);
    }

    for (const r of scored.unanchored_excerpts) {
      allParagraphRuns.push({ paragraph_index: index, ...r });
    }

    const status = isShortStructural
      ? (scored.retention_ratio >= minRetention ? 'pass' : 'short_structural')
      : (scored.pass ? 'pass' : 'rewrite');

    perParagraph.push({
      index,
      words: scored.draft_words,
      anchored_words: scored.anchored_words,
      retention_ratio: scored.retention_ratio,
      longest_unanchored_run: scored.longest_unanchored_run,
      status,
      matched_sources: scored.matched_source_indices.map(i => sourceIndex.sources_loaded[i].source),
      excerpt: makeExcerpt(cleanPara, 160),
    });
  });

  // Guard against edge case where draftText had only single newlines with no blank lines.
  const effectiveWords = totalWords > 0 ? totalWords : draftTokens.length;
  const retentionRatio = effectiveWords > 0 ? round4(totalAnchored / effectiveWords) : 0;
  const bodyRetentionRatio = bodyWords > 0 ? round4(bodyAnchored / bodyWords) : retentionRatio;

  allParagraphRuns.sort((a, b) => b.word_count - a.word_count || a.paragraph_index - b.paragraph_index);
  const longestUnanchoredRun = perParagraph.reduce((max, p) => Math.max(max, p.longest_unanchored_run), 0);
  const runsOverLimit = allParagraphRuns.filter((r) => r.word_count > maxUnanchoredRun);

  // Measure contiguous anchored-span depth across body paragraphs (falling back to all paragraphs when
  // there are no >10w paragraphs) to detect mosaic stitching of 3-5w human fragments inside LLM wrappers.
  const spanRuns = bodyWords > 0 ? bodyAnchoredRuns : allAnchoredRuns;
  const spanAnchoredTotal = spanRuns.reduce((sum, len) => sum + len, 0);
  const longestAnchoredSpan = spanRuns.length > 0 ? Math.max(...spanRuns) : 0;
  const meanAnchoredSpan = spanRuns.length > 0 ? round4(spanAnchoredTotal / spanRuns.length) : 0;
  const intactSpanWords = spanRuns
    .filter((len) => len >= INTACT_SPAN_MIN_WORDS)
    .reduce((sum, len) => sum + len, 0);
  const intactSpanRatio = spanAnchoredTotal > 0 ? round4(intactSpanWords / spanAnchoredTotal) : 0;
  const mosaicStitchingWarning = retentionRatio >= minRetention
    && bodyWords >= MOSAIC_MIN_BODY_WORDS
    && (longestAnchoredSpan < MOSAIC_MIN_LONGEST_SPAN || meanAnchoredSpan < MOSAIC_MIN_MEAN_SPAN);

  // Track consecutive non-short body paragraphs with low retention (< 0.55), which trigger
  // 120-160w sliding-window AI flags even when isolated short headings pass cleanly.
  let consecLow = 0;
  let maxConsecLow = 0;
  for (const p of perParagraph) {
    if (p.words > SHORT_STRUCTURAL_MAX_WORDS) {
      if (p.retention_ratio < 0.55) {
        consecLow += 1;
        if (consecLow > maxConsecLow) maxConsecLow = consecLow;
      } else {
        consecLow = 0;
      }
    }
  }

  const paragraphsFlagged = perParagraph.filter((p) => p.status === 'rewrite').length;
  const slidingWindowClusterWarning = maxConsecLow >= 2;
  const basePass = retentionRatio >= minRetention && longestUnanchoredRun <= maxUnanchoredRun;
  const newQuantities = [...new Set(quantities(cleanedDraft))].filter(value => !sourceIndex.sourceQuantities.has(value));
  const pass = strictMode
    ? basePass && newQuantities.length === 0 && paragraphsFlagged === 0 && !slidingWindowClusterWarning && !mosaicStitchingWarning
    : basePass;
  const verdict = pass ? 'pass' : 'rewrite';
  const matchedSources = Array.from(matchedSourceIds)
    .sort((a, b) => a - b)
    .map((i) => sourceIndex.sources_loaded[i].source);

  return {
    ok: verdict === 'pass',
    verdict,
    thresholds: {
      min_retention: minRetention,
      max_unanchored_run: maxUnanchoredRun,
      min_ngram: minNgram,
      strict: strictMode,
    },
    metrics: {
      draft_words: effectiveWords,
      anchored_words: totalAnchored,
      unanchored_words: effectiveWords - totalAnchored,
      retention_ratio: retentionRatio,
      body_retention_ratio: bodyRetentionRatio,
      longest_unanchored_run: longestUnanchoredRun,
      unanchored_runs_over_limit: runsOverLimit.length,
      longest_anchored_span: longestAnchoredSpan,
      mean_anchored_span: meanAnchoredSpan,
      intact_span_ratio: intactSpanRatio,
      mosaic_stitching_warning: mosaicStitchingWarning,
      max_consecutive_low_body_paragraphs: maxConsecLow,
      sliding_window_cluster_warning: slidingWindowClusterWarning,
    },
    quantities_to_review: newQuantities,
    matched_sources: matchedSources,
    unanchored_excerpts: (runsOverLimit.length > 0 ? runsOverLimit : allParagraphRuns).slice(0, 10),
    per_paragraph: perParagraph,
    paragraphs_flagged: paragraphsFlagged,
  };
}

function safeRealpath(filePath) {
  const resolved = path.resolve(filePath);
  try {
    return fs.realpathSync(resolved);
  } catch {
    return resolved;
  }
}

function hasQuarantineSegment(filePath) {
  const segments = String(filePath || '').split(/[\\/]+/).filter(Boolean);
  return segments.some((seg) => QUARANTINE_DIRS.has(seg.toLowerCase()));
}

function relativeToBase(targetPath, baseResolved, baseReal) {
  const rel = path.relative(baseResolved, targetPath);
  if (!rel.startsWith('..') && !path.isAbsolute(rel)) return rel;
  if (baseReal !== baseResolved) {
    const relReal = path.relative(baseReal, targetPath);
    if (!relReal.startsWith('..') && !path.isAbsolute(relReal)) return relReal;
  }
  let cur = targetPath;
  const suffix = [];
  while (true) {
    if (safeRealpath(cur) === baseReal) {
      return suffix.reverse().join(path.sep);
    }
    const parent = path.dirname(cur);
    if (parent === cur) return null;
    suffix.push(path.basename(cur));
    cur = parent;
  }
}

function isQuarantinedAgainstBase(resolved, real, baseDir) {
  const baseResolved = path.resolve(baseDir);
  const baseReal = safeRealpath(baseResolved);
  const baseIsQuarantine = QUARANTINE_DIRS.has(path.basename(baseResolved).toLowerCase())
    || QUARANTINE_DIRS.has(path.basename(baseReal).toLowerCase());
  const rel = relativeToBase(resolved, baseResolved, baseReal);
  if (rel !== null) {
    if (baseIsQuarantine || (Boolean(rel) && hasQuarantineSegment(rel))) return true;
  } else if (hasQuarantineSegment(resolved)) {
    return true;
  }
  if (real !== resolved) {
    const relReal = relativeToBase(real, baseResolved, baseReal);
    if (relReal !== null) {
      if (baseIsQuarantine || (Boolean(relReal) && hasQuarantineSegment(relReal))) return true;
    } else if (hasQuarantineSegment(real)) {
      return true;
    }
  }
  return false;
}

function isQuarantinedPath(filePath, rootDir = '', cwd = process.cwd()) {
  const resolved = path.resolve(filePath);
  const real = safeRealpath(resolved);
  return isQuarantinedAgainstBase(resolved, real, rootDir || cwd);
}

function walkFiles(dirPath, allowedExts, ignoreJsonMeta = false, ignoreSourceMeta = false) {
  const resolved = path.resolve(dirPath);
  const files = [];
  const errors = [];
  const visit = (current) => {
    let entries;
    try {
      entries = fs.readdirSync(current, { withFileTypes: true });
    } catch (err) {
      errors.push({
        path: current,
        code: err && err.code ? err.code : 'READ_ERROR',
        message: err && err.message ? err.message : `Failed to read directory: ${current}`,
      });
      return;
    }
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      if (entry.isDirectory()) {
        if (IGNORED_DIRS.has(entry.name.toLowerCase())) continue;
        visit(path.join(current, entry.name));
        continue;
      }
      if (!entry.isFile()) continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (!allowedExts.has(ext)) continue;
      if (ignoreJsonMeta && ext === '.json' && IGNORED_JSON_NAMES.has(entry.name.toLowerCase())) continue;
      if (ignoreSourceMeta && IGNORED_SOURCE_META_NAMES.has(entry.name.toLowerCase())) continue;
      files.push(path.join(current, entry.name));
    }
  };
  visit(resolved);
  return { files, errors };
}

function loadSourceEntries(sourceFiles, sourceDirs, excludePatterns = [], excludeRealPaths = new Set()) {
  const seenReal = new Set();
  const orderedPaths = [];
  const normalizedExcludes = (excludePatterns || [])
    .map((p) => String(p || '').trim())
    .filter(Boolean)
    .map((p) => ({ raw: p.toLowerCase(), resolved: path.resolve(p).toLowerCase() }));

  const isExcluded = (filePath, rootDir = '') => {
    const resolved = path.resolve(filePath);
    const real = safeRealpath(resolved);
    if (excludeRealPaths.has(real) || excludeRealPaths.has(resolved)) return true;
    if (isQuarantinedPath(resolved, rootDir)) return true;
    if (normalizedExcludes.length === 0) return false;
    const low = resolved.toLowerCase();
    const realLow = real.toLowerCase();
    return normalizedExcludes.some((ex) => (
      low === ex.resolved || low.includes(ex.raw) || realLow === ex.resolved || realLow.includes(ex.raw)
    ));
  };

  for (const file of sourceFiles || []) {
    const resolved = path.resolve(file);
    if (isExcluded(resolved)) continue;
    if (!fs.existsSync(resolved)) {
      return { ok: false, reason: 'source_not_found', message: `Human source file not found: ${resolved}` };
    }
    const st = fs.statSync(resolved);
    if (!st.isFile()) {
      return { ok: false, reason: 'source_not_a_file', message: `Human source path is not a regular file: ${resolved}` };
    }
    const real = safeRealpath(resolved);
    if (!seenReal.has(real)) {
      seenReal.add(real);
      orderedPaths.push(resolved);
    }
  }

  for (const dir of sourceDirs || []) {
    const resolved = path.resolve(dir);
    if (isExcluded(resolved, resolved)) continue;
    if (!fs.existsSync(resolved)) {
      return { ok: false, reason: 'sources_dir_not_found', message: `Human sources directory not found: ${resolved}` };
    }
    const st = fs.statSync(resolved);
    if (!st.isDirectory()) {
      return { ok: false, reason: 'sources_dir_not_directory', message: `Path is not a directory: ${resolved}` };
    }
    const walked = walkFiles(resolved, DEFAULT_SOURCE_EXTS, true, true);
    if (walked.errors.length > 0) {
      return {
        ok: false,
        reason: 'traversal_error',
        path: walked.errors[0].path,
        traversal_errors: walked.errors,
        message: `Failed to scan human sources directory (${walked.errors[0].path}): ${walked.errors[0].message}`,
      };
    }
    for (const found of walked.files) {
      if (isExcluded(found, resolved)) continue;
      const real = safeRealpath(found);
      if (!seenReal.has(real)) {
        seenReal.add(real);
        orderedPaths.push(found);
      }
    }
  }

  const entries = [];
  for (const p of orderedPaths) {
    let raw;
    try {
      raw = fs.readFileSync(p, 'utf8');
    } catch (err) {
      return {
        ok: false,
        reason: 'source_unreadable',
        path: p,
        message: `Failed to read human source file (${p}): ${err && err.message ? err.message : 'read error'}`,
      };
    }
    if (raw.includes('\u0000')) continue;
    entries.push({ source: p, raw });
  }
  return { ok: true, entries };
}

function noHumanSourceResult(mode, detail) {
  return {
    exitCode: 1,
    output: {
      ok: false,
      mode,
      verdict: 'no_human_source',
      reason: 'no_human_source',
      message: detail || 'No raw human source material supplied. Gather at least one raw human source (on-camera/call transcript, verbatim founder social post, real email/business doc, or 3-5 min founder voice note) before drafting or rewriting.',
      valid_entryways: [
        'On-camera or call transcript (verbatim speaker lines, not AI summary)',
        'Published founder or team social posts (LinkedIn/X verbatim text)',
        'Real human-written emails, memos, or customer-facing docs (not LLM briefs)',
        'Raw 3-5 minute spoken voice note answering buyer questions',
      ],
    },
  };
}

function writeReceiptAtomic(receiptPath, payload) {
  const resolved = path.resolve(receiptPath);
  if (fs.existsSync(resolved)) {
    const st = fs.lstatSync(resolved);
    if (st.isSymbolicLink() || !st.isFile()) {
      return { ok: false, reason: 'invalid_receipt_path', message: 'Receipt path must be a regular file, not a symlink or directory.' };
    }
  }
  const dir = path.dirname(resolved);
  const tmp = path.join(dir, `.human-span-receipt-${process.pid}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.tmp`);
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(tmp, `${JSON.stringify(payload, null, 2)}\n`, { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tmp, resolved);
    return { ok: true, path: resolved };
  } catch (err) {
    try {
      if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
    } catch {
      // ignore cleanup error
    }
    return { ok: false, reason: 'receipt_write_failed', message: `Failed to write receipt (${resolved}): ${err && err.message ? err.message : 'write error'}` };
  }
}

function readDraftInput(opts, deps = {}) {
  if (opts.stdin) {
    try {
      const raw = deps.stdinText !== undefined ? deps.stdinText : fs.readFileSync(0, 'utf8');
      return { ok: true, raw, source: '<stdin>', filePath: '' };
    } catch (err) {
      return { ok: false, reason: 'file_unreadable', message: `Failed to read stdin: ${err && err.message ? err.message : 'read error'}` };
    }
  }
  const resolved = path.resolve(opts.draft);
  let stat;
  try {
    stat = fs.statSync(resolved);
  } catch {
    return { ok: false, reason: 'draft_not_found', message: `Draft file not found: ${resolved}` };
  }
  if (!stat.isFile()) {
    return { ok: false, reason: 'not_a_file', message: `Draft path is not a regular file: ${resolved}` };
  }
  try {
    const raw = fs.readFileSync(resolved, 'utf8');
    return { ok: true, raw, source: resolved, filePath: resolved };
  } catch (err) {
    return { ok: false, reason: 'file_unreadable', message: `Failed to read draft file (${resolved}): ${err && err.message ? err.message : 'read error'}` };
  }
}

function extraQuantities(text, baseline) {
  const available = new Map();
  for (const q of quantities(baseline)) available.set(q, (available.get(q) || 0) + 1);
  return quantities(text).filter(q => {
    if (!available.get(q)) return true;
    available.set(q, available.get(q) - 1);
    return false;
  });
}

function extractCheckInput(file, raw) {
  const input = readDraftInput({ draft: file });
  if (!input.ok) return input;
  return extractCopy(input.raw, { filePath: input.filePath, rawMode: raw });
}

function stripFinalLine(text, cta) {
  if (!cta) return text;
  const lines = text.split(/\r?\n/);
  if (lines.pop() !== cta || normalizeQuotes(lines.join(' ')).includes(normalizeQuotes(cta))) return null;
  return lines.join('\n').trim();
}

function runCheck(opts, deps = {}) {
  const error = (reason, message) => ({
    exitCode: 1, output: { ok: false, mode: 'check', verdict: 'error', reason, message },
  });
  const excludeRealPaths = new Set();
  for (const file of [opts.draft, opts.brief, opts.ctaFile, opts.keepFile].filter(Boolean)) {
    const real = safeRealpath(path.resolve(file));
    if (excludeRealPaths.has(real)) return error('duplicate_input', 'Use separate files for the brief, draft, CTA and protected wording.');
    excludeRealPaths.add(real);
  }
  if (opts.receipt && excludeRealPaths.has(safeRealpath(path.resolve(opts.receipt)))) {
    return error('invalid_receipt_path', 'Keep the receipt separate from the input files.');
  }

  const loaded = loadSourceEntries(opts.sources, opts.sourcesDirs, opts.excludeSources, excludeRealPaths);
  if (!loaded.ok) return { exitCode: 1, output: { ok: false, mode: 'check', verdict: 'error', ...loaded } };
  if (loaded.entries.length === 0) {
    return noHumanSourceResult('check');
  }

  if (opts.receipt && loaded.entries.some(entry => safeRealpath(entry.source) === safeRealpath(opts.receipt))) {
    return error('invalid_receipt_path', 'Keep the receipt separate from voice sources.');
  }
  const index = buildSourceIndex(loaded.entries, opts.minNgram);
  if (index.total_source_words < MIN_SOURCE_WORDS) {
    return noHumanSourceResult(
      'check',
      `Loaded human sources contain only ${index.total_source_words} words (minimum ${MIN_SOURCE_WORDS}). Supply fuller raw human prose.`,
    );
  }

  const input = readDraftInput(opts, deps);
  if (!input.ok) return { exitCode: 1, output: { ok: false, mode: 'check', verdict: 'error', ...input } };

  const extracted = extractCopy(input.raw, { rawMode: opts.raw, filePath: input.filePath });
  if (!extracted.ok) return { exitCode: 1, output: { ok: false, mode: 'check', verdict: 'error', ...extracted } };

  const cta = opts.ctaFile ? extractCheckInput(opts.ctaFile, true) : null;
  if (cta && (!cta.ok || !cta.text || /[\r\n]/.test(cta.text))) {
    return error('invalid_cta', 'Supply a single nonempty CTA line in a readable text file.');
  }
  const body = stripFinalLine(extracted.text, cta?.text);
  if (body === null) return error('cta_mismatch', 'The edit must end with the exact CTA on its own line, once.');

  const brief = opts.brief ? extractCheckInput(opts.brief, opts.raw) : null;
  if (brief && !brief.ok) return error('invalid_brief', brief.message);
  const original = brief && stripFinalLine(brief.text, cta?.text);
  if (brief && original === null) return error('cta_mismatch', 'The brief must end with the same CTA on its own line, once.');
  if (brief && !tokenizeWithOffsets(stripMarkdownSyntax(original)).length) {
    return error('empty_brief', 'The brief must contain text besides the CTA.');
  }

  const evaluated = evaluateDraftAgainstIndex(body, index, opts);
  const output = {
    mode: 'check',
    checked_at: new Date().toISOString(),
    draft: input.source,
    extraction: extracted.extraction,
    block_count: extracted.block_count,
    draft_sha256: extracted.text_sha256,
    cta_excluded: Boolean(cta),
    sources_count: index.sources_loaded.length,
    total_source_words: index.total_source_words,
    sources_loaded: index.sources_loaded,
  };
  if (brief && evaluated.metrics) {
    const before = stripMarkdownSyntax(original);
    const after = stripMarkdownSyntax(body);
    const added = extraQuantities(after, before);
    const missing = extraQuantities(before, after);
    output.mode = 'voice_edit';
    output.ok = !added.length && !missing.length;
    output.verdict = output.ok ? 'review' : 'check_quantities';
    output.review_required = true;
    output.brief_sha256 = brief.text_sha256;
    output.quantities_added = added;
    output.quantities_missing = missing;
    output.literal_check = evaluated;
  } else {
    Object.assign(output, evaluated);
  }

  if (opts.keepFile) {
    const keep = extractCheckInput(opts.keepFile, true);
    const invalid = (reason, message) => Object.assign(output, error(reason, message).output, { review_required: true });
    if (!keep.ok || !keep.text) {
      invalid('invalid_keep_file', 'Supply a nonempty plain text file with one passage per line.');
    } else {
      const passages = [...new Set(keep.text.split(/\r?\n/).map(line => line.trim()).filter(Boolean))];
      output.protected_passages = passages.length;
      output.keep_mismatches = [];
      for (const [i, passage] of passages.entries()) {
        const expected = brief.text.split(passage).length - 1;
        if (!expected) {
          invalid('keep_not_in_original', `Protected passage ${i + 1} is absent from the original.`);
          break;
        }
        if (extracted.text.split(passage).length - 1 !== expected) output.keep_mismatches.push(i + 1);
      }
      if (output.keep_mismatches.length && output.verdict !== 'error') {
        output.ok = false;
        output.review_required = true;
        output.verdict = 'check_wording';
        output.reason = 'keep_mismatch';
      }
    }
  }

  if (opts.receipt) {
    const saved = writeReceiptAtomic(opts.receipt, output);
    if (!saved.ok) return { exitCode: 1, output: { ok: false, mode: 'check', verdict: 'error', ...saved } };
    output.receipt_path = saved.path;
  }

  return { exitCode: output.ok ? 0 : 1, output };
}

function runAudit(opts) {
  const loaded = loadSourceEntries(opts.sources, opts.sourcesDirs, opts.excludeSources);
  if (!loaded.ok) return { exitCode: 1, output: { ok: false, mode: 'audit', verdict: 'error', ...loaded } };
  if (loaded.entries.length === 0) {
    return noHumanSourceResult('audit');
  }

  const index = buildSourceIndex(loaded.entries, opts.minNgram);
  if (index.total_source_words < MIN_SOURCE_WORDS) {
    return noHumanSourceResult(
      'audit',
      `Loaded human sources contain only ${index.total_source_words} words (minimum ${MIN_SOURCE_WORDS}). Supply fuller raw human prose.`,
    );
  }

  const draftsDir = path.resolve(opts.draftsDir);
  if (!fs.existsSync(draftsDir) || !fs.statSync(draftsDir).isDirectory()) {
    return {
      exitCode: 1,
      output: { ok: false, mode: 'audit', verdict: 'error', reason: 'drafts_dir_not_found', message: `Drafts directory not found: ${draftsDir}` },
    };
  }

  const exts = opts.exts && opts.exts.size > 0 ? opts.exts : DEFAULT_DRAFT_EXTS;
  const sourceRealSet = new Set(index.sources_loaded.map((s) => safeRealpath(s.source)));
  const walked = walkFiles(draftsDir, exts, true);
  const draftFiles = walked.files.filter((p) => !sourceRealSet.has(safeRealpath(p)));

  const results = [];
  let passCount = 0;
  let rewriteCount = 0;
  let skippedShortCount = 0;
  let errorCount = 0;

  for (const err of walked.errors) {
    errorCount += 1;
    results.push({
      file: err.path,
      rel_path: path.relative(draftsDir, err.path) || '.',
      verdict: 'error',
      reason: 'traversal_error',
      code: err.code,
      message: err.message,
    });
  }

  for (const file of draftFiles) {
    let raw;
    try {
      raw = fs.readFileSync(file, 'utf8');
    } catch (err) {
      errorCount += 1;
      results.push({
        file,
        rel_path: path.relative(draftsDir, file),
        verdict: 'error',
        reason: 'file_unreadable',
        message: err && err.message ? err.message : `Failed to read draft file: ${file}`,
      });
      continue;
    }
    const extracted = extractCopy(raw, { rawMode: opts.raw, filePath: file });
    if (!extracted.ok) {
      errorCount += 1;
      results.push({
        file,
        rel_path: path.relative(draftsDir, file),
        verdict: 'error',
        reason: extracted.reason,
        message: extracted.message,
      });
      continue;
    }
    const evaluated = evaluateDraftAgainstIndex(extracted.text, index, {
      minRetention: opts.minRetention,
      maxUnanchoredRun: opts.maxUnanchoredRun,
      minNgram: opts.minNgram,
      allowShort: opts.allowShort,
      strict: opts.strict,
    });
    if (evaluated.verdict === 'too_short' || evaluated.verdict === 'empty_draft') {
      skippedShortCount += 1;
      results.push({
        file,
        rel_path: path.relative(draftsDir, file),
        verdict: evaluated.verdict,
        draft_words: evaluated.draft_words || 0,
      });
      continue;
    }
    if (evaluated.verdict === 'pass') passCount += 1;
    else rewriteCount += 1;

    results.push({
      file,
      rel_path: path.relative(draftsDir, file),
      verdict: evaluated.verdict,
      extraction: extracted.extraction,
      draft_sha256: extracted.text_sha256,
      quantities_to_review: evaluated.quantities_to_review,
      metrics: evaluated.metrics,
      paragraphs_flagged: evaluated.paragraphs_flagged,
      top_unanchored: evaluated.unanchored_excerpts.slice(0, 3),
    });
  }

  // Sort rewrite files first (lowest retention ratio at top), then error, then pass, then skipped.
  const rank = { rewrite: 0, error: 1, pass: 2, too_short: 3, empty_draft: 4 };
  results.sort((a, b) => {
    const rDiff = (rank[a.verdict] ?? 9) - (rank[b.verdict] ?? 9);
    if (rDiff !== 0) return rDiff;
    const aRet = a.metrics ? a.metrics.retention_ratio : 1;
    const bRet = b.metrics ? b.metrics.retention_ratio : 1;
    return aRet - bRet || a.rel_path.localeCompare(b.rel_path);
  });

  const ok = rewriteCount === 0 && errorCount === 0 && passCount > 0;
  const verdict = ok
    ? 'pass'
    : (rewriteCount > 0 ? 'rewrite' : (errorCount > 0 ? 'error' : 'no_drafts_scored'));
  const output = {
    ok,
    mode: 'audit',
    verdict,
    checked_at: new Date().toISOString(),
    drafts_dir: draftsDir,
    thresholds: {
      min_retention: opts.minRetention,
      max_unanchored_run: opts.maxUnanchoredRun,
      min_ngram: opts.minNgram,
      strict: Boolean(opts.strict),
    },
    summary: {
      files_scanned: draftFiles.length,
      files_pass: passCount,
      files_rewrite: rewriteCount,
      files_skipped_short: skippedShortCount,
      files_error: errorCount,
    },
    ...(walked.errors.length > 0 ? { traversal_errors: walked.errors } : {}),
    sources_count: index.sources_loaded.length,
    total_source_words: index.total_source_words,
    results,
  };

  if (opts.receipt) {
    const saved = writeReceiptAtomic(opts.receipt, output);
    if (!saved.ok) return { exitCode: 1, output: { ok: false, mode: 'audit', verdict: 'error', ...saved } };
    output.receipt_path = saved.path;
  }

  return { exitCode: ok ? 0 : 1, output };
}

function parseArgs(argv) {
  const args = [...argv];
  if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
    return { help: true };
  }
  const command = args.shift();
  if (!['check', 'audit'].includes(command)) {
    throw new Error(`Unknown subcommand: ${command}. Expected one of: check, audit.`);
  }

  const opts = {
    command,
    draft: '',
    draftsDir: '',
    stdin: false,
    raw: false,
    allowShort: false,
    strict: false,
    sources: [],
    sourcesDirs: [],
    excludeSources: [],
    exts: null,
    minRetention: DEFAULT_MIN_RETENTION,
    maxUnanchoredRun: DEFAULT_MAX_UNANCHORED_RUN,
    minNgram: DEFAULT_MIN_NGRAM,
    receipt: '',
  };

  const needValue = (flag, idx) => {
    if (idx + 1 >= args.length || args[idx + 1].startsWith('--')) {
      throw new Error(`${flag} requires a value.`);
    }
    return args[idx + 1];
  };

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--draft' || a === '--file') { opts.draft = needValue(a, i); i++; }
    else if (a === '--brief') { opts.brief = needValue(a, i); i++; }
    else if (a === '--cta-file') { opts.ctaFile = needValue(a, i); i++; }
    else if (a === '--keep-file') {
      if (opts.keepFile) throw new Error('Supply only one --keep-file.');
      opts.keepFile = needValue(a, i);
      if (!opts.keepFile.trim()) throw new Error('--keep-file requires a nonempty path.');
      i++;
    }
    else if (a === '--drafts-dir') { opts.draftsDir = needValue(a, i); i++; }
    else if (a === '--stdin') opts.stdin = true;
    else if (a === '--raw') opts.raw = true;
    else if (a === '--allow-short') opts.allowShort = true;
    else if (a === '--source') { opts.sources.push(needValue(a, i)); i++; }
    else if (a === '--sources-dir') { opts.sourcesDirs.push(needValue(a, i)); i++; }
    else if (a === '--exclude-source') { opts.excludeSources.push(needValue(a, i)); i++; }
    else if (a === '--ext') {
      const parts = needValue(a, i).split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
      i++;
      opts.exts = new Set(parts.map((p) => (p.startsWith('.') ? p : `.${p}`)));
    }
    else if (a === '--floor') {
      opts.strict = false;
      opts.minRetention = FLOOR_MIN_RETENTION;
      opts.maxUnanchoredRun = FLOOR_MAX_UNANCHORED_RUN;
    }
    else if (a === '--strict') {
      opts.strict = true;
      opts.minRetention = STRICT_MIN_RETENTION;
      opts.maxUnanchoredRun = STRICT_MAX_UNANCHORED_RUN;
    }
    else if (a === '--min-retention') {
      const val = Number(needValue(a, i)); i++;
      if (!Number.isFinite(val) || val <= 0 || val > 1) throw new Error('--min-retention must be in (0, 1].');
      opts.minRetention = val;
    }
    else if (a === '--max-unanchored-run') {
      const val = Number(needValue(a, i)); i++;
      if (!Number.isInteger(val) || val < 1) throw new Error('--max-unanchored-run must be a positive integer.');
      opts.maxUnanchoredRun = val;
    }
    else if (a === '--min-ngram') {
      const val = Number(needValue(a, i)); i++;
      if (!Number.isInteger(val) || val < 2 || val > 8) throw new Error('--min-ngram must be an integer between 2 and 8.');
      opts.minNgram = val;
    }
    else if (a === '--receipt') { opts.receipt = needValue(a, i); i++; }
    else throw new Error(`Unknown flag: ${a}`);
  }

  if (opts.keepFile && (command !== 'check' || !opts.brief)) {
    throw new Error('--keep-file requires check with --brief.');
  }
  if (command === 'audit' && (opts.brief || opts.ctaFile)) {
    throw new Error('--brief and --cta-file apply to check only.');
  }
  if (opts.brief) {
    if (args.some(arg => ['--floor', '--min-retention', '--max-unanchored-run', '--min-ngram'].includes(arg))) {
      throw new Error('--brief uses a fixed strict overlap diagnostic.');
    }
    opts.strict = true;
    opts.minRetention = STRICT_MIN_RETENTION;
    opts.maxUnanchoredRun = STRICT_MAX_UNANCHORED_RUN;
  }
  if (command === 'check') {
    if (Boolean(opts.draft) === Boolean(opts.stdin)) {
      throw new Error('check requires exactly one of --draft <path> (or --file) or --stdin.');
    }
  } else if (command === 'audit') {
    if (!opts.draftsDir) {
      throw new Error('audit requires --drafts-dir <dir>.');
    }
  }
  return opts;
}

function usageText() {
  return [
    'Usage: node skills/humanize-writer/bin/human-span-check.cjs <check|audit> [options]',
    '',
    'Zero-cost ($0) deterministic human-span retention gate for Lift-and-Trim workflows.',
    'Local Unicode text comparison. Number words are limited to common English and Dutch forms.',
    '',
    'Subcommands:',
    '  check   Verify one draft file (or stdin) against raw human source files.',
    '  audit   Scan a directory of website/content copy files against raw human sources.',
    '',
    'Options:',
    '  --brief <path>             Check an edit against the original. Strict overlap is diagnostic. Review every paragraph.',
    '  --keep-file <path>         Check exact passages from --brief, one per line, including occurrence counts.',
    '  --cta-file <path>          Check and exclude one fixed final CTA line (check only).',
    '  --draft <path>             Draft or copy file to check (alias: --file)',
    '  --drafts-dir <dir>         Directory of copy files to audit (audit subcommand)',
    '  --stdin                    Read draft text from stdin (check subcommand)',
    '  --source <path>            Raw human source file (repeatable: .md, .txt, .vtt, .srt, .eml, .json)',
    '  --sources-dir <dir>        Directory of raw human source files (repeatable; skips quarantine/ and _quarantine/)',
    '  --exclude-source <pattern> Exclude contaminated/AI-drafted source file path or filename substring (repeatable)',
    '  --ext <.md,.json,.txt>     Comma-separated extensions to include in audit',
    '  --min-retention <0..1>     Minimum local 3-gram anchored word fraction to pass (default: 0.50)',
    '  --max-unanchored-run <n>   Max consecutive unanchored words per paragraph (default: 30)',
    '  --floor                    Lower local proxy floor (>= 0.40 retention, <= 35 unanchored words)',
    '  --strict                   Strict local proxy mode (>= 0.75 retention, <= 15 unanchored words, no new quantities or flagged paragraphs/clusters/mosaics)',
    '  --min-ngram <2..8>         Minimum contiguous matching word span (default: 3)',
    '  --raw                      Skip webcopy-marker / frontmatter / JSON extraction on draft',
    '  --allow-short              Allow drafts shorter than 15 words',
    '  --receipt <path>           Write JSON verdict receipt atomically',
  ].join('\n');
}

function main(argv = process.argv.slice(2), deps = {}) {
  let opts;
  try {
    opts = parseArgs(argv);
  } catch (err) {
    console.log(JSON.stringify({ ok: false, reason: 'usage_error', message: err.message }));
    return 2;
  }
  if (opts.help) {
    console.log(usageText());
    return 0;
  }
  try {
    const result = opts.command === 'check' ? runCheck(opts, deps) : runAudit(opts);
    console.log(JSON.stringify(result.output));
    return result.exitCode;
  } catch (err) {
    console.log(JSON.stringify({ ok: false, verdict: 'error', reason: 'internal_error', message: err && err.message ? err.message : 'Unexpected error.' }));
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main();
}

module.exports = {
  DEFAULT_MIN_RETENTION,
  DEFAULT_MAX_UNANCHORED_RUN,
  FLOOR_MIN_RETENTION,
  FLOOR_MAX_UNANCHORED_RUN,
  STRICT_MIN_RETENTION,
  STRICT_MAX_UNANCHORED_RUN,
  DEFAULT_MIN_NGRAM,
  MIN_DRAFT_WORDS,
  MIN_SOURCE_WORDS,
  cleanSourceText,
  stripMarkdownSyntax,
  tokenizeWithOffsets,
  buildSourceIndex,
  evaluateDraftAgainstIndex,
  isQuarantinedPath,
  runCheck,
  runAudit,
  parseArgs,
  main,
};
