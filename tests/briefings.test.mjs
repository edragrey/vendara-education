import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { filterBriefings, sortBriefings, todayByScout, globalBrief, archiveByDesk, groupOfCategory, TODAY_GROUPS, LIST_LIMIT } from "../src/briefing-model.js";
import { excerpt, publicDetail, publicListItem, readingMinutes, renderMarkdown, safeUrl } from "../lib/briefings.js";
import { createBriefingsHandler, readSupabaseConfig } from "../api/briefings.js";

const newer = "22222222-2222-4222-8222-222222222222";
const later = "33333333-3333-4333-8333-333333333333";
const older = "11111111-1111-4111-8111-111111111111";

const rows = [
  { id: older, brief_date: "2026-12-01", updated_at: "2026-12-01T10:00:00Z", agent_name: "TA Desk", category: "ta", period: "daily", title: "Older note", tags: ["BTC"], markdown_body: "Hello **world** from the desk." },
  { id: newer, brief_date: "2026-12-03", updated_at: "2026-12-03T08:00:00Z", agent_name: "Crypto Scout", category: "crypto", period: "daily", title: "Newer note", tags: ["us china"], markdown_body: "# PUBLIC-SAFE MARKET SECTION\n\nBitcoin fell.\n\n<script>alert(1)</script>\n\n[click](javascript:alert(1))\n\n<img src=x onerror=alert(1)>" },
  { id: later, brief_date: "2026-12-03", updated_at: "2026-12-03T12:00:00Z", agent_name: "TA Desk", category: "ta", period: "weekly", title: "Same day, updated later", tags: [], markdown_body: "Weekly note.\n\n| Asset | Move |\n| --- | --- |\n| BTC | -9% |\n\n# Kept heading\n\nSee [FRED](https://fred.stlouisfed.org/)." },
  { id: "not-a-uuid", brief_date: "2026-12-04", updated_at: "2026-12-04T00:00:00Z", agent_name: "Drop me", category: "x", period: "daily", title: "Invalid", tags: [], markdown_body: "nope" },
];

function mockClient(source, { error = null, count } = {}) {
  const calls = [];
  const client = {
    calls,
    from(table) {
      calls.push(["from", table]);
      const state = { columns: "", filters: [], limit: null };
      const api = {
        select(columns) { state.columns = columns; calls.push(["select", columns]); return api; },
        eq(column, value) { state.filters.push([column, value]); calls.push(["eq", column]); return api; },
        order(column, options) { calls.push(["order", column, options?.ascending]); return api; },
        limit(n) { state.limit = n; calls.push(["limit", n]); return api; },
        maybeSingle() { calls.push(["maybeSingle"]); return finish(true); },
        then(resolve, reject) { return finish(false).then(resolve, reject); },
      };
      function finish(single) {
        if (error) return Promise.resolve({ data: null, error, count: null });
        let data = source.filter((row) => state.filters.every(([column, value]) => row[column] === value));
        const total = count ?? data.length;
        if (state.limit != null) data = data.slice(0, state.limit);
        return Promise.resolve({ data: single ? (data[0] ?? null) : data, error: null, count: total });
      }
      return api;
    },
  };
  return client;
}

test("sorts by brief date, then by update time", () => {
  const sorted = sortBriefings(rows).map((row) => row.id);
  assert.deepEqual(sorted, ["not-a-uuid", later, newer, older]);
});

test("filters by period, desk and topic together", () => {
  const items = rows.map(publicListItem).filter(Boolean);
  assert.deepEqual(filterBriefings(items, { period: "daily", agent: "TA Desk" }).map((item) => item.id), [older]);
  assert.equal(filterBriefings(items, { category: "crypto" })[0].agentName, "Crypto Scout");
  assert.equal(filterBriefings(items, {}).length, 3);
});

