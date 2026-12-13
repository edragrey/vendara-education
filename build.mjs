// Tiny static site builder: markdown in content/, HTML out in dist/.
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import access from "./access.config.js";
import { accountsEnabled, isFreePath } from "./lib/token.js";
import { ownerGateOn } from "./lib/owner-gate.js";
import { STR } from "./src/i18n.mjs";
import { COPY as EXPLAINER } from "./src/explainer-copy.js";
import { explainerPage } from "./src/explainer-page.js";
import { concepts } from "./lib/concepts.js";
import { CONCEPT_COPY } from "./src/concept-copy.js";
import { LEARN } from "./src/learn-copy.js";
import { renderVisuals } from "./lib/visuals.js";
import { addExperiment } from "./lib/lesson-experiments.js";
import { renderPractice } from "./lib/practice.js";
const SCENARIOS = JSON.parse(fs.readFileSync(new URL("./content/scenarios.json", import.meta.url), "utf8")).scenarios;
// Accounts are on only when every env var is set in Vercel (see docs/accounts.md). Changing them needs a redeploy.
const OWNER_GATE = ownerGateOn(process.env); // whole site private to the owner (see docs/owner-gate.md)
const ACCOUNTS = !OWNER_GATE && accountsEnabled(process.env);

const root = path.dirname(new URL(import.meta.url).pathname);
const cfg = JSON.parse(fs.readFileSync(path.join(root, "site.config.json"), "utf8"));
const out = path.join(root, "dist");
let L = STR.en; // interface language for the page being built (set per language below)
fs.rmSync(out, { recursive: true, force: true });

function read(file) {
  const raw = fs.readFileSync(file, "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta = {};
  let body = raw;
  if (m) {
    for (const line of m[1].split("\n")) {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
    }
    body = m[2];
  }
  // ```viz blocks (charts, animated explainers, source pages, photos) become figures here (lib/visuals.js).
  if (body.includes("```viz")) body = renderVisuals(body, { lang: file.includes(`${path.sep}content-es${path.sep}`) ? "es" : "en", file });
  // ```practice blocks (a small form whose answer is saved) become practice tasks here (lib/practice.js).
  if (body.includes("```practice")) body = renderPractice(body, { lang: file.includes(`${path.sep}content-es${path.sep}`) ? "es" : "en", file });
  return { meta, body, html: marked.parse(body) };
}
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const slugOf = (f) => path.basename(f, ".md").replace(/^.*--/, "").replace(/^\d+-/, "");
const idOf = (s) => String(s).toLowerCase().replace(/&amp;/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const fmtDate = (d) => (d ? new Date(d + "T12:00:00Z").toLocaleDateString(L.locale, { day: "numeric", month: "long", year: "numeric" }) : "");
const readTime = (body) => L.minRead(Math.max(1, Math.round(body.split(/\s+/).length / 200)));
const mdFiles = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "README.md").map((f) => path.join(dir, f)) : []);

// Small line icons (24px grid, stroke = currentColor).
const ICONS = {
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  chat: '<path d="M4 4h16v12H10l-6 4zM8 8h8M8 12h5"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  calc: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 7.5h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
  flow: '<path d="M4 8h12l-3-3M20 16H8l3 3"/>',
  chart: '<path d="M4 19h16"/><path d="M5 15l4-4 3 3 6-7"/><path d="M15 7h3v3"/>',
  list: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 8.5h6M9 12h6M9 15.5h4"/>',
  mind: '<path d="M12 20c-4 0-7-3-7-7 0-3.5 2.5-6.5 6-7 .3 2 1.5 3 3 3.5"/><path d="M12 20c4 0 7-3 7-7 0-2.5-1.5-4.7-3.6-5.9"/><path d="M12 20v-6"/><path d="M12 14c0-2 1.5-3.5 3.5-3.5"/>',
  book: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5c-.8 0-1.5.7-1.5 1.5z"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5.7 1.5 1.5z"/>',
  pen: '<path d="M4 20l4-1 10.5-10.5a2.1 2.1 0 0 0-3-3L5 16l-1 4z"/><path d="M14 7l3 3"/>',
  text: '<path d="M5 6V4.5h14V6"/><path d="M12 4.5v15"/><path d="M9 19.5h6"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
  user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
  scale: '<path d="M12 4v16M7 20h10M5 8h14"/><path d="M5 8l-2.5 6a3 3 0 0 0 5 0z"/><path d="M19 8l-2.5 6a3 3 0 0 0 5 0z"/>',
};
const icon = (name, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.book}</svg>`;
const MODULE_ICONS = { "start-here": "info", "how-markets-work": "scale", "trading-math": "calc", "how-markets-really-work": "flow", "survive-first": "shield", "read-the-market": "chart", "build-a-system": "list", "the-traders-mind": "mind", "thinking-in-probabilities": "scale", "going-further": "book", "finish-line": "check" };
const modIcon = (slug) => MODULE_ICONS[slug] || "book";

const logo = `<img class="logo logo-l vh-logo vh-logo-l" src="/vendara-logo.png" alt="" aria-hidden="true"><img class="logo logo-d vh-logo vh-logo-d" src="/vendara-logo-dark.png" alt="" aria-hidden="true">`;

// Runs before the page paints so a saved theme never flashes. "tb-theme" is light, dark, or unset (match device).
const themeBoot = `(function(){try{var t=localStorage.getItem("tb-theme");if(t==="light"||t==="dark"||t==="black")document.documentElement.dataset.theme=t}catch(e){}})()`;

// Pages of the private Desk (served at /desk/). Keep in step with DESK_PAGES in vendara-desk/src/routes/__root.tsx.
const terminalPaths = {
  "Home": "M3 10 12 3l9 7v10H15v-7H9v7H3Z",
  "Courses": "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  "Briefings": "M4 19V5h13v14a2 2 0 0 0 4 0V9h-4M6 21h13M4 19q0 2 2 2M7 9h7m-7 4h7m-7 4h4",
  "Articles": "M5 3h9l5 5v13H5zM14 3v6h5M8 12h8M8 16h6",
  "Desk": "M3 4v16h18M6 15l5-6 4 3 6-8",
  "Overview": "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  "Trades": "M3 7h17l-4-4M21 17H4l4 4",
  "Discover": "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M16 8l-2.5 5.5L8 16l5.5-2.5z",
  "Watchlist": "M12 3l3 6 6.5 1-4.8 4.6 1.2 6.4-5.9-3.1L6.1 21l1.2-6.4L2.5 10 9 9Z",
  "Settings": "M3 6h3m4 0h11M3 18h11m4 0h3M8 3v6M16 15v6M3 12h8m4 0h6M13 9v6",
  "Today": "M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M9 15l2 2 4-4",
  "Glossary": "M4 4h16v16H4zM8 4v16M12 8h5m-5 4h4",
  "Explain": "M3 3h18v14H9l-6 4zM7 8h10M7 12h6",
  "About": "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M12 11v6m0-10v.3",
  "Rotations": "M3 11a9 9 0 0 1 15-6l2 2m0-5v5h-5M21 13a9 9 0 0 1-15 6l-2-2m0 5v-5h5",
  "Learn": "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  "Markets": "M3 4v16h18M6 15l5-6 4 3 6-8"
};
const navGlyph = name => `<svg class="vt-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${terminalPaths[name]}"/></svg>`;
const navNames = {
  "/": "Home",
  "/course/": "Courses",
  "/briefings/": "Briefings",
  "/articles/": "Articles",
  "/desk/": "Desk",
  "/learn/": "Today",
  "/explain/": "Explain",
  "/glossary/": "Glossary",
  "/about/": "About"
};
const DESK_PAGES = [["/desk/", "Overview"], ["/desk/markets/", "Markets"], ["/desk/trades/", "Trades"], ["/desk/social/", "Discover"], ["/desk/watchlist/", "Watchlist"], ["/desk/learn/", "Learn"], ["/desk/settings/", "Settings"]];
const nav = () => [["/", L.nav.home], ["/course/", L.nav.course], ["/learn/", LEARN[L.code].nav], ["/briefings/", L.nav.briefings], ["/explain/", EXPLAINER[L.code].nav], ["/articles/", L.nav.articles], ["/glossary/", L.nav.glossary], ["/about/", L.nav.about], ...(OWNER_GATE ? [["/desk/", "Desk"]] : [])];
const resourcePaths = new Set(["/explain/", "/glossary/", "/about/"]);
const railLink = (href, label, active = false, prefix = "") =>
  `<a href="${esc(href)}"${active ? ' aria-current="page"' : ""}>${prefix}<span>${esc(label)}</span></a>`;
const courseIcons = {
  foundations: "book", risk: "shield", leverage: "scale", analysis: "chart", macro: "globe",
  plan: "list", psychology: "mind", cases: "search", memes: "chat", defi: "flow",
};
const lessonMark = slug => `<span class="lesson-mark" data-rail-lesson="${esc(slug)}" aria-hidden="true"></span>`;
const tagline = () => (L.code === "es" && cfg.es?.tagline) || cfg.tagline;
const siteDesc = () => (L.code === "es" && cfg.es?.description) || cfg.description;
const OTHER = { en: "es", es: "en" };

function renderPage(urlPath, title, content, { description = siteDesc(), wide = false, rail = "" } = {}) {
  const section = urlPath === "/account/" ? "Settings" : navNames[urlPath];
  const fullTitle = title ? `${title} · ${cfg.name}` : `${cfg.name}: ${tagline()}`;
  const es = L.code === "es";
  const resources = es ? "Recursos" : "Resources";
  const grouped = nav().filter(([href]) => resourcePaths.has(href));
  const primary = nav().filter(([href]) => !resourcePaths.has(href));
  const headerLink = ([href, label]) => railLink(href, label, href === "/" ? urlPath === "/" : urlPath.startsWith(href), navGlyph(navNames[href]));
  const links = primary.filter(([href]) => href !== "/desk/").map(headerLink).join("");
  const deskMenu = OWNER_GATE ? `<details class="vh-pop vh-desk" name="header">
    <summary>${navGlyph("Desk")}Desk${icon("chevron")}</summary>
    <div class="vh-menu">${DESK_PAGES.map(([href, label]) => railLink(href, label, false, navGlyph(label))).join("")}</div>
  </details>` : "";
  const footLinks = items => items.map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join("");
  const themes = [["light", L.light], ["dark", L.dark], ["black", es ? "Negro" : "Black"], ["auto", L.auto]]
    .map(([value, label]) => `<button type="button" data-set="${value}">${label}</button>`).join("");
  const outline = es ? "En esta página" : "On this page";
  const other = STR[OTHER[L.code]];
  let html = `<!doctype html>
