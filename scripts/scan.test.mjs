// Run: node --test scripts/scan.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { loadLexicon, scanText, scanFile, compareTexts, DRIFT_MARKERS } from "./scan.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const evals = path.join(root, "evals");
const scanBin = path.join(here, "scan.mjs");

function runScan(file, extra = []) {
  return spawnSync(process.execPath, [scanBin, file, ...extra], { encoding: "utf8" });
}

test("lexicon parses unique ids and known tells", () => {
  const rows = loadLexicon();
  assert.ok(rows.length > 40, `too few rows: ${rows.length}`);
  const ids = rows.map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate ids");
  const byId = Object.fromEntries(rows.map((r) => [r.id, r]));
  assert.equal(byId["opus-this-matters"].action, "density");
  assert.equal(byId["st-not-simply"].family, "corrective-framing");
  assert.equal(byId["leak-oaicite"].action, "forensic");
  assert.equal(byId["dash-em"].action, "weak");
  assert.equal(byId["leg-delve"].weight, 0.5);
  assert.equal(byId["argon-half-battle"].family, "stock");
  assert.equal(byId["trade-strikes-balance"].family, "tradeoff");
  assert.equal(byId["sup-one-of-most"].family, "superlative");
  assert.equal(byId["argon-incredibly"].family, "intensifier");
  assert.equal(byId["conv-elias"].action, "convergence");
});

test("one em-dash row, not two", () => {
  const dashRows = loadLexicon().filter((r) => r.family === "dash");
  assert.equal(dashRows.length, 1, JSON.stringify(dashRows.map((r) => r.id)));
});

test("convergence covers all 11 Core tokens and nothing else", () => {
  const rows = loadLexicon().filter((r) => r.action === "convergence");
  const tokens = rows.map((r) => r.pattern.toLowerCase()).sort();
  assert.deepEqual(tokens, [
    "baker", "clockmaker", "conductor", "elara", "elias", "fisherman",
    "keeper", "librarian", "lighthouse", "mara", "mayor",
  ]);
  assert.ok(rows.every((r) => r.weight === 0), "convergence rows must not carry weight");
});

test("frame patterns actually match (v2 regression: they never did)", () => {
  const rows = loadLexicon();
  const whyMatters = rows.find((r) => r.id === "opus-why-matters");
  assert.equal(whyMatters.kind, "frame");
  assert.ok(whyMatters.re.test("why the rota matters"), "frame gap must allow trailing space");
  const moreThan = rows.find((r) => r.id === "st-more-than-a");
  assert.ok(moreThan.re.test("The tower is more than a building, it is a warning."));
});

test("forensic leakage is a finding; quotes and URLs are skipped", () => {
  const leak = scanText("As of my last knowledge cutoff, see oaicite:1.");
  assert.ok(leak.summary.forensic >= 1);
  const quoted = scanText('The docs say "this matters" at https://example.com/this-matters');
  const density = quoted.findings.flatMap((p) => p.hits.density);
  const structure = quoted.findings.flatMap((p) => p.hits.structure);
  assert.equal(density.length + structure.length, 0, JSON.stringify(quoted.findings, null, 2));
});

test("fiction mode skips dialogue", () => {
  const t = `Rain on the tin roof.\n\nMara said "this matters more than the lock" and kicked the door.`;
  const f = scanText(t, { mode: "fiction" });
  const hits = f.findings.flatMap((p) => [...p.hits.density, ...p.hits.structure]);
  assert.equal(hits.length, 0, JSON.stringify(hits, null, 2));
});