test("renders safe markdown and a short excerpt", () => {
  const html = renderMarkdown(rows[1].markdown_body + "\n\n# Title\n\n![alt](https://example.com/a.png)");
  assert.match(html, /Bitcoin fell/);
  assert.doesNotMatch(html, /PUBLIC-SAFE|<\s*script|javascript:|<\s*img|onerror/i);
  assert.doesNotMatch(html, /<h1\b/i);
  const weekly = renderMarkdown(rows[2].markdown_body);
  assert.match(weekly, /<h2>Kept heading<\/h2>/);
  assert.match(renderMarkdown("## Section\n\nText"), /<h2>Section<\/h2>/);
  assert.match(renderMarkdown("# PUBLIC-SAFE MARKET SECTION\n\n## Next\n\nText"), /<h2>Next<\/h2>/);
  assert.match(weekly, /<div class="table-wrap"><table>/);
  assert.match(weekly, /href="https:\/\/fred\.stlouisfed\.org\/"/);
  assert.equal(safeUrl("javascript:alert(1)"), "");
  assert.equal(safeUrl("https://user:pass@example.com"), "");
  assert.equal(excerpt("# PUBLIC-SAFE MARKET SECTION\n\nHello **world**"), "Hello world");
  assert.equal(readingMinutes("word ".repeat(400)), 2);
  assert.equal(publicListItem(rows[1]).tags[0], "us-china");
  assert.equal("markdown_body" in publicListItem(rows[0]), false);
  assert.equal("html" in publicListItem(rows[0]), false);
});

test("lists newest public cards and reads one briefing", async () => {
  const client = mockClient(rows);
  const handler = createBriefingsHandler({ client });
  const list = await handler(new Request("https://example.test/api/briefings"));
  assert.equal(list.status, 200);
  assert.match(list.headers.get("cache-control"), /public/);
  const body = await list.json();
  assert.deepEqual(body.briefings.map((item) => item.id), [later, newer, older]);
  assert.equal(body.truncated, false);
  assert.equal(body.briefings[0].title, "Same day, updated later");
  assert.equal("html" in body.briefings[0], false);
  const detail = await handler(new Request(`https://example.test/api/briefings?id=${newer}`));
  const one = await detail.json();
  assert.match(one.briefing.html, /Bitcoin fell/);
  assert.equal("markdown_body" in one.briefing, false);
  assert.deepEqual(client.calls.filter((call) => call[0] === "from").map((call) => call[1]), ["agent_briefings", "agent_briefings"]);
  assert.equal(client.calls.some((call) => call[0] === "order" && call[1] === "brief_date" && call[2] === false), true);
  assert.equal(client.calls.some((call) => call[0] === "order" && call[1] === "updated_at" && call[2] === false), true);
  assert.equal(client.calls.some((call) => call[0] === "limit" && call[1] === LIST_LIMIT), true);
  assert.equal(client.calls.some((call) => call[0] === "select" && call[1].includes("*")), false);
  assert.equal(client.calls.some((call) => call[0] === "maybeSingle"), true);
});

test("hides missing rows, bad ids, write failures and database details", async () => {
  const client = mockClient(rows);
  const handler = createBriefingsHandler({ client });
  assert.equal((await handler(new Request("https://example.test/api/briefings?id=not-a-uuid"))).status, 404);
  assert.equal((await handler(new Request("https://example.test/api/briefings?id=99999999-9999-4999-8999-999999999999"))).status, 404);
  assert.equal((await handler(new Request("https://example.test/api/briefings", { method: "POST" }))).status, 405);
  const down = createBriefingsHandler({ client: mockClient([], { error: { message: "secret schema detail", code: "42501" } }) });
  const failed = await down(new Request("https://example.test/api/briefings"));
  assert.equal(failed.status, 503);
  assert.doesNotMatch(await failed.text(), /secret schema/);
  const off = createBriefingsHandler({ env: {} });
  assert.equal((await off(new Request("https://example.test/api/briefings"))).status, 503);
});

test("accepts only the hosted Supabase URL and a publishable key", () => {
  assert.equal(readSupabaseConfig({}), null);
  assert.equal(readSupabaseConfig({ SUPABASE_URL: "http://abc.supabase.co", SUPABASE_PUBLISHABLE_KEY: "k" }), null);
  assert.equal(readSupabaseConfig({ SUPABASE_URL: "https://evil.example", SUPABASE_PUBLISHABLE_KEY: "k" }), null);
  assert.equal(readSupabaseConfig({ SUPABASE_URL: "https://abc.supabase.co.evil.test", SUPABASE_ANON_KEY: "k" }), null);
  assert.deepEqual(readSupabaseConfig({ SUPABASE_URL: "https://abc.supabase.co/extra", SUPABASE_PUBLISHABLE_KEY: "publishable" }), { url: "https://abc.supabase.co", key: "publishable" });
});

