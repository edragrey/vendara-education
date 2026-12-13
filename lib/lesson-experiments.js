import fs from "node:fs";

const cases = JSON.parse(fs.readFileSync(new URL("../content/lesson-experiments.json", import.meta.url), "utf8"));
const escape = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

// Keep the same question and outcome in the full article and the guided screens.
// The replay must come before the time jump. Other cases follow the explanation.
const anchors = /^## (?:Common mistakes|Errores comunes|Sources|Fuentes|Check yourself|Compruébalo tú|Key takeaway|Idea clave|Start with practice|Empieza practicando|What counts as progress|Qué cuenta como progreso|Try a hypothetical decision|Prueba con una decisión hipotética)/m;
export function addExperiment(body, slug, lang) {
  const exercise = cases[slug];
  if (!exercise?.[lang]) throw new Error("Missing lesson practice for " + lang + "/" + slug);
  const { question, choices, why } = exercise[lang];
  const t = (en, es) => lang === "es" ? es : en;
  const answer = choices ? choices[exercise.correctIndex] : exercise.answer.toLocaleString(lang === "es" ? "es-ES" : "en-US");
  const controls = choices
    ? choices.map((choice, i) => `<button type="button" aria-pressed="false" data-choice="${i}"${i === exercise.correctIndex ? " data-correct" : ""}>${escape(choice)}</button>`).join("")
    : `<input inputmode="decimal" autocomplete="off" maxlength="24" aria-label="${t("Your answer in numbers", "Tu respuesta en cifras")}" placeholder="${t("Your answer", "Tu respuesta")}" data-solution="${exercise.answer}"><button type="button" data-check>${t("Check answer", "Comprobar")}</button>`;
  const card = `<section class="experiment" data-experiment="${slug}" aria-labelledby="case-question">
<div class="case-top"><span>${t("Try it · Hypothetical", "Practica · Caso hipotético")}</span><button type="button" data-retry hidden>${t("Try again", "Reintentar")}</button></div>
<p id="case-question">${escape(question)}</p>
<div class="case-controls" role="group" aria-labelledby="case-question" hidden>${controls}</div>
<div class="case-outcome" role="status" aria-atomic="true"></div>
<details><summary>${t("See explanation", "Ver explicación")}</summary><p><strong${exercise.loss ? ' class="case-loss"' : ""}>${escape(answer)}</strong> · ${escape(why)}</p></details>
</section>`;
  const at = body.search(slug === "replay-the-narrative" ? /^<details>/m : anchors);
  if (at < 1) throw new Error("Choose a practice location for " + lang + "/" + slug);
  return body.slice(0, at).trimEnd() + "\n\n" + card + "\n\n" + body.slice(at);
}