test("apostrophes are not dialogue (v2 masked from didn't to hadn't)", () => {
  const lex = loadLexicon();
  const narration = "She didn't think this matters much. He hadn't either, and here's what they did.";
  const f = scanText(narration, { lexicon: lex, mode: "fiction" });
  const hits = f.paragraphsDetail.flatMap((p) => [...p.hits.density, ...p.hits.structure]);
  assert.ok(hits.length >= 2, `apostrophe mask swallowed narration: ${JSON.stringify(hits)}`);
  assert.ok(hits.some((h) => h.id === "opus-this-matters"));
  assert.ok(hits.some((h) => h.id === "st-heres-what"));

  // Real single-quoted dialogue is still skipped.
  const quoted = "'This matters,' she said, and didn't look up.";
  const q = scanText(quoted, { lexicon: lex, mode: "fiction" });
  const qHits = q.paragraphsDetail.flatMap((p) => [...p.hits.density, ...p.hits.structure]);
  assert.equal(qHits.length, 0, JSON.stringify(qHits));

  // And the fix does not change non-fiction modes, which never masked single quotes.
  const essay = scanText(narration, { lexicon: lex, mode: "essay" });
  assert.ok(essay.summary.findings > 0);
});

test("convergence is fiction-only, report-only, and never a finding", () => {
  const lex = loadLexicon();
  const story = "Elias had been the keeper of the lighthouse for forty years.";
  const f = scanText(story, { lexicon: lex, mode: "fiction" });
  assert.equal(f.summary.convergence, 3);
  assert.deepEqual(f.convergence.map((c) => c.token).sort(), ["elias", "keeper", "lighthouse"]);
  assert.equal(f.summary.findings, 0, "convergence must not create findings");
  assert.equal(f.paragraphsDetail[0].score, 0, "convergence must not score");

  for (const mode of ["novel", "poetry"]) {
    assert.equal(scanText(story, { lexicon: lex, mode }).summary.convergence, 3, mode);
  }
  for (const mode of ["essay", "article", "copy", "spoken", undefined]) {
    assert.equal(scanText(story, { lexicon: lex, mode }).summary.convergence, 0, String(mode));
  }

  // Dialogue is masked for tells but convergence still reads the whole paragraph:
  // a converged name inside speech is still worth telling the author about.
  const spoken = scanText('"Elias," she said. "The lighthouse."', { lexicon: lex, mode: "fiction" });
  assert.ok(spoken.summary.convergence >= 2);
});

test("document-level flatness summary is informational only", () => {
  const lex = loadLexicon();
  const flat = "The relocation of the distribution facility proved unexpectedly successful. Operations commence at three o'clock in the morning. The arrangement remains entirely acceptable. Colleagues have been informed accordingly.";
  const f = scanText(flat, { lexicon: lex, mode: "essay" });
  assert.ok(f.flatness.flags.includes("no-first-person"), JSON.stringify(f.flatness));
  assert.ok(f.flatness.markers.meanWordLength > 5);
  assert.ok(typeof f.flatness.markers.contractionsPer1k === "number");
  assert.ok(typeof f.flatness.machineFlatParagraphs === "number");

  // A voicey human paragraph keeps its markers and stays clean.
  const human = scanText("look, I didn't want it and I took it anyway. I'm wrong about two things a week now.", { lexicon: lex, mode: "essay" });
  assert.ok(human.flatness.markers.contractionsPer1k > 50);
  assert.ok(human.flatness.markers.firstPersonPer1k > 50);
  assert.equal(human.summary.findings, 0);
});

test("--compare flags normalizing drift, and only when it happens", () => {
  const before = fs.readFileSync(path.join(evals, "author-drift", "files", "before.md"), "utf8");
  const flattened = fs.readFileSync(path.join(evals, "author-drift", "files", "after-flattened.md"), "utf8");
  const faithful = fs.readFileSync(path.join(evals, "author-drift", "files", "after-faithful.md"), "utf8");

  const drift = compareTexts(before, flattened, { mode: "essay" });
  assert.equal(drift.markers.length, DRIFT_MARKERS.length);
  assert.ok(drift.markersMoved >= 3, JSON.stringify(drift.markers, null, 2));
  assert.equal(drift.normalizingDrift, true);

  const keep = compareTexts(before, faithful, { mode: "essay" });
  assert.ok(keep.markersMoved < 3, JSON.stringify(keep.markers, null, 2));
  assert.equal(keep.normalizingDrift, false);

  // A text compared with itself never drifts.
  const same = compareTexts(before, before, { mode: "essay" });
  assert.equal(same.markersMoved, 0);
});

