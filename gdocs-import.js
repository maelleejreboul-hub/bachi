/*
 * Revision Bachi — makes Markdown exported from Google Docs readable by render.js.
 *
 * Teachers write their sheets and quizzes in a Google Doc (see enseignants.html),
 * then use « Fichier > Télécharger > Markdown (.md) ». That export is valid
 * Markdown, but it differs from what render.js expects in a few ways:
 *
 *   - characters typed as text are escaped:  \- \> \# \: 1\.  \[x\] sous\_titre
 *   - checked checklist items come out struck through:  - [x] ~~Réponse~~
 *   - an answer box may come out without its bullet, or alone on its line with
 *     the text of the answer in the next paragraph
 *   - a heading typed in bold comes out as  ## **Question ?**
 *   - typing --- may turn into a dash (— or —-), and quotes become “curly”
 *   - pictures are embedded as  ![][image1]  plus a huge  [image1]: <data:…>  line
 *
 * normalizeSource() undoes all of that and returns ordinary Markdown with a
 * standard `---` front matter. On a file already written by hand it changes
 * nothing, so it can run on every source file.
 *
 * It also accepts a front matter written without the two `---` lines: the
 * Google Docs templates simply start with « titre: … », « resume: … » lines.
 */

"use strict";

/* Keys render.js reads from a front matter (sheets, quizzes, _categorie.md, guide). */
const FRONT_KEYS = new Set([
  "titre", "sous_titre", "numero", "ordre", "etiquettes", "tags", "resume", "quiz", "fiche",
  "description", "melanger", "mezclar", "matiere", "titre_fr", "titre_es", "description_fr", "description_es"
]);

