#!/usr/bin/env node
// unslop scanner: report-only density / forensic / rhythm / flatness flags. Zero dependencies, Node 18+.
// Terms come from references/lexicon.md (single source of truth). Does not rewrite.
//
// Usage: node scan.mjs <file|-> [--mode=…] [--json] [--outline] [--selftest] [--help]
//        node scan.mjs --compare <before> <after> [--mode=…] [--json]
// Exit: 0 clean, 2 findings, 1 error.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const VERSION = "3.0.0";
const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, "..");
const LEXICON_PATH = path.join(ROOT, "references", "lexicon.md");

const MODES = new Set([
  "short", "essay", "article", "longform", "fiction", "poetry", "novel",
  "copy", "spoken", "script", "business", "email", "academic", "technical",
]);

// Modes where narration-vs-dialogue masking and the convergence read apply.
const FICTION_MODES = new Set(["fiction", "poetry", "novel"]);

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function parseLexicon(md) {
  const rows = [];
  const seen = new Set();
  const lines = md.split(/\r?\n/);
  let inTable = false;
  let headers = [];
  for (const line of lines) {
    if (!line.startsWith("|")) {
      inTable = false;
      headers = [];
      continue;
    }
    const cells = line.split("|").slice(1, -1).map((c) => c.trim());
    if (cells.every((c) => /^[-:]+$/.test(c))) continue;
    if (!inTable) {
      headers = cells.map((h) => h.toLowerCase());
      inTable = headers[0] === "id" && headers.includes("pattern") && headers.includes("action");
      continue;
    }
    if (!inTable || cells.length < headers.length) continue;
    const rec = {};
    headers.forEach((h, i) => { rec[h] = cells[i]; });
    if (!rec.id || !rec.pattern || rec.id === "id") continue;
    if (seen.has(rec.pattern)) continue;
    seen.add(rec.pattern);
    rec.weight = Number(rec.weight);
    if (!Number.isFinite(rec.weight)) rec.weight = 1;
    rec.re = compilePattern(rec.pattern, rec.kind);
    rows.push(rec);
  }
  return rows;
}

function compilePattern(pattern, kind) {
  if (kind === "regex") {
    try { return new RegExp(pattern, "giu"); } catch { return new RegExp(escapeRe(pattern), "gi"); }
  }
  if (kind === "frame") {
    // `_` stands for 1-3 intervening tokens. The trailing \s* matters: parts are
    // trimmed, so without it a frame like "why _ matters" could never match
    // "why this matters" — the gap ate " this" and then demanded "matters" with
    // no space in between. Every frame row was dead in v2.
    const parts = pattern.split("_").map((p) => p.trim()).filter(Boolean).map(escapeRe);
    const gap = "\\s+\\S+(?:\\s+\\S+){0,2}\\s*";
    const body = parts.join(gap);
    return new RegExp(`(?<![\\p{L}\\p{N}])${body}(?![\\p{L}\\p{N}])`, "giu");
  }
  const body = escapeRe(pattern);
  return new RegExp(`(?<![\\p{L}\\p{N}])${body}(?![\\p{L}\\p{N}])`, "giu");
}

export function loadLexicon(file = LEXICON_PATH) {
  return parseLexicon(fs.readFileSync(file, "utf8"));
}

