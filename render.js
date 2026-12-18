#!/usr/bin/env node
/*
 * Revision Bachi — rendering engine for the Markdown study sheets and quizzes.
 *
 * Sources (written by teachers, see guide/enseignants.fr.md):
 *   fiches/**\/<nom>.fr.md, fiches/**\/<nom>.es.md   → study sheets
 *   quizz/**\/<nom>.fr.md,  quizz/**\/<nom>.es.md    → multiple-choice quizzes
 *   <dossier>/_categorie.md                          → optional folder metadata
 *   guide/<nom>.fr.md, guide/<nom>.es.md             → plain documentation pages
 *
 * Output (static HTML, regenerated from scratch on every build):
 *   pages/<lang>/fiches/<dossier>/<nom>.html  and one index.html per folder
 *   pages/<lang>/quiz/<dossier>/<nom>.html    and one index.html per folder
 *   pages/<lang>/<nom>.html                   for guide pages
 *
 * Usage:  node render.js          build into pages/
 *         node render.js --check  validate the sources without writing anything
 *
 * No dependencies: Node's standard library only, so the GitHub Pages workflow (.github/workflows/pages.yml) can run it as is.
 * Any error (missing title, quiz question without a correct answer, link to a
 * file that does not exist…) fails the build, so a broken page never goes live.
 */

"use strict";

const fs = require("fs");
const path = require("path");
const { normalizeSource } = require("./gdocs-import.js"); // cleans up Google Docs exports

const ROOT = __dirname;
const OUT_DIR = "pages";
const OUT_MARKER = ".generated-by-render-js";
const LANGS = ["fr", "es"];
const CHECK_ONLY = process.argv.includes("--check");

const KINDS = {
  fiche: { src: "fiches", out: "fiches" },
  quiz: { src: "quizz", out: "quiz" },
  doc: { src: "guide", out: "" }
};

/* ------------------------------------------------------------------------ */
/* Interface strings                                                         */
/* ------------------------------------------------------------------------ */

const UI = {
  fr: {
    home: "Accueil",
    sheets: "Les fiches",
    quizzes: "Les quiz",
    grammar: "Grammaire",
    works: "Les œuvres",
    exams: "Les épreuves",
    teacherGuide: "Guide enseignants",
    navLabel: "Navigation principale",
    breadcrumb: "Fil d'Ariane",
    switchTo: "Cambiar idioma a español",
    menuOpen: "Ouvrir le menu",
    footerLine: "Fait avec soin pour celles et ceux qui avancent entre deux cultures.",
    backTop: "Retour en haut ↑",
    sheetsRootTitle: "Les fiches",
    sheetsRootIntro: "Toutes les fiches de révision, rangées par matière et par thème. Choisis un dossier, lis la fiche, puis teste-toi.",
    quizRootTitle: "Les quiz",
    quizRootIntro: "Des QCM bilingues pour vérifier tes repères. Chaque réponse est corrigée et expliquée tout de suite.",
    folder: "Dossier",
    sheetCount: (n) => `${n} fiche${n > 1 ? "s" : ""}`,
    quizCount: (n) => `${n} quiz`,
    questionCount: (n) => `${n} question${n > 1 ? "s" : ""}`,
    openSheet: "Ouvrir la fiche",
    openQuiz: "Lancer le quiz",
    openFolder: "Ouvrir le dossier",
    onlyIn: "Uniquement en espagnol",
    empty: "Ce dossier est encore vide.",
    sheetNumber: "Fiche nº",
    contents: "Sommaire",
    testYourself: "Teste-toi",
    testYourselfText: "Un quiz accompagne cette fiche.",
    relatedSheet: "Revoir la fiche",
    previous: "Précédent",
    next: "Suivant",
    tags: "Mots-clés",
    callout: {
      key: "À retenir", warning: "Attention", example: "Exemple", definition: "Définition",
      vocabulary: "Vocabulaire", dates: "Dates clés", question: "Question", quote: "Citation", method: "Méthode"
    },
    showAnswer: "Afficher la réponse",
    multiHint: "Plusieurs réponses possibles",
    check: "Vérifier",
    correct: "Bonne réponse !",
    incorrect: "Pas tout à fait.",
    explanation: "Explication",
    score: "Score",
    answered: "répondues",
    resultTitle: "Ton résultat",
    resultMessages: ["Reprends la fiche puis retente ta chance.", "C'est un début : relis les explications.", "Bien joué, encore un petit effort !", "Excellent, tu maîtrises le sujet !"],
    retry: "Recommencer",
    noscript: "Active JavaScript pour répondre au quiz.",
    teacherNote: "Enseignant·e ? Ajoute tes propres fiches et quiz en quelques minutes :"
  },
  es: {
    home: "Inicio",
    sheets: "Las fichas",
    quizzes: "Los quiz",
    grammar: "Gramática",
    works: "Las obras",
    exams: "Los exámenes",
    teacherGuide: "Guía para docentes",
    navLabel: "Navegación principal",
    breadcrumb: "Ruta de navegación",
    switchTo: "Changer la langue en français",
    menuOpen: "Abrir el menú",
    footerLine: "Hecho con cariño para quienes avanzan entre dos culturas.",
    backTop: "Volver arriba ↑",
    sheetsRootTitle: "Las fichas",
    sheetsRootIntro: "Todas las fichas de repaso, ordenadas por materia y por tema. Elige una carpeta, lee la ficha y ponte a prueba.",
    quizRootTitle: "Los quiz",
    quizRootIntro: "Test bilingües para comprobar tus conocimientos. Cada respuesta se corrige y se explica al instante.",
    folder: "Carpeta",
    sheetCount: (n) => `${n} ficha${n > 1 ? "s" : ""}`,
    quizCount: (n) => `${n} quiz`,
    questionCount: (n) => `${n} pregunta${n > 1 ? "s" : ""}`,
    openSheet: "Abrir la ficha",
    openQuiz: "Empezar el quiz",
    openFolder: "Abrir la carpeta",
    onlyIn: "Solo en francés",
    empty: "Esta carpeta todavía está vacía.",
    sheetNumber: "Ficha n.º",
    contents: "Índice",
    testYourself: "Ponte a prueba",
    testYourselfText: "Esta ficha tiene un quiz asociado.",
    relatedSheet: "Repasar la ficha",
    previous: "Anterior",
    next: "Siguiente",
    tags: "Palabras clave",
    callout: {
      key: "Para recordar", warning: "Cuidado", example: "Ejemplo", definition: "Definición",
      vocabulary: "Vocabulario", dates: "Fechas clave", question: "Pregunta", quote: "Cita", method: "Método"
    },
    showAnswer: "Mostrar la respuesta",
    multiHint: "Varias respuestas posibles",
    check: "Comprobar",
    correct: "¡Correcto!",
    incorrect: "No exactamente.",
    explanation: "Explicación",
    score: "Puntuación",
    answered: "respondidas",
    resultTitle: "Tu resultado",
    resultMessages: ["Repasa la ficha y vuelve a intentarlo.", "Es un comienzo: relee las explicaciones.", "¡Bien hecho, un pequeño esfuerzo más!", "¡Excelente, dominas el tema!"],
    retry: "Volver a empezar",
    noscript: "Activa JavaScript para responder al quiz.",
    teacherNote: "¿Eres docente? Añade tus propias fichas y quiz en unos minutos:"
  }
};