<html lang="${L.code}"${ACCOUNTS ? ' class="accounts-on"' : ""}>
<head>
<meta charset="utf-8">
<script>${themeBoot}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
@@ALT@@
<meta name="theme-color" content="#f1f5f3" media="(prefers-color-scheme: light)" data-tc="light">
<meta name="theme-color" content="#0d1114" media="(prefers-color-scheme: dark)" data-tc="dark">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/vendara-header.css">
${content.includes("data-lab=") ? '<link rel="stylesheet" href="/course-labs.css">' : ""}
${content.includes('class="viz ') ? '<link rel="stylesheet" href="/visuals.css">' : ""}
${urlPath === '/explain/' || urlPath === '/' ? '<link rel="stylesheet" href="/explainer.css">' : ''}
<link rel="icon" href="/vendara-icon.png" type="image/png">
<link rel="apple-touch-icon" href="/vendara-icon.png">
</head>
<body>
<a class="skip" href="#main">${L.skip}</a>
<header class="vh">
  <div class="vh-in">
    <a class="vh-brand" href="/">${logo}<span>${esc(cfg.name)}</span></a>
    <nav class="vh-nav" aria-label="${L.code === 'es' ? 'Principal' : 'Main'}">${links}${deskMenu}</nav>
    <div class="vh-tools">
      <details class="vh-pop vh-resources" name="header">
        <summary aria-label="${resources}">${navGlyph("Articles")}<span>${resources}</span>${icon("chevron")}</summary>
        <div class="vh-menu">${grouped.map(headerLink).join("")}</div>
      </details>
      <a class="vh-lang" href="@@SWITCH@@" hreflang="${other.code}" lang="${other.code}" title="${esc(other.switchTitle)}" data-lang-switch>${L.switchLabel}</a>
      ${ACCOUNTS ? `<a class="account-btn" href="/account/" data-account-link${urlPath === "/account/" ? ' aria-current="page"' : ""}>${icon("user")}<span data-account-label>${L.signIn}</span></a>` : ""}
      <details class="vh-pop" name="header">
        <summary class="vh-theme" aria-label="${L.theme}">${icon("moon", "i-moon")}${icon("sun", "i-sun")}</summary>
        <div class="vh-menu" role="group" aria-label="${L.theme}" data-theme-pick>${themes}</div>
      </details>
    </div>
  </div>
</header>
<div class="vt-body">
<aside class="vt-rail"${rail ? "" : " hidden"}>
  <button type="button" class="vt-disclosure" aria-expanded="false" aria-controls="section-links">${icon("list")}<span>${outline}</span>${icon("chevron")}</button>
  <nav id="section-links" aria-label="${es ? 'Secciones' : 'Sections'}">${rail}</nav>
</aside>
<main id="main" class="wrap${wide ? " wide" : ""}">
${section && urlPath !== "/" ? content.replace("<h1>", `<h1>${navGlyph(section)}`) : content}
</main>
</div>
<footer class="site-footer">
  <div class="wrap wide">
    <div class="disclaimer">
      ${icon("info")}
      <p>${L.disclaimer}</p>
    </div>
    <div class="foot-row">
      <a class="brand small" href="/">${logo}<span>${esc(cfg.name)}</span></a>
      <nav aria-label="${es ? "Principal al pie" : "Footer"}" class="foot-group"><strong>Vendara</strong>${footLinks(primary)}</nav>
      <nav aria-label="${resources}" class="foot-group"><strong>${resources}</strong>${footLinks(grouped)}<a href="/privacy/">${L.privacy}</a>${OWNER_GATE ? `<form method="post" action="/api/auth/owner" class="inline-form"><input type="hidden" name="logout" value="1"><button class="text-button" type="submit">${L.code === "es" ? "Cerrar sesión" : "Sign out"}</button></form>` : ""}</nav>
      <fieldset class="theme-pick" data-theme-pick><legend>${L.theme}</legend>${themes}</fieldset>
      <p class="copy">&copy; ${new Date().getFullYear()} ${esc(cfg.name)}</p>
    </div>
  </div>
