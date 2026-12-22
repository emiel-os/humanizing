'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const span = require('./human-span-check.cjs');

const BIN = path.resolve(__dirname, 'human-span-check.cjs');

const EN_TRANSCRIPT_VTT = `WEBVTT

00:00:01.000 --> 00:00:07.500
Founder: In the early days, um, getting our first customers came down to cold emailing operators who actually felt the mess every Monday morning.

00:00:07.600 --> 00:00:15.200
Founder: They did not give us vague praise. They opened their spreadsheet, pointed at the broken handoff between sales and delivery, and said fix this first.

00:00:15.300 --> 00:00:22.000
Founder: Once we stopped pitching a broad platform and just shipped the fix for that exact handoff, the deals started closing in three weeks instead of six months.
`;

const EN_LIFT_AND_TRIM = `---
title: How early customer handoffs shaped our product
---

<!-- webcopy: begin -->
## Why broad platform pitches stall

In the early days, getting our first customers came down to cold emailing operators who actually felt the mess every Monday morning.

They did not give us vague praise. They opened their spreadsheet, pointed at the broken handoff between sales and delivery, and said fix this first.

Once we stopped pitching a broad platform and just shipped the fix for that exact handoff, the deals started closing in three weeks instead of six months.
<!-- webcopy: end -->
`;

const EN_LLM_REWRITE = `---
title: How early customer handoffs shaped our product
---

<!-- webcopy: begin -->
Early traction rarely arrives through broad messaging. Founders unlock momentum when they speak directly with practitioners who encounter operational friction weekly.

Rather than offering polite encouragement, buyers surface concrete workflow bottlenecks across revenue and fulfillment teams. Addressing one urgent constraint turns protracted evaluations into predictable sales cycles.
<!-- webcopy: end -->
`;

const NL_SOURCE_EML = `From: founder@example.nl
To: client@example.nl
Subject: Waarom kopers afhaken op een algemene B2B-markt pagina

Hoi,

In gesprekken met directeuren merk ik elke week hetzelfde: zodra een website over 's werelds slimste platform praat, klikken kopers binnen tien seconden weg.

Pas als je concreet benoemt waar de planning vastloopt op maandagochtend en welk probleem je als eerste oplost, blijft zo'n team doorlezen en plannen ze een gesprek in.

Groet
`;

const NL_SURGICAL_EDIT = `## Waarom kopers binnen tien seconden wegklikken

In gesprekken met directeuren merken wij elke week hetzelfde: zodra een website over 's werelds slimste platform praat, klikken kopers binnen tien seconden weg.

Pas als je concreet benoemt waar de planning vastloopt op maandagochtend en welk probleem je als eerste oplost, blijft zo'n team doorlezen en plannen ze een gesprek in voor de B2B markt.
`;

const NL_LLM_REWRITE = `## Duidelijke positionering werkt beter

Zakelijke beslissers haken snel af wanneer een aanbieder generieke taal gebruikt over innovatieve software.

Door direct het dagelijkse knelpunt in de operatie centraal te zetten, ontstaat er vertrouwen en groeit de bereidheid om vrijblijvend kennis te maken.
`;

function runCli(args, input) {
  return spawnSync(process.execPath, [BIN, ...args], {
    encoding: 'utf8',
    input,
  });
}

