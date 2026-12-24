/* Checks that everything in the guide points at something real: character and title ids, worlds, links between
   pages, the menu, and which data files each page loads. Changes nothing.

   Run it from the site folder after editing the data (needs Node.js):   node tools/check-site.js */
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const jsIn = (dir) => fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith(".js")).map((f) => `${dir}/${f}`);
const problems = [];
const bad = (where, what) => problems.push(`${where}: ${what}`);

/* ---------- load the data the way the browser does ---------- */

const data = ["characters", "pictures", "faces", "titles", "doomsday-plot", "multiverse", "variants", "predictions", "glossary", "credits", "comics", "stones", "teams", "history", "next", "rivals", "timeline"]
  .map((f) => `data/${f}.js`).concat(jsIn("data/lore"), jsIn("data/deep"), jsIn("data/title-text"), jsIn("data/rivals-lore"));
const W = {};
data.forEach((f) => new Function("window", read(f))(W));

const chars = new Map(W.MCU_DATA.characters.map((c) => [c.id, c]));
const titles = new Map(W.MCU_TITLES.map((t) => [t.id, t]));
const gloss = new Map(W.MCU_GLOSSARY.map((g) => [g.id, g]));
const isChar = (where, id) => { if (!chars.has(id)) bad(where, `no character "${id}"`); };
const isTitle = (where, id) => { if (!titles.has(id)) bad(where, `no title "${id}"`); };
const once = (where, ids) => ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => bad(where, `"${id}" is there twice`));

if (JSON.stringify(JSON.parse(read("data/marvel-characters.json").replace(/^\uFEFF/, ""))) !== JSON.stringify(W.MCU_DATA))
  bad("data/characters.js", 'isn\'t the same as marvel-characters.json. Rebuild it (README, "Editing the data")');
once("characters", W.MCU_DATA.characters.map((c) => c.id));
once("titles", W.MCU_TITLES.map((t) => t.id));
once("titles", W.MCU_TITLES.map((t) => t.title));
once("glossary", W.MCU_GLOSSARY.map((g) => g.id));

/* ---------- links written inside the text ---------- */