test("the route stays select-only and the pages link to it", () => {
  const api = fs.readFileSync(new URL("../api/briefings.js", import.meta.url), "utf8");
  assert.doesNotMatch(api, /\.(insert|update|delete|upsert|rpc)\s*\(/);
  assert.doesNotMatch(api, /service_role|SERVICE_ROLE/);
  const build = fs.readFileSync(new URL("../build.mjs", import.meta.url), "utf8");
  assert.match(build, /\/briefings\//);
  const i18n = fs.readFileSync(new URL("../src/i18n.mjs", import.meta.url), "utf8");
  assert.match(i18n, /briefingsTitle: "Market briefings"/);
  assert.match(i18n, /briefingsTitle: "Informes de mercado"/);
  const vercel = fs.readFileSync(new URL("../vercel.json", import.meta.url), "utf8");
  assert.match(vercel, /\/briefings\/:id/);
});

test("todayByScout takes the newest day, one note per scout, grouped by topic", () => {
  const items = [
    { id: "a", briefDate: "2026-12-09", updatedAt: "2", agentName: "TA Desk", category: "ta", period: "daily" },
    { id: "b", briefDate: "2026-12-09", updatedAt: "1", agentName: "TA Desk", category: "ta", period: "daily" },
    { id: "c", briefDate: "2026-12-09", updatedAt: "1", agentName: "Memecoin Report", category: "memecoins", period: "daily" },
    { id: "d", briefDate: "2026-12-08", updatedAt: "1", agentName: "Crypto Scout", category: "crypto", period: "daily" },
    { id: "e", briefDate: "2026-12-07", updatedAt: "1", agentName: "Solana Watch", category: "ecosystem", period: "weekly" },
    { id: "f", briefDate: "2026-11-20", updatedAt: "1", agentName: "Base Watch", category: "ecosystem", period: "weekly" },
  ];
  const { day, groups } = todayByScout(items);
  assert.equal(day, "2026-12-09");
  const ids = Object.fromEntries(groups.map((g) => [g.group, g.items.map((i) => i.id)]));
  assert.deepEqual(ids, { markets: ["a"], memecoins: ["c"], ecosystem: ["e"] });
});

test("the Global Brief row is shown on its own, not as a scout card", () => {
  const items = [
    { id: "g", briefDate: "2026-12-09", updatedAt: "3", agentName: "Global Brief", category: "global", period: "daily" },
    { id: "a", briefDate: "2026-12-09", updatedAt: "2", agentName: "TA Desk", category: "ta", period: "daily" },
  ];
  assert.equal(globalBrief(items).id, "g");
  assert.deepEqual(todayByScout(items).groups.flatMap((g) => g.items.map((i) => i.id)), ["a"]);
  assert.equal(globalBrief([items[1]]), null);
});

test("social notes get their own group, after geopolitics, and weekly groups stay intact", () => {
  assert.equal(groupOfCategory("social"), "social");
  assert.equal(groupOfCategory("Social"), "social");
  assert.equal(groupOfCategory(""), "narratives");
  assert.deepEqual(TODAY_GROUPS, ["markets", "memecoins", "geopolitics", "social", "narratives", "ecosystem"]);
  const items = [
    { id: "x", briefDate: "2026-12-09", updatedAt: "2", agentName: "X Scout", category: "social", period: "daily" },
    { id: "yt", briefDate: "2026-12-09", updatedAt: "1", agentName: "YouTube Scout", category: "social", period: "daily" },
    { id: "geo", briefDate: "2026-12-09", updatedAt: "1", agentName: "Geopolitics Scout", category: "geopolitics", period: "daily" },
    { id: "nar", briefDate: "2026-12-09", updatedAt: "1", agentName: "Narrative Scout", category: "narratives", period: "daily" },
    { id: "ws", briefDate: "2026-12-08", updatedAt: "1", agentName: "Social Weekly", category: "social", period: "weekly" },
    { id: "sol", briefDate: "2026-12-07", updatedAt: "1", agentName: "Solana Watch", category: "ecosystem", period: "weekly" },
  ];
  const { groups } = todayByScout(items);
  assert.deepEqual(groups.map((g) => g.group), ["geopolitics", "social", "narratives", "ecosystem"]);
  const byPeriod = (period) => groups
    .map(({ group, items: groupItems }) => ({ group, ids: groupItems.filter((item) => item.period === period).map((i) => i.id) }))
    .filter((g) => g.ids.length);
  assert.deepEqual(byPeriod("daily"), [
    { group: "geopolitics", ids: ["geo"] },
    { group: "social", ids: ["x", "yt"] },
    { group: "narratives", ids: ["nar"] },
  ]);
  assert.deepEqual(byPeriod("weekly"), [
    { group: "social", ids: ["ws"] },
    { group: "ecosystem", ids: ["sol"] },
  ]);
  assert.deepEqual(archiveByDesk(items).map((d) => [d.agent, d.group]), [
    ["Geopolitics Scout", "geopolitics"],
    ["X Scout", "social"],
    ["YouTube Scout", "social"],
    ["Narrative Scout", "narratives"],
    ["Social Weekly", "social"],
    ["Solana Watch", "ecosystem"],
  ]);
});

test("X and YouTube headings and desk blurbs are wired in both languages", () => {
  const i18n = fs.readFileSync(new URL("../src/i18n.mjs", import.meta.url), "utf8");
  assert.match(i18n, /briefGroupSocial: "X & YouTube"/);
  assert.match(i18n, /briefGroupSocial: "X y YouTube"/);
  assert.match(i18n, /"X Scout": "Daily synthesis of tracked X accounts and chatter"/);
  assert.match(i18n, /"YouTube Scout": "Daily digest of tracked YouTube creators and chatter"/);
  assert.match(i18n, /"X Scout": "Síntesis diaria de las cuentas de X seguidas y su conversación"/);
  assert.match(i18n, /"YouTube Scout": "Resumen diario de los creadores de YouTube seguidos y su conversación"/);
  const build = fs.readFileSync(new URL("../build.mjs", import.meta.url), "utf8");
  assert.equal(build.match(/data-group-social=/g).length, 2);
});

test("archiveByDesk makes one block per desk: Global Brief first, daily before weekly, newest note first", () => {
  const items = [
    { id: "1", briefDate: "2026-12-07", agentName: "Solana Watch", category: "ecosystem", period: "weekly" },
    { id: "2", briefDate: "2026-12-08", agentName: "TA Desk", category: "ta", period: "daily" },
    { id: "3", briefDate: "2026-12-09", agentName: "TA Desk", category: "ta", period: "daily" },
    { id: "4", briefDate: "2026-12-09", agentName: "Memecoin Report", category: "memecoins", period: "daily" },
    { id: "5", briefDate: "2026-12-10", agentName: "Global Brief", category: "global", period: "daily" },
  ];
  const desks = archiveByDesk(items);
  assert.deepEqual(desks.map((d) => d.agent), ["Global Brief", "TA Desk", "Memecoin Report", "Solana Watch"]);
  assert.deepEqual(desks[1].items.map((i) => i.id), ["3", "2"]);
});

test("the Global Brief suppresses only the current edition label and repeated headline", async () => {
  const { isEditionHeading, sameHeadline } = await import("../src/briefing-model.js");
  const day = "2026-12-13";
  assert.ok(isEditionHeading("Global Brief: Sunday 13 December 2026", day));
  assert.ok(isEditionHeading("Global Brief — Sunday, December 13, 2026", day));
  assert.ok(isEditionHeading("Resumen global: domingo, 13 de diciembre de 2026", day));
  assert.ok(!isEditionHeading("Global Brief: Saturday 12 December 2026", day));
  assert.ok(!isEditionHeading("Global Brief: rates and liquidity", day));
  assert.ok(sameHeadline("Weekly  recap.\n", "Weekly recap"));
  assert.ok(!sameHeadline("Weekly recap and outlook", "Weekly recap"));
});