// A single quote is dialogue only when it opens after whitespace or a line start and
// closes before whitespace or punctuation. Anything else is an apostrophe: "didn't",
// "hadn't", "the '90s". Masking those swallowed whole sentences in v2.
function maskSingleQuoted(src) {
  const re = /(^|[\s(\[“"])'([^'\n]{0,500}?)'(?=$|[\s.,;:!?)\]”"])/gm;
  return src.replace(re, (m, pre) => pre + " ".repeat(m.length - pre.length));
}

function maskSkipped(text, { fiction = false } = {}) {
  let masked = text;
  const hide = (src, re) => { src = src.replace(re, (m) => " ".repeat(m.length)); return src; };
  masked = hide(masked, /```[\s\S]*?```/g);
  masked = hide(masked, /`[^`]*`/g);
  masked = hide(masked, /\bhttps?:\/\/\S+/gi);
  masked = hide(masked, /\bwww\.\S+/gi);
  masked = hide(masked, /“[^”]*”/g);
  masked = hide(masked, /"[^"]*"/g);
  if (fiction) {
    masked = hide(masked, /‘[^’\n]{0,500}?’(?=$|[\s.,;:!?)\]”"])/gm);
    masked = maskSingleQuoted(masked);
  }
  return masked;
}

function splitParagraphs(text) {
  const parts = [];
  const re = /(?:\S[^\n]*(?:\n(?!\s*\n)[^\n]*)*)/g;
  let m;
  while ((m = re.exec(text))) {
    parts.push({ text: m[0], start: m.index });
  }
  return parts;
}

function splitSentences(para) {
  const out = [];
  const re = /[^.!?]+[.!?]+|[^.!?]+$/g;
  let m;
  while ((m = re.exec(para))) {
    const t = m[0].trim();
    if (t) out.push(t);
  }
  return out;
}

function wordCount(s) {
  const m = s.match(/[\p{L}\p{N}’'-]+/gu);
  return m ? m.length : 0;
}

function mean(arr) {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function stdev(arr) {
  if (arr.length < 2) return 0;
  const m = mean(arr);
  return Math.sqrt(arr.reduce((s, x) => s + (x - m) ** 2, 0) / (arr.length - 1));
}

function isFragment(sentence) {
  const w = wordCount(sentence);
  if (w === 0) return false;
  if (w <= 3) return true;
  const hasVerb = /\b(is|are|was|were|be|been|being|am|has|have|had|do|does|did|can|could|will|would|should|might|must|may|'s|'re|'ve|'d|n't)\b|[a-z]ed\b|[a-z]ing\b/i.test(sentence);
  return w < 6 && !hasVerb;
}

function isSeesaw(lengths) {
  if (lengths.length < 4) return false;
  let alt = 0;
  for (let i = 1; i < lengths.length; i++) {
    const a = lengths[i - 1];
    const b = lengths[i];
    const flip = (a >= 18 && b <= 8) || (a <= 8 && b >= 18);
    if (flip) alt++;
    else alt = 0;
    if (alt >= 3) return true;
  }
  return false;
}

function lineOf(text, idx) {
  return text.slice(0, idx).split("\n").length;
}

// --- Flatness markers -------------------------------------------------------
// The absence a lexicon cannot see. Directions come from arXiv:2604.22142, where
// three frontier models moved all 13 markers the same way on the same corpus.
// See references/flatness.md and references/sources.md.

const FUNCTION_WORDS = new Set(("a an the and but or nor so yet for of to in on at by with from as into over under " +
  "about after before between through during against above below up down out off again further then once " +
  "i me my we us our you your he him his she her it its they them their this that these those " +
  "is are was were be been being am do does did have has had will would can could should may might must shall " +
  "not no if because while when where which who whom whose what how than too very just only also even still " +
  "there here all any both each few more most other some such own same").split(" "));

// Marker direction under LLM rewriting: -1 = models push it down, +1 = models push it up.
export const DRIFT_MARKERS = [
  { key: "functionWordRatio", dir: -1, label: "function words" },
  { key: "firstPersonPer1k", dir: -1, label: "first person" },
  { key: "contractionsPer1k", dir: -1, label: "contractions" },
  { key: "typeTokenRatio", dir: 1, label: "vocab diversity" },
  { key: "meanWordLength", dir: 1, label: "word length" },
  { key: "commasPer1k", dir: 1, label: "commas" },
  { key: "meanSentenceLength", dir: 1, label: "sentence length" },
];

function round(n, places = 2) {
  const f = 10 ** places;
  return Math.round(n * f) / f;
}

function flatnessMarkers(raw, sentenceLengths) {
  const tokens = (raw.match(/[\p{L}\p{N}’'-]+/gu) || []).map((t) => t.toLowerCase());
  const words = tokens.length || 1;
  const fn = tokens.filter((t) => FUNCTION_WORDS.has(t.replace(/[’']/g, ""))).length;
  const firstPerson = tokens.filter((t) => ["i", "me", "my", "mine", "we", "us", "our", "ours", "myself"].includes(t)).length;
  // Bare 's is ambiguous: "Mara's chest" is a possessive, not a contraction, and
  // counting it made a fiction edit that dropped one possessive look like a 100%
  // contraction collapse. Only unambiguous suffixes, plus an explicit pronoun list.
  const contractions = (raw.match(/[\p{L}]+[’'](?:t|re|ve|ll|d|m)\b/giu) || []).length
    + (raw.match(/\b(?:it|that|there|here|what|who|how|where|let|he|she|one)[’']s\b/giu) || []).length;
  const letters = tokens.reduce((s, t) => s + t.replace(/[^\p{L}\p{N}]/gu, "").length, 0);
  const types = new Set(tokens).size;
  const commas = (raw.match(/,/g) || []).length;
  return {
    functionWordRatio: round(fn / words, 4),
    firstPersonPer1k: round((firstPerson / words) * 1000, 1),
    contractionsPer1k: round((contractions / words) * 1000, 1),
    typeTokenRatio: round(types / words, 4),
    meanWordLength: round(letters / words, 2),
    commasPer1k: round((commas / words) * 1000, 1),
    meanSentenceLength: round(mean(sentenceLengths), 1),
    sentenceLengthSd: round(stdev(sentenceLengths), 1),
  };
}

function flatnessFlags(m, machineFlatCount, paragraphs) {
  const flags = [];
  if (m.contractionsPer1k < 2) flags.push("no-contractions");
  if (m.firstPersonPer1k < 2) flags.push("no-first-person");
  if (m.meanWordLength >= 5.2) flags.push("word-length-inflated");
  if (m.sentenceLengthSd < 4 && paragraphs > 1) flags.push("uniform-sentence-length");
  if (machineFlatCount >= 2) flags.push("machine-flat-paragraphs");
  return flags;
}

// How big a relative change counts as a move. Every marker is a rate over a word
// count, so a short text swings on one clause. 5% floor at essay length, wider as
// the text gets shorter: ~11% at 120 words, ~23% at 30.
function deadbandFor(words) {
  return Math.max(0.05, 1.2 / Math.sqrt(Math.max(words, 1)));
}

// Did `after` move this marker in the direction models move it?
function markerMoved(before, after, dir, deadband) {
  const delta = after - before;
  if (before === 0) return delta * dir > 0 ? { moved: true, pct: null } : { moved: false, pct: null };
  const pct = delta / Math.abs(before);
  if (Math.abs(pct) < deadband) return { moved: false, pct: round(pct * 100, 1) };
  return { moved: pct * dir > 0, pct: round(pct * 100, 1) };
}

export function compareTexts(beforeRaw, afterRaw, opts = {}) {
  const a = scanText(beforeRaw, opts);
  const b = scanText(afterRaw, opts);
  const deadband = opts.deadband ?? deadbandFor(Math.min(a.words, b.words));
  const markers = DRIFT_MARKERS.map((m) => {
    const before = a.flatness.markers[m.key];
    const after = b.flatness.markers[m.key];
    const { moved, pct } = markerMoved(before, after, m.dir, deadband);
    return { key: m.key, label: m.label, direction: m.dir > 0 ? "up" : "down", before, after, pctChange: pct, movedLLMDirection: moved };
  });
  const moved = markers.filter((m) => m.movedLLMDirection);
  return {
    tool: "unslop",
    version: VERSION,
    mode: opts.mode || null,
    markersMoved: moved.length,
    threshold: 3,
    deadbandPct: round(deadband * 100, 1),
    normalizingDrift: moved.length >= 3,
    markers,
    before: { words: a.words, findings: a.summary.findings, flatTells: a.flatness.flags },
    after: { words: b.words, findings: b.summary.findings, flatTells: b.flatness.flags },
  };
}

function matchAll(re, text) {
  const flags = re.flags.includes("g") ? re.flags : re.flags + "g";
  const g = new RegExp(re.source, flags);
  const hits = [];
  let m;
  while ((m = g.exec(text))) {
    hits.push({ index: m.index, text: m[0] });
    if (m[0].length === 0) g.lastIndex++;
  }
  return hits;
}

function paragraphAction({ forensic, structure, score }) {
  if (forensic.length) return "delete-forensic";
  if (structure.length) return "structure-hit";
  if (score >= 3) return "rewrite";
  if (score >= 2) return "replace-weakest";
  return "leave";
}

export function scanText(raw, opts = {}) {
  const lexicon = opts.lexicon || loadLexicon();
  let mode = (opts.mode || "").replace(/-form$/, "");
  if (mode === "script") mode = "spoken";
  const fiction = FICTION_MODES.has(mode);
  const masked = maskSkipped(raw, { fiction });
  const paras = splitParagraphs(raw);
  const paragraphs = [];
  let forensicDoc = 0;
  let structureDoc = 0;
  let fragments = 0;
  let dashes = 0;
  const allLengths = [];
  const convergenceTotals = new Map();

  for (const p of paras) {
    const slice = masked.slice(p.start, p.start + p.text.length);
    const sentences = splitSentences(p.text);
    const lengths = sentences.map(wordCount);
    lengths.forEach((n) => allLengths.push(n));
    fragments += sentences.filter(isFragment).length;
    const forensic = [];
    const structure = [];
    const density = [];
    const weak = [];
    const convergence = [];
    for (const row of lexicon) {
      if (row.action === "convergence") {
        // Report-only, fiction family only, and read on the unmasked paragraph:
        // a converged name inside dialogue still counts for the author's report.
        if (!fiction) continue;
        const convHits = matchAll(row.re, p.text);
        if (!convHits.length) continue;
        convergence.push({ id: row.id, family: row.family, action: row.action, weight: 0, n: convHits.length, sample: convHits[0].text });
        convergenceTotals.set(convHits[0].text.toLowerCase(), (convergenceTotals.get(convHits[0].text.toLowerCase()) || 0) + convHits.length);
        continue;
      }
      const hits = matchAll(row.re, slice);
      if (!hits.length) continue;
      const rec = { id: row.id, family: row.family, action: row.action, weight: row.weight, n: hits.length, sample: hits[0].text };
      if (row.action === "forensic") forensic.push(rec);
      else if (row.action === "structure") structure.push(rec);
      else if (row.action === "weak") weak.push(rec);
      else density.push(rec);
    }
    const score = density.reduce((s, h) => s + h.weight * h.n, 0);
    const sd = stdev(lengths);
    const machineFlat = sentences.length >= 4 && sd < 3 && mean(lengths) >= 8;
    forensicDoc += forensic.reduce((s, h) => s + h.n, 0);
    structureDoc += structure.reduce((s, h) => s + h.n, 0);
    const action = paragraphAction({ forensic, structure, score });
    paragraphs.push({
      line: lineOf(raw, p.start),
      text: p.text.slice(0, 80),
      firstSentence: sentences[0] || "",
      hits: { forensic, structure, density, weak, convergence },
      score: Math.round(score * 100) / 100,
      action,
      sentences: sentences.length,
      meanLength: Math.round(mean(lengths) * 10) / 10,
      sd: Math.round(sd * 10) / 10,
      machineFlat,
    });
  }

  // The em dash is counted once. "--" is a separate ASCII stand-in, also counted once.
  dashes += (raw.match(/\u2014/g) || []).length;
  dashes += (raw.match(/--/g) || []).length;
  const words = wordCount(raw) || 1;
  const findings = paragraphs.filter((p) =>
    p.action !== "leave" || p.machineFlat
  );
  const machineFlatCount = paragraphs.filter((p) => p.machineFlat).length;
  const markers = flatnessMarkers(raw, allLengths);
  const convergenceList = [...convergenceTotals.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([token, n]) => ({ token, n }));

  return {
    tool: "unslop",
    version: VERSION,
    mode: opts.mode || null,
    paragraphs: paragraphs.length,
    words,
    summary: {
      forensic: forensicDoc,
      structure: structureDoc,
      fragments,
      seesaw: isSeesaw(allLengths),
      dashDensityPer1000: Math.round((dashes / words) * 1000 * 10) / 10,
      findings: findings.length,
      convergence: convergenceList.reduce((s, c) => s + c.n, 0),
    },
    // Document level, informational only: never changes the exit code.
    flatness: {
      markers,
      machineFlatParagraphs: machineFlatCount,
      flags: flatnessFlags(markers, machineFlatCount, paragraphs.length),
    },
    // Report only. Fiction, poetry and novel modes. Never an edit, never a banlist.
    convergence: convergenceList,
    paragraphsDetail: paragraphs,
    findings,
  };
}

export function scanFile(file, opts = {}) {
  const raw = fs.readFileSync(file, "utf8");
  return scanText(raw, opts);
}

function hasFindings(res) {
  return res.summary.findings > 0 || res.summary.forensic > 0 || res.summary.structure > 0;
}

function formatText(res, fileLabel) {
  const out = [];
  out.push(`unslop scanner ${res.version}${res.mode ? ` · mode=${res.mode}` : ""} · ${fileLabel}`);
  out.push(`words ${res.words} · paragraphs ${res.paragraphs} · forensic ${res.summary.forensic} · structure ${res.summary.structure} · fragments ${res.summary.fragments} · seesaw ${res.summary.seesaw} · dashes/1k ${res.summary.dashDensityPer1000} (info)`);
  for (const p of res.paragraphsDetail) {
    const flags = [];
    if (p.action !== "leave") flags.push(p.action);
    if (p.machineFlat) flags.push("machine-flat");
    if (!flags.length) continue;
    out.push(`  L${p.line} score ${p.score} · ${flags.join(", ")} · sent ${p.sentences} mean ${p.meanLength} sd ${p.sd}`);
    const names = [...p.hits.forensic, ...p.hits.structure, ...p.hits.density]
      .map((h) => `${h.id}×${h.n}`)
      .slice(0, 8);
    if (names.length) out.push(`         ${names.join(", ")}`);
  }
  if (!res.findings.length) out.push("  clean");
  const f = res.flatness;
  out.push(`flatness · contractions/1k ${f.markers.contractionsPer1k} · first-person/1k ${f.markers.firstPersonPer1k} · word len ${f.markers.meanWordLength} · commas/1k ${f.markers.commasPer1k} · sent mean ${f.markers.meanSentenceLength} sd ${f.markers.sentenceLengthSd} · flat paras ${f.machineFlatParagraphs}`);
  out.push(`         ${f.flags.length ? f.flags.join(", ") + " (info; read references/flatness.md)" : "no flat markers"}`);
  if (res.convergence.length) {
    out.push(`convergence (report only, never edit) · ${res.convergence.map((c) => `${c.token}×${c.n}`).join(", ")}`);
  }
  return out.join("\n");
}

function formatCompare(res, beforeLabel, afterLabel) {
  const out = [];
  out.push(`unslop compare ${res.version}${res.mode ? ` · mode=${res.mode}` : ""} · ${beforeLabel} -> ${afterLabel}`);
  for (const m of res.markers) {
    const arrow = m.movedLLMDirection ? "<<" : "  ";
    const pct = m.pctChange === null ? "n/a" : `${m.pctChange > 0 ? "+" : ""}${m.pctChange}%`;
    out.push(`  ${arrow} ${m.label.padEnd(18)} ${String(m.before).padStart(8)} -> ${String(m.after).padStart(8)}  ${pct} (models push ${m.direction})`);
  }
  out.push(`markers moved in the LLM direction: ${res.markersMoved}/${res.markers.length} (threshold ${res.threshold}, counted past ${res.deadbandPct}%)`);
  out.push(res.normalizingDrift
    ? "NORMALIZING DRIFT — the edit flattened the author. See references/flatness.md."
    : "no normalizing drift");
  return out.join("\n");
}

function formatOutline(res) {
  return res.paragraphsDetail.map((p, i) => `${i + 1}. ${p.firstSentence.replace(/\s+/g, " ")}`).join("\n");
}

function selftest() {
  const lex = loadLexicon();
  const ai = "This matters because the platform is more than a tool, it is a dependable partner. Here's what that means in practice.\n\nAdditionally, experts argue we should leverage a robust, seamless, transformative pipeline. In conclusion, looking ahead, what comes next can help you.";
  const human = "I parked at the south lot at 6:40 a.m. and the coffee was already burnt. Priya had printed the routing sheet on yellow paper, the kind that smears if you rest your thumb on it.\n\nWe missed the 7:15 window by nine minutes. I still think the nine minutes were the garage gate, not the loader.";
  const a = scanText(ai, { lexicon: lex, mode: "essay" });
  const h = scanText(human, { lexicon: lex, mode: "essay" });
  if (!hasFindings(a)) throw new Error("selftest: AI sample should have findings");
  if (hasFindings(h)) throw new Error("selftest: human sample should be clean: " + JSON.stringify(h.findings, null, 2));
  const quoted = 'She said "this matters" and sat down.';
  const f = scanText(quoted, { lexicon: lex, mode: "fiction" });
  if (f.summary.forensic || f.findings.some((p) => p.hits.density.length || p.hits.structure.length)) {
    throw new Error("selftest: fiction dialogue should be skipped");
  }
  const leak = "As of my last knowledge cutoff, oaicite:12 remains.";
  const l = scanText(leak, { lexicon: lex });
  if (!l.summary.forensic) throw new Error("selftest: forensic leakage missed");

  // Apostrophes are not dialogue. v2 masked from the apostrophe in "didn't" to the
  // next one in "hadn't" and lost everything between, including real tells.
  const apostrophes = "She didn't think this matters much. He hadn't either, and here's what they did.";
  const ap = scanText(apostrophes, { lexicon: lex, mode: "fiction" });
  const apHits = ap.paragraphsDetail.flatMap((p) => [...p.hits.density, ...p.hits.structure]);
  if (!apHits.length) throw new Error("selftest: apostrophe mask swallowed narration tells");
  const spoken = "'This matters,' she said, and didn't look up.";
  const sp = scanText(spoken, { lexicon: lex, mode: "fiction" });
  const spHits = sp.paragraphsDetail.flatMap((p) => [...p.hits.density, ...p.hits.structure]);
  if (spHits.length) throw new Error("selftest: single-quoted dialogue should be skipped");

  // Convergence is fiction-only and never scored.
  const conv = "Elias had been the keeper of the lighthouse for forty years.";
  const cf = scanText(conv, { lexicon: lex, mode: "fiction" });
  if (cf.summary.convergence < 3) throw new Error("selftest: convergence tokens missed in fiction");
  if (hasFindings(cf)) throw new Error("selftest: convergence must not create findings");
  const ce = scanText(conv, { lexicon: lex, mode: "essay" });
  if (ce.summary.convergence !== 0) throw new Error("selftest: convergence must be fiction-only");

  // One row for the em dash, not two.
  const dashRows = lex.filter((r) => r.family === "dash");
  if (dashRows.length !== 1) throw new Error(`selftest: expected 1 em-dash row, found ${dashRows.length}`);

  // --compare: a flattening rewrite drifts; a faithful one does not.
  const beforeText = "look, I didn't think the depot move would work. I was wrong, and I'll say so in the canteen.\n\nIt's a 3 a.m. start now. I don't mind it.";
  const flattened = "The relocation of the distribution facility proved unexpectedly successful, contrary to initial expectations, and this assessment has been communicated to colleagues.\n\nOperations commence at three o'clock in the morning, an arrangement which remains entirely acceptable.";
  const drift = compareTexts(beforeText, flattened, { lexicon: lex, mode: "essay" });
  if (!drift.normalizingDrift) throw new Error("selftest: flattened rewrite should show normalizing drift");
  const faithful = beforeText.replace("I was wrong, and I'll say so in the canteen.", "I was wrong, and I said so in the canteen.");
  const keep = compareTexts(beforeText, faithful, { lexicon: lex, mode: "essay" });
  if (keep.normalizingDrift) throw new Error("selftest: faithful rewrite should not show normalizing drift");

  console.log("selftest ok");
  return 0;
}

const HELP = `unslop scanner ${VERSION}
Usage: node scan.mjs <file|-> [options]
       node scan.mjs --compare <before> <after> [--mode=…] [--json]
  --mode=short|essay|article|longform|fiction|poetry|novel|copy|spoken|script|business|email|academic|technical
  --json              machine-readable output
  --outline           first sentence of each paragraph
  --compare a b       flag normalizing drift between two versions of the same text
  --selftest          built-in calibration checks
  --help
Reads terms from references/lexicon.md. Report only; does not rewrite.
Fiction convergence rows are reported, never edited.
Exit: 0 clean, 2 findings, 1 error`;

async function main(argv) {
  const flags = argv.filter((a) => a.startsWith("--"));
  const args = argv.filter((a) => !a.startsWith("--"));
  const flag = (n) => flags.includes(`--${n}`) || flags.includes(`-${n}`);
  const modeArg = (flags.find((a) => a.startsWith("--mode=")) || "").split("=")[1];
  if (flag("help") || argv.includes("-h")) { console.log(HELP); return 0; }
  if (flag("selftest")) return selftest();
  if (modeArg && !MODES.has(modeArg)) { console.error(`Bad --mode value: ${modeArg}`); return 1; }

  if (flag("compare")) {
    if (args.length < 2) { console.error("Usage: node scan.mjs --compare <before> <after>"); return 1; }
    for (const f of args.slice(0, 2)) {
      if (!fs.existsSync(f)) { console.error(`Not found: ${f}`); return 1; }
    }
    const cmp = compareTexts(
      fs.readFileSync(args[0], "utf8"),
      fs.readFileSync(args[1], "utf8"),
      { mode: modeArg },
    );
    console.log(flag("json") ? JSON.stringify(cmp, null, 2) : formatCompare(cmp, args[0], args[1]));
    return cmp.normalizingDrift ? 2 : 0;
  }

  let raw;
  let label;
  if (!args.length) { console.error("Usage: node scan.mjs <file|->"); return 1; }
  if (args[0] === "-") {
    raw = await readStdin();
    label = "stdin";
  } else {
    if (!fs.existsSync(args[0])) { console.error(`Not found: ${args[0]}`); return 1; }
    raw = fs.readFileSync(args[0], "utf8");
    label = args[0];
  }
  const res = scanText(raw, { mode: modeArg });
  if (flag("outline")) console.log(formatOutline(res));
  else console.log(flag("json") ? JSON.stringify(res, null, 2) : formatText(res, label));
  return hasFindings(res) ? 2 : 0;
}

async function readStdin() {
  const chunks = [];
  for await (const c of process.stdin) chunks.push(c);
  return Buffer.concat(chunks).toString("utf8");
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  main(process.argv.slice(2)).then((code) => process.exit(code), (e) => {
    console.error(e.stack || String(e));
    process.exit(1);
  });
}

export const VERSION_EXPORT = VERSION;