data.forEach((f) => {
  const s = read(f);
  // Skips the examples in the comments, and ids a script puts together.
  const real = (id) => id !== "character-id" && id !== "title-id" && !id.includes('"');
  for (const m of s.matchAll(/\[\[([^|\]]+)\|/g)) if (real(m[1])) isChar(f, m[1]);
  for (const m of s.matchAll(/\{\{([^|}]+)\|/g)) if (real(m[1])) isTitle(f, m[1]);
});

/* ---------- characters and titles ---------- */

// Same rules as MCU.findTitle in assets/common.js.
const names = new Map();
W.MCU_TITLES.forEach((t) => [t.title, ...(t.match || [])].forEach((n) => names.set(n, t)));
W.MCU_DATA.characters.forEach((c) => {
  if (!W.MCU_LORE[c.id]) bad(c.id, "no lore");
  if (!W.MCU_DEEP[c.id]) bad(c.id, 'no "In depth" section');
  c.appearances.forEach((a) => {
    const name = a.split(" (")[0].trim();
    if (!names.has(name) && ![...names.keys()].some((k) => name.startsWith(k + " ") || name.startsWith(k + ","))) bad(c.id, `appearance "${a}" matches no title`);
  });
});
Object.keys(W.MCU_LORE).forEach((id) => isChar("lore", id));
Object.entries(W.MCU_DEEP).forEach(([id, d]) => {
  isChar("deep", id);
  (d.moments || []).forEach(([t]) => isTitle(`deep ${id}`, t));
  (d.bonds || []).forEach(([c]) => isChar(`deep ${id}`, c));
});
titles.forEach((t, id) => {
  if (!W.MCU_TITLE_TEXT[id]) bad(id, "no summary");
  if (!W.MCU_TITLE_GROUPS.some((g) => g.key === t.group)) bad(id, `no group "${t.group}"`);
});
Object.keys(W.MCU_TITLE_TEXT).forEach((id) => isTitle("title-text", id));
W.MCU_WATCH_PATHS.forEach((p) => p.steps.forEach(([t]) => isTitle(`watch path ${p.id}`, t)));

/* ---------- the other data files ---------- */

W.MCU_GLOSSARY.forEach((g) => {
  [g.first, ...(g.seen || [])].filter(Boolean).forEach((t) => isTitle(`glossary ${g.id}`, t));
  (g.chars || []).forEach((c) => isChar(`glossary ${g.id}`, c));
  (g.see || []).forEach((x) => { if (!gloss.has(x)) bad(`glossary ${g.id}`, `no entry "${x}"`); });
  if (!W.MCU_GLOSSARY_CATS[g.cat]) bad(`glossary ${g.id}`, `no category "${g.cat}"`);
});

const MV = W.MCU_MULTIVERSE;
const spots = [...MV.realities, ...MV.outside, ...MV.battleworld];
once("multiverse", spots.map((p) => p.id));
once("multiverse filters", MV.filters);
const isFilter = (where, name) => { if (!MV.filters.includes(name)) bad(where, `no universe filter "${name}"`); };
spots.forEach((p) => {
  const at = `multiverse ${p.id}`;
  (p.who || []).forEach((c) => isChar(at, c));
  (p.titles || []).concat(p.t || []).forEach((t) => isTitle(at, t));
  if (!MV.battleworld.includes(p)) isFilter(at, p.filter);
  if (MV.realities.includes(p) && !MV.fates[p.fate]) bad(at, `no fate "${p.fate}"`);
  once(at, (p.parts || []).map((x) => x.id));
  (p.parts || []).forEach((x) => { if (x.t) isTitle(at, x.t); });
});
const plot = W.MCU_DOOMSDAY;

/* ---------- who is from which world ---------- */

const V = W.MCU_VARIANTS;
const placeOf = (ref) => MV.realities.concat(MV.outside).find((p) => p.id === String(ref).split(":")[0]);
const partOf = (ref) => ((placeOf(ref) || {}).parts || []).find((x) => x.id === String(ref).split(":")[1]);
const isWorld = (where, ref) => { if (ref !== "battleworld" && (!placeOf(ref) || (String(ref).includes(":") && !partOf(ref)))) bad(where, `no world "${ref}"`); };
const isHome = (at, h) => {
  isWorld(at, h.w);
  if (h.to) isWorld(at, h.to);
  if (h.to === h.w) bad(at, `"to" is the world they're from`);
  if (h.t) isTitle(at, h.t);
};
plot.worlds.forEach((w) => { if (w.universe) isFilter("doomsday-plot", w.universe); if (w.place) isWorld("doomsday-plot", w.place); });
const before = problems.length;
Object.entries(V.homes).forEach(([id, h]) => {
  const at = `variants homes ${id}`;
  isChar(at, id);
  (h.members || [h]).forEach((x) => isHome(at, x));
  if (h.members) {
    once(at, h.members.map((x) => x.as));
    if (h.members.some((x) => !x.as)) bad(at, 'every one of the members needs a name ("as")');
  }
});
once("variants people", V.people.map((p) => p.name));
once("variants people", V.people.flatMap((p) => p.who.filter((x) => typeof x === "string")));
V.people.forEach((p) => {
  const at = `variants ${p.name}`;
  if (p.who.length < 2) bad(at, "only one version");
  once(at, p.who.map((x) => (typeof x === "string" ? x : [x.as || p.name, x.w, x.t].filter(Boolean).join(", "))));
  p.who.forEach((x) => {
    if (typeof x !== "string") {
      isHome(at, x);
      const place = placeOf(x.w) || {};
      if (!x.t && !place.t && !(partOf(x.w) || {}).t && (place.titles || []).length !== 1) bad(at, `the version from "${x.w}" needs a title ("t")`);
      return;
    }
    const [id, name] = x.split("#");
    const members = (V.homes[id] || {}).members;
    isChar(at, id);
    if (name && !(members || []).some((m) => m.as === name)) bad(at, `nobody called "${name}" on the page ${id}`);
    if (!name && members) bad(at, `${id} is about several people. Write "${id}#${members[0].as}" for one of them`);
  });
});
if (problems.length === before) {
  new Function("window", read("assets/worlds.js"))(W);
  const X = W.MCU_WORLDS;
  chars.forEach((c, id) => { if (c.universe !== X.text(id)) bad(id, `"universe" says "${c.universe}", but they're from "${X.text(id)}". Run tools/set-worlds.js`); });
  MV.filters.forEach((f) => { if (![...chars.keys()].some((id) => X.groups(id).includes(f))) bad("multiverse filters", `nobody is under "${f}"`); });
}

/* ---------- predictions, credits, comics, Stones, teams, history and the calendar ---------- */

W.MCU_PREDICTIONS.callGroups.forEach((g) => g.ids.forEach((c) => isChar(`predictions ${g.name}`, c)));

W.MCU_CREDITS.forEach((s) => {
  const at = `credits ${s.t}`;
  isTitle(at, s.t);
  if (!W.MCU_CREDITS_STATUS[s.status]) bad(at, `no status "${s.status}"`);
  if (!["mid", "post", "end"].includes(s.when)) bad(at, `"when" can't be "${s.when}"`);
  if (s.status !== "fun" && !(s.setup && s.payoff)) bad(at, "needs setup and payoff");
});
W.MCU_NO_CREDITS.forEach((x) => {
  isTitle("no credits scene", x.t);
  if (W.MCU_CREDITS.some((s) => s.t === x.t)) bad(`credits ${x.t}`, "listed as having no scene, but has one");
});
W.MCU_COMIC_ROOTS.forEach((r) => { isTitle("comics", r.t); if (!r.src.length || !r.took) bad(`comics ${r.t}`, "empty"); });
once("comics", W.MCU_COMIC_ROOTS.map((r) => r.t));

const S = W.MCU_STONES;
const rows = S.rows.map((r) => r.t);
Object.entries(S.path).forEach(([stone, list]) => {
  if (stone !== "all" && !S.list.some((s) => s.id === stone)) bad("stones", `no Stone "${stone}"`);
  list.forEach((e) => {
    if (!rows.includes(e.t)) bad(`stones ${stone}`, `no row for "${e.t}"`);
    (e.who || []).forEach((c) => isChar(`stones ${stone}`, c));
  });
});
rows.filter((t) => t !== "before").forEach((t) => isTitle("stones", t));
S.gauntlets.forEach((g) => isTitle("stones gauntlets", g.t));
S.uses.concat(S.changed).forEach((u) => isChar("stones", u.who));

const T = W.MCU_TEAMS;
const person = (where, p) => { const id = Array.isArray(p) ? p[1] : p; if (id || !Array.isArray(p)) isChar(where, id); };
const who = (p) => (Array.isArray(p) ? `~${p[0]}${typeof p[2] === "string" ? `|${p[2]}` : ""}` : p);
T.big.forEach((team) => {
  team.faces.forEach((p) => person(`team ${team.id}`, p));
  team.lineups.forEach((l) => {
    const at = `team ${team.id}-${l.id}`;
    const on = (l.on || []).map(who);
    if (l.t) isTitle(at, l.t);
    once(at, on);
    [...(l.on || []), ...(l.lead || []), ...(l.with || []), ...(l.sides || []).flatMap((s) => s[1]), ...(l.out || []).map((o) => o[0])].forEach((p) => person(at, p));
    (l.lead || []).forEach((p) => { if (!on.includes(who(p))) bad(at, `${who(p)} leads but isn't on the team`); });
    (l.with || []).forEach((p) => { if (on.includes(who(p))) bad(at, `${who(p)} is both on the team and beside it`); });
  });
  (team.others || []).forEach((o) => { if (o[1]) isTitle(`team ${team.id}`, o[1]); });
});
T.small.forEach((x) => { isTitle(`team ${x.id}`, x.t); x.who.forEach((p) => person(`team ${x.id}`, p)); });

const H = W.MCU_HISTORY;
H.eras.flatMap((e) => e.events).forEach((e) => { if (e.t) isTitle(`history ${e.id}`, e.t); if (!H.kinds[e.k]) bad(`history ${e.id}`, `no kind "${e.k}"`); });
H.rights.forEach((r) => r.who.forEach((c) => isChar(`history rights-${r.id}`, c)));
H.recasts.forEach((r) => { isChar("history recasts", r.who); r.chain.forEach((x) => { if (x[1]) isTitle(`history recast ${r.who}`, x[1]); }); });
H.doubles.forEach((d) => d.roles.forEach(([role, t]) => { isTitle(`history ${d.actor}`, t); if (/^[a-z0-9]+(-[a-z0-9]+)+$/.test(role)) isChar(`history ${d.actor}`, role); }));
const boxed = H.box.map((x) => x[0]);
boxed.forEach((t) => isTitle("history box office", t));
once("history box office", boxed);
titles.forEach((t) => { if (/^p\d$/.test(t.group) && t.kind === "Film" && !boxed.includes(t.id)) bad(t.id, "no box office on the Studio history page"); });

const N = W.MCU_NEXT;
N.dated.forEach((x) => {
  const at = `next ${x.id}`;
  if (!/^\d{4}(-\d\d(-\d\d)?)?$/.test(x.when)) bad(at, `"${x.when}" isn't a date`);
  if (!N.kinds[x.kind]) bad(at, `no kind "${x.kind}"`);
  (x.who || []).forEach((c) => isChar(at, c));
  (x.cast || []).forEach((c) => { if (c[2]) isChar(at, c[2]); });
  (x.first || []).forEach(([t]) => isTitle(at, t));
});
N.undated.forEach((x) => { if (x.first) isTitle(`next ${x.id}`, x.first); });
N.talk.forEach((x) => isChar("next talk", x.who));

/* ---------- the timeline ---------- */

const TL = W.MCU_TIMELINE;
const tlEvents = [];
const tlBlocks = [];
const tlTimes = new Map(); // title -> how often it's in there
const count = (id) => tlTimes.set(id, (tlTimes.get(id) || 0) + 1);
const stopId = (stop) => (stop.y == null ? "" : stop.y < 0 ? `bc${-stop.y}` : `y${stop.y}`);
let lastYear = -Infinity;
TL.eras.forEach((era) => {
  const at = `timeline ${era.id}`;
  ["id", "name", "tab", "face", "line"].forEach((k) => { if (!era[k]) bad(at, `no "${k}"`); });
  isChar(at, era.face);
  era.stops.forEach((stop) => {
    if (!stop.label || !stop.items.length) bad(at, `a stop with no ${stop.label ? "items" : "label"}`);
    // Outside time and on other Earths, the years are their own.
    if (stop.y != null && era.id !== "elsewhere") {
      if (stop.y <= lastYear) bad(at, `${stop.label} comes after ${lastYear}`);
      lastYear = stop.y;
    }
    stop.items.forEach((x) => {
      if (!x.t) { tlEvents.push(x); if (!(x.from || []).length) bad(`timeline ${x.id}`, 'which film or show is it from ("from")?'); (x.from || []).forEach((t) => isTitle(`timeline ${x.id}`, t)); return; }
      isTitle(at, x.t);
      count(x.t);
      tlBlocks.push({ x, at: tlTimes.get(x.t) > 1 ? `${x.t}-${tlTimes.get(x.t)}` : x.t });
      if (!x.events.length) bad(`timeline ${x.t}`, "nothing happens in it");
      tlEvents.push(...x.events);
    });
  });
});
tlBlocks.forEach(({ x }) => { if (tlTimes.get(x.t) > 1 && !x.part) bad(`timeline ${x.t}`, 'it\'s there more than once, so each needs a "part"'); if (x.part && titles.get(x.t) && titles.get(x.t).years && !/^20\d\d$/.test(x.out)) bad(`timeline ${x.t} ${x.part}`, 'which year did it come out ("out")?'); });
TL.worlds.forEach((w) => { if (!w.name || !w.line) bad(`timeline world ${w.id}`, "needs a name and a line"); w.items.forEach((x) => { isTitle(`timeline world ${w.id}`, x.t); count(x.t); if (tlTimes.get(x.t) > 1) bad(`timeline ${x.t}`, "is in two places"); }); });
TL.beside.forEach((x) => { isTitle("timeline beside", x.t); count(x.t); if (tlTimes.get(x.t) > 1) bad(`timeline ${x.t}`, "is in two places"); });
// The page of a whole series isn't in there, because its films are.
titles.forEach((t, id) => { if (!tlTimes.has(id) && !t.films) bad(id, "isn't in data/timeline.js"); });
const tlSpots = TL.eras.map((e) => e.id).concat(TL.eras.flatMap((e) => e.stops.map(stopId)).filter(Boolean), tlBlocks.map((b) => b.at), tlEvents.map((e) => e.id), TL.worlds.map((w) => `w-${w.id}`), TL.clashes.map((x) => x.id));
// Whoever a moment counts: the people linked in its text, and "who". "Follow one person" shows it to nobody else, so
// everyone in the heading has to be one of them. The names are the words that lead to somebody anywhere in the timeline.
const linked = (e) => [...e.text.matchAll(/\[\[([^|\]]+)\|([^\]]+)\]\]/g)].map((m) => [m[2], m[1]]);
const tlNames = new Map(); // "Peter" -> everybody that has been
tlEvents.flatMap(linked).filter(([name]) => /^[A-Z]/.test(name)).forEach(([name, id]) => tlNames.set(name, (tlNames.get(name) || new Set()).add(id)));
// Somebody else by that name: Maria Stark has no page, the red Hulk is Ross, and the other Tony Stark has a page of his own.
const tlOther = { "starks-killed": "Maria", "red-hulk": "Hulk", "stark-solutions": "Tony Stark" };
tlEvents.forEach((e) => {
  const at = `timeline ${e.id}`;
  if (!e.id || !e.h || !e.text) bad(at, "needs an id, a heading and a text");
  (e.who || []).forEach((c) => isChar(at, c));
  const people = linked(e).map(([, id]) => id).concat(e.who || []);
  once(at, e.who || []);
  tlNames.forEach((ids, name) => {
    if (tlOther[e.id] !== name && ` ${e.h.replace(/['’]s\b|[,.:]/g, "")} `.includes(` ${name} `) && !people.some((id) => ids.has(id))) bad(at, `the heading names ${name}, who isn't linked in the text or in "who"`);
  });
  if (e.to && !tlSpots.includes(e.to)) bad(at, `the branch goes to "${e.to}", which isn't there`);
});