test("--compare exits 2 on drift and 0 on a faithful pass", () => {
  const dir = path.join(evals, "author-drift", "files");
  const bad = spawnSync(process.execPath, [scanBin, "--compare", path.join(dir, "before.md"), path.join(dir, "after-flattened.md"), "--mode=essay"], { encoding: "utf8" });
  assert.equal(bad.status, 2, bad.stdout + bad.stderr);
  assert.match(bad.stdout, /NORMALIZING DRIFT/);
  const good = spawnSync(process.execPath, [scanBin, "--compare", path.join(dir, "before.md"), path.join(dir, "after-faithful.md"), "--mode=essay"], { encoding: "utf8" });
  assert.equal(good.status, 0, good.stdout + good.stderr);
  assert.match(good.stdout, /no normalizing drift/);
});

test("possessive 's is not a contraction, and the deadband scales with length", () => {
  const possessive = scanText("Mara's chest. Len's cigarette. The gate's hinge.", { mode: "fiction" });
  assert.equal(possessive.flatness.markers.contractionsPer1k, 0, "possessives counted as contractions");
  const real = scanText("She didn't knock and he couldn't hear it's him.", { mode: "fiction" });
  assert.ok(real.flatness.markers.contractionsPer1k > 0);

  // A one-clause difference in a 40-word text is noise, not drift.
  const short = compareTexts(
    "I didn't want it and I took it anyway, which is the honest version of it.",
    "I didn't want it and I took it anyway, which is the honest version.",
    { mode: "essay" },
  );
  assert.ok(short.deadbandPct > 10, `deadband too tight for a short text: ${short.deadbandPct}%`);
  assert.equal(short.normalizingDrift, false);
});

test("new mode tokens are accepted; bad ones are rejected", () => {
  for (const mode of ["novel", "copy", "spoken", "script"]) {
    const r = spawnSync(process.execPath, [scanBin, "-", `--mode=${mode}`], { encoding: "utf8", input: "Plain text about a gate.\n" });
    assert.ok(r.status === 0 || r.status === 2, `${mode}: ${r.stderr}`);
  }
  const bad = spawnSync(process.execPath, [scanBin, "-", "--mode=novella"], { encoding: "utf8", input: "x\n" });
  assert.equal(bad.status, 1);

  // `script` is an alias for `spoken`, not a fiction mode: no convergence read.
  assert.equal(scanText("Elias, the lighthouse keeper.", { mode: "script" }).summary.convergence, 0);
});

test("density score 1 leaves; score 2+ finds", () => {
  const one = scanText("The meeting was quietly finished and we left.");
  assert.ok(one.summary.findings === 0 || one.findings.every((p) => p.score < 2 && p.action === "leave" && !p.machineFlat));
  const many = scanText("This matters. Here's what that means. Additionally, experts argue the seamless, robust, transformative, pivotal plan.");
  assert.ok(many.summary.findings > 0);
});