test('English VTT transcript Lift-and-Trim passes while LLM rewrite fails at $0', () => {
  const index = span.buildSourceIndex([{ source: 'call-01.vtt', raw: EN_TRANSCRIPT_VTT }]);
  assert.ok(index.total_source_words >= 50);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'human-span-en-'));
  const srcPath = path.join(tmpDir, 'call-01.vtt');
  const goodPath = path.join(tmpDir, 'good.md');
  const badPath = path.join(tmpDir, 'bad.md');
  fs.writeFileSync(srcPath, EN_TRANSCRIPT_VTT, 'utf8');
  fs.writeFileSync(goodPath, EN_LIFT_AND_TRIM, 'utf8');
  fs.writeFileSync(badPath, EN_LLM_REWRITE, 'utf8');

  try {
    const passRun = runCli(['check', '--draft', goodPath, '--source', srcPath]);
    assert.equal(passRun.status, 0);
    const passOut = JSON.parse(passRun.stdout);
    assert.equal(passOut.ok, true);
    assert.equal(passOut.verdict, 'pass');
    assert.equal(passOut.extraction, 'webcopy-markers');
    assert.ok(passOut.metrics.retention_ratio >= 0.85, `expected >= 0.85, got ${passOut.metrics.retention_ratio}`);
    assert.ok(passOut.metrics.body_retention_ratio >= 0.95);
    assert.ok(passOut.metrics.longest_unanchored_run <= 10);
    assert.ok(passOut.metrics.longest_anchored_span >= 20);
    assert.ok(passOut.metrics.mean_anchored_span >= 20);
    assert.ok(passOut.metrics.intact_span_ratio >= 0.95);
    assert.equal(passOut.metrics.mosaic_stitching_warning, false);
    assert.equal(passOut.paragraphs_flagged, 0);

    const failRun = runCli(['check', '--draft', badPath, '--source', srcPath]);
    assert.equal(failRun.status, 1);
    const failOut = JSON.parse(failRun.stdout);
    assert.equal(failOut.ok, false);
    assert.equal(failOut.verdict, 'rewrite');
    assert.ok(failOut.metrics.retention_ratio < 0.15);
    assert.ok(failOut.metrics.longest_unanchored_run > 25);
    assert.ok(failOut.unanchored_excerpts.length >= 1);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('Dutch email source with diacritics, apostrophes, and hyphen splits separates surgical edit from LLM rewrite', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'human-span-nl-'));
  const srcPath = path.join(tmpDir, 'mail.eml');
  const goodPath = path.join(tmpDir, 'nl-good.md');
  const badPath = path.join(tmpDir, 'nl-bad.md');
  fs.writeFileSync(srcPath, NL_SOURCE_EML, 'utf8');
  fs.writeFileSync(goodPath, NL_SURGICAL_EDIT, 'utf8');
  fs.writeFileSync(badPath, NL_LLM_REWRITE, 'utf8');

  try {
    const passRun = runCli(['check', '--draft', goodPath, '--source', srcPath]);
    assert.equal(passRun.status, 0);
    const passOut = JSON.parse(passRun.stdout);
    assert.equal(passOut.ok, true);
    assert.equal(passOut.verdict, 'pass');
    assert.ok(passOut.metrics.retention_ratio >= 0.75, `expected >= 0.75, got ${passOut.metrics.retention_ratio}`);
    assert.ok(passOut.metrics.longest_unanchored_run <= 10);

    const failRun = runCli(['check', '--draft', badPath, '--source', srcPath]);
    assert.equal(failRun.status, 1);
    const failOut = JSON.parse(failRun.stdout);
    assert.equal(failOut.ok, false);
    assert.equal(failOut.verdict, 'rewrite');
    assert.equal(failOut.metrics.retention_ratio, 0);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('check refuses with no_human_source when no source files are supplied', () => {
  const res = runCli(['check', '--stdin'], 'This is a standalone draft with plenty of words that has no human source file attached to verify against.');
  assert.equal(res.status, 1);
  const out = JSON.parse(res.stdout);
  assert.equal(out.ok, false);
  assert.equal(out.verdict, 'no_human_source');
  assert.equal(out.reason, 'no_human_source');
  assert.equal(out.valid_entryways.length, 4);
});

test('audit scans website JSON and Markdown copy directories, sorts rewrite pages first, and writes receipt', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'human-span-audit-'));
  const sourcesDir = path.join(tmpDir, 'human-sources');
  const siteDir = path.join(tmpDir, 'pages');
  const receiptPath = path.join(tmpDir, 'audit-receipt.json');
  fs.mkdirSync(sourcesDir, { recursive: true });
  fs.mkdirSync(siteDir, { recursive: true });

  fs.writeFileSync(path.join(sourcesDir, 'transcript.vtt'), EN_TRANSCRIPT_VTT, 'utf8');
  fs.writeFileSync(path.join(siteDir, 'package.json'), JSON.stringify({ name: 'site', version: '1.0.0' }), 'utf8');
  fs.writeFileSync(path.join(siteDir, 'good.md'), EN_LIFT_AND_TRIM, 'utf8');
  fs.writeFileSync(path.join(siteDir, 'synthetic.json'), JSON.stringify({
    slug: '/synthetic',
    hero: {
      headline: 'Unlock operational excellence across modern revenue teams.',
      body: 'Early traction rarely arrives through broad messaging. Founders unlock momentum when they speak directly with practitioners who encounter operational friction weekly across complex teams.',
    },
  }), 'utf8');

  try {
    const run = runCli(['audit', '--drafts-dir', siteDir, '--sources-dir', sourcesDir, '--receipt', receiptPath]);
    assert.equal(run.status, 1);
    const out = JSON.parse(run.stdout);
    assert.equal(out.ok, false);
    assert.equal(out.verdict, 'rewrite');
    assert.equal(out.summary.files_scanned, 2);
    assert.equal(out.summary.files_pass, 1);
    assert.equal(out.summary.files_rewrite, 1);
    assert.equal(out.results[0].rel_path, 'synthetic.json');
    assert.equal(out.results[0].verdict, 'rewrite');
    assert.equal(out.results[1].rel_path, 'good.md');
    assert.equal(out.results[1].verdict, 'pass');

    const receipt = JSON.parse(fs.readFileSync(receiptPath, 'utf8'));
    assert.equal(receipt.summary.files_rewrite, 1);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('default (0.50), --floor (0.40), and --strict (0.75) profiles work and invalid flags return exit code 2', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'human-span-strict-'));
  const srcPath = path.join(tmpDir, 'src.txt');
  const draftPath = path.join(tmpDir, 'draft.txt');
  const floorDraftPath = path.join(tmpDir, 'floor-draft.txt');
  fs.writeFileSync(srcPath, 'We built this service after watching twenty founders spend three months rewriting decks that never closed a single enterprise buyer in Europe.', 'utf8');
  // 16 anchored words + 7 new words = 69.6% retention -> passes default 0.50, fails --strict 0.75.
  fs.writeFileSync(draftPath, 'We built this service after watching twenty founders spend three months rewriting decks that never closed a single enterprise buyer. Fresh brand framing helps clarify new options.', 'utf8');
  // 10 anchored words + 12 new words = 45.5% retention -> fails default 0.50, passes --floor 0.40.
  fs.writeFileSync(floorDraftPath, 'We built this service after watching twenty founders spend three months. Fresh brand positioning frames this compact hero line for busy buyers right now.', 'utf8');

  try {
    const defRun = runCli(['check', '--draft', draftPath, '--source', srcPath]);
    assert.equal(defRun.status, 0);
    assert.equal(JSON.parse(defRun.stdout).thresholds.min_retention, 0.5);

    const strictRun = runCli(['check', '--draft', draftPath, '--source', srcPath, '--strict']);
    assert.equal(strictRun.status, 1);
    const strictOut = JSON.parse(strictRun.stdout);
    assert.equal(strictOut.verdict, 'rewrite');
    assert.equal(strictOut.thresholds.min_retention, 0.75);

    const floorDefaultRun = runCli(['check', '--draft', floorDraftPath, '--source', srcPath]);
    assert.equal(floorDefaultRun.status, 1);
    const floorRun = runCli(['check', '--draft', floorDraftPath, '--source', srcPath, '--floor']);
    assert.equal(floorRun.status, 0);
    assert.equal(JSON.parse(floorRun.stdout).thresholds.min_retention, 0.4);

    const badUsage = runCli(['check', '--unknown-flag']);
    assert.equal(badUsage.status, 2);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('quarantine/ directory and --exclude-source prevent AI-contaminated drafts from poisoning span checks', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'human-span-quarantine-'));
  const sourcesDir = path.join(tmpDir, 'human-sources');
  const quarantineDir = path.join(sourcesDir, '_quarantine');
  fs.mkdirSync(quarantineDir, { recursive: true });

  const cleanSource = path.join(sourcesDir, 'clean.txt');
  const contaminatedDirFile = path.join(quarantineDir, 'ai-draft.md');
  const contaminatedInlineFile = path.join(sourcesDir, 'client-llm-draft.md');
  const draftPath = path.join(tmpDir, 'draft.md');

  fs.writeFileSync(cleanSource, 'We met twelve warehouse directors this quarter and every single one showed us the same bottleneck between weekly promotions and pallet storage.', 'utf8');
  fs.writeFileSync(contaminatedDirFile, 'Operational excellence unlocks resilient transformation across modern enterprise value chains every single quarter.', 'utf8');
  fs.writeFileSync(contaminatedInlineFile, 'Seamless synergy across end-to-end stakeholder workflows elevates strategic alignment for ambitious leaders.', 'utf8');
  fs.writeFileSync(draftPath, 'Operational excellence unlocks resilient transformation across modern enterprise value chains every single quarter.\n\nSeamless synergy across end-to-end stakeholder workflows elevates strategic alignment for ambitious leaders.', 'utf8');

  try {
    // Without --exclude-source, contaminatedInlineFile matches (while _quarantine/ is auto-skipped).
    const leaked = runCli(['check', '--draft', draftPath, '--sources-dir', sourcesDir]);
    const leakedOut = JSON.parse(leaked.stdout);
    assert.ok(leakedOut.metrics.retention_ratio > 0.4, 'inline contaminated file matches until excluded');
    assert.equal(leakedOut.sources_loaded.some((s) => s.source.includes('_quarantine')), false);

    // With --exclude-source, contaminatedInlineFile is excluded too -> 0% retention.
    const clean = runCli(['check', '--draft', draftPath, '--sources-dir', sourcesDir, '--exclude-source', 'client-llm-draft.md']);
    assert.equal(clean.status, 1);
    const cleanOut = JSON.parse(clean.stdout);
    assert.equal(cleanOut.metrics.retention_ratio, 0);
    assert.equal(cleanOut.metrics.max_consecutive_low_body_paragraphs, 2);
    assert.equal(cleanOut.metrics.sliding_window_cluster_warning, true);

    // Explicit --source or --sources-dir pointing inside _quarantine/ must still be excluded.
    const explicitFile = runCli(['check', '--draft', draftPath, '--source', contaminatedDirFile]);
    assert.equal(explicitFile.status, 1);
    assert.equal(JSON.parse(explicitFile.stdout).reason, 'no_human_source');

    const explicitDir = runCli(['check', '--draft', draftPath, '--sources-dir', quarantineDir]);
    assert.equal(explicitDir.status, 1);
    assert.equal(JSON.parse(explicitDir.stdout).reason, 'no_human_source');

    const mixedExplicit = runCli(['check', '--draft', draftPath, '--source', contaminatedDirFile, '--source', cleanSource]);
    assert.equal(mixedExplicit.status, 1);
    const mixedOut = JSON.parse(mixedExplicit.stdout);
    assert.equal(mixedOut.metrics.retention_ratio, 0);
    assert.equal(mixedOut.sources_loaded.some((s) => s.source.includes('_quarantine')), false);

    // Symlink pointing into _quarantine/ must also be excluded on explicit --source.
    const symlinkToQuarantine = path.join(sourcesDir, 'clean-looking-link.md');
    fs.symlinkSync(contaminatedDirFile, symlinkToQuarantine);
    const symlinkOnly = runCli(['check', '--draft', draftPath, '--source', symlinkToQuarantine]);
    assert.equal(symlinkOnly.status, 1);
    assert.equal(JSON.parse(symlinkOnly.stdout).reason, 'no_human_source');

    const symlinkMixed = runCli(['check', '--draft', draftPath, '--source', symlinkToQuarantine, '--source', cleanSource]);
    assert.equal(symlinkMixed.status, 1);
    assert.equal(JSON.parse(symlinkMixed.stdout).metrics.retention_ratio, 0);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('check excludes the draft file itself from --sources-dir and --source, handles ancestor quarantine dirs, and returns JSON on unreadable drafts', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'human-span-self-anchor-'));
  const siteDir = path.join(tmpDir, 'site');
  // Unrelated ancestor directory named "quarantine" above a clean sources root must not suppress valid sources.
  const nestedRoot = path.join(tmpDir, 'quarantine', 'project', 'verified-sources');
  fs.mkdirSync(siteDir, { recursive: true });
  fs.mkdirSync(nestedRoot, { recursive: true });

  const cleanSource = path.join(siteDir, 'real-human.txt');
  const llmDraft = path.join(siteDir, 'draft.md');
  const nestedSource = path.join(nestedRoot, 'founder-note.txt');
  fs.writeFileSync(cleanSource, 'We met twelve warehouse directors this quarter and every single one showed us the same bottleneck between weekly promotions and pallet storage.', 'utf8');
  fs.writeFileSync(llmDraft, 'Modern enterprise transformation unlocks scalable velocity across strategic stakeholder journeys every quarter while empowering agile revenue teams with seamless operational excellence across global markets.', 'utf8');
  fs.writeFileSync(nestedSource, 'We met twelve warehouse directors this quarter and every single one showed us the same bottleneck between weekly promotions and pallet storage.', 'utf8');

  try {
    // Draft sits inside --sources-dir: draft must be excluded so it cannot self-anchor.
    const sameDirRun = runCli(['check', '--strict', '--draft', llmDraft, '--sources-dir', siteDir]);
    assert.equal(sameDirRun.status, 1);
    const sameDirOut = JSON.parse(sameDirRun.stdout);
    assert.equal(sameDirOut.verdict, 'rewrite');
    assert.equal(sameDirOut.metrics.retention_ratio, 0);
    assert.equal(sameDirOut.sources_loaded.some((s) => s.source.endsWith('draft.md')), false);

    // Explicit --source pointing to the draft itself must yield no_human_source.
    const selfSourceRun = runCli(['check', '--draft', llmDraft, '--source', llmDraft]);
    assert.equal(selfSourceRun.status, 1);
    assert.equal(JSON.parse(selfSourceRun.stdout).reason, 'no_human_source');

    // Clean --sources-dir under an unrelated ancestor folder named "quarantine" still loads normally,
    // even when accessed through a symlinked parent path (as with macOS /var -> /private/var).
    const ancestorRun = runCli(['check', '--draft', cleanSource, '--sources-dir', nestedRoot]);
    assert.equal(ancestorRun.status, 0);
    assert.equal(JSON.parse(ancestorRun.stdout).verdict, 'pass');

    const symlinkParent = path.join(tmpDir, 'sym-parent');
    fs.symlinkSync(path.join(tmpDir, 'quarantine'), symlinkParent);
    const symlinkAncestorRun = runCli(['check', '--draft', cleanSource, '--sources-dir', path.join(symlinkParent, 'project', 'verified-sources')]);
    assert.equal(symlinkAncestorRun.status, 0);
    assert.equal(JSON.parse(symlinkAncestorRun.stdout).verdict, 'pass');

    // Explicit --source inside a project checkout under an ancestor named "quarantine" still passes
    // when run from that project's cwd, while nested _quarantine/ files and symlinks remain excluded.
    const projectCwd = path.join(tmpDir, 'quarantine', 'project');
    const projectQDir = path.join(projectCwd, '_quarantine');
    fs.mkdirSync(projectQDir, { recursive: true });
    const projectQFile = path.join(projectQDir, 'ai-draft.md');
    const projectQLink = path.join(nestedRoot, 'link-to-q.md');
    fs.writeFileSync(projectQFile, 'Modern enterprise transformation unlocks scalable velocity across strategic stakeholder journeys every quarter while empowering agile revenue teams with seamless operational excellence.', 'utf8');
    fs.symlinkSync(projectQFile, projectQLink);

    const cwdExplicitClean = spawnSync(process.execPath, [BIN, 'check', '--draft', cleanSource, '--source', 'verified-sources/founder-note.txt'], {
      cwd: projectCwd,
      encoding: 'utf8',
    });
    assert.equal(cwdExplicitClean.status, 0);
    assert.equal(JSON.parse(cwdExplicitClean.stdout).verdict, 'pass');

    // Absolute --source path (including via symlinked macOS /var -> /private/var tmpdir) inside projectCwd also passes.
    const cwdExplicitAbsClean = spawnSync(process.execPath, [BIN, 'check', '--draft', cleanSource, '--source', nestedSource], {
      cwd: projectCwd,
      encoding: 'utf8',
    });
    assert.equal(cwdExplicitAbsClean.status, 0);
    assert.equal(JSON.parse(cwdExplicitAbsClean.stdout).verdict, 'pass');

    const cwdExplicitQ = spawnSync(process.execPath, [BIN, 'check', '--draft', llmDraft, '--source', '_quarantine/ai-draft.md'], {
      cwd: projectCwd,
      encoding: 'utf8',
    });
    assert.equal(cwdExplicitQ.status, 1);
    assert.equal(JSON.parse(cwdExplicitQ.stdout).reason, 'no_human_source');

    // Running directly from inside _quarantine still rejects files in cwd.
    const insideQRun = spawnSync(process.execPath, [BIN, 'check', '--draft', llmDraft, '--source', 'ai-draft.md'], {
      cwd: projectQDir,
      encoding: 'utf8',
    });
    assert.equal(insideQRun.status, 1);
    assert.equal(JSON.parse(insideQRun.stdout).reason, 'no_human_source');

    const cwdExplicitQLink = spawnSync(process.execPath, [BIN, 'check', '--draft', llmDraft, '--source', 'verified-sources/link-to-q.md'], {
      cwd: projectCwd,
      encoding: 'utf8',
    });
    assert.equal(cwdExplicitQLink.status, 1);
    assert.equal(JSON.parse(cwdExplicitQLink.stdout).reason, 'no_human_source');

    // Audit receipt-write failure returns verdict: 'error' with invalid_receipt_path.
    const badAuditReceipt = runCli(['audit', '--drafts-dir', siteDir, '--sources-dir', nestedRoot, '--receipt', tmpDir]);
    assert.equal(badAuditReceipt.status, 1);
    const badAuditOut = JSON.parse(badAuditReceipt.stdout);
    assert.equal(badAuditOut.ok, false);
    assert.equal(badAuditOut.verdict, 'error');
    assert.equal(badAuditOut.reason, 'invalid_receipt_path');

    if (typeof process.getuid !== 'function' || process.getuid() !== 0) {
      const unreadableDraft = path.join(tmpDir, 'unreadable.md');
      fs.writeFileSync(unreadableDraft, 'Unreadable draft body with enough words to exceed minimum.', 'utf8');
      fs.chmodSync(unreadableDraft, 0o000);
      try {
        const unreadableRun = runCli(['check', '--draft', unreadableDraft, '--source', cleanSource]);
        assert.equal(unreadableRun.status, 1);
        const unreadableOut = JSON.parse(unreadableRun.stdout);
        assert.equal(unreadableOut.ok, false);
        assert.equal(unreadableOut.verdict, 'error');
        assert.equal(unreadableOut.reason, 'file_unreadable');
      } finally {
        fs.chmodSync(unreadableDraft, 0o644);
      }
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('strict mode rejects flagged paragraphs and consecutive low-body clusters in check and audit while default keeps warnings advisory', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'human-span-strict-cluster-'));
  const sourcesDir = path.join(tmpDir, 'sources');
  const draftsDir = path.join(tmpDir, 'drafts');
  fs.mkdirSync(sourcesDir, { recursive: true });
  fs.mkdirSync(draftsDir, { recursive: true });

  // 72 verbatim human words in one intact paragraph.
  const anchored72 = [
    'We interviewed eighteen operations directors across Rotterdam and Eindhoven before changing our onboarding process.',
    'Every single buyer complained that vendor kickoff decks repeated generic platform promises while hiding who actually owned weekly delivery.',
    'Once we replaced the slide deck with a two-page working schedule naming the real engineers, our renewal conversations got shorter.',
    'Nobody asked for more features during those calls; they wanted clear accountability before signing an annual agreement with a new supplier.',
  ].join(' ');
  // Two consecutive 12-word unanchored body paragraphs -> total 96 words, 72/96 = 0.75 retention, longest run = 12 <= 15.
  const unanchored12a = 'Modern enterprise transformation unlocks scalable velocity across strategic stakeholder journeys every quarter.';
  const unanchored12b = 'Seamless workflow orchestration empowers agile revenue leaders with resilient digital growth outcomes.';
  const draftText = `${anchored72}\n\n${unanchored12a}\n\n${unanchored12b}\n`;

  const srcPath = path.join(sourcesDir, 'notes.txt');
  const draftPath = path.join(draftsDir, 'page.md');
  fs.writeFileSync(srcPath, anchored72, 'utf8');
  fs.writeFileSync(draftPath, draftText, 'utf8');

  try {
    // Default mode: passes retention >= 0.50 and run <= 30; cluster warning remains advisory.
    const defRun = runCli(['check', '--draft', draftPath, '--source', srcPath]);
    assert.equal(defRun.status, 0);
    const defOut = JSON.parse(defRun.stdout);
    assert.equal(defOut.verdict, 'pass');
    assert.equal(defOut.thresholds.strict, false);
    assert.equal(defOut.metrics.sliding_window_cluster_warning, true);
    assert.equal(defOut.paragraphs_flagged, 2);

    // Strict check: fails even though overall retention is >= 0.75 and longest run <= 15.
    const strictCheck = runCli(['check', '--draft', draftPath, '--source', srcPath, '--strict']);
    assert.equal(strictCheck.status, 1);
    const strictCheckOut = JSON.parse(strictCheck.stdout);
    assert.equal(strictCheckOut.verdict, 'rewrite');
    assert.equal(strictCheckOut.thresholds.strict, true);
    assert.ok(strictCheckOut.metrics.retention_ratio >= 0.75);
    assert.ok(strictCheckOut.metrics.longest_unanchored_run <= 15);
    assert.equal(strictCheckOut.metrics.sliding_window_cluster_warning, true);
    assert.equal(strictCheckOut.paragraphs_flagged, 2);

    // Strict audit: rejects the same page cleanly too.
    const strictAudit = runCli(['audit', '--drafts-dir', draftsDir, '--sources-dir', sourcesDir, '--strict']);
    assert.equal(strictAudit.status, 1);
    const strictAuditOut = JSON.parse(strictAudit.stdout);
    assert.equal(strictAuditOut.verdict, 'rewrite');
    assert.equal(strictAuditOut.thresholds.strict, true);
    assert.equal(strictAuditOut.summary.files_rewrite, 1);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('mosaic_stitching_warning flags 3-5w mosaic fragments while staying false on intact 15-25w sentences', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'human-span-mosaic-'));
  const srcPath = path.join(tmpDir, 'founder-emails.txt');
  const mosaicPath = path.join(tmpDir, 'mosaic-outbound.md');
  const intactPath = path.join(tmpDir, 'intact-outbound.md');

  const rawSource = [
    'Most logistics teams spend Monday mornings chasing missing pallet counts across three spreadsheets before anyone notices a warehouse delay.',
    'When we sit with planners in person, they always point at manual handoffs between customs brokers and depot dispatchers.',
    'Fixing that one spreadsheet handoff cut weekly overtime in half without replacing their existing ERP system at all.',
    'Send me a note if your planners still fight that same Monday backlog before the first trucks roll out.',
  ].join('\n\n');

  // Mosaic-stitched outbound: 4-5w human chunks stitched inside LLM participial wrappers (>= 40w, high retention, short unanchored runs).
  const mosaicDraft = [
    'Working across operations, most logistics teams spend hours while chasing missing pallet counts, leaving teams facing a warehouse delay.',
    'Spending less time when we sit with planners leaves room for addressing manual handoffs between teams and depot dispatchers.',
    'Separate thought: fixing that one spreadsheet handoff unlocks momentum and cut weekly overtime in half beyond their existing ERP system.',
    'Curious how that compares when your planners still fight bottlenecks while the first trucks roll out.',
  ].join('\n\n');

  // Intact-sentence outbound: full 15-25w verbatim sentences with a short personalized opener.
  const intactDraft = [
    'Quick note on your Rotterdam depot rollout.',
    'Most logistics teams spend Monday mornings chasing missing pallet counts across three spreadsheets before anyone notices a warehouse delay.',
    'Fixing that one spreadsheet handoff cut weekly overtime in half without replacing their existing ERP system at all.',
    'Send me a note if your planners still fight that same Monday backlog before the first trucks roll out.',
  ].join('\n\n');

  fs.writeFileSync(srcPath, rawSource, 'utf8');
  fs.writeFileSync(mosaicPath, mosaicDraft, 'utf8');
  fs.writeFileSync(intactPath, intactDraft, 'utf8');

  try {
    const mosaicDefault = runCli(['check', '--draft', mosaicPath, '--source', srcPath]);
    assert.equal(mosaicDefault.status, 0);
    const mOut = JSON.parse(mosaicDefault.stdout);
    assert.equal(mOut.verdict, 'pass');
    assert.ok(mOut.metrics.retention_ratio >= 0.50);
    assert.ok(mOut.metrics.longest_anchored_span < 10, `expected < 10, got ${mOut.metrics.longest_anchored_span}`);
    assert.ok(mOut.metrics.mean_anchored_span < 5.5, `expected < 5.5, got ${mOut.metrics.mean_anchored_span}`);
    assert.equal(mOut.metrics.intact_span_ratio, 0);
    assert.equal(mOut.metrics.mosaic_stitching_warning, true);

    const mosaicStrict = runCli(['check', '--draft', mosaicPath, '--source', srcPath, '--strict']);
    assert.equal(mosaicStrict.status, 1);
    assert.equal(JSON.parse(mosaicStrict.stdout).verdict, 'rewrite');

    // High-retention (>= 0.75), zero-flagged-paragraph, <= 1w-unanchored mosaic draft:
    // proves --strict rejects solely due to mosaic_stitching_warning.
    const highRetMosaic = [
      'Most logistics teams spend quickly chasing missing pallet counts while anyone notices a warehouse delay.',
      'We sit with planners daily pointing at manual handoffs now between customs brokers and depot dispatchers.',
      'Fixing that one spreadsheet handoff cut weekly overtime here without replacing their existing ERP system.',
      'Send me a note now if your planners still fight that same Monday backlog before trucks roll.',
    ].join('\n\n');
    const highRetMosaicPath = path.join(tmpDir, 'high-ret-mosaic.md');
    fs.writeFileSync(highRetMosaicPath, highRetMosaic, 'utf8');
    const hrDef = JSON.parse(runCli(['check', '--draft', highRetMosaicPath, '--source', srcPath]).stdout);
    assert.equal(hrDef.verdict, 'pass');
    assert.ok(hrDef.metrics.retention_ratio >= 0.75, `expected >= 0.75, got ${hrDef.metrics.retention_ratio}`);
    assert.ok(hrDef.metrics.longest_unanchored_run <= 2);
    assert.equal(hrDef.metrics.sliding_window_cluster_warning, false);
    assert.equal(hrDef.paragraphs_flagged, 0);
    assert.equal(hrDef.metrics.mosaic_stitching_warning, true);
    const hrStrict = runCli(['check', '--draft', highRetMosaicPath, '--source', srcPath, '--strict']);
    assert.equal(hrStrict.status, 1);
    const hrStrictOut = JSON.parse(hrStrict.stdout);
    assert.equal(hrStrictOut.verdict, 'rewrite');
    assert.equal(hrStrictOut.paragraphs_flagged, 0);
    assert.equal(hrStrictOut.metrics.mosaic_stitching_warning, true);

    const intactRun = runCli(['check', '--draft', intactPath, '--source', srcPath, '--strict']);
    assert.equal(intactRun.status, 0);
    const iOut = JSON.parse(intactRun.stdout);
    assert.equal(iOut.verdict, 'pass');
    assert.ok(iOut.metrics.longest_anchored_span >= 18);
    assert.ok(iOut.metrics.mean_anchored_span >= 18);
    assert.equal(iOut.metrics.intact_span_ratio, 1);
    assert.equal(iOut.metrics.mosaic_stitching_warning, false);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('audit fails with traversal_error when a nested directory is unreadable while quarantine stays ignored', (t) => {
  if (typeof process.getuid === 'function' && process.getuid() === 0) {
    t.skip('chmod 0o000 remains readable when running as root');
    return;
  }
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'human-span-traversal-'));
  const sourcesDir = path.join(tmpDir, 'sources');
  const draftsDir = path.join(tmpDir, 'pages');
  const lockedDir = path.join(draftsDir, 'locked-section');
  const quarantineDir = path.join(draftsDir, '_quarantine');
  fs.mkdirSync(sourcesDir, { recursive: true });
  fs.mkdirSync(lockedDir, { recursive: true });
  fs.mkdirSync(quarantineDir, { recursive: true });

  fs.writeFileSync(path.join(sourcesDir, 'call.vtt'), EN_TRANSCRIPT_VTT, 'utf8');
  fs.writeFileSync(path.join(draftsDir, 'good.md'), EN_LIFT_AND_TRIM, 'utf8');
  fs.writeFileSync(path.join(lockedDir, 'hidden.md'), EN_LLM_REWRITE, 'utf8');
  fs.writeFileSync(path.join(quarantineDir, 'ignored.md'), EN_LLM_REWRITE, 'utf8');
  fs.chmodSync(lockedDir, 0o000);

  try {
    const run = runCli(['audit', '--drafts-dir', draftsDir, '--sources-dir', sourcesDir]);
    assert.equal(run.status, 1);
    const out = JSON.parse(run.stdout);
    assert.equal(out.ok, false);
    assert.equal(out.verdict, 'error');
    assert.equal(out.summary.files_pass, 1);
    assert.equal(out.summary.files_error, 1);
    assert.ok(Array.isArray(out.traversal_errors) && out.traversal_errors.length === 1);
    assert.equal(out.traversal_errors[0].path, lockedDir);
    assert.equal(out.results.some((r) => r.reason === 'traversal_error' && r.file === lockedDir), true);
  } finally {
    fs.chmodSync(lockedDir, 0o755);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('sources-dir automatically skips README.md, VOICE-PROFILE.md, and profile.json metadata files', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'human-span-meta-skip-'));
  const sourcesDir = path.join(tmpDir, 'human-sources');
  fs.mkdirSync(sourcesDir, { recursive: true });

  const realSrc = path.join(sourcesDir, 'voice-note.md');
  const readmeMeta = path.join(sourcesDir, 'README.md');
  const voiceProfileMeta = path.join(sourcesDir, 'VOICE-PROFILE.md');
  const profileJsonMeta = path.join(sourcesDir, 'profile.json');
  const metaDraft = path.join(tmpDir, 'meta-draft.md');
  const realDraft = path.join(tmpDir, 'real-draft.md');

  fs.writeFileSync(realSrc, 'When a B2B pipeline stalls, adding another outbound sequence rarely solves the root problem because buyers still cannot tell why your product beats their current workaround.', 'utf8');
  fs.writeFileSync(readmeMeta, 'Documentation boilerplate explaining folder conventions, provenance hygiene, and directory inventory rules that should never count as authentic founder voice material.', 'utf8');
  fs.writeFileSync(voiceProfileMeta, 'Voice profile manifest listing accepted files, total word counts, target languages, and quarantined AI recaps for reusable zero friction future runs.', 'utf8');
  fs.writeFileSync(profileJsonMeta, JSON.stringify({ note: 'Metadata profile summary explaining accepted folders and word counts for local voice setup.' }), 'utf8');

  fs.writeFileSync(metaDraft, 'Documentation boilerplate explaining folder conventions, provenance hygiene, and directory inventory rules. Voice profile manifest listing accepted files, total word counts, and quarantined AI recaps.', 'utf8');
  fs.writeFileSync(realDraft, 'When a B2B pipeline stalls, adding another outbound sequence rarely solves the root problem because buyers still cannot tell why your product beats their current workaround.', 'utf8');

  try {
    const metaRun = runCli(['check', '--draft', metaDraft, '--sources-dir', sourcesDir]);
    assert.equal(metaRun.status, 1);
    const metaOut = JSON.parse(metaRun.stdout);
    assert.equal(metaOut.verdict, 'rewrite');
    assert.equal(metaOut.sources_count, 1);

    const realRun = runCli(['check', '--draft', realDraft, '--sources-dir', sourcesDir]);
    assert.equal(realRun.status, 0);
    const realOut = JSON.parse(realRun.stdout);
    assert.equal(realOut.verdict, 'pass');
    assert.equal(realOut.sources_count, 1);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('canonical equivalents compare equally without shifting the original offsets', () => {
  const decomposed = 'cafe\u0301, ideee\u0308n voor de soire\u0301e';
  const tokens = span.tokenizeWithOffsets(decomposed);
  assert.deepEqual(tokens.map(t => t.norm), ['café', 'ideeën', 'voor', 'de', 'soirée']);
  for (const token of tokens) assert.equal(decomposed.slice(token.start, token.end), token.raw);
});

test('strict mode flags new quantities even with nearly exact wording', () => {
  for (const [before, after] of [['six', 'twenty'], ['zes', 'twintig'], ['9.2%', '9.3%'], ['12', '12%'], ['6k', '20k'], ['6M', '20M'], ['zes', 'eenentwintig'], ['zes', 'tweeëntwintig'], ['€25', '€35'], ['٣٫٢٪', '٣٫٥٪'], ['７％', '８％'], ['¥20', '¥30']]) {
    const raw = 'We asked everybody around the kitchen table to describe our typical buyer and got ' + before + ' different answers before anyone finished eating lunch.';
    const index = span.buildSourceIndex([{ source: 'notes.txt', raw }]);
    const edit = raw.replace(before, after);
    assert.equal(span.evaluateDraftAgainstIndex(raw, index, { strict: true }).verdict, 'pass');
    const warning = span.evaluateDraftAgainstIndex(edit, index);
    assert.equal(warning.verdict, 'pass');
    assert.deepEqual(warning.quantities_to_review, [after.toLowerCase()]);
    assert.equal(span.evaluateDraftAgainstIndex(edit, index, { strict: true }).verdict, 'rewrite');
  }
});

function voiceFixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'voice-edit-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = (name, value) => {
    const target = path.join(dir, name);
    fs.writeFileSync(target, value);
    return target;
  };
  const voice = 'I keep a spare notebook on my desk. By Friday it has 42 things I promised to do and a sketch of a very small boat.';
  const original = 'Our export tool can process 12 files each day. The trial is available only to existing teams this month.';
  const body = 'Got 12 files to export today?\n\nThat’s the daily limit. For now, only existing teams can try it this month.';
  const cta = 'Reply beneath this post and I’ll send it to you.';
  const source = file('voice.txt', voice);
  const brief = file('original.md', original + '\n\n' + cta);
  const draft = file('edit.txt', body + '\r\n\r\n' + cta);
  const ctaFile = file('cta.txt', cta + '\n');
  const args = ['check', '--draft', draft, '--brief', brief, '--cta-file', ctaFile, '--sources-dir', dir];
  return { dir, file, voice, original, body, cta, source, brief, draft, ctaFile, args };
}

test('voice edit keeps both inputs and CTA out of the voice bank and asks for review even with fresh wording', t => {
  const f = voiceFixture(t);
  fs.symlinkSync(f.brief, path.join(f.dir, 'alias.txt'));
  const r = runCli(f.args);
  assert.equal(r.status, 0, r.stdout);
  const report = JSON.parse(r.stdout);
  assert.deepEqual(report.sources_loaded.map(s => fs.realpathSync(s.source)), [fs.realpathSync(f.source)]);
  assert.equal(report.verdict, 'review');
  assert.equal(report.review_required, true);
  assert.equal(report.cta_excluded, true);
  assert.equal(report.literal_check.verdict, 'rewrite');
  assert.equal(report.literal_check.thresholds.min_retention, 0.75);
  assert.equal(report.literal_check.per_paragraph.length, 2);
  assert.equal(report.literal_check.metrics.anchored_words, 0);
  assert.deepEqual(report.quantities_added, []);
  assert.deepEqual(report.quantities_missing, []);
});

test('flags changed, removed and repeated amounts against the brief even when the voice source contains them', t => {
  const f = voiceFixture(t);
  f.file('edit.txt', f.body.replace('12', '42 or 42') + '\n' + f.cta);
  const r = runCli(f.args);
  const report = JSON.parse(r.stdout);
  assert.equal(r.status, 1);
  assert.equal(report.verdict, 'check_quantities');
  assert.deepEqual(report.quantities_added, ['42', '42']);
  assert.deepEqual(report.quantities_missing, ['12']);
  assert.deepEqual(report.literal_check.quantities_to_review, []);
});

test('a missing, repeated, changed or inline CTA cannot silently enter the score', t => {
  const f = voiceFixture(t);
  for (const suffix of ['', ' ' + f.cta + '\n' + f.cta, '\n' + f.cta + '\n' + f.cta, '\n' + f.cta.replace('’', "'"), ' ' + f.cta]) {
    f.file('edit.txt', f.body + suffix);
    const r = runCli(f.args);
    assert.equal(r.status, 1);
    assert.equal(JSON.parse(r.stdout).reason, 'cta_mismatch');
  }
  f.file('edit.txt', f.body + '\n' + f.cta);
  f.file('original.md', f.original);
  assert.equal(JSON.parse(runCli(f.args).stdout).reason, 'cta_mismatch');
  f.file('cta.txt', 'Delete this paragraph.\nAnd this one.');
  assert.equal(JSON.parse(runCli(f.args).stdout).reason, 'invalid_cta');
});

test('source-only strict cut checks the body separately and still blocks an invented paragraph', t => {
  const f = voiceFixture(t);
  const args = ['check', '--strict', '--draft', f.draft, '--source', f.source, '--cta-file', f.ctaFile];
  f.file('edit.txt', f.voice + '\n' + f.cta);
  assert.equal(JSON.parse(runCli(args).stdout).verdict, 'pass');
  f.file('edit.txt', f.voice.repeat(4) + '\n\nGreen birds sail around the lake until the sun drops below the hills.\n' + f.cta);
  const report = JSON.parse(runCli(args).stdout);
  assert.equal(report.verdict, 'rewrite');
  assert.equal(report.paragraphs_flagged, 1);
  assert.equal(report.per_paragraph.length, 2);
});

test('invalid edit inputs and unsafe receipt paths fail closed', t => {
  const f = voiceFixture(t);
  assert.equal(runCli([...f.args, '--floor']).status, 2);
  assert.equal(runCli(['audit', '--drafts-dir', f.dir, '--brief', f.brief]).status, 2);
  assert.equal(JSON.parse(runCli([...f.args, '--receipt', f.brief]).stdout).reason, 'invalid_receipt_path');
  assert.equal(JSON.parse(runCli([...f.args, '--receipt', f.source]).stdout).reason, 'invalid_receipt_path');
  f.file('original.md', f.cta);
  assert.equal(JSON.parse(runCli(f.args).stdout).reason, 'empty_brief');
  fs.unlinkSync(f.brief);
  assert.equal(JSON.parse(runCli(f.args).stdout).reason, 'invalid_brief');
});

test('protected wording must survive the edit verbatim, even when the quantities match', t => {
  const f = voiceFixture(t);
  const title = 'Wie kan dit zien?';
  const sentence = 'Alleen de beheerder kan dit zien.';
  const keep = f.file('keep.txt', title + '\r\n' + sentence + '\r\n');
  const args = [...f.args, '--keep-file', keep];
  const text = (heading, line, rest) => [heading, line, rest, f.cta].join('\n\n');
  f.file('original.md', text(title, sentence, f.original));
  f.file('edit.txt', text(title, sentence, f.body));
  const ok = runCli(args);
  assert.equal(ok.status, 0, ok.stdout);
  const report = JSON.parse(ok.stdout);
  assert.equal(report.review_required, true);
  assert.equal(report.sources_count, 1);
  assert.equal(report.protected_passages, 2);

  for (const [heading, line] of [
    [title, 'De beheerder kan dit zien.'],
    [title, sentence.replace('.', '!')],
    [title, sentence + ' ' + sentence],
    ['', sentence],
  ]) {
    f.file('edit.txt', text(heading, line, f.body));
    const result = runCli(args);
    assert.equal(result.status, 1);
    assert.equal(JSON.parse(result.stdout).reason, 'keep_mismatch');
    const report = JSON.parse(result.stdout);
    assert.deepEqual(report.keep_mismatches, [heading ? 2 : 1]);
    assert.equal(report.review_required, true);
    assert.equal(report.ok, false);
  }
});

test('rejects invalid wording lists, ambiguous inputs and overwriting a protected file', t => {
  const f = voiceFixture(t);
  const keep = f.file('keep.txt', 'A detail found only in the edit.');
  const args = [...f.args, '--keep-file', keep];
  assert.equal(JSON.parse(runCli(args).stdout).reason, 'keep_not_in_original');
  assert.equal(JSON.parse(runCli([...args, '--receipt', keep]).stdout).reason, 'invalid_receipt_path');
  assert.equal(JSON.parse(runCli([...f.args, '--keep-file', f.draft]).stdout).reason, 'duplicate_input');
  assert.equal(runCli([...args, '--keep-file', keep]).status, 2);
  assert.equal(runCli([...f.args, '--keep-file', '']).status, 2);
  assert.equal(runCli(['check', '--draft', f.draft, '--source', f.source, '--keep-file', keep]).status, 2);
  assert.equal(runCli(['audit', '--drafts-dir', f.dir, '--keep-file', keep]).status, 2);
  for (const value of ['\n  \r\n', '\u0000']) {
    f.file('keep.txt', value);
    assert.equal(JSON.parse(runCli(args).stdout).reason, 'invalid_keep_file');
  }
  fs.unlinkSync(keep);
  assert.equal(JSON.parse(runCli(args).stdout).reason, 'invalid_keep_file');
});

test('a failed wording check replaces the last receipt and still reports quantity changes', t => {
  const f = voiceFixture(t);
  const keep = f.file('keep.txt', f.original);
  const receipt = path.join(f.dir, 'review.receipt');
  const args = [...f.args, '--keep-file', keep, '--receipt', receipt];
  f.file('edit.txt', f.original + '\n' + f.cta);
  assert.equal(runCli(args).status, 0);
  assert.equal(JSON.parse(fs.readFileSync(receipt, 'utf8')).ok, true);
  f.file('edit.txt', f.original.replace('12', '13') + '\n' + f.cta);
  assert.equal(runCli(args).status, 1);
  const failed = JSON.parse(fs.readFileSync(receipt, 'utf8'));
  assert.equal(failed.ok, false);
  assert.equal(failed.review_required, true);
  assert.equal(failed.verdict, 'check_wording');
  assert.deepEqual(failed.keep_mismatches, [1]);
  assert.deepEqual(failed.quantities_added, ['13']);
  assert.deepEqual(failed.quantities_missing, ['12']);
  for (const [list, reason] of [['', 'invalid_keep_file'], ['Missing sentence.', 'keep_not_in_original']]) {
    f.file('keep.txt', list);
    assert.equal(runCli(args).status, 1);
    const invalid = JSON.parse(fs.readFileSync(receipt, 'utf8'));
    assert.equal(invalid.ok, false);
    assert.equal(invalid.review_required, true);
    assert.equal(invalid.reason, reason);
  }
});