/* ---------- Marvel Rivals ---------- */

const R = W.MCU_RIVALS;
const heroes = new Map(R.heroes.map((h) => [h.id, h]));
const seasons = R.seasons.map((s) => s.n);
const isHero = (where, id) => { if (!heroes.has(id)) bad(where, `no hero "${id}" in data/rivals.js`); };
once("rivals", R.heroes.map((h) => h.id));
once("rivals seasons", seasons);
if (R.heroes.some((h, i) => i && h.name.localeCompare(R.heroes[i - 1].name, "en") < 0)) bad("rivals", "the heroes aren't in alphabetical order");
if (!seasons.includes(R.now)) bad("rivals", `no season "${R.now}"`);
R.seasons.forEach((s, i) => {
  if (!/^\d{4}-\d\d-\d\d$/.test(s.date) || (i && s.date <= R.seasons[i - 1].date)) bad(`rivals season ${s.n}`, "needs a date after the season before it");
  if (!s.name && !seasons.includes(s.n.replace(".5", ""))) bad(`rivals season ${s.n}`, "no name");
});
Object.keys(W.MCU_RIVALS_LORE).forEach((id) => isHero("rivals-lore", id));
["data/rivals.js", ...jsIn("data/rivals-lore")].forEach((f) => { for (const m of read(f).matchAll(/\(\(([a-z0-9-]+)\|/g)) if (m[1] !== "hero-id") isHero(f, m[1]); });
const rivalPics = new Set(["images/rivals/cover.webp"]);
heroes.forEach((h, id) => {
  const at = `rivals ${id}`;
  const L = W.MCU_RIVALS_LORE[id];
  if (!L) bad(at, "nothing written about them in data/rivals-lore");
  else {
    ["who", "play"].forEach((k) => { if (!L[k]) bad(at, `no "${k}"`); });
    ["story", "moves", "ult", "team", "comics", "screen", "people"].forEach((k) => { if (!(L[k] || []).length) bad(at, `no "${k}"`); });
    (L.team || []).forEach(([, who]) => who.forEach((x) => isHero(at, x)));
    (L.people || []).forEach(([x]) => isHero(at, x));
  }
  h.role.forEach((r) => { if (!R.roles.some((x) => x.id === r)) bad(at, `no role "${r}"`); });
  [h.joined, ...(h.stories || []).map((s) => s[1])].forEach((n) => { if (!seasons.includes(n)) bad(at, `no season "${n}"`); });
  if (!/^#[0-9a-f]{6}$/.test(h.color)) bad(at, `"${h.color}" isn't a color`);
  if (!h.screen.who && !h.screen.line) bad(at, "who plays them on screen?");
  (h.guide || []).forEach((c) => isChar(at, c));
  const own = [`images/rivals/game/${id}.webp`, `images/rivals/bust/${id}.webp`].concat(h.screen.pic.startsWith("images/rivals/") ? h.screen.pic : []);
  own.forEach((p) => rivalPics.add(p));
  own.concat(h.screen.pic).forEach((p) => { if (!fs.existsSync(path.join(root, p))) bad(at, `no picture ${p}`); });
  if (own.includes(h.screen.pic) ? !(h.screen.source && h.screen.face) : !W.MCU_FACES[h.screen.pic.slice(7, -4)]) bad(at, "the screen picture needs its source and where the face is");
});
["", "/game", "/bust", "/screen"].forEach((d) => fs.readdirSync(path.join(root, `images/rivals${d}`)).filter((f) => f.includes(".")).forEach((f) => { if (!rivalPics.has(`images/rivals${d}/${f}`)) bad("images", `rivals${d}/${f} isn't used`); }));

/* ---------- links between pages ---------- */

const pages = fs.readdirSync(root).filter((f) => f.endsWith(".html"));
const anchors = {}; // page -> every id a link can jump to
pages.forEach((p) => { anchors[p] = new Set([...read(p).matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])); });
const also = (p, ids) => { once(p, ids); ids.forEach((id) => anchors[p].add(id)); };
also("credits.html", [...new Set(W.MCU_CREDITS.map((s) => s.t))]);
also("comics.html", W.MCU_COMIC_ROOTS.map((r) => r.t));
also("glossary.html", [...gloss.keys()]);
also("stones.html", rows.concat(S.list.map((s) => s.id)));
also("teams.html", T.big.flatMap((t) => [t.id, ...t.lineups.map((l) => `${t.id}-${l.id}`)]).concat(T.small.map((x) => x.id)));
also("history.html", H.eras.flatMap((e) => [e.id, ...e.events.map((x) => x.id)]).concat(H.rights.map((r) => `rights-${r.id}`)));
also("next.html", N.dated.concat(N.undated).map((x) => x.id));
also("doomsday.html", plot.plot.map((c) => `ch-${c.id}`));
also("multiverse.html", ["mv-part"]);
also("timeline.html", tlSpots);
also("rivals.html", R.seasons.filter((s) => s.name).map((s) => `s${s.n}`));
["story", "play", "screen", "comics", "people"].forEach((id) => anchors["rival.html"].add(id));
["story", "matters", "trivia", "credits", "comics", "deaths"].forEach((id) => anchors["title.html"].add(id));
["story", "in-doomsday", "in-depth", "moments", "bonds", "powers", "comics", "questions", "doomsday", "deaths", "loophole", "from", "versions"].forEach((id) => anchors["character.html"].add(id));

function link(where, address) {
  const [, page, query, hash] = address.match(/^([^?#]*)(?:\?([^#]*))?(?:#(.*))?$/);
  const target = page || where;
  if (!pages.includes(target)) { if (!fs.existsSync(path.join(root, target))) bad(where, `link to missing ${address}`); return; }
  const q = new URLSearchParams(query || "");
  if (target === "title.html" && q.has("id")) isTitle(`${where} link`, q.get("id"));
  if (target === "character.html" && q.has("id")) isChar(`${where} link`, q.get("id"));
  if (target === "rival.html" && q.has("id")) isHero(`${where} link`, q.get("id"));
  if (target === "multiverse.html" && q.has("place") && !MV.battleworld.some((x) => x.id === q.get("place"))) isWorld(`${where} link`, q.get("place"));
  if (target === "multiverse.html" && q.has("q") && !V.people.some((p) => p.name === q.get("q"))) bad(where, `nobody called "${q.get("q")}" in data/variants.js`);
  if (!hash || target === "index.html" || target === "predictions.html") return; // these keep their settings after the #
  if (!anchors[target].has(hash) && !(target === "doomsday.html" && /^g-/.test(hash)) && !(target === "deaths.html" && /^y\d{4}$/.test(hash))) bad(where, `${address} jumps to nothing`);
}
pages.forEach((p) => { for (const m of read(p).matchAll(/(?:src|href|action)="([^"]+)"/g)) if (!/^(https?|mailto|data):/.test(m[1])) link(p, m[1]); });
// Addresses in the data and scripts, unless a script fills in part of them.
data.concat(jsIn("assets")).forEach((f) => {
  for (const m of read(f).matchAll(/["'`]([a-z]+\.html(?:[?#][^"'`]*)?)["'`]/g)) if (!/\$\{|=$/.test(m[1])) link(f, m[1]);
});

/* ---------- every page has the same menu, a link preview, and loads what it needs ---------- */

const header = (p) => (read(p).match(/<header class="masthead">[\s\S]*?<\/header>/) || [""])[0].replace(/ aria-current="[a-z]+"/g, "");
pages.forEach((p) => { if (header(p) !== header("index.html")) bad(p, "menu differs from index.html. Run tools/update-menu.py"); });
pages.forEach((p) => {
  const card = read(p).match(/property="og:image" content="https:[^"]*\/(assets\/[^"]+)"/);
  if (!card || !fs.existsSync(path.join(root, card[1]))) bad(p, "no picture for shared links. Run tools/update-menu.py");
  if (!/name="description" content="[^"]{20,}"/.test(read(p))) bad(p, "no description for shared links. Run tools/update-menu.py");
});
pages.filter((p) => !["character.html", "title.html", "rival.html"].includes(p)).forEach((p) => { if (!header("index.html").includes(`href="${p}"`)) bad(p, "isn't in the menu"); });

const worlds = ["multiverse", "variants", "assets/worlds.js"];
const story = ["timeline", "assets/story.js"];
const needs = {
  "index.html": ["characters", ...worlds],
  "doomsday.html": ["characters", "doomsday-plot", "glossary", ...worlds],
  "multiverse.html": ["characters", "titles", "glossary", ...worlds],
  "character.html": ["data/lore", "data/deep", "characters", "titles", "pictures", "credits", "stones", "teams", "history", "next", "glossary", "faces", "rivals", "assets/heroes.js", ...worlds],
  "title.html": ["data/title-text", "characters", "titles", ...story, "credits", "comics", "stones", "teams", "history", "next", "glossary"],
  "watch.html": ["data/title-text", "data/deep", "characters", "titles", "faces", ...story],
  "timeline.html": ["data/deep", "characters", "titles", "glossary", "faces", ...story],
  "deaths.html": ["characters", "titles", "faces", "assets/events.js"],
  "rivals.html": ["characters", "titles", "faces", "rivals", "assets/heroes.js"],
  "rival.html": ["data/rivals-lore", "characters", "titles", "faces", "pictures", "rivals", "assets/heroes.js"],
  "search.html": ["data/title-text", "data/lore", "data/deep", "data/rivals-lore", "rivals", "assets/heroes.js", "characters", "titles", ...story, "doomsday-plot", "teams", "stones", "credits", "comics", "history", "next", "glossary", ...worlds],
};
Object.entries(needs).forEach(([p, list]) => {
  const s = read(p);
  list.flatMap((x) => (x.startsWith("data/") ? jsIn(x) : [x.includes("/") ? x : `data/${x}.js`])).forEach((f) => { if (!s.includes(`src="${f}"`)) bad(p, `doesn't load ${f}`); });
  // worlds.js reads its data as soon as it loads.
  const at = (f) => s.indexOf(`src="${f}"`);
  if (list.includes("assets/worlds.js") && at("assets/worlds.js") > 0 && ["characters", "multiverse", "variants"].some((f) => at(`data/${f}.js`) > at("assets/worlds.js"))) bad(p, "loads assets/worlds.js before its data");
  // So does story.js, and it needs common.js too.
  if (list.includes("assets/story.js") && at("assets/story.js") > 0 && ["data/timeline.js", "assets/common.js"].some((f) => at(f) > at("assets/story.js"))) bad(p, "loads assets/story.js before data/timeline.js or assets/common.js");
});

/* ---------- pictures ---------- */

const pics = new Set(fs.readdirSync(path.join(root, "images")).filter((f) => /\.(jpe?g|png|webp)$/.test(f)).map((f) => f.replace(/\.\w+$/, "")));
pics.forEach((id) => isChar("images", id));
const picKinds = ["still", "film", "poster", "costume", "comic", "actor"];
Object.entries(W.MCU_PICS || {}).forEach(([id, p]) => {
  isChar("pictures.js", id);
  if (!pics.has(id)) bad("pictures.js", `no image for ${id}`);
  if (!picKinds.includes(p.kind)) bad("pictures.js", `${id}: no picture kind "${p.kind}"`);
  if (p.kind !== "film" && !p.source) bad("pictures.js", `${id}: no source`);
  [].concat(p.source || []).forEach((u) => { if (!/^https:\/\/\S+$/.test(u)) bad("pictures.js", `${id}: bad source ${u}`); });
  if (/^(actor|costume)$/.test(p.kind) && !(p.by && p.licence)) bad("pictures.js", `${id}: needs the photographer ("by") and "licence"`);
});
const without = [...chars.keys()].filter((id) => !pics.has(id));

console.log(`${chars.size} characters, ${V.people.reduce((n, p) => n + p.who.length, 0)} versions of ${V.people.length} people, ${titles.size} titles, ${gloss.size} glossary terms, ${W.MCU_CREDITS.length} credits scenes, ${W.MCU_COMIC_ROOTS.length} comic sources, `
  + `${T.big.length + T.small.length} teams, ${H.eras.flatMap((e) => e.events).length} history events, ${N.dated.length} dates ahead (checked ${N.checked}), ${heroes.size} Marvel Rivals heroes (as of ${R.asOf}), ${pages.length} pages.`);
if (without.length) console.log(`No picture yet (${without.length}): ${without.join(" ")}`);
console.log(problems.length ? `\n${problems.length} problems:\n${[...new Set(problems)].join("\n")}` : "No problems found.");
process.exitCode = problems.length ? 1 : 0;