const SUBJECTS = {
  history: { aliases: ["histoire", "historia", "history"], fr: "Histoire", es: "Historia" },
  geography: { aliases: ["geographie", "geografia", "geography"], fr: "Géographie", es: "Geografía" },
  literature: { aliases: ["litterature", "literatura", "literature"], fr: "Littérature", es: "Literatura" },
  language: { aliases: ["langue", "lengua", "grammaire", "gramatica", "language"], fr: "Langue", es: "Lengua" },
  method: { aliases: ["methode", "metodo", "method"], fr: "Méthode", es: "Método" }
};

/* `::: type` containers: every French and Spanish spelling a teacher might use. */
const CALLOUTS = {
  key: ["retenir", "a-retenir", "essentiel", "recordar", "para-recordar", "esencial"],
  warning: ["attention", "atencion", "cuidado", "piege", "trampa"],
  example: ["exemple", "ejemplo"],
  definition: ["definition", "definicion"],
  vocabulary: ["vocabulaire", "vocabulario", "lexique", "lexico"],
  dates: ["dates", "fechas", "chronologie", "cronologia"],
  question: ["question", "pregunta", "flashcard"],
  quote: ["citation", "cita"],
  method: ["methode", "metodo"]
};
const CALLOUT_ICONS = { key: "✳", warning: "⚠", example: "✎", definition: "≡", vocabulary: "Aa", dates: "◷", question: "?", quote: "❝", method: "✦" };

/* ------------------------------------------------------------------------ */
/* Diagnostics                                                               */
/* ------------------------------------------------------------------------ */

const errors = [];
const warnings = [];
const rel = (file) => path.relative(ROOT, file).split(path.sep).join("/");
const error = (file, message) => errors.push(`${rel(file)} : ${message}`);
const warn = (file, message) => warnings.push(`${rel(file)} : ${message}`);

/* ------------------------------------------------------------------------ */
/* Small helpers                                                             */
/* ------------------------------------------------------------------------ */

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function fold(value) {
  return String(value ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

function slugify(value) {
  return fold(value).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
}

function prettify(folderName) {
  const words = folderName.replace(/[-_]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Markdown → plain text, for <title>, breadcrumbs and other places that cannot hold markup. */
function plain(markdown) {
  const blanks = [];
  return String(markdown ?? "")
    .replace(/_{3,}/g, (run) => `\u0000${blanks.push(run) - 1}\u0000`)
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\*\*|__|==|~~|`/g, "")
    .replace(/(^|[^\p{L}\d])[*_](?=\S)(.*?\S)[*_](?![\p{L}\d])/gu, "$1$2")
    .replace(/\\(.)/g, "$1")
    .replace(/\u0000(\d+)\u0000/g, (_, index) => blanks[Number(index)])
    .trim();
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

function subjectKey(value) {
  if (!value) return "";
  const folded = slugify(value);
  return Object.keys(SUBJECTS).find((key) => SUBJECTS[key].aliases.includes(folded)) || "";
}

function calloutKey(value) {
  const folded = slugify(value);
  return Object.keys(CALLOUTS).find((key) => CALLOUTS[key].includes(folded)) || "";
}

function toBool(value) {
  return ["oui", "si", "sí", "yes", "true", "vrai", "verdadero", "1"].includes(fold(value));
}

function asList(value) {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (!value) return [];
  return String(value).split(",").map((item) => item.trim()).filter(Boolean);
}

/** Relative URL from one generated file to another path of the site (both relative to ROOT). */
function href(fromOut, toPath) {
  const relative = path.posix.relative(path.posix.dirname(fromOut), toPath);
  return relative || path.posix.basename(toPath);
}

/* ------------------------------------------------------------------------ */
/* Front matter (a forgiving subset of YAML)                                 */
/* ------------------------------------------------------------------------ */

function parseScalar(raw) {
  const value = raw.trim();
  if (/^".*"$/.test(value) || /^'.*'$/.test(value)) return value.slice(1, -1);
  if (/^\[.*\]$/.test(value)) {
    return value.slice(1, -1).split(",").map((item) => parseScalar(item)).filter((item) => item !== "");
  }
  return value;
}

function parseFrontMatter(source, file) {
  const text = normalizeSource(source);
  const match = text.match(/^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/);
  if (!match) return { meta: {}, body: text, bodyLine: 1 };

  const meta = {};
  let currentKey = null;
  match[1].split("\n").forEach((line, index) => {
    if (!line.trim() || line.trim().startsWith("#")) return;
    const item = line.match(/^\s+-\s+(.*)$/) || (currentKey && line.match(/^-\s+(.*)$/));
    if (item && currentKey) {
      if (!Array.isArray(meta[currentKey])) meta[currentKey] = [];
      meta[currentKey].push(parseScalar(item[1]));
      return;
    }
    const pair = line.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/);
    if (!pair) {
      error(file, `en-tête, ligne ${index + 2} illisible : « ${line.trim()} » (attendu « clé: valeur »)`);
      return;
    }
    currentKey = pair[1].toLowerCase();
    meta[currentKey] = parseScalar(pair[2]);
  });
  return { meta, body: text.slice(match[0].length), bodyLine: match[0].split("\n").length };
}

/* ------------------------------------------------------------------------ */
/* Markdown → block tree                                                     */
/* ------------------------------------------------------------------------ */

const RE = {
  fence: /^\s*(`{3,}|~{3,})\s*([\w-]*)\s*$/,
  heading: /^(#{1,6})\s+(.*?)\s*#*\s*$/,
  hr: /^\s*(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:_\s*){3,})$/,
  quote: /^\s*>/,
  containerOpen: /^\s*:::\s*([\p{L}\w-]+)\s*(.*)$/u,
  containerClose: /^\s*:::\s*$/,
  listItem: /^(\s*)([-*+]|\d{1,3}[.)])\s+(.*)$/,
  tableSeparator: /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/
};

function indentOf(line) {
  return line.match(/^\s*/)[0].replace(/\t/g, "  ").length;
}

function startsBlock(line) {
  return RE.fence.test(line) || RE.heading.test(line) || RE.hr.test(line) || RE.quote.test(line) ||
    RE.containerOpen.test(line) || RE.containerClose.test(line) || RE.listItem.test(line);
}

function splitRow(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, "|"));
}

/**
 * Parses Markdown lines into blocks. `firstLine` is the line number of lines[0]
 * in the source file, so errors can point teachers to the right place.
 */
