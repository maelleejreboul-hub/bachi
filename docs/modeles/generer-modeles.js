// Regenerates the Google Docs templates of this folder (modele-*.docx).
// Usage, from a folder where `npm install docx` has been run:  node generer-modeles.js <dossier de sortie>
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, LevelFormat, AlignmentType,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle
} = require("docx");

const OUT = process.argv[2];
const MONO = "Roboto Mono";
const SANS = "Arial";
const PURPLE = "C2573A";
const GREY = "5F6368";

/* "texte **gras** et *italique*" → TextRuns */
function runs(text, extra = {}) {
  const out = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...extra }));
    out.push(new TextRun({ text: m[1] || m[2], bold: Boolean(m[1]), italics: Boolean(m[2]), ...extra }));
    last = re.lastIndex;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...extra }));
  return out;
}

const meta = (key, value) => new Paragraph({
  shading: { type: ShadingType.CLEAR, color: "auto", fill: "F6F3EB" },
  spacing: { before: 0, after: 0, line: 300 },
  children: [
    new TextRun({ text: `${key}: `, font: MONO, size: 19, color: "527D72" }),
    new TextRun({ text: value, font: MONO, size: 19, color: "202124" })
  ]
});
const gap = () => new Paragraph({ spacing: { before: 0, after: 0 }, children: [] });
const h2 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: runs(text) });
const p = (text) => new Paragraph({ children: runs(text) });
const block = (text) => new Paragraph({
  spacing: { before: 120, after: 60 },
  children: [new TextRun({ text, font: MONO, size: 20, color: PURPLE })]
});
const bullet = (text) => new Paragraph({ numbering: { reference: "puces", level: 0 }, children: runs(text) });
const answer = (correct, text) => new Paragraph({
  spacing: { before: 0, after: 40 },
  children: [
    new TextRun({ text: correct ? "[x] " : "[ ] ", font: MONO, color: correct ? "188038" : GREY, size: 21 }),
    ...runs(text)
  ]
});
const note = (text) => new Paragraph({ spacing: { before: 80, after: 200 }, children: runs(text, { color: GREY }) });

function table(rows) {
  const widths = [2600, 6426];
  const border = { style: BorderStyle.SINGLE, size: 4, color: "DADCE0" };
  const borders = { top: border, bottom: border, left: border, right: border };
  return new Table({
    width: { size: 9026, type: WidthType.DXA },
    columnWidths: widths,
    rows: rows.map((row, r) => new TableRow({
      children: row.map((cell, c) => new TableCell({
        width: { size: widths[c], type: WidthType.DXA },
        borders,
        shading: r === 0 ? { type: ShadingType.CLEAR, color: "auto", fill: "E4ECE6" } : undefined,
        margins: { top: 60, bottom: 60, left: 100, right: 100 },
        children: [new Paragraph({ children: runs(cell, r === 0 ? { bold: true } : {}) })]
      }))
    }))
  });
}

async function write(name, children) {
  const doc = new Document({
    creator: "Revision Bachi",
    title: name,
    styles: {
      default: { document: { run: { font: SANS, size: 22 }, paragraph: { spacing: { after: 120, line: 276 } } } },
      paragraphStyles: [
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: SANS, size: 30, bold: true, color: "233333" },
          paragraph: { spacing: { before: 360, after: 120 }, keepNext: true, outlineLevel: 1 } }
      ]
    },
    numbering: {
      config: [{
        reference: "puces",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "●", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 540, hanging: 300 } } } }]
      }]
    },
    sections: [{ properties: { page: { margin: { top: 1134, bottom: 1134, left: 1300, right: 1300 } } }, children }]
  });
  const file = path.join(OUT, `${name}.docx`);
  fs.writeFileSync(file, await Packer.toBuffer(doc));
  console.log("wrote", file);
}

