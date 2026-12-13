// Shared briefing rules for the public page and the read-only API.
// Rows are public research notes. Keep this file free of secrets and of any write path.

export const LIST_LIMIT = 120;

// UUID text, including the version and variant nibbles, so a path segment cannot smuggle another query.
export const BRIEFING_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function briefingId(value) {
  const id = String(value || "").trim().toLowerCase();
  return BRIEFING_ID.test(id) ? id : "";
}

export function sortBriefings(rows) {
  return [...rows].sort((a, b) => {
    const byDate = String(b.brief_date ?? b.briefDate ?? "").localeCompare(String(a.brief_date ?? a.briefDate ?? ""));
    if (byDate) return byDate;
    return String(b.updated_at ?? b.updatedAt ?? "").localeCompare(String(a.updated_at ?? a.updatedAt ?? ""));
  });
}

// Filters compare the public card shape: period, agentName, category.
export function filterBriefings(items, { period = "", agent = "", category = "" } = {}) {
  const wantedPeriod = String(period || "");
  const wantedAgent = String(agent || "");
  const wantedCategory = String(category || "");
  return items.filter((item) => {
    if (wantedPeriod && item.period !== wantedPeriod) return false;
    if (wantedAgent && item.agentName !== wantedAgent) return false;
    if (wantedCategory && item.category !== wantedCategory) return false;
    return true;
  });
}

// "Today" block: the newest daily note per scout from the latest brief day, plus the latest weekly
// note per scout from the last 7 days, grouped by topic. Works on the public card shape.
export const TODAY_GROUPS = ["markets", "memecoins", "geopolitics", "social", "narratives", "ecosystem"];

export function groupOfCategory(category) {
  const c = String(category || "").toLowerCase();
  if (c === "memecoins") return "memecoins";
  if (c === "geopolitics") return "geopolitics";
  if (c === "social") return "social";
  if (c === "ecosystem") return "ecosystem";
  if (c === "ta" || c === "crypto") return "markets";
  return "narratives";
}

export const GLOBAL_AGENT = "Global Brief";

// The newest daily row the Grok bot posted as the cross-scout summary, or null.
export function globalBrief(items) {
  return sortBriefings(items.filter((item) => item.agentName === GLOBAL_AGENT && item.period === "daily"))[0] || null;
}

export function todayByScout(items, windowDays = 7) {
  const list = sortBriefings(items.filter((item) => item.agentName && item.agentName !== GLOBAL_AGENT));
  const daily = list.filter((item) => item.period === "daily");
  const day = daily[0]?.briefDate || "";
  const cutoff = day ? new Date(`${day}T12:00:00Z`).getTime() - windowDays * 86_400_000 : 0;
  const picked = new Map();
  for (const item of daily) {
    if (item.briefDate === day && !picked.has(item.agentName)) picked.set(item.agentName, item);
  }
  for (const item of list) {
    if (item.period !== "weekly" || picked.has(item.agentName)) continue;
    if (!item.briefDate || new Date(`${item.briefDate}T12:00:00Z`).getTime() < cutoff) continue;
    picked.set(item.agentName, item);
  }
  const groups = new Map(TODAY_GROUPS.map((g) => [g, []]));
  for (const item of picked.values()) groups.get(groupOfCategory(item.category)).push(item);
  return { day, groups: TODAY_GROUPS.map((g) => ({ group: g, items: groups.get(g) })).filter((g) => g.items.length) };
}

// Archive: one block per desk (agent), newest note first, daily desks before weekly ones.
export function archiveByDesk(items) {
  const desks = new Map();
  for (const item of sortBriefings(items)) {
    if (!item.agentName) continue;
    if (!desks.has(item.agentName)) desks.set(item.agentName, { agent: item.agentName, period: item.period, group: groupOfCategory(item.category), items: [] });
    desks.get(item.agentName).items.push(item);
  }
  const rank = (d) => (d.agent === GLOBAL_AGENT ? -1 : d.period === "daily" ? 0 : 1);
  return [...desks.values()].sort((a, b) => rank(a) - rank(b) || TODAY_GROUPS.indexOf(a.group) - TODAY_GROUPS.indexOf(b.group) || a.agent.localeCompare(b.agent));
}

// Strip only redundant front matter. A different date or a subtitle is content.
export function isEditionHeading(text, day) {
  const match = /^(?:global brief|resumen global)\s*[:—–-]?\s*(.*)$/i.exec(text.trim());
  if (!match) return false;
  if (!match[1]) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day || "")) return false;
  const date = new Date(day + "T12:00:00Z");
  if (!Number.isFinite(date.getTime())) return false;
  const normal = value => value.toLowerCase().replace(/[,\s]+/g, " ").trim();
  const dates = [day];
  for (const locale of ["en-GB", "en-US", "es-ES"]) {
    for (const dateStyle of ["full", "long", "medium"]) {
      dates.push(date.toLocaleDateString(locale, { dateStyle, timeZone: "UTC" }));
    }
  }
  return dates.some(value => normal(value) === normal(match[1]));
}

export function sameHeadline(text, title) {
  const clean = value => String(value || "").trim().replace(/\s+/g, " ").replace(/[.。]$/, "").toLowerCase();
  return !!title && clean(text) === clean(title);
}