function parseBlocks(lines, firstLine = 1) {
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const lineNumber = firstLine + i;

    if (!line.trim()) { i += 1; continue; }

    const fence = line.match(RE.fence);
    if (fence) {
      const body = [];
      i += 1;
      while (i < lines.length && !new RegExp(`^\\s*${fence[1][0]}{${fence[1].length},}\\s*$`).test(lines[i])) {
        body.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push({ type: "code", lang: fence[2], text: body.join("\n"), line: lineNumber });
      continue;
    }

    const heading = line.match(RE.heading);
    if (heading) {
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2], line: lineNumber });
      i += 1;
      continue;
    }

    if (RE.hr.test(line)) {
      blocks.push({ type: "hr", line: lineNumber });
      i += 1;
      continue;
    }

    const container = line.match(RE.containerOpen);
    if (container) {
      const body = [];
      let depth = 1;
      let inFence = false;
      i += 1;
      while (i < lines.length) {
        if (RE.fence.test(lines[i])) inFence = !inFence;
        else if (!inFence && RE.containerOpen.test(lines[i])) depth += 1;
        else if (!inFence && RE.containerClose.test(lines[i])) {
          depth -= 1;
          if (depth === 0) break;
        }
        body.push(lines[i]);
        i += 1;
      }
      blocks.push({
        type: "container", name: container[1], title: container[2].trim(), unclosed: i >= lines.length,
        children: parseBlocks(body, lineNumber + 1), line: lineNumber
      });
      i += 1;
      continue;
    }

    if (RE.containerClose.test(line)) {
      blocks.push({ type: "stray-close", line: lineNumber });
      i += 1;
      continue;
    }

    if (RE.quote.test(line)) {
      const body = [];
      while (i < lines.length && RE.quote.test(lines[i])) {
        body.push(lines[i].replace(/^\s*>\s?/, ""));
        i += 1;
      }
      blocks.push({ type: "quote", children: parseBlocks(body, lineNumber), line: lineNumber });
      continue;
    }

    const item = line.match(RE.listItem);
    if (item) {
      const baseIndent = indentOf(line);
      const ordered = /\d/.test(item[2]);
      const list = { type: "list", ordered, start: ordered ? parseInt(item[2], 10) : 1, items: [], line: lineNumber };

      while (i < lines.length) {
        const current = lines[i].match(RE.listItem);
        if (!current || indentOf(lines[i]) > baseIndent + 1 || /\d/.test(current[2]) !== ordered) break;
        const contentIndent = current[1].length + current[2].length + 1;
        const itemLines = [current[3]];
        const itemLine = firstLine + i;
        i += 1;
        while (i < lines.length) {
          const next = lines[i];
          if (!next.trim()) {
            const following = lines.slice(i + 1).find((candidate) => candidate.trim());
            if (following !== undefined && indentOf(following) >= Math.min(contentIndent, baseIndent + 2)) {
              itemLines.push("");
              i += 1;
              continue;
            }
            break;
          }
          if (indentOf(next) >= Math.min(contentIndent, baseIndent + 2)) {
            itemLines.push(next.replace(new RegExp(`^\\s{0,${contentIndent}}`), ""));
            i += 1;
            continue;
          }
          // Lazy continuation: an unindented line that just continues the item's text.
          if (!startsBlock(next) && itemLines[itemLines.length - 1].trim()) {
            itemLines.push(next.trim());
            i += 1;
            continue;
          }
          break;
        }
        let task = null;
        const taskMatch = itemLines[0].match(/^\[([ xX])\]\s+(.*)$/);
        if (taskMatch) {
          task = taskMatch[1].toLowerCase() === "x";
          itemLines[0] = taskMatch[2];
        }
        list.items.push({ task, children: parseBlocks(itemLines, itemLine), line: itemLine });
        // A blank line between two items of the same list keeps the list going.
        let peek = i;
        while (peek < lines.length && !lines[peek].trim()) peek += 1;
        const nextItem = peek < lines.length && lines[peek].match(RE.listItem);
        if (peek > i && nextItem && indentOf(lines[peek]) <= baseIndent + 1 && /\d/.test(nextItem[2]) === ordered) i = peek;
      }
      blocks.push(list);
      continue;
    }

    if (line.includes("|") && i + 1 < lines.length && RE.tableSeparator.test(lines[i + 1]) && lines[i + 1].includes("-")) {
      const header = splitRow(line);
      const align = splitRow(lines[i + 1]).map((cell) => (cell.startsWith(":") && cell.endsWith(":") ? "center" : cell.endsWith(":") ? "right" : ""));
      const rows = [];
      i += 2;
      while (i < lines.length && lines[i].trim() && lines[i].includes("|")) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: "table", header, align, rows, line: lineNumber });
      continue;
    }

    const paragraph = [line];
    i += 1;
    while (i < lines.length && lines[i].trim() && !startsBlock(lines[i])) {
      paragraph.push(lines[i]);
      i += 1;
    }
    blocks.push({ type: "paragraph", text: paragraph.join("\n"), line: lineNumber });
  }

  return blocks;
}

/* ------------------------------------------------------------------------ */
/* Inline Markdown                                                           */
/* ------------------------------------------------------------------------ */