</footer>
<script src="/theme.js" defer></script>
<script type="module" src="/migrate-progress.js"></script>
<script src="/site.js" defer></script>
${OWNER_GATE ? '<script type="module" src="/owner-sync.js"></script>' : ""}
${content.includes("data-lab=") ? '<script type="module" src="/course-labs.js"></script>' : ""}
${content.includes("data-practice=") ? '<script type="module" src="/practice.js"></script>' : ""}
${content.includes("data-anim") ? '<script src="/visuals.js" defer></script>' : ""}
${urlPath === "/glossary/" ? '<script type="module" src="/concept-progress.js"></script>' : ""}
${urlPath === "/learn/" || urlPath === "/" ? '<script type="module" src="/learn.js"></script>' : ""}
${urlPath === "/course/" ? '<script type="module" src="/course-suggestions.js"></script>' : ""}
${urlPath === "/" || urlPath.startsWith("/briefings/") ? '<script type="module" src="/briefings.js"></script>' : ""}
</body>
</html>`;
  // Spanish pages live under /es/ with the same paths. Internal links in templates and lesson text are written
  // as plain /course/... paths and get the prefix here, except assets and the API.
  if (L.prefix) html = html.replace(/href="\/(?!\/|es\/|api\/|desk\/|style\.css|course-labs\.css|vendara-header|visuals|explainer\.css|site\.js|theme\.js|vendara-logo|vendara-icon)/g, `href="${L.prefix}/`);
  const alt = ["en", "es"].map((c) => `<link rel="alternate" hreflang="${c}" href="${STR[c].prefix}${urlPath}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${urlPath}">`;
  html = html.replace("@@ALT@@", alt).replace("@@SWITCH@@", `${other.prefix}${urlPath}`);
  const dir = path.join(out, L.prefix, urlPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

// Turn "**Key idea:** ..." paragraphs into a highlighted box and wrap tables so they scroll on phones.
const enhanceProse = (html) => html
  .replace(new RegExp(`<p><strong>${L.keyIdeaMarker.replace(":", ":")}</strong>([\\s\\S]*?)</p>`, "g"), `<div class="key-idea">${icon("check")}<p><strong>${L.keyIdea}</strong>$1</p></div>`)
  .replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>")
  .replace(/<blockquote>/g, `<blockquote>${icon("info")}<div>`).replace(/<\/blockquote>/g, "</div></blockquote>");

// One full build per language. English reads content/, Spanish reads content-es/ and falls back to the English file
// (with a notice) when a page is not translated yet, so a half-translated site never has broken links.
const dirFiles = (sub) => mdFiles(path.join(root, "content", sub)).map((f) => {
  if (L.code === "en") return { file: f, fallback: false };
  const es = path.join(root, L.contentDir, sub, path.basename(f));
  return fs.existsSync(es) ? { file: es, fallback: false } : { file: f, fallback: true };
});
const oneFile = (rel) => {
  const en = path.join(root, "content", rel);
  if (L.code === "en") return { file: en, fallback: false };
  const es = path.join(root, L.contentDir, rel);
  return fs.existsSync(es) ? { file: es, fallback: false } : { file: en, fallback: true };
};
const notice = (x) => (x.fallback ? `<p class="notice">${icon("info", "icon sm")}<span>${L.fallback}</span></p>` : "");
const briefLabelsJson = () => JSON.stringify({ daily: L.briefDaily, weekly: L.briefWeekly, ...L.briefTopics, "@latest": L.briefLatest, "@note": L.briefNotes(1).slice(2), "@notes": L.briefNotes(2).slice(2), "@desks": L.briefDeskInfo }).replace(/</g, "\\u003c");
const briefDataAttrs = () => {
  const attrs = [["loading", L.briefingsLoading], ["error", L.briefingsError], ["retry", L.briefingsRetry], ["missing-title", L.briefingsMissingTitle], ["missing", L.briefingsMissing], ["back", L.briefingsBack], ["minutes", L.briefMinutes], ["note", L.briefNote], ["section", L.briefings], ["home-empty", L.briefHomeEmpty], ["home-error", L.briefHomeError]];
  if (L.code === "es") attrs.push(["english", L.briefEnglish]);
  return attrs.map(([key, value]) => `data-${key}="${esc(value)}"`).join(" ");
};
const briefCardTemplate = () => `<template data-card><li class="brief-card"><a class="card" href=""><span class="chip" data-slot="when"></span><span class="card-title" data-slot="title"></span><span class="card-sum" data-slot="sum"></span><span class="brief-tags" data-slot="tags"></span><span class="card-meta"><span data-slot="meta"></span><span class="go">${L.read} ${icon("arrow", "icon xs")}</span></span></a></li></template>`;
const briefPagerTemplate = () => `<template data-pager><nav class="pager"><a class="pager-card" href=""><span class="eyebrow" data-slot="eye"></span><span class="pager-title" data-slot="title"></span>${icon("arrow")}</a></nav></template>`;
const csv = (v) => String(v || "").split(",").map((x) => x.trim()).filter(Boolean);

function buildSite(lang) {
  L = STR[lang];
  const ES = L.code === "es" ? cfg.es || {} : {};
  const mods = cfg.modules.map((m) => ({ ...m, ...(ES.modules?.[m.slug] || {}) }));
  const themes = (cfg.themes || []).map((course) => ({ ...course, ...ES.themes?.[course.slug] }));
  const themesBySlug = new Map(themes.map((course) => [course.slug, course]));
  const studyThemes = (cfg.studyThemes || []).map((course) => ({ ...course, ...ES.studyThemes?.[course.slug] }));
  const moduleOrder = new Map([...mods, ...themes].map((course, i) => [course.slug, i]));
  const themeUrl = (slug) => `/course/${slug}/`;
  const foundationsUrl = "/course/foundations/";
  const moduleUrl = (slug) => themesBySlug.has(slug) ? themeUrl(slug) : `${foundationsUrl}#${slug}`;
  const stages = (cfg.stages || []).map((s, i) => ({ ...s, ...(ES.stages?.[i] || {}) }));
  const secLabel = (m, name) => ES.modules?.[m.slug]?.sectionNames?.[name] || name;
  const modOf = (slug) => mods.find((m) => m.slug === slug);
  const KIND_LABEL = { quiz: L.moduleQuiz, cheatsheet: L.cheatSheet };
  const countLabel = L.lessonsCount;

  // Lessons: content/course/<module>--<NN>-<slug>.md (module also in frontmatter)
  const lessons = dirFiles("course").map(({ file: f, fallback }) => {
    const d = read(f);
    if (!d.meta.kind && !d.body.includes("data-lab=")) {
      d.body = addExperiment(d.body, slugOf(f), L.code);
      d.html = marked.parse(d.body);
    }
    const originalModule = d.meta.module || path.basename(f).split("--")[0];
    const module = d.meta.placement || originalModule;
    return { ...d, fallback, module, order: Number(d.meta.placement_order || d.meta.order || 99), slug: slugOf(f), url: `/course/${originalModule}/${slugOf(f)}/` };
  }).sort((a, b) => ((moduleOrder.get(a.module) ?? -1) - (moduleOrder.get(b.module) ?? -1)) || (a.order - b.order));

  // Articles: content/articles/<slug>.md, newest first
  const articles = dirFiles("articles").map(({ file: f, fallback }) => {
    const d = read(f);
    return { ...d, fallback, slug: slugOf(f), url: `/articles/${slugOf(f)}/` };
  }).sort((a, b) => String(b.meta.date || "").localeCompare(String(a.meta.date || "")));

  // Both lesson views use the same module until a validated ?topic path takes over.
  const catalogue = [
    ...studyThemes.map(course => ({ ...course, url: `/course/topics-${course.slug}/` })),
    ...themes.map(course => ({ ...course, url: themeUrl(course.slug) })),
  ];
  function sectionLinks(url) {
    if (url.startsWith("/course/")) {
      const current = lessons.find(l => url === l.url || url === `${l.url}steps/`);
      const all = railLink("/course/", L.allCourses, url === "/course/", navGlyph("Courses"));
      if (current) {
        const group = themesBySlug.get(current.module) || modOf(current.module);
        return `${all}<div data-lesson-rail>${railLink(moduleUrl(current.module), group.title, false, icon("back", "vt-icon"))}
          ${lessons.filter(l => l.module === current.module).map(l => railLink(l.url, l.meta.title, current === l, lessonMark(l.slug))).join("")}</div>`;
      }
      if (url === foundationsUrl) return `${all}<small>${L.allModules}</small>` +
        mods.map(m => railLink("#" + m.slug, m.title, false, icon(modIcon(m.slug), "vt-icon"))).join("");
      return `<small>${L.nav.course}</small>${all}` +
        catalogue.map(c => railLink(c.url, c.title, url === c.url, icon(courseIcons[c.image], "vt-icon"))).join("") +
        `<small>${LEARN[L.code].nav}</small>${railLink("/learn/", L.dailyPractice, false, navGlyph("Today"))}`;
    }
    if (url.startsWith("/articles/")) return `<small>${L.nav.articles}</small>` +
      railLink("/articles/", L.allArticles, url === "/articles/", navGlyph("Articles")) +
      articles.map(a => railLink(a.url, a.meta.title, url === a.url)).join("");
    return "";
  }
  const page = (url, title, content, options) => renderPage(url, title, content, { rail: sectionLinks(url), ...options });

  const isCore = (l) => !l.meta.kind;

  // Curated step-by-step versions: content/steps/<lesson-slug>.md, split by <!-- step -->.
  // In Spanish only translated step files count; the rest are generated from the Spanish lesson.
  const stripWalkPrelude = (part) => part
    .split("\n")
    .filter((line, i) => !(i === 0 && /^#\s+/.test(line)) && !/^(?:One (?:small )?(?:idea|gate) per screen,|Una (?:idea|puerta) por pantalla,)/.test(line))
    .join("\n")
    .trim();
  const steps = Object.fromEntries(dirFiles("steps").filter((x) => !x.fallback || L.code === "en").map(({ file: f }) => {
    const d = read(f);
    const lesson = d.meta.lesson || slugOf(f);
    const parts = d.body.split(/^<!--\s*step\s*-->\s*$/m).map((p) => p.trim()).filter(Boolean);
    if (parts.length > 1) {
      const first = stripWalkPrelude(parts[0]);
      parts.splice(0, 1, ...(first ? [first] : []));
    }
    return [lesson, { ...d, parts }];
  }));
  const stepsUrl = (l) => `${l.url}steps/`;
  const lessonBySlug = (slug) => lessons.find((l) => l.slug === slug);

  // Every core lesson gets a guided view built from the full lesson text, split at its section
  // headings, so the one-screen version always says exactly what the lesson says. Tiny sections
  // are joined to the next one. Interactive extras from a curated step file (quick-check questions
  // and figures the lesson doesn't already have) are added after the lesson screens.
  const wordsOf = (s) => s.replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const autoWalk = (l) => {
    const raw = l.body.split(/(?=^##\s)/m).map((p) => p.trim()).filter(Boolean);
    const parts = [];
    for (let i = 0; i < raw.length; i++) {
      let p = raw[i];
      while (wordsOf(p) < 40 && i + 1 < raw.length) p += "\n\n" + raw[++i];
      parts.push(p);
    }
    const cur = steps[l.slug];
    if (cur) {
      const label = L.code === "es" ? "Pregunta rápida" : "Quick check";
      const figLabel = L.code === "es" ? "Esquema" : "Visual";
      const nQuiz = cur.parts.filter((sp) => /<div class="quiz"/.test(sp)).length;
      let qi = 0;
      const have = (frag) => l.body.includes(frag);
      for (const sp of cur.parts) {
        for (const m of sp.matchAll(/<figure class="fig"[\s\S]*?<\/figure>/g)) {
          const key = (m[0].match(/aria-label="([^"]{0,60})/) || [])[1];
          if (!key || !have(key)) parts.push(`## ${figLabel}\n\n${m[0]}`);
        }
        const quizzes = sp.match(/<div class="quiz"[\s\S]*?<\/div>/g);
        if (quizzes) {
          const q = (sp.match(/^[^<#>\n][^\n]*\?\s*$/m) || [""])[0];
          parts.push(`## ${label}${nQuiz > 1 ? ` ${++qi}` : ""}\n\n${q ? q + "\n\n" : ""}${quizzes.join("\n\n")}`);
        }
      }
    }
    return { meta: { title: `${l.meta.title}${L.guided}`, summary: l.meta.summary || "", article: cur?.meta?.article }, parts };
  };
  const walks = Object.fromEntries(lessons.filter(isCore).map((l) => [l.slug, autoWalk(l)]));
  const walkFor = (l) => walks[l.slug];

  // Lessons in a module, grouped by "section" (order from site.config.json; no section = the first one).
  const sectionOf = (m, l) => l.meta.section || m.sections?.[0] || "";
  const groupLessons = (m, ls) => {
    if (!m.sections?.length) return [{ name: "", ls }];
    const names = [...m.sections, ...new Set(ls.map((l) => sectionOf(m, l)).filter((n) => !m.sections.includes(n)))];
    return names.map((name) => ({ name, ls: ls.filter((l) => sectionOf(m, l) === name) })).filter((g) => g.ls.length);
  };
  const lessonCount = (slug) => lessons.filter((l) => l.module === slug && isCore(l)).length;
  const preparation = (selected) => {
    const included = new Set(selected.filter(isCore).map((lesson) => lesson.slug));
    const seen = new Set();
    const needs = selected.flatMap((lesson) => csv(lesson.meta.needs)).filter((slug) => !included.has(slug) && !seen.has(slug) && seen.add(slug)).map(lessonBySlug).filter(Boolean);
    if (!needs.length) return "";
    const title = L.code === "es" ? "Antes de empezar: lecciones recomendadas" : "Before you start: recommended lessons";
    const note = L.code === "es" ? "Estas lecciones de otros cursos explican conceptos que necesitarás aquí. Puedes volver a ellas cuando las necesites." : "These lessons from other courses explain ideas used here. You can return to them whenever you need them.";
    return `<details class="module"><summary>${esc(title)}</summary><p>${esc(note)}</p><ul>${needs.map((lesson) => `<li><a href="${lesson.url}">${esc(lesson.meta.title)}</a></li>`).join("")}</ul></details>`;
  };

  // Warm-ups: two Check-yourself questions from earlier lessons (3 back and about 20 back), so ideas come up again
  // after a gap. Built from the existing questions; a lesson can override with "warmup: slug, slug" in its front matter.
  const coreAll = lessons.filter((l) => isCore(l) && !themesBySlug.has(l.module));
  const studyLessons = (course) => {
    const selected = coreAll.filter((lesson) => course.selectors.some((selector) =>
      lesson.module === selector.module
      && (selector.min === undefined || lesson.order >= selector.min)
      && (selector.max === undefined || lesson.order <= selector.max)
      && (!selector.include || selector.include.includes(lesson.slug))
      && (!selector.exclude || !selector.exclude.includes(lesson.slug))
    ));
    const priority = (lesson) => {
      const first = course.firstLessons?.indexOf(lesson.slug) ?? -1;
      if (first >= 0) return first - 1000;
      const last = course.lastLessons?.indexOf(lesson.slug) ?? -1;
      return last < 0 ? 0 : 1000 + last;
    };
    selected.sort((a, b) => priority(a) - priority(b));
    // Respect prerequisites inside a theme while retaining the original order where possible.
    const ordered = [];
    while (selected.length) {
      const index = selected.findIndex((lesson) => csv(lesson.meta.needs).every((need) => !selected.some((other) => other.slug === need)));
      if (index < 0) throw new Error(`Circular prerequisites in ${course.slug}: ${selected.map((lesson) => lesson.slug).join(', ')}`);
      ordered.push(selected.splice(index, 1)[0]);
    }
    return ordered;
  };
  fs.mkdirSync(path.join(out, L.prefix), { recursive: true });
  fs.writeFileSync(path.join(out, L.prefix, "course-paths.json"), JSON.stringify(Object.fromEntries(studyThemes.map((course) => [course.slug, {
    title: course.title,
    url: `${L.prefix}/course/topics-${course.slug}/`,
    lessons: studyLessons(course).map((lesson) => ({ slug: lesson.slug, title: lesson.meta.title, url: L.prefix + lesson.url })),
  }]))));
  const questionsOf = (l) => {
    const sec = l.body.split(/^##\s+/m).find((p) => L.checkHeadings.some((h) => p.startsWith(h))) || "";
    return [...sec.matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map((m) => ({ q: m[1].replace(/^\s*\d+\.\s*/, "").trim(), a: m[2].trim() }));
  };
  const warmupFor = (l, i) => {
    let picks = [];
    if (l.meta.warmup) picks = csv(l.meta.warmup).map((s) => coreAll.findIndex((x) => x.slug === s)).filter((k) => k >= 0 && k < i).map((k, n) => [k, (i + n) % 5]);
    else if (i >= 3) {
      picks = [[i - 3, i % 5]];
      const far = i - 20 >= 0 ? i - 20 : i - 8;
      if (far >= 0 && far !== i - 3) picks.push([far, (i + 2) % 5]);
    }
    const items = picks.map(([k, qi]) => { const src = coreAll[k]; const qs = questionsOf(src); const x = qs.length ? qs[qi % qs.length] : null; return x && { ...x, from: src }; }).filter(Boolean);
    if (!items.length) return "";
    return `<section class="warmup"><h2>${L.warmupTitle}</h2><p class="muted">${L.warmupNote}</p>${items.map((x) => `<details><summary>${enhanceInline(x.q)}</summary>${x.a}<p class="warm-from">${L.warmupFrom} <a href="${x.from.url}">${esc(x.from.meta.title)}</a></p></details>`).join("")}</section>`;
  };
  const enhanceInline = (s) => s.replace(/<\/?p>/g, "");
  const LC = LEARN[L.code];
  const learnBand = () => `<section class="learn-band" data-learn-band><img class="home-illustration-icon" src="/course-covers/icon-today.webp" alt="" width="56" height="56"><div><h2>${esc(LC.title)}</h2><p data-learn-band-state>${esc(LC.homeBand)}</p></div><a class="btn" href="/learn/">${esc(LC.start)} ${icon("arrow", "icon xs")}</a></section>`;

  // A content card: chip, title, summary, meta, arrow.
  const card = (l, { chip, chipIcon, meta } = {}) => `<li><a class="card" href="${l.url}">
  ${chip ? `<span class="chip">${chipIcon ? icon(chipIcon, "icon xs") : ""}${esc(chip)}</span>` : ""}
  <span class="card-title">${esc(l.meta.title)}</span>
  ${l.meta.summary ? `<span class="card-sum">${esc(l.meta.summary)}</span>` : ""}
  <span class="card-meta">${esc(meta || readTime(l.body))}<span class="go">${L.read} ${icon("arrow", "icon xs")}</span></span>
</a></li>`;

  const pageHead = (eyebrow, title, lead, extra = "") => `<header class="page-head">
${eyebrow ? `  <p class="eyebrow">${eyebrow}</p>` : ""}
  <h1>${title}</h1>
  ${lead ? `<p class="lead">${lead}</p>` : ""}${extra}
</header>`;

  // Hero illustration: the hypothetical drawdown example from Survive first (buy $100, sell $65, price later hits $150).
  const heroChart = `<figure class="hero-chart">
  <svg viewBox="0 0 440 270" role="img" aria-labelledby="hc-t hc-d">
    <title id="hc-t">${L.heroTitle}</title>
    <desc id="hc-d">${L.heroDesc}</desc>
    <defs><linearGradient id="hc-g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--loss)" stop-opacity=".18"/><stop offset="1" stop-color="var(--loss)" stop-opacity="0"/></linearGradient></defs>
    <g class="hc-grid"><line x1="20" x2="420" y1="62" y2="62"/><line x1="20" x2="420" y1="122" y2="122"/><line x1="20" x2="420" y1="182" y2="182"/><line x1="20" x2="420" y1="232" y2="232"/></g>
    <line class="hc-buy" x1="20" x2="420" y1="132" y2="132"/>
    <text class="hc-lab" x="418" y="150" text-anchor="end">${L.heroBought}</text>
    <path d="M30 132 L62 120 L92 140 L120 152 L146 178 L170 168 L196 204 L196 232 L30 232 Z" fill="url(#hc-g)"/>
    <path class="hc-line" d="M30 132 L62 120 L92 140 L120 152 L146 178 L170 168 L196 204"/>
    <path class="hc-after" d="M196 204 L224 186 L250 192 L280 160 L306 150 L334 116 L360 104 L386 80 L410 66"/>
    <circle class="hc-dot-loss" cx="196" cy="204" r="6"/>
    <circle class="hc-dot-gain" cx="410" cy="66" r="6"/>
    <g class="hc-tag loss"><rect x="126" y="214" width="140" height="44" rx="10"/><text x="140" y="233">${L.heroSold}</text><text class="big" x="140" y="251">−35%</text></g>
    <g class="hc-tag gain"><rect x="276" y="14" width="140" height="40" rx="10"/><text x="290" y="31">${L.heroLater}</text><text class="big" x="290" y="47">$150 ✓</text></g>
  </svg>
  <figcaption><span class="pill">${L.hypothetical}</span> ${L.heroCaption}</figcaption>
</figure>`;

  // Home
  {
    const h = read(oneFile("pages/home.md").file);
    const hf = oneFile("pages/home.md").fallback;
    const first = lessons[0];
    const latest = coreAll.slice(0, 3);
    const homeCourses = [
      ...studyThemes.map((course) => ({ ...course, url: `/course/topics-${course.slug}/`, count: studyLessons(course).length })),
      ...themes.map((course) => ({ ...course, url: themeUrl(course.slug), count: lessonCount(course.slug) })),
    ];
    const modsHtml = homeCourses.map((course) => `<li><a class="home-topic" href="${course.url}">
    <img src="/course-covers/${esc(course.image)}.webp" alt="" width="96" height="96" loading="lazy">
    <span class="home-topic-copy"><strong>${esc(course.title)}</strong><span>${esc(countLabel(course.count))}</span></span>
    ${icon("arrow", "icon xs")}
  </a></li>`).join("");
    const mnote = (L.code === "es" && cfg.es?.marketToday?.note) || cfg.marketToday?.note || "";
    const market = cfg.marketToday?.enabled
      ? `<section class="band market"><span class="band-icon">${icon("calendar")}</span><div><h2>${L.marketToday}</h2><p><a href="/market-today/">${L.readToday}</a></p></div></section>`
      : `<section class="band market"><span class="band-icon">${icon("calendar")}</span><div><h2>${L.marketToday} <span class="pill soft">${L.comingSoon}</span></h2><p>${esc(mnote)}</p></div></section>`;
    const promiseIcons = { text: "plain", scale: "numbers", shield: "risk" };
    const promises = L.promises.map(([ic, t, s]) => `<li><img class="home-illustration-icon" src="/course-covers/icon-${promiseIcons[ic]}.webp" alt="" width="56" height="56"><div><strong>${t}</strong><span>${s}</span></div></li>`).join("");
    page("/", "", `
<section class="hero">
  <div class="hero-text">
    <p class="eyebrow">${L.eyebrowHome}</p>
    <h1>${esc(h.meta.title)}</h1>
    <div class="lead">${h.html}</div>
    <p class="cta"><a class="btn" href="${first?.url || "/course/"}">${L.startFirst} ${icon("arrow", "icon xs")}</a><a class="btn ghost" href="/course/">${L.seeCourse}</a></p>
  </div>
  ${heroChart}
</section>
<section class="promises"><ul>${promises}</ul></section>
${learnBand()}
<section class="explain-home"><div><h2>${EXPLAINER[L.code].title}</h2><p>${EXPLAINER[L.code].intro}</p></div><a class="btn ghost" href="/explain/">${EXPLAINER[L.code].nav} ${icon("arrow", "icon xs")}</a></section>
<section class="block">
  <div class="block-head"><h2>${L.homeThemes}</h2><a href="/course/">${L.allCourses} ${icon("arrow", "icon xs")}</a></div>
  <ul class="home-topics">${modsHtml}</ul>
</section>
${latest.length ? `<section class="block"><div class="block-head"><h2>${L.startWith}</h2><a href="/course/">${L.seeAll} ${icon("arrow", "icon xs")}</a></div><ul class="cards${latest.length === 1 ? " solo" : ""}">${latest.map((l) => card(l, { chip: modOf(l.module)?.title, chipIcon: modIcon(l.module) })).join("")}</ul></section>` : ""}
<section class="block" data-briefings-home ${briefDataAttrs()}>
  <div class="block-head"><h2>${L.briefingsHome}</h2><a href="/briefings/">${L.briefingsAll} ${icon("arrow", "icon xs")}</a></div>
  <p class="brief-status" data-brief-status role="status">${L.briefingsLoading}</p>
  <ul class="cards" data-brief-list hidden></ul>
  ${briefCardTemplate()}
  <script type="application/json">${briefLabelsJson()}</script>
  <noscript><p class="muted">${L.briefNoscript}</p></noscript>
</section>
${market}`, { wide: true, description: h.meta.description });
  }

  page("/explain/", EXPLAINER[L.code].nav, explainerPage(L.code, esc), { wide: true, description: EXPLAINER[L.code].intro });

  // Course
  {
    const total = coreAll.length;
    const lessonList = (m, ls, topic = "", offset = 0) => {
      const item = (l) => `<li class="lesson-row"${isFreePath(l.url, access) ? "" : " data-gated"}${isCore(l) ? ` data-lesson-row data-course-lesson data-module="${esc(m.slug)}" data-lesson-slug="${esc(l.slug)}"` : ""}><a href="${l.url}${topic ? `?topic=${encodeURIComponent(topic)}` : ""}"><span class="l-num">${isCore(l) ? ls.filter(isCore).indexOf(l) + 1 + offset : (l.meta.kind === "quiz" ? "?" : "≡")}</span><span class="l-body"><span class="l-title">${esc(l.meta.title)}</span><span class="l-meta">${readTime(l.body)}${l.meta.optional === "true" ? ` · <span class="opt-note">${L.optional}</span>` : ""}${walkFor(l) ? ` · ${L.guidedVersion}` : ""}${isFreePath(l.url, access) ? "" : `<span class="lock-note">${icon("lock", "icon xs")}${L.freeAccount}</span>`}</span></span>${icon("arrow", "icon sm")}</a>${isCore(l) ? `<button class="lesson-check" type="button" data-lesson-done data-lesson-check data-lesson-slug="${esc(l.slug)}" aria-label="${esc(L.markDoneLabel(l.meta.title))}"><span class="check-icon">${icon("check", "icon xs")}</span><span class="check-label">${L.markDone}</span></button>` : ""}</li>`;
      return ls.length
        ? groupLessons(m, ls).map((g) => `${g.name ? `<h3 class="lesson-group">${esc(secLabel(m, g.name))}</h3>` : ""}<ol class="lesson-list">${g.ls.map(item).join("")}</ol>`).join("")
        : `<p class="soon-note">${L.lessonsSoon}</p>`;
    };
    const firstModule = coreAll[0]?.module;
    const moduleHtml = (m) => {
      const i = mods.indexOf(m);
      const ls = lessons.filter((l) => l.module === m.slug);
      const coreCount = ls.filter(isCore).length;
      return `<details class="module syllabus-module" id="${m.slug}" data-foundations-module${m.slug === firstModule ? " open" : ""}>
  <summary class="syllabus-summary">
    <span class="step-icon">${icon(modIcon(m.slug))}</span>
    <span class="syllabus-info">
      <span class="eyebrow">${L.moduleWord(i + 1)}</span>
      <strong>${esc(m.title)}</strong>
      <span class="module-progress" data-module-progress data-module="${esc(m.slug)}" data-total="${coreCount}"><span data-module-progress-label>${L.complete(0, coreCount)}</span><span class="progress-track" aria-hidden="true"><span data-module-progress-bar></span></span></span>
    </span>
    ${icon("chevron", "icon sm syllabus-chevron")}
  </summary>
  <div class="syllabus-lessons">
    <p class="module-sum">${esc(m.summary)}</p>
    ${lessonList(m, ls)}
  </div>
</details>`;
    };
    const sections = stages.length
      ? stages.map((st) => `<details class="syllabus-stage" data-foundations-stage${st.modules.includes(firstModule) ? " open" : ""}>
  <summary class="syllabus-summary">
    <span class="syllabus-info"><strong>${esc(st.title)}</strong><span class="syllabus-description">${esc(st.summary)}</span></span>
    ${icon("chevron", "icon sm syllabus-chevron")}
  </summary>
  <div class="syllabus-stage-modules">${st.modules.map(modOf).filter(Boolean).map(moduleHtml).join("")}</div>
</details>`).join("")
      : mods.map(moduleHtml).join("");

    const progress = (lessonTotal, { reset = false, catalogue = false, slugs = null } = {}) => `<div class="course-progress" data-course-progress data-total="${lessonTotal}"${slugs ? ` data-progress-slugs="${esc(slugs.join(" "))}"` : ""}>
  <div><strong data-course-progress-label>${L.lessonsComplete(0, lessonTotal)}</strong>${catalogue ? "" : `<span data-progress-where>${L.savedDevice}</span>`}</div>
  <span class="progress-track" aria-hidden="true"><span data-course-progress-bar></span></span>
  ${reset ? `<button type="button" class="text-button" data-reset-progress>${L.resetProgress}</button>` : ""}
</div>`;
    const firstLesson = coreAll[0]?.url || foundationsUrl;
    const foundationsLessons = JSON.stringify(coreAll.map((l) => ({
      slug: l.slug, module: l.module, title: l.meta.title, url: L.prefix + l.url,
    }))).replace(/</g, "\\u003c");
    const action = `<a class="btn" href="${firstLesson}" data-foundations-action><span data-foundations-action-label>${L.startCourse}</span>${icon("arrow", "icon xs")}</a>`;
    const lessonData = `<script type="application/json" data-foundations-lessons>${foundationsLessons}</script>`;
    const cards = catalogue.map(course => ({
      ...course,
      lessons: themesBySlug.has(course.slug)
        ? lessons.filter(l => l.module === course.slug && isCore(l))
        : studyLessons(course),
    }));
    const themesHtml = cards.map((course) => `<li class="course-option">
  <img class="course-cover" src="/course-covers/${esc(course.image)}.webp" alt="" width="768" height="432" loading="lazy">
  <h3>${esc(course.title)}</h3>
  <p>${esc(course.summary)}</p>
  <p class="course-option-meta">${esc([countLabel(course.lessons.length), course.exercise].filter(Boolean).join(" · "))}</p>
  ${progress(course.lessons.length, { catalogue: true, slugs: course.lessons.map((lesson) => lesson.slug) })}
  <a class="btn ghost" href="${course.url}" aria-label="${esc(L.viewCourseNamed(course.title))}">${L.viewCourse} ${icon("arrow", "icon xs")}</a>
</li>`).join("");
    page("/course/", L.nav.course, `${pageHead("", L.nav.course, L.courseCatalogueLead)}
<section class="course-option course-option-foundations" data-foundations-catalogue data-course-suggestions data-daily-suggestion>
    <p class="eyebrow">${L.courseStartHere}</p>
    <h2 data-suggestion-title>${L.suggestionLoading}</h2>
    <p data-suggestion-reason>${L.suggestionProgress}</p>
  <div class="course-option-actions">
    <a class="btn" href="/learn/" data-suggestion-lesson>${L.openToday} ${icon("arrow", "icon xs")}</a>
    <a class="text-button" href="${foundationsUrl}" data-foundations-url data-foundations-modules="${esc(mods.map((m) => m.slug).join(" "))}">${L.viewSyllabus}</a>
  </div>
  ${lessonData}
</section>
${themes.length ? `<section class="course-themes" aria-labelledby="course-themes">
  <h2 id="course-themes">${L.courseThemes}</h2>
  <ul class="course-options">${themesHtml}</ul>
</section>` : ""}
<p class="course-daily"><a href="/learn/">${L.dailyPractice} ${icon("arrow", "icon xs")}</a></p>`, { wide: true });

    page(foundationsUrl, L.courseTitle, `
<p class="crumb"><a href="/course/">${L.nav.course}</a></p>
${pageHead("", L.courseTitle, L.courseLead(mods.length))}
<div class="foundations-syllabus" data-foundations-syllabus>
  ${lessonData}
  ${progress(total, { reset: true })}
  <div class="course-option-actions">${action}</div>
  <div class="modules" id="syllabus">${sections}</div>
</div>`, { wide: true });

    for (const course of studyThemes) {
      const selected = studyLessons(course);
      const groups = [];
      for (const lesson of selected) {
        if (groups.at(-1)?.module !== lesson.module) groups.push({ module: lesson.module, lessons: [] });
        groups.at(-1).lessons.push(lesson);
      }
      let offset = 0;
      const sections = groups.map((group) => {
        const module = modOf(group.module);
        const section = `<section class="module"><h2>${esc(module.title)}</h2>${lessonList(module, group.lessons, course.slug, offset)}</section>`;
        offset += group.lessons.length;
        return section;
      }).join("");
      page(`/course/topics-${course.slug}/`, course.title, `
<p class="crumb"><a href="/course/">${L.nav.course}</a></p>
${pageHead("", esc(course.title), esc(course.summary))}
${preparation(selected)}
${progress(selected.length, { slugs: selected.map((lesson) => lesson.slug) })}
<div class="modules">${sections}</div>`, { wide: true, description: course.summary });
    }

    for (const course of themes) {
      const ls = lessons.filter((l) => l.module === course.slug);
      page(themeUrl(course.slug), course.title, `
<p class="crumb"><a href="/course/">${L.nav.course}</a></p>
${pageHead("", esc(course.title), esc(course.summary))}
${preparation(ls)}
${progress(lessonCount(course.slug))}
<div class="modules"><section class="module" aria-label="${esc(course.title)}">${lessonList(course, ls)}</section></div>`, { wide: true, description: course.summary });
    }

    for (const l of lessons) {
      const mi = mods.findIndex((m) => m.slug === l.module);
      const ml = lessons.filter((x) => x.module === l.module);
      const idx = ml.indexOf(l);
      const next = ml[idx + 1];
      const ci = coreAll.indexOf(l);
      const theme = themesBySlug.get(l.module);
      const needs = csv(l.meta.needs).map(lessonBySlug).filter(Boolean);
      const relatedThemes = [
        ...studyThemes.filter((course) => studyLessons(course).some((lesson) => lesson.slug === l.slug) || course.relatedLessons?.includes(l.slug)).map((course) => ({ ...course, url: `/course/topics-${course.slug}/` })),
        ...themes.filter((course) => course.relatedLessons?.includes(l.slug)).map((course) => ({ ...course, url: themeUrl(course.slug) })),
      ];
      const body = enhanceProse(l.html).replace(new RegExp(`(<h2[^>]*>(?:${L.checkHeadings.join("|")})</h2>)`), `$1<p class="attempt">${L.attempt}</p>`);
      const nm = next || theme ? null : mods[mi + 1];
      const nf = nm && lessons.find((x) => x.module === nm.slug);
      page(l.url, l.meta.title, `
<article class="prose" data-course-lesson-context="${esc(l.slug)}">
  <p class="crumb"><a href="/course/">${L.crumbCourse}</a> / <a data-course-context-back href="${moduleUrl(l.module)}">${esc(theme?.title || L.crumbModule(mi + 1, mods[mi]?.title || l.module))}</a></p>
  <h1>${esc(l.meta.title)}</h1>
  <p class="meta-row"><span class="chip">${icon(modIcon(l.module), "icon xs")}${isCore(l) ? L.lessonN(ml.filter(isCore).indexOf(l) + 1) : KIND_LABEL[l.meta.kind] || L.extra}${l.meta.section ? ` · ${esc(secLabel(mods[mi] || {}, l.meta.section))}` : ""}</span>${l.meta.optional === "true" ? `<span class="chip soft">${L.optional}</span>` : ""}<span>${readTime(l.body)}</span>${l.meta.date ? `<span>${esc(fmtDate(l.meta.date))}</span>` : ""}</p>
  ${l.meta.summary ? `<p class="lead">${esc(l.meta.summary)}</p>` : ""}
  ${notice(l)}
  ${needs.length ? `<p class="needs"><strong>${L.youllUse}:</strong> ${needs.map((n) => `<a href="${n.url}">${esc(n.meta.title)}</a>`).join(" · ")}</p>` : ""}
  ${relatedThemes.length > 1 || (theme && relatedThemes.length) ? `<p class="needs"><strong>${L.relatedCourses}</strong> ${relatedThemes.map((course) => `<a href="${course.url}">${esc(course.title)}</a>`).join(" · ")}</p>` : ""}
  ${l.meta.video ? `<a class="steps-banner" href="${esc(l.meta.video)}" rel="noopener">${icon("arrow")}<span><strong>${L.watch}</strong></span>${icon("arrow", "icon sm")}</a>` : ""}
  ${walkFor(l) ? `<a class="steps-banner" href="${stepsUrl(l)}">${icon("list")}<span><strong>${L.guidedBanner}</strong><span>${L.guidedScreens(walkFor(l).parts.length, !!steps[l.slug])}</span></span>${icon("arrow", "icon sm")}</a>` : ""}
  ${body}
  ${ci >= 0 ? warmupFor(l, ci) : ""}
  ${isCore(l) ? `<div class="completion-row"><button class="completion-toggle" type="button" data-lesson-done data-lesson-slug="${esc(l.slug)}"><span class="check-icon">${icon("check", "icon xs")}</span><span class="completion-label">${L.markLesson}</span></button><span class="completion-note" data-progress-where>${L.savedDevice}</span></div>` : ""}
  <nav class="pager" data-course-context-pager>${next
      ? `<a class="pager-card" href="${next.url}"><span class="eyebrow">${L.nextLesson}</span><span class="pager-title">${esc(next.meta.title)}</span>${icon("arrow")}</a>`
      : (nf
        ? `<a class="pager-card" href="${nf.url}"><span class="eyebrow">${esc(L.nextModule(nm.title))}</span><span class="pager-title">${esc(nf.meta.title)}</span>${icon("arrow")}</a>`
        : `<a class="pager-card" href="${theme ? themeUrl(theme.slug) : foundationsUrl}"><span class="eyebrow">${L.endCourse}</span><span class="pager-title">${L.backCourse}</span>${icon("arrow")}</a>`)}</nav>
</article>`, { description: l.meta.summary });
    }
  }

  // Daily session data (/learn-data.json per language) and the /learn/ page. Questions come from each lesson's
  // "Check yourself" (answer in your head, then self-rate) and the quick-check quizzes of its step file (auto-graded).
  // Real-world cases come from content/scenarios.json. Progress is kept in the browser; see docs/learning-sessions.md.
  {
    const P = L.prefix;
    const NUMBERS = /[$€£]\s?\d|\d\s?[$€£]/; // money amounts in a question = a practice example
    const keyOf = (l) => {
      const m = l.body.match(new RegExp(`\\*\\*${L.keyIdeaMarker}\\*\\*\\s*([^\\n]+)`));
      return m ? marked.parseInline(m[1].trim().replace(/^\p{Ll}/u, (c) => c.toUpperCase())) : "";
    };
    const mcOf = (l) => {
      const cur = steps[l.slug];
      if (!cur) return [];
      const out = [];
      for (const sp of cur.parts) {
        const html = marked.parse(sp);
        const quizzes = [...html.matchAll(/<div class="quiz" data-answer="([a-z])">([\s\S]*?)<\/div>/g)];
        if (quizzes.length !== 1) continue; // only screens with one clear question
        const q = (sp.match(/^[^<#>\n][^\n]*\?\s*$/m) || sp.match(/^#+\s+(.*\?)\s*$/m) || [])[1] || (sp.match(/^[^<#>\n][^\n]*\?\s*$/m) || [])[0];
        if (!q) continue;
        const [, ansKey, inner] = quizzes[0];
        const opts = [...inner.matchAll(/<button[^>]*data-opt="([a-z])"[^>]*>([\s\S]*?)<\/button>/g)];
        const why = (inner.match(/<p class="quiz-why"[^>]*>([\s\S]*?)<\/p>/) || [])[1] || "";
        const ans = opts.findIndex((o) => o[1] === ansKey);
        if (opts.length < 2 || ans < 0) continue;
        out.push({ q: marked.parseInline(q.trim().replace(/^\d+\.\s*/, "")), opts: opts.map((o) => o[2].trim()), ans, why: why.trim() });
      }
      return out;
    };
    const learnLessons = lessons.filter(isCore).map((l) => {
      const mod = modOf(l.module);
      const recall = questionsOf(l).map((x, n) => ({ id: `${l.slug}#c${n}`, type: "recall", q: enhanceInline(x.q), a: x.a, constructed: NUMBERS.test(x.q + x.a) }));
      const mc = mcOf(l).map((x, n) => ({ id: `${l.slug}#m${n}`, type: "mc", ...x, constructed: NUMBERS.test(x.q + x.opts.join(" ")) }));
      return {
        slug: l.slug, module: l.module, moduleTitle: mod?.title || l.module, title: l.meta.title, summary: l.meta.summary || "",
        url: P + l.url, guided: walkFor(l) ? P + stepsUrl(l) : "", mins: Math.max(1, Math.round(l.body.split(/\s+/).length / 200)),
        key: keyOf(l), cards: [...mc, ...recall],
      };
    });
    const scen = SCENARIOS.map((x) => {
      const t = x[L.code];
      if (!t || !t.title || !t.question || t.options?.length !== 3 || !(x.answer >= 0 && x.answer < 3) || !x.sources?.length) throw new Error(`Scenario incomplete (${L.code}): ${x.id}`);
      if (x.constructed && !t.constructedNote) throw new Error(`Scenario ${x.id} is partly constructed but has no constructedNote (${L.code})`);
      return {
        id: x.id, date: x.date, dateLabel: new Date(x.date + "T12:00:00Z").toLocaleDateString(L.locale, { day: "numeric", month: "long", year: "numeric" }),
        answer: x.answer, sources: x.sources, title: t.title, situation: t.situation, question: t.question, options: t.options, why: t.why, constructedNote: t.constructedNote || "",
        lessons: x.lessons.map((slug) => { const l = lessonBySlug(slug); if (!l) throw new Error(`Scenario ${x.id}: unknown lesson ${slug}`); return { slug, title: l.meta.title, url: P + l.url }; }),
      };
    });
    const learnCourses = [
      ...studyThemes.map((course) => ({ slug: course.slug, title: course.title, url: `${P}/course/topics-${course.slug}/`, context: true, lessonSlugs: studyLessons(course).map((lesson) => lesson.slug) })),
      ...themes.map((course) => ({ slug: course.slug, title: course.title, url: `${P}${themeUrl(course.slug)}`, lessonSlugs: lessons.filter((lesson) => lesson.module === course.slug && isCore(lesson)).map((lesson) => lesson.slug) })),
    ];
    const learnData = {
      lessons: learnLessons,
      courses: learnCourses,
      beginnerPath: coreAll.map((lesson) => lesson.slug),
      scenarios: scen,
    };
    fs.mkdirSync(path.join(out, P), { recursive: true });
    fs.writeFileSync(path.join(out, P, "learn-data.json"), JSON.stringify(learnData));
    const goalOpts = [1, 2, 3, 4, 5, 6, 7].map((n) => `<option value="${n}">${n}</option>`).join("");
    page("/learn/", LC.title, `${pageHead(LC.eyebrow, LC.title, LC.lead)}
<div class="learn" data-learn data-src="${P}/learn-data.json">
  <section class="learn-today" data-outline="${esc(LC.title)}" data-learn-today>
    <label class="learn-goal" for="learn-course">${esc(LC.chooseCourse)} <select id="learn-course" data-learn-course><option value="">${esc(LC.beginnerPath)}</option></select></label>
    <p class="fine">${esc(LC.courseHint)}</p>
    <p class="learn-status" data-learn-status role="status">${esc(LC.loading)}</p>
    <ul class="learn-plan" data-learn-plan hidden></ul>
    <p class="cta"><button type="button" class="btn" data-learn-start hidden>${esc(LC.start)} ${icon("arrow", "icon xs")}</button><button type="button" class="btn ghost" data-learn-again hidden>${esc(LC.again)}</button></p>
    <p class="fine">${esc(LC.skipHint)}</p>
  </section>
  <section class="learn-session" data-learn-session hidden aria-live="polite"></section>
  <div class="learn-grid" data-learn-hub>
    <section class="learn-box"><h2>${esc(LC.week)}</h2><div data-learn-week></div>
      <label class="learn-goal">${esc(LC.goal)} <select data-learn-goal>${goalOpts}</select></label><p class="fine">${esc(LC.goalNote)}</p></section>
    <section class="learn-box"><h2>${esc(LC.weak)}</h2><p class="fine">${esc(LC.weakNote)}</p><ul class="learn-weak" data-learn-weak></ul></section>
    <section class="learn-box wide"><h2>${esc(LC.topics)}</h2><p class="fine">${esc(LC.topicsNote)}</p><ul class="learn-topics" data-learn-topics></ul></section>
    <section class="learn-box wide" id="map"><h2>${esc(LC.map)}</h2><p class="fine">${esc(LC.mapNote)}</p><ul class="map-legend" data-learn-legend></ul><div class="learn-map" data-learn-map></div></section>
    <section class="learn-save wide" data-outline="${L.code === "es" ? "Mis datos" : "My data"}">${icon("info", "icon sm")}<div><p>${esc(OWNER_GATE ? LC.savedOwner : LC.saved)}</p>
      <p class="learn-save-tools"><button type="button" class="text-button" data-learn-export>${esc(LC.exportBtn)}</button><button type="button" class="text-button" data-learn-import>${esc(LC.importBtn)}</button><button type="button" class="text-button" data-learn-reset>${esc(LC.resetBtn)}</button><input type="file" accept="application/json,.json" data-learn-import-file hidden></p>
      <p class="fine" data-learn-save-msg role="status"></p></div></section>
  </div>
  <noscript><p class="notice">${esc(LC.noscript)}</p></noscript>
</div>`, { wide: true, description: LC.lead });
  }

  // Step-by-step pages: one short screen at a time (all screens show stacked without JavaScript).
  for (const l of lessons.filter(isCore)) {
    const s = walkFor(l);
    if (!s) continue;
    const n = s.parts.length;
    const screens = s.parts.map((p, i) => `<section class="wstep" data-step="${i + 1}"${i ? " hidden" : ""}>${enhanceProse(marked.parse(p))}</section>`).join("");
    const art = s.meta.article && articles.find((a) => a.slug === s.meta.article);
    const done = `<div class="walk-done" hidden><p class="eyebrow">${L.keepGoing}</p><ul class="walk-links">
    <li><button class="completion-toggle" type="button" data-lesson-done data-lesson-slug="${esc(l.slug)}"><span class="check-icon">${icon("check", "icon xs")}</span><span class="completion-label">${L.markLesson}</span></button></li>
    <li><a href="${l.url}">${icon("book", "icon sm")}<span>${L.readFull}</span></a></li>
    ${art ? `<li><a href="/articles/${s.meta.article}/">${icon("pen", "icon sm")}<span>${L.readArticle} ${esc(art.meta.title)}</span></a></li>` : ""}
    <li><a href="${moduleUrl(l.module)}">${icon("list", "icon sm")}<span>${L.backToCourse}</span></a></li></ul></div>`;
    page(stepsUrl(l), s.meta.title || l.meta.title, `
<div class="walk prose" data-walk data-course-lesson-context="${esc(l.slug)}">
  <div class="walk-top"><a class="crumb" href="${l.url}">${icon("back", "icon xs")} ${L.fullLesson}</a><span class="walk-count" aria-live="polite">${L.stepOf(1, n)}</span></div>
  <div class="walk-bar" aria-hidden="true"><span data-walk-bar style="width:${100 / n}%"></span></div>
  ${screens}
  ${done}
  <nav class="walk-nav"><button type="button" class="btn ghost" data-walk-back>${icon("back", "icon xs")} ${L.back}</button><button type="button" class="btn" data-walk-next>${L.next} ${icon("arrow", "icon xs")}</button></nav>
</div>`, { description: s.meta.summary || l.meta.summary });
  }

  // Articles
  page("/articles/", L.articles, `${pageHead(L.articles, L.articlesTitle, L.articlesLead)}${
    articles.length
      ? `<ul class="cards">${articles.map((a) => card(a, { chip: fmtDate(a.meta.date), chipIcon: "pen" })).join("")}</ul>`
      : `<div class="empty"><span class="band-icon">${icon("pen")}</span><h2>${L.articlesEmptyTitle}</h2><p>${L.articlesEmpty}</p><p><a class="btn" href="${lessons[0]?.url || "/course/"}">${L.startFirst} ${icon("arrow", "icon xs")}</a></p></div>`}`, { wide: true });
  for (const a of articles) {
    page(a.url, a.meta.title, `<article class="prose"><p class="crumb"><a href="/articles/">${L.articles}</a></p><h1>${esc(a.meta.title)}</h1><p class="meta-row"><span>${esc(fmtDate(a.meta.date))}</span><span>${readTime(a.body)}</span></p>${a.meta.summary ? `<p class="lead">${esc(a.meta.summary)}</p>` : ""}${notice(a)}${enhanceProse(a.html)}<nav class="pager"><a class="pager-card" href="/articles/"><span class="eyebrow">${L.keepReading}</span><span class="pager-title">${L.allArticles}</span>${icon("arrow")}</a></nav></article>`, { description: a.meta.summary });
  }

  page("/briefings/", L.nav.briefings, `
<div data-briefings ${briefDataAttrs()}>
  <div data-brief-index>
    ${pageHead(L.briefings, L.briefingsTitle, L.briefingsLead)}
    ${L.code === "es" ? `<p class="notice">${icon("info", "icon sm")}<span>${esc(L.briefEnglish)}</span></p>` : ""}
    <section class="brief-section brief-global" data-brief-global hidden>
      <header class="global-lead">
        <div class="global-meta"><h2 id="global-brief">${esc(L.briefGlobalTitle)}</h2><time data-global-date></time></div>
        <h3 data-global-headline></h3>
        <div data-global-coverage></div>
        <a class="global-read" data-global-link>${L.code === "es" ? "Leer el informe completo" : "Read full brief"} ${icon("arrow", "icon xs")}</a>
      </header>
      <div class="brief-body global-stories" data-today-global></div>
    </section>
    <details class="brief-section brief-fold" data-brief-daily data-group-markets="${esc(L.briefGroupMarkets)}" data-group-memecoins="${esc(L.briefGroupMemecoins)}" data-group-narratives="${esc(L.briefGroupNarratives)}" data-group-geopolitics="${esc(L.briefGroupGeopolitics)}" data-group-social="${esc(L.briefGroupSocial)}" data-group-ecosystem="${esc(L.briefGroupEcosystem)}" hidden>
      <summary><h2>${esc(L.briefDailyTitle)}</h2><span class="muted" data-today-date></span></summary>
      <div data-daily-groups></div>
    </details>
    <details class="brief-section brief-fold" data-brief-weekly data-group-markets="${esc(L.briefGroupMarkets)}" data-group-memecoins="${esc(L.briefGroupMemecoins)}" data-group-narratives="${esc(L.briefGroupNarratives)}" data-group-geopolitics="${esc(L.briefGroupGeopolitics)}" data-group-social="${esc(L.briefGroupSocial)}" data-group-ecosystem="${esc(L.briefGroupEcosystem)}" hidden>
      <summary><h2>${esc(L.briefWeeklyTitle)}</h2></summary>
      <div data-weekly-groups></div>
    </details>
    <h2 class="brief-archive-title">${esc(L.briefArchive)}</h2>
    <p class="muted brief-archive-lead">${esc(L.briefArchiveLead)}</p>
    <div class="brief-filters" data-brief-filters>
      <div class="brief-periods" data-brief-periods role="group" aria-label="${esc(L.briefPeriod)}">
        <button type="button" data-period="" aria-pressed="true">${esc(L.briefAll)}</button>
        <button type="button" data-period="daily">${esc(L.briefDaily)}</button>
        <button type="button" data-period="weekly">${esc(L.briefWeekly)}</button>
      </div>
      <label class="brief-field">${esc(L.briefDesk)}
        <select data-agent><option value="">${esc(L.briefAllDesks)}</option></select>
      </label>
      <label class="brief-field">${esc(L.briefTopic)}
        <select data-category><option value="">${esc(L.briefAllTopics)}</option></select>
      </label>
      <button type="button" class="text-button" data-brief-clear hidden>${esc(L.briefingsClear)}</button>
    </div>
    <p class="brief-status" data-brief-status role="status">${esc(L.briefingsLoading)}</p>
    <p class="muted brief-cap" data-brief-cap hidden>${esc(L.briefCap)}</p>
    <div class="brief-archive" data-brief-list hidden></div>
    <p class="brief-none" data-brief-none hidden>${esc(L.briefingsNone)}</p>
    <div class="empty" data-brief-empty hidden><span class="band-icon">${icon("calendar")}</span><h2>${esc(L.briefingsEmptyTitle)}</h2><p>${esc(L.briefingsEmpty)}</p></div>
    ${briefCardTemplate()}
    ${briefPagerTemplate()}
  </div>
  <div data-brief-reader hidden></div>
  <script type="application/json">${briefLabelsJson()}</script>
</div>
<noscript><p class="notice">${icon("info", "icon sm")}<span>${esc(L.briefNoscript)}</span></p></noscript>`, { wide: true, description: L.briefingsLead });

  // Glossary: each "## Term" section becomes a card, grouped by first letter.
  {
    const gf = oneFile("glossary.md");
    const g = read(gf.file);
    const firstLetter = (t) => t.replace(/<[^>]+>/g, "").normalize("NFD").replace(/[̀-ͯ]/g, "")[0].toUpperCase();
    const terms = g.html.split(/<h2[^>]*>/).slice(1).map((chunk) => {
      const [term, def] = chunk.split("</h2>");
      return { term: term.trim(), def: def.trim(), id: idOf(term) };
    }).sort((a, b) => a.term.localeCompare(b.term, L.code));
    const letters = [...new Set(terms.map((t) => firstLetter(t.term)))];
    const seen = new Set();
    const G = CONCEPT_COPY[L.code];
    const cards = terms.map((t) => {
      const termText = t.term.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
      const concept = concepts.find(c => c.terms[L.code] === termText);
      if (!concept) throw new Error(`Glossary term needs a canonical concept: ${t.term}`);
      const linkedLessons = concept.lessons.map(slug => {
        const lesson = lessonBySlug(slug);
        if (!lesson) throw new Error(`Missing concept lesson: ${slug}`);
        return lesson;
      });
      const Lt = firstLetter(t.term);
      const first = !seen.has(Lt) && seen.add(Lt);
      const coverage = linkedLessons.length ? `<p class="g-coverage">${concept.courseCoverage === 'covered' ? G.course : G.related}: ${linkedLessons.map(l => `<a href="${l.url}">${esc(l.meta.title)}</a>`).join(' · ')}</p>` : `<p class="g-coverage">${G.noLesson}</p>`;
      return `<div class="g-card" id="${t.id}" data-initial="${Lt}" data-concept-id="${concept.id}" data-search="${esc([t.term, concept.terms.en, concept.terms.es, ...concept.aliases].join(' '))}"${first ? ` data-letter="${Lt}"` : ""}>${first ? `<span class="g-anchor" id="letter-${Lt}"></span>` : ""}<span class="g-anchor" id="concept-${concept.id}"></span><dt><span class="g-l">${Lt}</span>${t.term}</dt><dd>${t.def}${coverage}
      <label class="g-understanding" for="understanding-${concept.id}"><span>${G.understanding}</span><select id="understanding-${concept.id}" aria-label="${esc(G.understanding + ': ' + termText)}" data-concept-state disabled><option value="unmarked">${G.unmarked}</option><option value="review">${G.review}</option><option value="understood">${G.understood}</option></select></label>
      </dd></div>`;
    }).join("");
    page("/glossary/", L.glossary, `${pageHead(L.glossary, esc(g.meta.title), G.lead)}${notice(gf)}<section data-concept-glossary aria-label="${esc(L.glossary)}">
<div class="g-tools">
  <label class="search">${icon("search", "icon sm")}<span class="sr">${L.searchGloss}</span><input type="search" placeholder="${esc(L.searchPh(terms.length))}" data-glossary-search autocomplete="off"></label>
  <label class="g-filter">${G.filter}<select data-concept-filter><option value="all">${G.all}</option><option value="review">${G.review}</option><option value="understood">${G.understood}</option><option value="unmarked">${G.unmarked}</option></select></label>
  <nav class="az" aria-label="${esc(L.jump)}">${letters.map((x) => `<a href="#letter-${x}">${x}</a>`).join("")}</nav>
</div>
<p data-concept-summary aria-live="polite"></p><div class="g-save"><p class="muted" data-concept-save role="status">${G.loading}</p><button class="text-button" type="button" data-concept-retry hidden>${G.retry}</button><button class="text-button" type="button" data-concept-export>${G.export}</button></div>
<noscript><p>${L.code === 'es' ? 'Las definiciones se pueden leer sin JavaScript; actívalo para guardar tus marcas.' : 'Definitions work without JavaScript; enable it to save your understanding marks.'}</p></noscript>
<dl class="g-cards">${cards}</dl><p class="muted g-none" hidden>${G.noMatch}</p></section>`, { wide: true });
  }

  // About: each "## Heading" section becomes a card; the "won't" list gets crosses instead of ticks.
  {
    const af = oneFile("pages/about.md");
    const a = read(af.file);
    const [intro, ...parts] = a.html.split(/<h2[^>]*>/);
    const blocks = parts.map((chunk) => {
      const [h, body] = chunk.split("</h2>");
      const plain = h.replace(/&#39;|’/g, "'");
      const kind = /won't|no hará|no vamos/i.test(plain) ? "neg" : /advice|asesoramiento|consejo/i.test(plain) ? "warn" : "";
      const ic = kind === "neg" ? "x" : /find|encontrar|encontrarás/i.test(plain) ? "check" : /source|example|fuentes|ejemplos/i.test(plain) ? "scale" : "info";
      return `<section class="about-card ${kind}"><span class="band-icon">${icon(ic)}</span><h2>${h}</h2>${body}</section>`;
    }).join("");
    page("/about/", L.about, `${pageHead(L.about, L.aboutTitle, "")}${notice(af)}<div class="about-intro lead">${intro}</div><div class="about-grid">${blocks}</div>`, { wide: true });
  }

  // Account: one page for sign-up, sign-in, progress, data download and deletion. The script in site.js fills it in.
  const A = L.acct;
  page("/account/", L.account, `${pageHead(L.account, L.accountTitle, "")}
<div class="account" data-account>
  <section class="acct-card" data-acct="loading"><p class="muted">${A.loading}</p></section>
  <section class="acct-card" data-acct="off" hidden><h2>${A.offTitle}</h2><p>${A.off}</p><p><a class="btn" href="/course/">${A.goCourse} ${icon("arrow", "icon xs")}</a></p></section>
  <section class="acct-card" data-acct="out" hidden>
    <h2>${A.outTitle}</h2>
    <p class="muted" data-acct-why>${A.why(access.freeModules.map((m) => esc(modOf(m)?.title || m)).join(", "))}</p>
    <form data-acct-start novalidate>
      <label class="field"><span>${A.email}</span><input type="email" name="email" autocomplete="email" required placeholder="you@example.com"></label>
      <label class="check"><input type="checkbox" name="updates"> <span>${A.updates}</span></label>
      <p class="fine">${A.fine} <a href="/privacy/">${A.privacyNotice}</a>.</p>
      <button class="btn" type="submit">${A.send} ${icon("arrow", "icon xs")}</button>
      <p class="form-msg" data-acct-msg role="status"></p>
    </form>
  </section>
  <section class="acct-card" data-acct="code" hidden>
    <h2>${A.checkTitle}</h2>
    <p class="muted">${A.sent} <strong data-acct-email></strong>. ${A.valid}</p>
    <form data-acct-verify novalidate>
      <label class="field"><span>${A.code}</span><input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required placeholder="123456"></label>
      <button class="btn" type="submit">${A.signInBtn} ${icon("arrow", "icon xs")}</button>
      <button class="text-button" type="button" data-acct-back>${A.other}</button>
      <p class="form-msg" data-acct-msg role="status"></p>
    </form>
  </section>
  <section class="acct-card" data-acct="in" hidden>
    <h2>${A.inTitle}</h2>
    <p class="muted">${A.as} <strong data-acct-email></strong></p>
    <div class="course-progress"><div><strong data-acct-progress>${A.lessonsDone}</strong><span data-acct-quiz></span></div></div>
    <p><a class="btn" href="/course/" data-acct-continue>${A.cont} ${icon("arrow", "icon xs")}</a></p>
    <label class="check"><input type="checkbox" data-acct-updates> <span>${A.updatesIn}</span></label>
    <h3>${A.yourData}</h3>
    <ul class="acct-actions">
      <li><a class="btn ghost" href="/api/account/" download>${A.download}</a></li>
      <li><button class="btn ghost" type="button" data-acct-logout>${A.signOut}</button></li>
      <li><button class="btn ghost danger" type="button" data-acct-delete>${A.del}</button></li>
    </ul>
    <p class="fine">${A.delNote} <a href="/privacy/">${A.privacyNotice}</a>.</p>
    <p class="form-msg" data-acct-msg role="status"></p>
  </section>
</div>`);

  // Privacy notice
  {
    const pf = oneFile("pages/privacy.md");
    const pv = read(pf.file);
    const who = cfg.privacy?.controller && cfg.privacy?.contactEmail
      ? L.privacyWho(esc(cfg.privacy.controller), esc(cfg.privacy.contactEmail))
      : L.privacyNoContact;
    pv.html = pv.html.replace(/<p>\{\{controller\}\}<\/p>/, `<p>${who}</p>`);
    page("/privacy/", L.privacy, `<article class="prose"><h1>${esc(pv.meta.title)}</h1>${pv.meta.date ? `<p class="meta-row"><span>${L.privacyUpdated} ${esc(fmtDate(pv.meta.date))}</span></p>` : ""}${notice(pf)}${enhanceProse(pv.html)}</article>`, { description: L.privacyDesc });
  }
  return { lessons: lessons.length, articles: articles.length, fallbacks: lessons.filter((l) => l.fallback).length };
}

const stats = {};
for (const lang of ["en", "es"]) stats[lang] = buildSite(lang);
L = STR.en;

// 404 + assets
renderPage("/404-tmp/", "Page not found", `<div class="empty"><span class="band-icon">${icon("search")}</span><h1>Page not found</h1><p>That page doesn't exist, or it moved.</p><p><a class="btn" href="/">Go to the home page</a></p></div>`);
fs.renameSync(path.join(out, "404-tmp/index.html"), path.join(out, "404.html"));
fs.rmSync(path.join(out, "404-tmp"), { recursive: true });
// Owner sign-in page: standalone (no menu, so it links to nothing private), English + Spanish together.
if (OWNER_GATE) {
  fs.mkdirSync(path.join(out, "login"), { recursive: true });
  fs.writeFileSync(path.join(out, "login", "index.html"), `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<script>${themeBoot}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Entrar · ${esc(cfg.name)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/style.css">
<link rel="stylesheet" href="/vendara-header.css">
<link rel="icon" href="/vendara-icon.png" type="image/png">
</head>
<body>
<main id="main" class="wrap">
  <section class="acct-card owner-login">
    <p class="brand">${logo}<span>${esc(cfg.name)}</span></p>
    <h1>Entrar <span class="muted">/ Sign in</span></h1>
    <p class="muted">Vendara es privada. Escribe tu contraseña. <span lang="en">Vendara is private. Type your password.</span></p>
    <form method="post" action="/api/auth/owner">
      <input type="hidden" name="next" value="/">
      <label class="field"><span>Contraseña / Password</span><input type="password" name="password" autocomplete="current-password" required autofocus></label>
      <button class="btn" type="submit">Entrar ${icon("arrow", "icon xs")}</button>
      <p class="form-msg" role="status" data-msg></p>
    </form>
  </section>
</main>
<script>(function(){var q=new URLSearchParams(location.search),n=q.get("next");if(n&&n.charAt(0)==="/"&&n.charAt(1)!=="/")document.querySelector("[name=next]").value=n;var m=document.querySelector("[data-msg]");if(q.get("wrong"))m.textContent="Contraseña incorrecta. / Wrong password.";if(q.get("out"))m.textContent="Has cerrado sesión. / Signed out.";})()</script>
<script src="/theme.js" defer></script>
</body>
</html>`);
}
fs.writeFileSync(path.join(out, "robots.txt"), OWNER_GATE ? "User-agent: *\nDisallow: /\n" : "User-agent: *\nAllow: /\n");
for (const f of ["course-labs.css", "course-labs.js", "course-lab-model.js", "style.css", "vendara-header.css", "site.js", "theme.js", "vendara-logo.png", "vendara-logo-dark.png", "vendara-icon.png", "explainer.js", "explainer-copy.js", "explainer.css", "concept-progress.js", "concept-state.js", "concept-copy.js", "briefings.js", "briefing-model.js", "learn.js", "learn-model.js", "learn-copy.js", "course-suggestions.js", "practice.js", "practice-model.js", "owner-sync.js", "progress-merge.js", "migrate-progress.js", "lesson-renames.js", "visuals.css", "visuals.js"]) fs.copyFileSync(path.join(root, "src", f), path.join(out, f));
// Lesson images (compressed webp/svg, credited in the lesson): src/visuals/ -> /visuals/
fs.cpSync(path.join(root, "src", "visuals"), path.join(out, "visuals"), { recursive: true });
fs.cpSync(path.join(root, "src", "course-covers"), path.join(out, "course-covers"), { recursive: true });
console.log(`Built EN ${stats.en.lessons} lesson(s) and ES ${stats.es.lessons} lesson(s) (${stats.es.fallbacks} not translated yet, shown in English) into dist/. Accounts ${ACCOUNTS ? "ON" : "off (env vars not set)"}. Owner gate ${OWNER_GATE ? "ON (whole site private)" : "off"}.`);