const FENCE = /^\s*(`{3,}|~{3,})/;
const TASK = /^\s*[-*+]\s+\[[ xX]\]\s/;
const EMPTY_TASK = /^\s*[-*+]\s+\[[ xX]\]\s*$/;
/* A line that opens a block of its own (heading, quote, :::, list item, table row), so not the text of an answer. */
const BLOCK_START = /^\s*(?:#{1,6}\s|>|:::|\||(?:[-*+]|\d{1,3}[.)])\s)/;

/** A line that was meant as `---`: hyphens, or dashes Google Docs autocorrected, or a horizontal rule. */
function isDelimiter(line) {
  const compact = line.replace(/\\/g, "").replace(/\s+/g, "");
  return /^(?:-{3,}|[-—–]*[—–][-—–]*|\*{3,}|_{3,})$/.test(compact);
}

/** « **sous\_titre** : “Texte” » → « sous_titre: "Texte" » */
function cleanMetaLine(line) {
  let text = line.replace(/&nbsp;/g, " ").replace(/\u00a0/g, " ").replace(/\\([^\sA-Za-z0-9])/g, "$1");
  text = text.replace(/^(\s*)\*\*([A-Za-z_][\w-]*)\s*(:?)\s*\*\*\s*/, "$1$2$3 ").replace(/^(\s*[A-Za-z_][\w-]*)\s+:\s/, "$1: ");
  const pair = text.match(/^(\s*[A-Za-z_][\w-]*:\s*)(.*)$/);
  if (pair) {
    const value = pair[2].trim().replace(/^[“”«]\s*(.*?)\s*[“”»]$/, "\"$1\"").replace(/^[‘’](.*)[‘’]$/, "'$1'");
    text = pair[1] + value;
  }
  return text;
}

function metaKey(line) {
  const match = cleanMetaLine(line).match(/^\s*([A-Za-z_][\w-]*):/);
  return match && FRONT_KEYS.has(match[1].toLowerCase()) ? match[1].toLowerCase() : "";
}

/** Splits the front matter off the top of the text, whether or not it has `---` lines. */
function splitFrontMatter(lines) {
  let start = 0;
  while (start < lines.length && !lines[start].trim()) start += 1;
  if (start >= lines.length) return null;

  if (isDelimiter(lines[start])) {
    let end = start + 1;
    while (end < lines.length && !isDelimiter(lines[end])) end += 1;
    if (end >= lines.length) return null;
    const meta = lines.slice(start + 1, end);
    // A horizontal line at the top of a document is a front matter only if it holds known keys.
    if (!meta.some(metaKey)) return null;
    return { meta, rest: lines.slice(end + 1) };
  }

  if (!metaKey(lines[start])) return null;
  let end = start;
  while (end < lines.length && (!lines[end].trim() || metaKey(lines[end]))) end += 1;
  return { meta: lines.slice(start, end), rest: lines.slice(end) };
}

function cleanBodyLine(line) {
  let text = line.replace(/&nbsp;/g, "\u00a0");

  // Pictures pasted into Google Docs: not supported, drop the reference and its base64 data.
  if (/^\s*\[[^\]]+\]:\s*<?data:/.test(text)) return null;
  text = text.replace(/!\[[^\]]*\]\[[^\]]*\]/g, "");

  // Structural characters typed at the start of a line: \## Titre, \> citation, \::: retenir, \- item.
  text = text.replace(/^(\s*)((?:\\[#>:+=\-])+)/, (_, indent, run) => indent + run.replace(/\\/g, ""));
  text = text.replace(/^(\s*\d{1,3})\\([.)])(?=\s)/, "$1$2");

  // A block line that was put in bold or italics: **::: retenir** → ::: retenir
  text = text.replace(/^(\s*)(\*\*|\*|__|_)(:::.*?)\2\s*$/, "$1$3");

  // A heading typed in bold: ## **Question ?** → ## Question ?
  text = text.replace(/^(#{1,6}\s+)(\*\*|__)(?!\s)((?:(?!\2).)+?)\2\s*$/, "$1$3");

  // Quiz answers: \[x\] / [ ] / ☑ / ☐, with or without a bullet, possibly struck through.
  // The box may stand alone on its line: normalizeSource() then looks for its text below.
  const box = text.match(/^(\s*)(?:[-*+]\s+)?(?:\\?\[\s*([xX✓✔]?)\s*\\?\]|([☐⬜])|([☑☒✅]))(?:\s+(.*))?$/);
  if (box) {
    const checked = Boolean(box[2] || box[4]);
    let answer = (box[5] || "").trim();
    const struck = answer.match(/^~~(.*)~~$/);
    if (struck) answer = struck[1].trim();
    text = `${box[1]}- [${checked ? "x" : " "}] ${answer}`;
  }
  return text;
}

/**
 * Returns `source` as plain Markdown with a `---` front matter.
 * Files already in that format come back unchanged (apart from line endings and BOM).
 */
function normalizeSource(source) {
  const lines = String(source).replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").split("\n");
  const front = splitFrontMatter(lines);
  const body = front ? front.rest : lines;

  let inFence = false;
  let emptyBox = -1; // index in `cleaned` of an answer box still waiting for its text
  const cleaned = [];
  body.forEach((line) => {
    if (FENCE.test(line)) {
      inFence = !inFence;
      emptyBox = -1;
      cleaned.push(line);
      return;
    }
    if (inFence) {
      cleaned.push(line);
      return;
    }
    const result = cleanBodyLine(line);
    if (result === null) return;
    // A box alone on its line, its text in the next paragraph: put them back on one line.
    // The text's own line stays, empty, so that line numbers in messages do not move.
    if (emptyBox !== -1 && result.trim()) {
      const box = emptyBox;
      emptyBox = -1;
      if (!BLOCK_START.test(result)) {
        cleaned[box] = `${cleaned[box].trimEnd()} ${result.trim()}`;
        cleaned.push("");
        return;
      }
    }
    if (EMPTY_TASK.test(result)) emptyBox = cleaned.length;
    // The explanation typed right under the last answer must not be glued to that answer.
    const previous = cleaned[cleaned.length - 1];
    if (previous !== undefined && TASK.test(previous) && result.trim() && !/^\s/.test(result) && !/^([-*+]|\d{1,3}[.)])\s/.test(result)) cleaned.push("");
    cleaned.push(result);
  });

  if (!front) return cleaned.join("\n");
  const meta = front.meta.map((line) => (line.trim() ? cleanMetaLine(line) : ""));
  return ["---", ...meta, "---", ...cleaned].join("\n");
}

module.exports = { normalizeSource };