function renderInline(source, ctx) {
  const stash = [];
  const keep = (html) => `\u0000${stash.push(html) - 1}\u0000`;
  let text = String(source);

  text = text.replace(/\\([\\`*_{}[\]()#+\-.!|=>~:])/g, (_, char) => keep(escapeHtml(char)));
  // A run of three or more underscores is a blank to fill in (« La puerta ___ abierta »), not emphasis.
  text = text.replace(/_{3,}/g, (run) => keep(run));
  text = text.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, (_, __, code) => keep(`<code>${escapeHtml(code.trim())}</code>`));
  text = text.replace(/!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"([^"]*)")?\s*\)/g, (_, alt, url, title) =>
    keep(`<img src="${escapeHtml(ctx.url(url, "image"))}" alt="${escapeHtml(alt)}"${title ? ` title="${escapeHtml(title)}"` : ""} loading="lazy" />`));
  text = text.replace(/\[([^\]]+)\]\(\s*<?([^)\s>]+)>?(?:\s+"([^"]*)")?\s*\)/g, (_, label, url, title) => {
    const target = ctx.url(url, "link");
    const external = /^(https?:)?\/\//i.test(target);
    return keep(`<a href="${escapeHtml(target)}"${title ? ` title="${escapeHtml(title)}"` : ""}${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${renderInline(label, ctx)}</a>`);
  });
  text = text.replace(/<(https?:\/\/[^\s>]+)>/g, (_, url) =>
    keep(`<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(url)}</a>`));

  text = escapeHtml(text)
    .replace(/(?: {2,}|\\)\n/g, "<br />")
    .replace(/\n/g, " ")
    .replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^\p{L}\d_])__(?=\S)([\s\S]*?\S)__(?![\p{L}\d_])/gu, "$1<strong>$2</strong>")
    .replace(/\*(?=\S)([\s\S]*?\S)\*/g, "<em>$1</em>")
    .replace(/(^|[^\p{L}\d_])_(?=\S)([\s\S]*?\S)_(?![\p{L}\d_])/gu, "$1<em>$2</em>")
    .replace(/==(?=\S)([\s\S]*?\S)==/g, "<mark>$1</mark>")
    .replace(/~~(?=\S)([\s\S]*?\S)~~/g, "<del>$1</del>");

  return text.replace(/\u0000(\d+)\u0000/g, (_, index) => stash[Number(index)]);
}

/* ------------------------------------------------------------------------ */
/* Blocks → HTML                                                             */
/* ------------------------------------------------------------------------ */

function renderBlocks(blocks, ctx) {
  return blocks.map((block) => renderBlock(block, ctx)).join("\n");
}

function renderListItemBody(item, ctx) {
  const [first, ...rest] = item.children;
  if (first && first.type === "paragraph") return renderInline(first.text, ctx) + (rest.length ? renderBlocks(rest, ctx) : "");
  return renderBlocks(item.children, ctx);
}

function renderBlock(block, ctx) {
  switch (block.type) {
    case "heading": {
      const level = Math.min(6, Math.max(2, block.level));
      const html = renderInline(block.text, ctx);
      const id = ctx.uniqueId(slugify(stripTags(html)));
      if (level === 2) ctx.toc.push({ id, html });
      return `<h${level} id="${id}">${html}</h${level}>`;
    }
    case "paragraph": {
      const onlyImage = block.text.trim().match(/^!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"([^"]*)")?\s*\)$/);
      if (onlyImage) {
        const caption = onlyImage[3] || "";
        return `<figure class="md-figure"><img src="${escapeHtml(ctx.url(onlyImage[2], "image"))}" alt="${escapeHtml(onlyImage[1])}" loading="lazy" />${caption ? `<figcaption>${renderInline(caption, ctx)}</figcaption>` : ""}</figure>`;
      }
      return `<p>${renderInline(block.text, ctx)}</p>`;
    }
    case "code":
      return `<pre class="md-code"${block.lang ? ` data-lang="${escapeHtml(block.lang)}"` : ""}><code>${escapeHtml(block.text)}</code></pre>`;
    case "hr":
      return '<hr class="md-rule" />';
    case "quote":
      return `<blockquote class="md-quote">${renderBlocks(block.children, ctx)}</blockquote>`;
    case "list": {
      const tag = block.ordered ? "ol" : "ul";
      const start = block.ordered && block.start !== 1 ? ` start="${block.start}"` : "";
      const isTaskList = block.items.some((item) => item.task !== null);
      const items = block.items.map((item) => {
        const box = item.task === null ? "" : `<span class="md-check${item.task ? " is-checked" : ""}" aria-hidden="true">${item.task ? "✓" : ""}</span>`;
        return `<li>${box}${isTaskList ? `<span>${renderListItemBody(item, ctx)}</span>` : renderListItemBody(item, ctx)}</li>`;
      }).join("");
      return `<${tag}${start}${isTaskList ? ' class="md-tasks"' : ""}>${items}</${tag}>`;
    }
    case "table": {
      const cellAttr = (index) => (block.align[index] ? ` style="text-align:${block.align[index]}"` : "");
      const head = block.header.map((cell, index) => `<th${cellAttr(index)}>${renderInline(cell, ctx)}</th>`).join("");
      const body = block.rows.map((row) => `<tr>${block.header.map((_, index) => `<td${cellAttr(index)}>${renderInline(row[index] || "", ctx)}</td>`).join("")}</tr>`).join("");
      return `<div class="md-table-wrap"><table class="md-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
    }
    case "container":
      return renderContainer(block, ctx);
    case "stray-close":
      ctx.warn(`ligne ${block.line} : « ::: » fermant sans bloc ouvert, ignoré`);
      return "";
    default:
      return "";
  }
}

function renderContainer(block, ctx) {
  const kind = calloutKey(block.name);
  const ui = UI[ctx.lang];
  if (block.unclosed) ctx.warn(`ligne ${block.line} : le bloc « ::: ${block.name} » n'est jamais fermé par « ::: »`);
  if (!kind) {
    ctx.warn(`ligne ${block.line} : type de bloc inconnu « ${block.name} » (voir le guide enseignants), affiché comme un encadré simple`);
  }
  const label = block.title ? renderInline(block.title, ctx) : escapeHtml(kind ? ui.callout[kind] : prettify(block.name));
  const icon = CALLOUT_ICONS[kind] || "✦";

  if (kind === "question") {
    if (!block.title) ctx.error(`ligne ${block.line} : « ::: ${block.name} » doit être suivi de la question sur la même ligne`);
    return `<details class="md-flashcard">
      <summary><span class="md-callout-label">${escapeHtml(ui.callout.question)}</span><span class="md-flashcard-question">${renderInline(block.title, ctx)}</span><span class="md-flashcard-hint">${escapeHtml(ui.showAnswer)} ↓</span></summary>
      <div class="md-flashcard-answer">${renderBlocks(block.children, ctx)}</div>
    </details>`;
  }

  if (kind === "dates") {
    const lists = block.children.filter((child) => child.type === "list");
    const others = block.children.filter((child) => child.type !== "list");
    const rows = lists.flatMap((list) => list.items).map((item) => {
      const first = item.children[0];
      const raw = first && first.type === "paragraph" ? first.text : "";
      const match = raw.match(/^\s*\*\*(.+?)\*\*\s*[—–:\-]?\s*([\s\S]*)$/);
      const rest = item.children.slice(1);
      if (!match) return `<li><span class="md-timeline-text">${renderListItemBody(item, ctx)}</span></li>`;
      return `<li><strong>${renderInline(match[1], ctx)}</strong><span class="md-timeline-text">${renderInline(match[2], ctx)}${rest.length ? renderBlocks(rest, ctx) : ""}</span></li>`;
    }).join("");
    return `<section class="md-callout md-callout-dates"><span class="md-callout-label"><span aria-hidden="true">${icon}</span> ${label}</span>${renderBlocks(others, ctx)}${rows ? `<ol class="md-timeline">${rows}</ol>` : ""}</section>`;
  }

  return `<aside class="md-callout md-callout-${kind || "plain"}"><span class="md-callout-label"><span aria-hidden="true">${icon}</span> ${label}</span>${renderBlocks(block.children, ctx)}</aside>`;
}

/* ------------------------------------------------------------------------ */
/* Scanning the source folders                                               */
/* ------------------------------------------------------------------------ */

function sortEntries(a, b) {
  const order = (entry) => (entry.order === undefined || entry.order === "" || Number.isNaN(Number(entry.order)) ? Infinity : Number(entry.order));
  return order(a) - order(b) || String(a.number || "").localeCompare(String(b.number || ""), undefined, { numeric: true }) ||
    fold(a.sortTitle).localeCompare(fold(b.sortTitle));
}

/** Builds the category tree of one source root (fiches/ or quizz/). */
function scanCategory(kind, absDir, relDir, parent) {
  const category = {
    kind, relDir, parent, absDir,
    name: path.basename(absDir),
    meta: {},
    subject: parent ? parent.subject : "",
    children: [],
    entries: [] // { slug, versions: { fr: doc, es: doc } }
  };

  const metaFile = path.join(absDir, "_categorie.md");
  if (fs.existsSync(metaFile)) {
    category.meta = parseFrontMatter(fs.readFileSync(metaFile, "utf8"), metaFile).meta;
    if (category.meta.matiere) {
      category.subject = subjectKey(category.meta.matiere);
      if (!category.subject) warn(metaFile, `matière inconnue « ${category.meta.matiere} » (histoire, geographie, litterature, langue, methode)`);
    }
  }
  category.order = category.meta.ordre;

  const bySlug = new Map();
  for (const dirent of fs.readdirSync(absDir, { withFileTypes: true })) {
    if (dirent.name.startsWith(".")) continue;
    const absPath = path.join(absDir, dirent.name);
    if (dirent.isDirectory()) {
      category.children.push(scanCategory(kind, absPath, path.posix.join(relDir, slugify(dirent.name)), category));
      continue;
    }
    if (!dirent.name.toLowerCase().endsWith(".md") || dirent.name.startsWith("_") || /^(readme|todo)\.md$/i.test(dirent.name)) continue;

    const match = dirent.name.match(/^(.+)\.(fr|es)\.md$/i);
    if (!match) {
      error(absPath, "le nom du fichier doit finir par .fr.md ou .es.md (ex. : transicion.fr.md)");
      continue;
    }
    const slug = slugify(match[1]);
    const lang = match[2].toLowerCase();
    const parsed = parseFrontMatter(fs.readFileSync(absPath, "utf8"), absPath);
    const doc = {
      kind, lang, slug, category, absPath,
      meta: parsed.meta, body: parsed.body, bodyLine: parsed.bodyLine,
      title: plain(parsed.meta.titre),
      outPath: path.posix.join(OUT_DIR, lang, KINDS[kind].out, relDir, `${slug}.html`)
    };
    if (!doc.title) error(absPath, "l'en-tête doit contenir un « titre: »");
    doc.subject = parsed.meta.matiere ? subjectKey(parsed.meta.matiere) : category.subject;
    if (parsed.meta.matiere && !doc.subject) warn(absPath, `matière inconnue « ${parsed.meta.matiere} » (histoire, geographie, litterature, langue, methode)`);

    if (!bySlug.has(slug)) bySlug.set(slug, { slug, versions: {} });
    const entry = bySlug.get(slug);
    if (entry.versions[lang]) error(absPath, `deux fichiers donnent la même page « ${slug} » (${rel(entry.versions[lang].absPath)})`);
    entry.versions[lang] = doc;
  }

  category.entries = [...bySlug.values()];
  category.entries.forEach((entry) => {
    const any = entry.versions.fr || entry.versions.es;
    entry.order = any.meta.ordre;
    entry.number = any.meta.numero;
    entry.sortTitle = (entry.versions.fr || any).title;
    LANGS.forEach((lang) => {
      if (!entry.versions[lang]) warn(any.absPath, `pas encore de version ${lang === "fr" ? "française" : "espagnole"} (${entry.slug}.${lang}.md)`);
    });
  });
  category.entries.sort(sortEntries);
  category.children.forEach((child) => { child.sortTitle = categoryTitle(child, "fr"); });
  category.children.sort(sortEntries);
  return category;
}

function categoryTitle(category, lang) {
  if (!category.parent) return kindRootTitle(category.kind, lang);
  return category.meta[`titre_${lang}`] || category.meta.titre || prettify(category.name);
}

function categoryDescription(category, lang) {
  if (!category.parent) return category.kind === "fiche" ? UI[lang].sheetsRootIntro : UI[lang].quizRootIntro;
  return category.meta[`description_${lang}`] || category.meta.description || "";
}

function kindRootTitle(kind, lang) {
  return kind === "fiche" ? UI[lang].sheetsRootTitle : UI[lang].quizRootTitle;
}

function categoryOut(category, lang) {
  return path.posix.join(OUT_DIR, lang, KINDS[category.kind].out, category.relDir, "index.html");
}

function countDocs(category) {
  return category.entries.length + category.children.reduce((sum, child) => sum + countDocs(child), 0);
}

function allDocs(category) {
  return [
    ...category.entries.flatMap((entry) => Object.values(entry.versions)),
    ...category.children.flatMap(allDocs)
  ];
}

function scanGuide() {
  const dir = path.join(ROOT, KINDS.doc.src);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((name) => /\.(fr|es)\.md$/i.test(name)).map((name) => {
    const absPath = path.join(dir, name);
    const [, base, lang] = name.match(/^(.+)\.(fr|es)\.md$/i);
    const parsed = parseFrontMatter(fs.readFileSync(absPath, "utf8"), absPath);
    if (!parsed.meta.titre) error(absPath, "l'en-tête doit contenir un « titre: »");
    return {
      kind: "doc", lang: lang.toLowerCase(), slug: slugify(base), absPath,
      meta: parsed.meta, body: parsed.body, bodyLine: parsed.bodyLine, title: plain(parsed.meta.titre),
      outPath: path.posix.join(OUT_DIR, lang.toLowerCase(), `${slugify(base)}.html`)
    };
  });
}

/* ------------------------------------------------------------------------ */
/* Site model & cross-references                                             */
/* ------------------------------------------------------------------------ */

const site = { roots: {}, docsBySource: new Map(), guide: [] };

function counterpart(doc) {
  if (doc.kind === "doc") return site.guide.find((other) => other.slug === doc.slug && other.lang !== doc.lang);
  const entry = doc.category.entries.find((item) => item.slug === doc.slug);
  return entry.versions[doc.lang === "fr" ? "es" : "fr"];
}

/** Finds the sheet or quiz named in a `quiz:` / `fiche:` front-matter field. */
function findByReference(kind, reference, lang) {
  const clean = String(reference).trim().replace(/^\/+/, "").replace(/^(fiches|quizz)\//, "").replace(/(\.(fr|es))?\.md$/i, "");
  const parts = clean.split("/").map(slugify);
  const slug = parts.pop();
  let category = site.roots[kind];
  for (const part of parts) {
    category = category && category.children.find((child) => child.relDir.split("/").pop() === part);
  }
  const entry = category && category.entries.find((item) => item.slug === slug);
  if (!entry) return null;
  return entry.versions[lang] || entry.versions.fr || entry.versions.es;
}

function urlResolver(doc) {
  const sourceDir = path.dirname(doc.absPath);
  return (url, type) => {
    if (/^(https?:|mailto:|tel:)/i.test(url) || url.startsWith("#") || url.startsWith("//")) return url;
    if (/^[a-z][a-z0-9+.-]*:/i.test(url)) {
      error(doc.absPath, `lien refusé « ${url} » (seuls http, https, mailto et tel sont autorisés)`);
      return "#";
    }
    const [, target, suffix = ""] = url.match(/^([^#?]*)([#?].*)?$/);
    const absTarget = target.startsWith("/") ? path.join(ROOT, target) : path.resolve(sourceDir, target);

    if (type === "link" && /\.md$/i.test(target)) {
      const withLang = /\.(fr|es)\.md$/i.test(absTarget) ? absTarget : absTarget.replace(/\.md$/i, `.${doc.lang}.md`);
      const linked = site.docsBySource.get(withLang) ||
        site.docsBySource.get(withLang.replace(/\.(fr|es)\.md$/i, `.${doc.lang === "fr" ? "es" : "fr"}.md`));
      if (!linked) {
        error(doc.absPath, `lien vers une fiche ou un quiz introuvable : « ${url} »`);
        return "#";
      }
      return href(doc.outPath, linked.outPath) + suffix;
    }

    if (!fs.existsSync(absTarget)) error(doc.absPath, `fichier introuvable : « ${url} »`);
    return href(doc.outPath, rel(absTarget)) + suffix;
  };
}

function createContext(doc) {
  const ids = new Map();
  return {
    lang: doc.lang,
    toc: [],
    url: urlResolver(doc),
    warn: (message) => warn(doc.absPath, message),
    error: (message) => error(doc.absPath, message),
    uniqueId(base) {
      const count = ids.get(base) || 0;
      ids.set(base, count + 1);
      return count ? `${base}-${count + 1}` : base;
    }
  };
}

function bodyLines(doc) {
  return doc.body.split("\n");
}

/* ------------------------------------------------------------------------ */
/* Page shell                                                                */
/* ------------------------------------------------------------------------ */

function breadcrumbTrail(outPath, lang, items) {
  const ui = UI[lang];
  const crumbs = [{ label: ui.home, to: "index.html" }, ...items];
  return `<nav class="md-breadcrumb" aria-label="${escapeHtml(ui.breadcrumb)}"><ol>${crumbs.map((crumb, index) => {
    const isLast = index === crumbs.length - 1;
    return `<li>${isLast ? `<span aria-current="page">${escapeHtml(crumb.label)}</span>` : `<a href="${escapeHtml(href(outPath, crumb.to))}">${escapeHtml(crumb.label)}</a>`}</li>`;
  }).join("")}</ol></nav>`;
}

function categoryCrumbs(category, lang, includeSelf = true) {
  const chain = [];
  for (let current = includeSelf ? category : category.parent; current; current = current.parent) chain.unshift(current);
  return chain.map((item) => ({ label: categoryTitle(item, lang), to: categoryOut(item, lang) }));
}

function layout({ lang, outPath, title, description, alternate, main }) {
  const ui = UI[lang];
  const other = lang === "fr" ? "es" : "fr";
  const to = (target) => escapeHtml(href(outPath, target));
  const alternateHref = alternate ? to(alternate) : to(path.posix.join(OUT_DIR, other, KINDS.fiche.out, "index.html"));
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${escapeHtml(description || title)}" />
    <meta name="theme-color" content="#fbf7ff" />
    <title>${escapeHtml(title)} — Revision Bachi</title>
    ${alternate ? `<link rel="alternate" hreflang="${other}" href="${to(alternate)}" />` : ""}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="${to("styles.css")}" />
    <link rel="stylesheet" href="${to("pages.css")}" />
    <script src="${to("pages.js")}" defer></script>
  </head>
  <body class="md-body" data-lang="${lang}">
    <a class="skip-link" href="#contenu">${lang === "fr" ? "Aller au contenu" : "Ir al contenido"}</a>
    <header class="site-header">
      <a class="brand" href="${to("index.html")}#accueil" aria-label="Revision Bachi — ${escapeHtml(ui.home)}">
        <span class="brand-mark" aria-hidden="true"><span></span><span></span><span></span></span>
        <span>revision<span class="brand-accent">bachi</span></span>
      </a>
      <nav class="main-nav" aria-label="${escapeHtml(ui.navLabel)}">
        <a href="${to("index.html")}">${escapeHtml(ui.home)}</a>
        <a href="${to(path.posix.join(OUT_DIR, lang, KINDS.fiche.out, "index.html"))}">${escapeHtml(ui.sheets)}</a>
        <a href="${to(path.posix.join(OUT_DIR, lang, KINDS.quiz.out, "index.html"))}">${escapeHtml(ui.quizzes)}</a>
        <a href="${to("index.html")}#grammaire">${escapeHtml(ui.grammar)}</a>
        <a href="${to("index.html")}#oeuvres">${escapeHtml(ui.works)}</a>
        <a href="${to("index.html")}#epreuves">${escapeHtml(ui.exams)}</a>
      </nav>
      <div class="header-actions">
        <a class="language-switch" href="${alternateHref}" hreflang="${other}" data-set-language="${other}" aria-label="${escapeHtml(ui.switchTo)}">
          <span class="language-dot"></span><span>${lang.toUpperCase()}</span><span class="language-chevron" aria-hidden="true">⇄</span><span class="md-lang-target">${other.toUpperCase()}</span>
        </a>
      </div>
      <button class="menu-toggle" type="button" aria-label="${escapeHtml(ui.menuOpen)}" aria-expanded="false"><span></span><span></span></button>
    </header>
    <main class="detail-page md-page" id="contenu">
      <div class="detail-wrap">
${main}
      </div>
    </main>
    <footer class="site-footer">
      <a class="brand footer-brand" href="${to("index.html")}#accueil"><span class="brand-mark" aria-hidden="true"><span></span><span></span><span></span></span><span>revision<span class="brand-accent">bachi</span></span></a>
      <p>${escapeHtml(ui.footerLine)}</p>
      <div class="footer-end"><a href="${to(path.posix.join(OUT_DIR, lang, "guide-enseignants.html"))}">${escapeHtml(ui.teacherGuide)}</a><span>FR <span class="stat-arrow">↔</span> ES</span><a href="#contenu">${escapeHtml(ui.backTop)}</a></div>
    </footer>
  </body>
</html>
`;
}

function heroClass(subject) {
  return subject ? `detail-subject-${subject}` : "detail-subject-neutral";
}

function subjectLabel(subject, lang) {
  return subject ? SUBJECTS[subject][lang] : "";
}

/* ------------------------------------------------------------------------ */
/* Page renderers                                                            */
/* ------------------------------------------------------------------------ */

function renderSheet(doc) {
  const ui = UI[doc.lang];
  const ctx = createContext(doc);
  const content = renderBlocks(parseBlocks(bodyLines(doc), doc.bodyLine), ctx);
  const tags = asList(doc.meta.etiquettes || doc.meta.tags);
  const twin = counterpart(doc);

  let quizLink = "";
  if (doc.meta.quiz) {
    const quiz = findByReference("quiz", doc.meta.quiz, doc.lang);
    if (!quiz) error(doc.absPath, `quiz introuvable : « ${doc.meta.quiz} » (chemin depuis le dossier quizz/, sans .fr.md)`);
    else quizLink = `<a class="md-side-card md-quiz-link" href="${escapeHtml(href(doc.outPath, quiz.outPath))}"><span class="md-callout-label">${escapeHtml(ui.testYourself)}</span><strong>${escapeHtml(quiz.title)}</strong><span>${escapeHtml(ui.testYourselfText)} ↗</span></a>`;
  }

  const kicker = [subjectLabel(doc.subject, doc.lang), doc.meta.numero ? `${ui.sheetNumber} ${doc.meta.numero}` : ""].filter(Boolean);
  const toc = ctx.toc.length > 1
    ? `<nav class="md-side-card md-toc" aria-label="${escapeHtml(ui.contents)}"><span class="md-callout-label">${escapeHtml(ui.contents)}</span><ol>${ctx.toc.map((item) => `<li><a href="#${item.id}">${item.html}</a></li>`).join("")}</ol></nav>`
    : "";

  const main = `
        ${breadcrumbTrail(doc.outPath, doc.lang, [...categoryCrumbs(doc.category, doc.lang), { label: doc.title }])}
        <header class="detail-hero ${heroClass(doc.subject)}">
          <div class="detail-kicker"><span>${escapeHtml(kicker[0] || ui.sheets)}</span><span>${escapeHtml(kicker[1] || "")}</span></div>
          <h1>${renderInline(doc.meta.titre, ctx)}</h1>
          ${doc.meta.sous_titre ? `<p class="detail-subtitle">${renderInline(doc.meta.sous_titre, ctx)}</p>` : ""}
          ${doc.meta.resume ? `<p class="detail-lead">${renderInline(doc.meta.resume, ctx)}</p>` : ""}
          ${tags.length ? `<div class="detail-tags md-hero-tags" aria-label="${escapeHtml(ui.tags)}">${tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>` : ""}
        </header>
        <div class="md-layout${toc || quizLink ? "" : " md-layout-single"}">
          <article class="md-prose detail-panel">
${content}
          </article>
          ${toc || quizLink ? `<aside class="md-aside">${toc}${quizLink}</aside>` : ""}
        </div>
        ${renderPrevNext(doc)}`;

  return layout({ lang: doc.lang, outPath: doc.outPath, title: doc.title, description: plain(doc.meta.resume), alternate: twin && twin.outPath, main });
}

function renderPrevNext(doc) {
  const ui = UI[doc.lang];
  const siblings = doc.category.entries.map((entry) => entry.versions[doc.lang]).filter(Boolean);
  const index = siblings.indexOf(doc);
  const previous = siblings[index - 1];
  const next = siblings[index + 1];
  if (!previous && !next) return "";
  const link = (target, label, className) => (target
    ? `<a class="md-pager-link ${className}" href="${escapeHtml(href(doc.outPath, target.outPath))}"><span>${escapeHtml(label)}</span><strong>${escapeHtml(target.title)}</strong></a>`
    : "<span></span>");
  return `<nav class="md-pager">${link(previous, `← ${ui.previous}`, "is-previous")}${link(next, `${ui.next} →`, "is-next")}</nav>`;
}

/** Splits a quiz body into questions: each `##` heading, its context, choices and explanation. */
function parseQuiz(doc, ctx) {
  const blocks = parseBlocks(bodyLines(doc), doc.bodyLine);
  const intro = [];
  const questions = [];
  let current = null;

  blocks.forEach((block) => {
    if (block.type === "heading" && block.level <= 2) {
      // Google Docs: a question typed over several heading lines in a row is one question.
      // The first line stays its title, the next ones become the text shown above the answers.
      if (current && block.level === current.heading.level && current.blocks.length === current.merged) {
        current.blocks.push({ type: "paragraph", text: block.text, line: block.line });
        current.merged += 1;
        return;
      }
      current = { heading: block, blocks: [], merged: 0 };
      questions.push(current);
    } else if (current) current.blocks.push(block);
    else intro.push(block);
  });

  if (!questions.length) ctx.error("aucune question trouvée : chaque question commence par « ## »");

  return {
    intro,
    questions: questions.map((question, number) => {
      const where = `question ${number + 1} (ligne ${question.heading.line})`;
      if (question.merged) ctx.warn(`${where} : ${question.merged + 1} titres « ## » à la suite ont été réunis en une seule question — s'il s'agit de questions différentes, ajoute des réponses sous chacune`);
      const listIndex = question.blocks.findIndex((block) => block.type === "list" && block.items.length && block.items.every((item) => item.task !== null));
      if (listIndex === -1) {
        ctx.error(`${where} : aucune réponse trouvée. Écris les réponses sous la forme « - [ ] fausse » et « - [x] juste »`);
        return null;
      }
      const choices = question.blocks[listIndex].items;
      if (choices.length < 2) ctx.error(`${where} : il faut au moins deux réponses`);
      if (!choices.some((choice) => choice.task)) ctx.error(`${where} : aucune réponse n'est cochée comme juste avec « [x] »`);
      const partial = question.blocks.find((block, index) => index !== listIndex && block.type === "list" && block.items.some((item) => item.task !== null));
      if (partial) ctx.warn(`${where} : une deuxième liste de réponses a été ignorée — garde toutes les réponses dans une seule liste`);
      return {
        heading: question.heading,
        context: question.blocks.slice(0, listIndex),
        choices,
        explanation: question.blocks.slice(listIndex + 1)
      };
    }).filter(Boolean)
  };
}

function renderQuiz(doc) {
  const ui = UI[doc.lang];
  const ctx = createContext(doc);
  const quiz = parseQuiz(doc, ctx);
  const twin = counterpart(doc);
  const shuffle = toBool(doc.meta.melanger || doc.meta.mezclar);

  let sheetLink = "";
  if (doc.meta.fiche) {
    const sheet = findByReference("fiche", doc.meta.fiche, doc.lang);
    if (!sheet) error(doc.absPath, `fiche introuvable : « ${doc.meta.fiche} » (chemin depuis le dossier fiches/, sans .fr.md)`);
    else sheetLink = `<a class="md-hero-link" href="${escapeHtml(href(doc.outPath, sheet.outPath))}">← ${escapeHtml(ui.relatedSheet)} : ${escapeHtml(sheet.title)}</a>`;
  }

  const questions = quiz.questions.map((question, index) => {
    const multiple = question.choices.filter((choice) => choice.task).length > 1;
    const choices = question.choices.map((choice, choiceIndex) => `
              <button class="quiz-choice" type="button" data-correct="${choice.task ? "1" : "0"}" aria-pressed="false">
                <span class="quiz-choice-letter">${String.fromCharCode(65 + choiceIndex)}</span><span class="md-choice-text">${renderListItemBody(choice, ctx)}</span>
              </button>`).join("");
    return `
          <section class="quiz-card md-question" data-multiple="${multiple ? "1" : "0"}" aria-labelledby="q${index + 1}">
            <div class="quiz-progress-copy"><span>${escapeHtml(doc.lang === "fr" ? "Question" : "Pregunta")} ${index + 1} / ${quiz.questions.length}</span>${multiple ? `<span class="md-multi-hint">${escapeHtml(ui.multiHint)}</span>` : ""}</div>
            <h2 class="quiz-prompt" id="q${index + 1}">${renderInline(question.heading.text, ctx)}</h2>
            ${question.context.length ? `<div class="md-prose md-question-context">${renderBlocks(question.context, ctx)}</div>` : ""}
            <div class="quiz-choices" role="group" aria-labelledby="q${index + 1}">${choices}
            </div>
            ${multiple ? `<button class="quiz-action md-check-answer" type="button" disabled>${escapeHtml(ui.check)}</button>` : ""}
            <div class="quiz-feedback md-feedback" role="status" hidden>
              <strong class="md-feedback-verdict"></strong>
              ${question.explanation.length ? `<div class="md-prose md-explanation"><span class="md-callout-label">${escapeHtml(ui.explanation)}</span>${renderBlocks(question.explanation, ctx)}</div>` : ""}
            </div>
          </section>`;
  }).join("");

  const main = `
        ${breadcrumbTrail(doc.outPath, doc.lang, [...categoryCrumbs(doc.category, doc.lang), { label: doc.title }])}
        <header class="detail-hero ${heroClass(doc.subject)}">
          <div class="detail-kicker"><span>${escapeHtml(subjectLabel(doc.subject, doc.lang) || "Quiz")}</span><span>${escapeHtml(ui.questionCount(quiz.questions.length))}</span></div>
          <h1>${renderInline(doc.meta.titre, ctx)}</h1>
          ${doc.meta.description ? `<p class="detail-lead">${renderInline(doc.meta.description, ctx)}</p>` : ""}
          ${quiz.intro.length ? `<div class="md-prose md-quiz-intro">${renderBlocks(quiz.intro, ctx)}</div>` : ""}
          ${sheetLink}
        </header>
        <div class="md-quiz" data-quiz-id="${escapeHtml(doc.outPath)}" data-shuffle="${shuffle ? "1" : "0"}"
             data-label-correct="${escapeHtml(ui.correct)}" data-label-incorrect="${escapeHtml(ui.incorrect)}"
             data-messages="${escapeHtml(JSON.stringify(ui.resultMessages))}">
          <noscript><p class="detail-note">${escapeHtml(ui.noscript)}</p></noscript>
          <div class="md-scorebar" aria-live="polite">
            <span>${escapeHtml(ui.score)} <strong class="md-score">0</strong> / ${quiz.questions.length}</span>
            <div class="quiz-progress-track"><span class="md-progress" style="width:0%"></span></div>
            <span><strong class="md-answered">0</strong> / ${quiz.questions.length} ${escapeHtml(ui.answered)}</span>
          </div>
          <div class="md-questions">${questions}
          </div>
          <section class="quiz-card md-result" hidden aria-live="polite">
            <div class="quiz-result"><span class="quiz-result-label">${escapeHtml(ui.resultTitle)}</span><strong><span class="md-final-score">0</span><span> / ${quiz.questions.length}</span></strong><p class="md-result-message"></p></div>
            <div class="md-result-actions">
              <button class="quiz-action md-retry" type="button">${escapeHtml(ui.retry)} <span aria-hidden="true">↻</span></button>
              ${sheetLink.replace("md-hero-link", "md-hero-link md-result-link")}
            </div>
          </section>
        </div>
        ${renderPrevNext(doc)}`;

  return layout({ lang: doc.lang, outPath: doc.outPath, title: doc.title, description: plain(doc.meta.description), alternate: twin && twin.outPath, main });
}

function renderCategoryIndex(category, lang) {
  const ui = UI[lang];
  const outPath = categoryOut(category, lang);
  const title = categoryTitle(category, lang);
  const description = categoryDescription(category, lang);
  const other = lang === "fr" ? "es" : "fr";
  const isQuiz = category.kind === "quiz";

  const folderCards = category.children.map((child) => {
    const count = countDocs(child);
    return `<a class="md-card md-card-folder md-card-${child.subject || "neutral"}" href="${escapeHtml(href(outPath, categoryOut(child, lang)))}">
            <span class="subject-label">${escapeHtml(subjectLabel(child.subject, lang) || ui.folder)}</span>
            <h3>${escapeHtml(categoryTitle(child, lang))}</h3>
            ${categoryDescription(child, lang) ? `<p>${escapeHtml(categoryDescription(child, lang))}</p>` : ""}
            <span class="md-card-footer"><span>${escapeHtml(isQuiz ? ui.quizCount(count) : ui.sheetCount(count))}</span><span>${escapeHtml(ui.openFolder)} ↗</span></span>
          </a>`;
  });

  const docCards = category.entries.map((entry) => {
    const doc = entry.versions[lang] || entry.versions[other];
    const fallback = !entry.versions[lang];
    const ctx = createContext(doc);
    let meta = doc.meta.numero ? `${ui.sheetNumber} ${doc.meta.numero}` : subjectLabel(doc.subject, lang);
    if (isQuiz) meta = ui.questionCount(parseQuiz(doc, { ...ctx, error() {}, warn() {} }).questions.length);
    const summary = isQuiz ? doc.meta.description : doc.meta.resume;
    return `<a class="md-card md-card-${doc.subject || "neutral"}" href="${escapeHtml(href(outPath, doc.outPath))}"${fallback ? ` hreflang="${other}"` : ""}>
            <span class="subject-label">${escapeHtml(subjectLabel(doc.subject, lang) || (isQuiz ? "Quiz" : ui.sheets))}</span>
            <h3${fallback ? ` lang="${other}"` : ""}>${renderInline(doc.meta.titre, ctx)}</h3>
            ${doc.meta.sous_titre ? `<p class="md-card-subtitle"${fallback ? ` lang="${other}"` : ""}>${renderInline(doc.meta.sous_titre, ctx)}</p>` : ""}
            ${summary ? `<p${fallback ? ` lang="${other}"` : ""}>${renderInline(summary, ctx)}</p>` : ""}
            ${fallback ? `<span class="md-badge">${escapeHtml(ui.onlyIn)}</span>` : ""}
            <span class="md-card-footer"><span>${escapeHtml(meta || "")}</span><span>${escapeHtml(isQuiz ? ui.openQuiz : ui.openSheet)} ↗</span></span>
          </a>`;
  });

  const cards = [...folderCards, ...docCards];
  const main = `
        ${breadcrumbTrail(outPath, lang, categoryCrumbs(category, lang))}
        <header class="detail-hero ${heroClass(category.subject)}">
          <div class="detail-kicker"><span>${escapeHtml(subjectLabel(category.subject, lang) || kindRootTitle(category.kind, lang))}</span><span>${escapeHtml(isQuiz ? ui.quizCount(countDocs(category)) : ui.sheetCount(countDocs(category)))}</span></div>
          <h1>${escapeHtml(title)}</h1>
          ${description ? `<p class="detail-lead">${escapeHtml(description)}</p>` : ""}
        </header>
        ${cards.length ? `<div class="md-card-grid">${cards.join("")}</div>` : `<p class="detail-note">${escapeHtml(ui.empty)}</p>`}
        ${category.parent ? "" : `<p class="detail-note"><span aria-hidden="true">✦</span><span>${escapeHtml(ui.teacherNote)} <a class="md-inline-link" href="${escapeHtml(href(outPath, path.posix.join(OUT_DIR, lang, "guide-enseignants.html")))}">${escapeHtml(ui.teacherGuide)} ↗</a></span></p>`}`;

  return layout({ lang, outPath, title, description, alternate: categoryOut(category, other), main });
}

function renderGuidePage(doc) {
  const ctx = createContext(doc);
  const content = renderBlocks(parseBlocks(bodyLines(doc), doc.bodyLine), ctx);
  const twin = counterpart(doc);
  const ui = UI[doc.lang];
  const toc = ctx.toc.length > 1
    ? `<aside class="md-aside"><nav class="md-side-card md-toc" aria-label="${escapeHtml(ui.contents)}"><span class="md-callout-label">${escapeHtml(ui.contents)}</span><ol>${ctx.toc.map((item) => `<li><a href="#${item.id}">${item.html}</a></li>`).join("")}</ol></nav></aside>`
    : "";
  const main = `
        ${breadcrumbTrail(doc.outPath, doc.lang, [{ label: doc.title }])}
        <header class="detail-hero detail-method-hero">
          <div class="detail-kicker"><span>${escapeHtml(ui.teacherGuide)}</span><span>FR · ES</span></div>
          <h1>${renderInline(doc.meta.titre, ctx)}</h1>
          ${doc.meta.resume ? `<p class="detail-lead">${renderInline(doc.meta.resume, ctx)}</p>` : ""}
        </header>
        <div class="md-layout${toc ? "" : " md-layout-single"}">
          <article class="md-prose detail-panel">
${content}
          </article>
          ${toc}
        </div>`;
  return layout({ lang: doc.lang, outPath: doc.outPath, title: doc.title, description: plain(doc.meta.resume), alternate: twin && twin.outPath, main });
}

/* ------------------------------------------------------------------------ */
/* Build                                                                     */
/* ------------------------------------------------------------------------ */

function prepareOutput() {
  const outAbs = path.join(ROOT, OUT_DIR);
  if (fs.existsSync(outAbs)) {
    if (!fs.existsSync(path.join(outAbs, OUT_MARKER))) {
      console.error(`✗ Le dossier ${OUT_DIR}/ existe mais n'a pas été créé par render.js : je préfère ne pas l'effacer.`);
      process.exit(1);
    }
    fs.rmSync(outAbs, { recursive: true, force: true });
  }
  fs.mkdirSync(outAbs, { recursive: true });
  fs.writeFileSync(path.join(outAbs, OUT_MARKER), "Ce dossier est régénéré par `node render.js` : ne le modifie pas à la main.\n");
}

function main() {
  for (const kind of ["fiche", "quiz"]) {
    const dir = path.join(ROOT, KINDS[kind].src);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    site.roots[kind] = scanCategory(kind, dir, "", null);
    allDocs(site.roots[kind]).forEach((doc) => site.docsBySource.set(doc.absPath, doc));
  }
  site.guide = scanGuide();

  const pages = [];
  const visit = (category) => {
    LANGS.forEach((lang) => pages.push({ outPath: categoryOut(category, lang), render: () => renderCategoryIndex(category, lang) }));
    category.entries.forEach((entry) => Object.values(entry.versions).forEach((doc) => {
      pages.push({ outPath: doc.outPath, render: () => (doc.kind === "quiz" ? renderQuiz(doc) : renderSheet(doc)) });
    }));
    category.children.forEach(visit);
  };
  visit(site.roots.fiche);
  visit(site.roots.quiz);
  site.guide.forEach((doc) => pages.push({ outPath: doc.outPath, render: () => renderGuidePage(doc) }));

  const rendered = pages.map((page) => ({ outPath: page.outPath, html: page.render() }));

  warnings.forEach((message) => console.warn(`⚠ ${message}`));
  if (errors.length) {
    errors.forEach((message) => console.error(`✗ ${message}`));
    console.error(`\n${errors.length} erreur(s) : rien n'a été publié. Corrige les fichiers indiqués puis relance « node render.js ».`);
    process.exit(1);
  }

  const sheetCount = allDocs(site.roots.fiche).length;
  const quizCount = allDocs(site.roots.quiz).length;
  if (CHECK_ONLY) {
    console.log(`✓ ${sheetCount} fiche(s), ${quizCount} quiz et ${site.guide.length} page(s) de guide valides.`);
    return;
  }

  prepareOutput();
  rendered.forEach((page) => {
    const target = path.join(ROOT, page.outPath);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, page.html);
  });
  console.log(`✓ ${rendered.length} pages générées dans ${OUT_DIR}/ (${sheetCount} fiche(s), ${quizCount} quiz, ${site.guide.length} page(s) de guide).`);
}

main();