const fiche = {
  fr: {
    name: "modele-fiche.fr",
    meta: [
      ["titre", "Titre de la fiche"],
      ["sous_titre", "Un sous-titre facultatif, par exemple 1936-1939"],
      ["numero", ""],
      ["ordre", ""],
      ["etiquettes", "mot-clé 1, mot-clé 2, mot-clé 3"],
      ["resume", "Une ou deux phrases qui résument la fiche. Elles s'affichent en haut de la page et dans la liste des fiches."],
      ["quiz", ""]
    ],
    body: [
      h2("Première partie"),
      p("Un paragraphe de cours. Mets les **mots importants en gras** et les titres d'œuvres en *italique*, avec les boutons habituels de Google Docs."),
      block("::: definition Le mot à définir"),
      p("La définition, en une ou deux phrases."),
      block(":::"),
      h2("Deuxième partie"),
      p("Une liste à puces :"),
      bullet("**un premier point** important ;"),
      bullet("**un deuxième point** ;"),
      bullet("**un troisième point**."),
      table([["Notion", "Explication"], ["Une notion", "Ce qu'il faut en savoir"], ["Une autre notion", "Ce qu'il faut en savoir"]]),
      block("::: dates"),
      bullet("**1936** — Un premier événement."),
      bullet("**1939** — Un deuxième événement."),
      block(":::"),
      block("::: attention"),
      p("Une erreur fréquente que les élèves doivent éviter."),
      block(":::"),
      block("::: retenir"),
      p("L'idée essentielle de la fiche, en une ou deux phrases."),
      block(":::"),
      h2("Teste ta mémoire"),
      block("::: question Écris ici une question que l'élève doit se poser ?"),
      p("La réponse, qui reste cachée jusqu'à ce que l'élève clique."),
      block(":::"),
      h2("Vocabulaire"),
      block("::: vocabulaire"),
      bullet("**la palabra** — le mot"),
      bullet("**el ejemplo** — l'exemple"),
      block(":::")
    ]
  },
  es: {
    name: "modele-fiche.es",
    meta: [
      ["titre", "Título de la ficha"],
      ["sous_titre", "Un subtítulo opcional, por ejemplo 1936-1939"],
      ["numero", ""],
      ["ordre", ""],
      ["etiquettes", "palabra clave 1, palabra clave 2, palabra clave 3"],
      ["resume", "Una o dos frases que resumen la ficha. Aparecen arriba de la página y en la lista de fichas."],
      ["quiz", ""]
    ],
    body: [
      h2("Primera parte"),
      p("Un párrafo de clase. Pon las **palabras importantes en negrita** y los títulos de obras en *cursiva*, con los botones habituales de Google Docs."),
      block("::: definicion La palabra que se define"),
      p("La definición, en una o dos frases."),
      block(":::"),
      h2("Segunda parte"),
      p("Una lista con viñetas:"),
      bullet("**un primer punto** importante;"),
      bullet("**un segundo punto**;"),
      bullet("**un tercer punto**."),
      table([["Noción", "Explicación"], ["Una noción", "Lo que hay que saber"], ["Otra noción", "Lo que hay que saber"]]),
      block("::: fechas"),
      bullet("**1936** — Un primer acontecimiento."),
      bullet("**1939** — Un segundo acontecimiento."),
      block(":::"),
      block("::: cuidado"),
      p("Un error frecuente que los alumnos deben evitar."),
      block(":::"),
      block("::: recordar"),
      p("La idea esencial de la ficha, en una o dos frases."),
      block(":::"),
      h2("Pon a prueba tu memoria"),
      block("::: pregunta ¿Aquí va una pregunta que el alumno debe saber responder?"),
      p("La respuesta, que queda oculta hasta que el alumno hace clic."),
      block(":::"),
      h2("Vocabulario"),
      block("::: vocabulario"),
      bullet("**la palabra** — le mot"),
      bullet("**el ejemplo** — l'exemple"),
      block(":::")
    ]
  }
};

const quiz = {
  fr: {
    name: "modele-quiz.fr",
    meta: [
      ["titre", "Quiz — Titre du quiz"],
      ["description", "Une phrase qui présente le quiz."],
      ["fiche", ""],
      ["melanger", "oui"],
      ["ordre", ""]
    ],
    body: [
      p("Une phrase d'introduction facultative, avant la première question."),
      h2("Écris ici la première question ?"),
      answer(false, "Une mauvaise réponse"),
      answer(true, "La bonne réponse"),
      answer(false, "Une autre mauvaise réponse"),
      note("L'explication (facultative) : elle s'affiche quand l'élève a répondu."),
      h2("Une question avec plusieurs bonnes réponses ?"),
      answer(true, "Une bonne réponse"),
      answer(true, "Une autre bonne réponse"),
      answer(false, "Une mauvaise réponse"),
      note("Quand plusieurs réponses sont cochées [x], l'élève peut en choisir plusieurs puis clique sur « Vérifier »."),
      h2("Troisième question ?"),
      answer(false, "Réponse A"),
      answer(false, "Réponse B"),
      answer(true, "Réponse C"),
      note("Explication.")
    ]
  },
  es: {
    name: "modele-quiz.es",
    meta: [
      ["titre", "Quiz — Título del quiz"],
      ["description", "Una frase que presenta el quiz."],
      ["fiche", ""],
      ["melanger", "oui"],
      ["ordre", ""]
    ],
    body: [
      p("Una frase de introducción opcional, antes de la primera pregunta."),
      h2("¿Aquí va la primera pregunta?"),
      answer(false, "Una respuesta incorrecta"),
      answer(true, "La respuesta correcta"),
      answer(false, "Otra respuesta incorrecta"),
      note("La explicación (opcional): aparece cuando el alumno ha respondido."),
      h2("¿Una pregunta con varias respuestas correctas?"),
      answer(true, "Una respuesta correcta"),
      answer(true, "Otra respuesta correcta"),
      answer(false, "Una respuesta incorrecta"),
      note("Cuando hay varias respuestas marcadas con [x], el alumno puede elegir varias y luego pulsa «Comprobar»."),
      h2("¿Tercera pregunta?"),
      answer(false, "Respuesta A"),
      answer(false, "Respuesta B"),
      answer(true, "Respuesta C"),
      note("Explicación.")
    ]
  }
};

(async () => {
  for (const t of [fiche.fr, fiche.es, quiz.fr, quiz.es]) {
    await write(t.name, [...t.meta.map(([k, v]) => meta(k, v)), gap(), ...t.body]);
  }
})();