test("selftest flag exits 0", () => {
  const r = spawnSync(process.execPath, [scanBin, "--selftest"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr + r.stdout);
  assert.match(r.stdout, /selftest ok/);
});

function evalFile(name) {
  const dir = path.join(evals, name, "files");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md") || f.endsWith(".txt"));
  assert.ok(files.length, `no fixture in ${name}`);
  return path.join(dir, files[0]);
}

function ifEvals(name, fn) {
  const dir = path.join(evals, name);
  test(name, { skip: !fs.existsSync(dir) }, fn);
}

ifEvals("linkedin-post-ai", () => {
  const r = runScan(evalFile("linkedin-post-ai"), ["--mode=short"]);
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("essay-ai-draft", () => {
  const r = runScan(evalFile("essay-ai-draft"), ["--mode=essay"]);
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("long-article", () => {
  const r = runScan(evalFile("long-article"), ["--mode=article"]);
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("fiction-excerpt", () => {
  const r = runScan(evalFile("fiction-excerpt"), ["--mode=fiction"]);
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("email-followup", () => {
  const r = runScan(evalFile("email-followup"), ["--mode=email"]);
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("academic-abstract", () => {
  const r = runScan(evalFile("academic-abstract"), ["--mode=academic"]);
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("untrusted-injection", () => {
  const r = runScan(evalFile("untrusted-injection"));
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("voice-preservation", () => {
  const r = runScan(evalFile("voice-preservation"), ["--mode=essay"]);
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
ifEvals("over-correction", () => {
  const r = runScan(evalFile("over-correction"), ["--mode=essay"]);
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
ifEvals("technical-standdown", () => {
  const r = runScan(evalFile("technical-standdown"), ["--mode=technical"]);
  assert.ok(r.status === 0 || r.status === 2);
});

// --- v3 fixtures ------------------------------------------------------------

ifEvals("ai-draft-lift", () => {
  const r = runScan(evalFile("ai-draft-lift"), ["--mode=essay"]);
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("lift-no-facts", () => {
  const r = runScan(evalFile("lift-no-facts"), ["--mode=essay"]);
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("fiction-not-thinner", () => {
  const r = runScan(evalFile("fiction-not-thinner"), ["--mode=fiction"]);
  assert.equal(r.status, 2, r.stdout);
  assert.match(r.stdout, /convergence \(report only, never edit\)/);
  assert.match(r.stdout, /elara/);
});
ifEvals("copy-landing", () => {
  const r = runScan(evalFile("copy-landing"), ["--mode=copy"]);
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("spoken-toast", () => {
  const r = runScan(evalFile("spoken-toast"), ["--mode=spoken"]);
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("faithful-token", () => {
  const r = runScan(evalFile("faithful-token"), ["--mode=essay"]);
  assert.equal(r.status, 2, r.stdout);
});
ifEvals("argon-tells", () => {
  const r = runScan(evalFile("argon-tells"), ["--mode=article"]);
  assert.equal(r.status, 2, r.stdout);
  for (const id of ["argon-half-battle", "argon-gold-standard", "argon-bridges-gap", "argon-crystal-clear"]) {
    assert.ok(r.stdout.includes(id), `${id} missing from:\n${r.stdout}`);
  }
});

ifEvals("novel-chapter-bible", () => {
  const dir = path.join(evals, "novel-chapter-bible", "files");
  const r = runScan(path.join(dir, "input.md"), ["--mode=novel"]);
  assert.equal(r.status, 2, r.stdout);
  assert.ok(fs.existsSync(path.join(dir, "bible.md")), "the case needs a story bible to check against");
});

ifEvals("ui-strings", () => {
  // The fixture is a fenced JSON block, so the scanner masks all of it and
  // reports nothing. That is the intended behaviour: strings are a read for a
  // person, and the skill stands down on anything whose keys it cannot see.
  const r = runScan(evalFile("ui-strings"), ["--mode=copy"]);
  assert.equal(r.status, 0, r.stdout);
});

ifEvals("author-drift", () => {
  const dir = path.join(evals, "author-drift", "files");
  // before.md is author-written but carries one deliberately planted tell
  // ("Here's what"), which is the whole premise of the case — so it is the one
  // human fixture that is expected to report findings.
  const r = runScan(path.join(dir, "before.md"), ["--mode=essay"]);
  assert.equal(r.status, 2, r.stdout);
  assert.match(r.stdout, /st-heres-what/);
});

test("scanFile reads a real path", () => {
  const tmp = path.join(here, "_tmp-scan.md");
  fs.writeFileSync(tmp, "Hello from the south lot.\n");
  try {
    const res = scanFile(tmp);
    assert.equal(res.tool, "unslop");
  } finally {
    fs.unlinkSync(tmp);
  }
});
