/* MCU Field Guide — one search box for the whole guide (search.html?q=words) */
(function () {
  "use strict";

  const M = window.MCU;
  const X = window.MCU_WORLDS;
  const R = window.MCU_RIVALS;
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);
  const enc = encodeURIComponent;

  /* ---------- words ---------- */

  const plain = (s) => String(s == null ? "" : s)
    .replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, "$1")
    .replace(/\{\{[a-z0-9-]+\|([^}]+)\}\}/g, "$1")
    .replace(/\(\([a-z0-9-]+\|([^()]+)\)\)/g, "$1")
    .replace(/_([^_]+)_/g, "$1");

  // Words as people type them: no accents, apostrophes or dots, so T'Challa = tchalla and S.H.I.E.L.D. = shield.
  const WORD = /[\p{L}\p{N}]+(?:['’‘.][\p{L}\p{N}]+)*/gu;
  const fold = (w) => w.normalize("NFD").replace(/[\u0300-\u036f'’‘.]/g, "").toLowerCase();
  const wordsOf = (s) => (s.match(WORD) || []).map(fold);

  // The searchable form of a text: its words with single spaces, then hyphenated words run together
  // (spiderman, antman) and the second half of names like M'Baku.
  function index(text) {
    const s = plain(text);
    const out = wordsOf(s);
    if (s.includes("-")) for (const m of s.match(/[\p{L}\p{N}'’.]+(?:-[\p{L}\p{N}'’.]+)+/gu) || []) out.push(fold(m.replace(/-/g, "")));
    if (/['’]/.test(s)) for (const m of s.matchAll(/(?<![\p{L}])[\p{L}]['’](\p{L}{3,})/gu)) out.push(fold(m[1]));
    return ` ${out.join(" ")} `;
  }
  const nameKey = (s) => wordsOf(plain(s)).join(" ").replace(/^the (?=.)/, "");

  /* ---------- everything there is to find ---------- */

  const KINDS = [
    ["char", "Characters"],
    ["title", "Movies & shows"],
    ["ver", "Variants"],
    ["gloss", "Glossary"],
    ["event", "Timeline"],
    ["world", "Doomsday & the multiverse"],
    ["team", "Teams"],
    ["stone", "Infinity Stones"],
    ["credit", "Credits scenes"],
    ["comic", "Comics"],
    ["hist", "Studio history"],
    ["next", "Coming up"],
    ["hero", "Marvel Rivals"],
    ["page", "Pages"],
  ];
  const kindName = Object.fromEntries(KINDS);

  // Every page: address, name, what it's for, other names people might type.
  const PAGES = [
    ["index.html", "Characters", `All ${M.chars.length} characters, with filters for team, universe and who's still alive.`, ["character list", "roster", "cast list"]],
    ["watch.html", "Movies & shows", `All ${M.TITLES.length} titles, and three watch orders to follow.`, ["release order", "watch list", "watchlist", "movies", "films", "shows"]],
    ["doomsday.html", "Doomsday", "What happens in Avengers: Doomsday, and where it leaves everyone.", ["doomsday plot", "doomsday recap", "doomsday ending", "ending explained"]],
    ["multiverse.html", "Multiverse map", "Every world, who's from it and how it ended, and the Battleworld map.", ["map", "universes", "worlds"]],
    ["timeline.html", "Timeline", "The whole story in the order it happens, from the Infinity Stones to Battleworld.", ["mcu timeline", "marvel timeline", "story order", "chronological order", "chronology", "whole story"]],
    ["deaths.html", "Who died and when", "Every death and every return, year by year.", ["deaths", "death list", "timeline of deaths", "all deaths", "every death"]],
    ["mastersheet.html", "Mastersheet", "The original spreadsheet.", ["spreadsheet", "excel", "master sheet", "data"]],
    ["predictions.html", "Secret Wars predictions", "Make your calls and send them to a friend.", ["predictions"]],
    ["credits.html", "After the credits", "Every scene hidden behind the names, and whether it paid off.", ["credits scenes", "post credits", "post credits scenes", "mid credits", "after credits", "end credits", "loose ends"]],
    ["comics.html", "The comics", "Where each film and show came from, and what to read before Secret Wars.", ["comics", "comic books"]],
    ["stones.html", "Infinity Stones", "Who had each Stone, film by film.", ["infinity stone", "stones", "infinity gems", "infinity stone tracker"]],
    ["teams.html", "Teams", "Who was on each team, film by film.", ["rosters", "team rosters", "lineups"]],
    ["glossary.html", "Glossary", `${M.GLOSS.length} words worth knowing, from incursion to vibranium.`, ["terms", "definitions", "dictionary"]],
    ["history.html", "Studio history", "How Marvel Studios got here: film rights, recasts, Kang and the money.", ["marvel studios", "history", "behind the scenes"]],
    ["rivals.html", "Marvel Rivals", `All ${R.heroes.length} heroes of the game, next to the ones from the films and shows.`, ["rivals", "the game", "video game", "rivals heroes", "marvel rivals heroes", "marvel rivals characters", "marvel rivals roster"]],
    ["next.html", "What's next", "Every date on the calendar, and what to watch before each one.", ["calendar", "upcoming", "release dates", "upcoming movies", "coming soon", "schedule"]],
  ];

  // Parts of pages people ask for by name.
  const SPOTS = [
    ["index.html#status=Alive%7COn+Battleworld%7CCaptured+by+Doom", "Who's still alive", "Characters", "Everyone last seen alive, along with Doom's captives and the people on Battleworld.", ["alive", "still alive", "survived", "survivors"]],
    ["index.html#status=Dead%7CPresumed+dead", "Who's dead", "Characters", "Everyone who's dead or presumed dead.", ["dead", "died", "dead characters"]],
    ["watch.html#paths", "Watch orders", "Movies & shows", "Three routes through the films, with why each step is there.", ["watch order", "what to watch", "what order to watch"]],
    ["watch.html?order=story#all", "Every title in story order", "Movies & shows", "The films and shows by the year they're set in, not the year they came out.", ["story order", "chronological order", "chronological watch order", "watch in chronological order", "movies in chronological order", "mcu movies in chronological order", "marvel movies in chronological order", "timeline order"]],
    ["timeline.html#clashes", "Dates that don't add up", "Timeline", "Where the films and shows disagree about what happened when.", ["plot holes", "timeline mistakes", "timeline errors", "timeline problems"]],
    ["doomsday.html#where", "Who ended up where", "Doomsday", "Who died in Doomsday, who's in Doom's vault and who's on Battleworld.", ["died doomsday", "dies doomsday", "dead doomsday", "dead after doomsday", "deaths doomsday", "doomsday deaths", "survived doomsday", "survives doomsday", "alive doomsday"]],
    ["multiverse.html#versions", "One person, many worlds", "Multiverse", `Every variant, and the world they're from: ${X.people.length} people with ${X.people.reduce((n, p) => n + p.versions.length, 0)} versions between them.`, ["variants", "versions", "variant list", "list of variants", "all variants", "every variant", "all versions", "other versions", "alternate versions"]],
    ["multiverse.html#battleworld", "Battleworld map", "Multiverse", "Doom's castle, his vault, and everywhere else on it.", ["map of battleworld"]],
    ["comics.html#read", "What to read before Secret Wars", "Comics", "Ten comics, with why each one matters.", ["reading list", "what to read", "best comics"]],
    ["history.html#box", "What each film made", "Studio history", "Worldwide box office, by phase or by size.", ["box office", "highest grossing", "gross"]],
    ["history.html#rights", "Who owned whom", "Studio history", "Which studio had which characters, and how Marvel got them back.", ["film rights", "rights"]],
    ["history.html#recasts", "Same character, new actor", "Studio history", "Every big recasting.", ["recasts", "recast", "recasting"]],
    ["predictions.html", "Make your Secret Wars predictions", "Predictions", "Twelve questions, and a code to send your friends.", ["predict"]],
    ["rivals.html#story", "The story of Marvel Rivals", "Marvel Rivals", "The game's story so far, season by season.", ["rivals story", "rivals lore", "marvel rivals lore", "rivals seasons", "marvel rivals seasons"]],
    ...R.roles.map((r) => [`rivals.html?role=${r.id.toLowerCase()}#heroes`, `${r.many} in Marvel Rivals`, "Marvel Rivals", r.say, [r.id, r.many, `rivals ${r.many}`]]),
  ];

  const items = [];
  /* e: kind, title, names (other exact names), sub (small line), more (searched but not shown), href, lead (shown when only the
     name matched), parts [[text, label, href, extra words to search]], face (character id), w (small push up the list),
     borrowed (named after a film or a character, so those should come first), hero (from the game), fate and home ([text, label, href], the answers to
     "is he alive" and "what world is he from") */
  const add = (e) => items.push(Object.assign({ names: [], sub: "", more: "", parts: [], w: 0 }, e));

  const titleOf = (id) => (M.titleById.get(id) || {}).title || "";
  const charName = (id) => (M.byId.has(id) ? M.shortName(M.byId.get(id)) : "");
  const personName = (p) => (Array.isArray(p) ? p[0] : charName(p));

  // Their status and how they died. When that's only the name of a film, what happens in Doomsday too.
  const fateOf = (c) => [`${c.status}.`, M.isBlank(c.deaths) ? "" : c.deaths, (c.deaths || "").length < 60 && !M.isBlank(c.doomsday) ? c.doomsday : ""].filter(Boolean).join(" ");

  // Where someone is from: "Earth-616 (main MCU), then Earth-828. A Loki variant moved him…", or each name on a page about several.
  const fromText = (v) => `${v.w.one}${v.to ? `, then ${v.to.short}` : ""}.`;
  const onPage = new Map();
  X.everyone().forEach((v) => { if (v.id) onPage.set(v.id, (onPage.get(v.id) || []).concat(v)); });
  const homeOf = (c) => onPage.get(c.id).map((v, i, all) => (all.length > 1 ? `${v.name}: ${fromText(v)}` : `${fromText(v)} ${v.note}`)).join(" ");

  M.chars.forEach((c, i) => {
    const href = `character.html?id=${enc(c.id)}`;
    const L = M.lore[c.id] || {};
    const D = (window.MCU_DEEP || {})[c.id] || {};
    const bare = (s) => s.replace(/\s*\([^)]*\)/g, "");
    const actors = M.isBlank(c.actor) ? [] : bare(c.actor).split(/,| \/ | & | and /).map((s) => s.trim()).filter((s) => / /.test(s));
    add({
      kind: "char", title: c.character, names: [...M.splitSlash(bare(c.character)), ...actors], href, face: c.id,
      sub: [M.isBlank(c.actor) ? "" : c.actor, M.teams(c)[0]].filter(Boolean).join(", "),
      more: [c.team, c.universe].join(" "),
      lead: L.who, w: 4 * (1 - i / M.chars.length),
      fate: [fateOf(c), "Status now", M.isBlank(c.deaths) ? href : `${href}#deaths`],
      home: [homeOf(c), "Home world", href],
      parts: [
        [homeOf(c), "Home world", href],
        [L.who, "Who they are", `${href}#story`],
        ...(L.story || []).map((p) => [p, "Their story", `${href}#story`]),
        [L.doomsday, "In Doomsday", `${href}#in-doomsday`],
        ...(D.moments || []).map(([t, p]) => [p, titleOf(t), `${href}#m-${t}`, titleOf(t)]),
        ...(D.bonds || []).map(([id, p]) => [p, `With ${charName(id)}`, `${href}#bonds`, (M.byId.get(id) || {}).character]),
        [D.powers, "Powers and gear", `${href}#powers`],
        [D.comics, "In the comics", `${href}#comics`],
        ...(D.questions || []).map((q) => [q, "Questions to talk over", `${href}#questions`]),
        [c.doomsday, "In Doomsday", `${href}#doomsday`],
        [c.deaths, "Deaths", `${href}#deaths`, "die dies died killed"],
        [c.comebackLoophole, "Comeback loophole", `${href}#loophole`],
      ],
    });
  });

  // What people call the ones without a number in the title.
  const NUMBERED = {
    "avengers-age-of-ultron": "avengers 2", "avengers-infinity-war": "avengers 3", "avengers-endgame": "avengers 4", "avengers-doomsday": "avengers 5",
    "captain-america-the-winter-soldier": "captain america 2", "captain-america-civil-war": "captain america 3", "captain-america-brave-new-world": "captain america 4",
    "thor-the-dark-world": "thor 2", "thor-ragnarok": "thor 3", "thor-love-and-thunder": "thor 4", "guardians-vol-2": "guardians of the galaxy 2", "guardians-vol-3": "guardians of the galaxy 3",
    "ant-man-and-the-wasp": "ant man 2", "ant-man-and-the-wasp-quantumania": "ant man 3", "doctor-strange-in-the-multiverse-of-madness": "doctor strange 2",
    "black-panther-wakanda-forever": "black panther 2", "the-marvels": "captain marvel 2", "spider-man-brand-new-day": "spider man 4", "deadpool-and-wolverine": "deadpool 3",
    "x-men-the-last-stand": "x men 3", "logan": "wolverine 3", "the-wolverine": "wolverine 2", "fantastic-four-rise-of-the-silver-surfer": "fantastic four 2",
    "venom-let-there-be-carnage": "venom 2", "venom-the-last-dance": "venom 3", "across-the-spider-verse": "spider verse 2",
  };
  const Y = M.STORY;
  const placeOf = (id) => {
    const [first] = Y.parts(id);
    const other = Y.other(id);
    return `timeline.html#${first ? first.at : other && other.world ? `w-${other.world.id}` : "beside"}`;
  };
  const gross = new Map((window.MCU_HISTORY || {}).box || []);
  const dollars = (n) => (n >= 1e9 ? `$${(n / 1e9).toFixed(2)} billion` : `$${Math.round(n / 1e6)} million`);
  M.TITLES.forEach((t) => {
    const href = `title.html?id=${enc(t.id)}`;
    const x = M.titleText[t.id] || {};
    const g = M.groupOf(t);
    add({
      kind: "title", title: t.title, href, lead: t.logline, w: /^p\d$/.test(t.group) ? 3 : 0,
      names: [...(t.match || []), t.title.replace(/^Marvel's /, ""), t.title.replace(/^[^:]+: /, ""), NUMBERED[t.id] || ""],
      sub: [t.kind === "Films" ? "Film series" : t.kind, M.titleYear(t), g ? g.name : ""].filter(Boolean).join(", "),
      more: t.by,
      parts: [
        [t.logline, "", href],
        ...(x.summary || []).map((p) => [p, "The story", `${href}#story`]),
        [x.matters, "Why it matters for Doomsday", `${href}#matters`],
        ...(x.trivia || []).map((p) => [p, "Worth knowing", `${href}#trivia`]),
        [t.by, "Made by", href],
        [Y.when(t.id) ? `${Y.when(t.id)}.` : "", "Takes place", placeOf(t.id), "set takes place year"],
        [gross.has(t.id) ? `Made ${dollars(gross.get(t.id))} worldwide.` : "", "Box office", "history.html#box", "box office money make gross earned earn"],
      ],
    });
  });

  const CATS = window.MCU_GLOSSARY_CATS || {};
  M.GLOSS.forEach((g) => {
    const href = `glossary.html#${enc(g.id)}`;
    add({
      kind: "gloss", title: g.term, names: (g.aka || []).concat(g.link || []), href, lead: g.def[0], w: 3,
      sub: CATS[g.cat] || "", more: (g.aka || []).join(" "),
      parts: [...g.def.map((p) => [p, "", href]), [g.dd, "In Doomsday", href], [g.comics, "In the comics", href]],
    });
  });

  // The timeline: what happens, each year, and the dates that don't agree.
  Y.events.forEach(({ e, stop, block, from }) => {
    const href = `timeline.html#${e.id}`;
    const when = e.when || (block && block.when) || "";
    add({
      kind: "event", borrowed: true, title: e.h, href, lead: e.text,
      sub: [/\d{4}/.test(when) ? when : stop.label, ...from.map(titleOf)].join(", "),
      parts: [[e.text, "", href, `${stop.label} ${when} ${(e.who || []).map((id) => (M.byId.get(id) || {}).character).join(" ")}`]],
    });
  });
  Y.eras.forEach((era) => era.stops.filter((stop) => stop.y != null).forEach((stop) => {
    const href = `timeline.html#${Y.stopId(stop)}`;
    const set = [...new Set(stop.items.filter((x) => x.t).map((x) => titleOf(x.t)))].join(", ");
    const does = stop.items.flatMap((x) => (x.t ? x.events : [x])).map((e) => `${e.h}.`).join(" ");
    add({
      kind: "event", title: stop.label, names: [`mcu ${stop.label}`, `year ${stop.label}`], sub: "A year on the timeline", href, w: 6,
      lead: set ? `Films and shows set here: ${set}.` : does,
      parts: [[set, "Set here", href], [does, "What happens", href]],
    });
  }));
  Y.clashes.forEach((x) => add({ kind: "event", title: x.h, sub: "Dates that don't add up", href: `timeline.html#${x.id}`, lead: x.text, parts: [[x.text, "", `timeline.html#${x.id}`]] }));

  const DD = window.MCU_DOOMSDAY || {};
  (DD.plot || []).forEach((ch) => add({
    kind: "world", title: ch.title, sub: "The plot of Doomsday", href: `doomsday.html#ch-${ch.id}`, lead: ch.paras[0],
    parts: ch.paras.map((p) => [p, "", `doomsday.html#ch-${ch.id}`]), w: 1,
  }));
  if (DD.threads) add({
    kind: "world", title: "Threads left open", sub: "After Doomsday", href: "doomsday.html#next", lead: DD.threads[0],
    parts: DD.threads.map((p) => [p, "", "doomsday.html#next"]),
  });
  const MV = window.MCU_MULTIVERSE || {};
  const folk = (list) => [...new Set(list.map(M.versionName))].join(", ");
  [["realities", "mv-panel", "A world"], ["outside", "mv-panel", "Outside the universes"], ["battleworld", "bw-panel", "On Battleworld"]].forEach(([key, at, label]) => (MV[key] || []).forEach((r) => {
    const href = `multiverse.html?place=${enc(r.id)}#${at}`;
    // Nearly everyone is from Earth-616, so that one doesn't list them.
    const { from, came } = key === "battleworld" || r.id === X.MAIN ? { from: [], came: [] } : X.inWorld(r.id);
    add({
      kind: "world", title: r.name, names: [r.full, r.short], sub: r.sub || label, href, lead: r.note, w: 1,
      parts: [[r.note, "", href], [folk(from), "Who's from here", href], [folk(came), "Who ended up here", href]],
    });
    // An entry that covers several worlds, like What If…?, has a result for each of them too.
    (r.parts || []).forEach((part) => {
      const w = X.world(`${r.id}:${part.id}`);
      const who = folk(from.filter((v) => v.w.part === part.id));
      add({
        kind: "world", borrowed: r.id === "older-films", title: part.name, names: [w.full], sub: [r.lead || r.name, part.ep].filter(Boolean).join(", "), href: w.url,
        lead: part.note || who, parts: [[part.note, "", w.url], [who, "Who's from here", w.url]],
      });
    });
  }));

  const T = window.MCU_TEAMS || { big: [], small: [] };
  T.big.forEach((team) => {
    const top = `teams.html#${team.id}-${team.lineups[0].id}`;
    const facts = team.facts.map(([k, v]) => [v, k, top]);
    add({ kind: "team", title: team.name, names: [team.short], sub: `${team.lineups.length} lineups`, href: top, lead: team.what, parts: [[team.what, "", top], ...facts], w: 2 });
    team.lineups.forEach((l) => {
      const href = `teams.html#${team.id}-${l.id}`;
      const people = [].concat(l.lead || [], l.on || [], l.with || [], ...(l.sides || []).map((s) => s[1])).map(personName).filter(Boolean);
      add({
        kind: "team", title: `${team.name}: ${l.label}`, names: [l.label], sub: [l.t ? titleOf(l.t) : "", l.y].filter(Boolean).join(", "), href,
        lead: l.text, parts: [[l.text, "", href], [[...new Set(people)].join(", "), "Lineup", href]],
      });
    });
  });
  T.small.forEach((s) => {
    const href = `teams.html#${s.id}`;
    add({ kind: "team", title: s.name, sub: [titleOf(s.t), s.y].filter(Boolean).join(", "), href, lead: s.text, parts: [[s.text, "", href], [(s.who || []).map(personName).join(", "), "Members", href]] });
  });

  const S = window.MCU_STONES || {};
  (S.list || []).forEach((st) => {
    const href = `stones.html#${st.id}`;
    add({
      kind: "stone", title: `${st.name} Stone`, names: [st.name], sub: st.inside, href, lead: st.does, w: 2,
      parts: [[st.does, "", href], [st.inside, "Looks like", href], [st.end, "Where it ended up", href],
        ...((S.path || {})[st.id] || []).map((p) => [p.text, [titleOf(p.t), p.when].filter(Boolean).join(", "), M.titleById.has(p.t) ? `stones.html#${p.t}` : href, `${titleOf(p.t)} ${p.now || ""}`]),
        ...(S.changed || []).filter((x) => x.stone === st.id).map((x) => [x.text, `What it did to ${charName(x.who)}`, href, charName(x.who)])],
    });
  });
  if (S.uses) add({
    kind: "stone", title: "Every time all six were used", sub: "The snaps", names: ["snaps"], href: "stones.html#uses", lead: S.uses[0].did,
    parts: S.uses.map((u) => [`${u.did} ${u.cost || ""}`, u.title, "stones.html#uses", charName(u.who)]),
  });
  if (S.gauntlets) add({
    kind: "stone", title: "The gauntlets", sub: "Three gloves", names: ["infinity gauntlet"], href: "stones.html#gauntlets", lead: S.gauntlets[0].text,
    parts: S.gauntlets.map((g) => [g.text, g.title, "stones.html#gauntlets"]),
  });

  const WHEN = { mid: "Mid-credits scene", post: "Post-credits scene", end: "End credits" };
  const STATUS = window.MCU_CREDITS_STATUS || {};
  (window.MCU_CREDITS || []).forEach((s) => {
    const href = `credits.html#${enc(s.t)}`;
    add({
      kind: "credit", borrowed: true, title: titleOf(s.t), sub: [WHEN[s.when] || "Credits scene", s.ep, (STATUS[s.status] || {}).label].filter(Boolean).join(", "), href, lead: s.scene,
      parts: [[s.scene, "", href], [s.setup, "Sets up", href], [s.payoff, "What came of it", href]],
    });
  });

  (window.MCU_COMIC_ROOTS || []).forEach((r) => {
    const href = `comics.html#${enc(r.t)}`;
    add({
      kind: "comic", borrowed: true, title: titleOf(r.t), sub: r.src.map(([n, y]) => `${plain(n)} (${y})`).join(", "), href, lead: r.took,
      more: r.src.map((x) => x[2]).join(" "),
      parts: [[r.took, "", href], [r.src.map((x) => x[2]).filter(Boolean).join(", "), "Written and drawn by", href]],
    });
  });
  (window.MCU_READING || []).forEach((r) => add({
    kind: "comic", title: plain(r.name), sub: [r.years, r.by].filter(Boolean).join(", "), href: "comics.html#read", lead: r.why, w: 3,
    parts: [[r.why, "Worth reading", "comics.html#read"]],
  }));

  const H = window.MCU_HISTORY;
  if (H) {
    H.eras.forEach((era) => era.events.forEach((ev) => add({
      kind: "hist", title: ev.h, sub: ev.d, href: `history.html#${ev.id}`, lead: ev.text, parts: [[ev.text, "", `history.html#${ev.id}`]],
    })));
    H.rights.forEach((r) => add({
      kind: "hist", title: `Who owned ${r.name}`, sub: `${r.had}. ${r.home ? `Back at Marvel: ${r.back.replace(/^(In|By) /, (w) => w.toLowerCase())}` : r.back}`, href: `history.html#rights-${r.id}`, lead: r.text, more: "film rights",
      parts: [[r.text, "", `history.html#rights-${r.id}`]],
    }));
    H.recasts.forEach((r) => add({
      kind: "hist", title: `${charName(r.who)}, recast`, sub: r.chain.map((x) => x[0]).join(", then "), href: "history.html#recasts", lead: r.text,
      parts: [[r.text, "", "history.html#recasts"]],
    }));
    H.kang.forEach((k) => add({ kind: "hist", title: k.h, sub: `${k.d}, what happened to Kang`, href: "history.html#kang", lead: k.text, parts: [[k.text, "", "history.html#kang"]] }));
    H.doubles.forEach((d) => {
      const roles = d.roles.map(([who, t, label]) => `${label || charName(who) || who} in ${titleOf(t)}`).join(", ");
      add({ kind: "hist", title: `${d.actor}, in more than one part`, sub: "", href: "history.html#doubles", lead: roles, parts: [[roles, "", "history.html#doubles"], [d.text, "", "history.html#doubles"]] });
    });
    H.never.forEach((n) => add({ kind: "hist", title: n.name, sub: `Never made, ${n.years}`, href: "history.html#never", lead: n.text, parts: [[n.text, "", "history.html#never"]] }));
    H.people.forEach((p) => add({ kind: "hist", title: p.name, sub: p.role, href: "history.html#people", lead: p.text, w: 2, parts: [[p.text, "", "history.html#people"]] }));
  }

  const N = window.MCU_NEXT;
  if (N) {
    const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const when = (iso) => {
      const [y, m, d] = iso.split("-").map(Number);
      return d ? `${MONTH[m - 1]} ${d}, ${y}` : m ? `${MONTH[m - 1]} ${y}` : String(y);
    };
    N.dated.forEach((x) => {
      const href = `next.html#${x.id}`;
      const cast = (x.cast || []).map(([a, role]) => `${a} (${role})`).join(", ");
      add({ kind: "next", title: x.title, names: [x.title.replace(/^[^:]+: /, ""), x.short], sub: `${when(x.when)}, ${x.where}`, href, lead: x.text, w: x.minor ? 0 : 2, parts: [[x.text, "", href], [cast, "Cast", href], [(x.who || []).map(charName).join(", "), "With", href]] });
    });
    N.undated.forEach((x) => add({ kind: "next", title: x.title, sub: "No date yet", href: `next.html#${x.id}`, lead: x.text, parts: [[x.text, "", `next.html#${x.id}`]] }));
    N.talk.forEach((x) => add({ kind: "next", title: `Is ${charName(x.who)} coming back?`, sub: "What's been said", more: (M.byId.get(x.who) || {}).character, href: "next.html#talk", lead: x.text, parts: [[x.text, "", "next.html#talk"]] }));
    N.off.forEach((x) => add({ kind: "next", title: x.title, sub: x.state, href: "next.html#off", lead: x.text, parts: [[x.text, "", "next.html#off"]] }));
  }

  R.heroes.forEach((h) => {
    const href = R.url(h);
    const L = (window.MCU_RIVALS_LORE || {})[h.id];
    const nameOf = (id) => R.byId.get(id).name;
    add({
      kind: "hero", borrowed: true, title: h.name, names: [h.real || ""], sub: `${R.roleOf(h)} in Marvel Rivals`, href, hero: h, lead: L.who,
      more: [h.screen.who, h.voice, "rivals hero"].filter(Boolean).join(" "),
      parts: [
        [L.who, "", href],
        ...L.story.map((p) => [p, "The story in the game", `${href}#story`]),
        [L.play, "In a match", `${href}#play`],
        ...L.moves.map(([name, p]) => [p, name, `${href}#play`, name]),
        [L.ult[1], L.ult[0], `${href}#play`, `${L.ult[0]} ultimate`],
        ...L.team.map(([name, ids, p]) => [p, name, `${href}#play`, `${name} team-up ${ids.map(nameOf).join(" ")}`]),
        ...L.screen.map((p) => [p, "On screen", `${href}#screen`]),
        ...L.comics.map((p) => [p, "In the comics", `${href}#comics`]),
        ...L.people.map(([id, p]) => [p, `With ${nameOf(id)}`, `${href}#people`, nameOf(id)]),
        ...(h.stories || []).map(([name, n]) => [`${name} is a short story in the game, from Season ${n}.`, "To read in the game", href]),
      ],
    });
  });
  R.seasons.filter((s) => s.name).forEach((s) => {
    const half = R.season.get(`${s.n}.5`);
    const href = `rivals.html#s${s.n}`;
    add({
      kind: "hero", borrowed: true, title: `Season ${s.n}: ${s.name}`, names: [s.name, `season ${s.n}`, `rivals season ${s.n}`], sub: `The story of Marvel Rivals, ${R.date(s.date)}`, href, lead: s.text,
      parts: [[s.text, "", href], half ? [half.text, `Season ${half.n}`, href] : [""]],
    });
  });

  PAGES.forEach(([href, title, text, names]) => add({ kind: "page", title, href, lead: text, names, parts: [[text, "", href]], w: 3 }));
  SPOTS.forEach(([href, title, sub, text, names]) => add({ kind: "page", title, sub, href, lead: text, names, parts: [[text, "", href]], w: 4 }));

  // Everyone with more than one version. Most versions have no page of their own, so this is the way to find them.
  // A name that's already something else's, like "Thor", only counts in full there.
  const taken = new Set(items.flatMap((e) => [e.title, ...e.names].map(nameKey)));
  X.people.forEach((p) => {
    const small = (s) => s.replace(/^(The|A|An|One|Another) /, (m) => m.toLowerCase());
    const href = `multiverse.html?q=${enc(p.name)}#versions`;
    const names = [p.name, p.aka, ...p.versions.map((v) => v.name)].flatMap((n) => [n, ...n.split(/, | and /)]).filter((n) => n && n !== "others");
    const worlds = [...new Set(p.versions.map((v) => small(v.w.one)))];
    add({
      kind: "ver", title: `Every version of ${small(p.name)}`, names: names.filter((n) => !taken.has(nameKey(n))), more: names.join(" "), href, face: X.faceOf(p), w: 2,
      sub: [p.aka.replace(/^the /, "The "), `${p.versions.length} versions`].filter(Boolean).join(", "),
      lead: `From ${worlds.length > 1 ? `${worlds.slice(0, -1).join(", ")} and ${worlds[worlds.length - 1]}` : worlds[0]}.`,
      parts: p.versions.map((v) => [
        `${fromText(v)} ${v.note}`, M.versionName(v), href,
        [M.versionName(v), v.by || (v.id && !v.member ? M.byId.get(v.id).actor : ""), titleOf(v.t), v.w.full, v.w.name, "world universe earth reality"].join(" "),
      ]),
    });
  });

  // Work out the searchable form once.
  items.forEach((e) => {
    e.t = index(e.title);
    e.a = index([...e.names, e.sub, e.more].join(" "));
    e.n = [...new Set([e.title, ...e.names].map(nameKey))];
    ["fate", "home"].forEach((k) => { if (e[k]) e[k] = { text: e[k][0], label: e[k][1], href: e[k][2] }; });
    e.p = e.parts.filter(([text]) => text).map(([text, label, href, extra]) => ({ text, label, href, i: index(`${text} ${extra || ""}`) }));
  });
  const nameWords = new Set(items.flatMap((e) => e.n.join(" ").split(" ")));

  /* ---------- reading the question ---------- */

  const SHORT = {
    ff: "fantastic four", f4: "fantastic four", gotg: "guardians of the galaxy", nwh: "no way home", iw: "infinity war", aou: "age of ultron",
    bnd: "brand new day", tfatws: "falcon and the winter soldier", spidey: "spider man", bp: "black panther", cw: "civil war", aos: "agents of shield",
    ironman: "iron man", blackpanther: "black panther", blackwidow: "black widow", drstrange: "doctor strange", dr: "doctor", rdj: "robert downey jr", doctordoom: "doctor doom", captainamerica: "captain america",
  };
  // Small words don't have to match, so whole questions work.
  const SMALL = new Set("a about actually after all an and any are as at be been before between by came can come comes coming could date dates did difference do does done ever for from get gets go going had happen happened happens has have he her him his how i if in into is it its just know like many mean means more most much of on one only or our out release released releases s she should explain explained much work works so some still tell than that the their them then there they this to too up us versus vs was we were what whats when where which while who whos whose why will with would you your".split(" "));
  const DIE = ["die", "dies", "died", "dying", "death", "deaths", "dead", "kill", "kills", "killed", "killer"];
  const LIVE = ["alive", "survive", "survives", "survived"];
  const WORLD = ["world", "worlds", "universe", "universes", "earth", "reality", "timeline"];
  const VARIANT = ["variant", "variants", "version", "versions"];
  const SAME = [
    DIE,
    LIVE,
    ["film", "films", "movie", "movies"],
    ["show", "shows", "series"],
    ["recast", "recasting", "replaced"],
    ["cancelled", "canceled", "cancel"],
    ["children", "kids", "sons", "twins"],
    ["doom", "dooms"],
    ["mr", "mister"],
    ["ms", "miss"],
    VARIANT,
  ];

  // "dead pool" and "end game" are one word in the guide.
  const joinUp = (words) => words.reduce((out, w) => {
    const last = out[out.length - 1] || "";
    if (last.length > 2 && w.length > 2 && nameWords.has(last + w)) out[out.length - 1] = last + w;
    else out.push(w);
    return out;
  }, []);

  function readQuery(raw) {
    const NUM = ["", "one", "two", "three", "four", "five", "six", "seven"];
    const typed = wordsOf(raw.replace(/-/g, " ").replace(/\b(fantastic|phase) ([1-7])\b/gi, (m, w, n) => `${w} ${NUM[n]}`));
    const words = joinUp(typed).flatMap((w) => (SHORT[w] || w).split(" "));
    let need = words.filter((w) => !SMALL.has(w));
    if (!need.length) need = words;
    const toks = [...new Set(need)].map((w) => {
      const same = SAME.find((g) => g.includes(w));
      // "owns" also finds "owned", unless it's a word from somebody's name, like "Thanos" or "The Marvels".
      const stem = same || nameWords.has(w) ? "" : (w.match(/^(.{3,}?)(?:s|es|ed|ing)$/) || [])[1];
      return { w, alts: same || (stem ? [w, stem] : [w]), whole: /^\d+$/.test(w) || !!same };
    });
    const phrase = words.join(" ");
    const rest = (asks) => {
      const about = toks.filter((t) => !asks(t));
      return about.length && about.length < toks.length ? about : null;
    };
    return {
      toks,
      // "is loki alive" and "who killed loki" ask for his status, "what universe is loki from" for his world.
      // These hold the rest of the words.
      fate: rest((t) => t.alts === DIE || t.alts === LIVE),
      home: rest((t) => WORLD.includes(t.w)),
      phrase,
      all: words.length,
      // "who is the watcher" asks for "watcher", but "what if" is a name as it stands.
      names: [phrase.replace(/^the (?=.)/, ""), need.join(" ")],
      variants: words.some((w) => VARIANT.includes(w)),
      when: words.some((w) => ["when", "release", "releases", "released", "upcoming", "coming", "date", "dates"].includes(w)),
    };
  }

  const hit = (hay, tok) => tok.alts.some((w) => hay.includes(tok.whole ? ` ${w} ` : ` ${w}`));
  const whole = (hay, tok) => tok.alts.some((w) => hay.includes(` ${w} `));

  // How well one entry answers the question, or null. `spare` words may be missing (used when nothing has them all).
  function rate(e, q, spare) {
    const named = q.names.findIndex((n) => e.n.includes(n)); // 0 is all they typed, 1 is without the small words: "she hulk" is She-Hulk first, then Hulk
    for (const k of ["fate", "home"]) {
      if (q[k] && e[k] && named < 0 && q[k].every((tok) => hit(e.t, tok))) return { e, s: 100 + 40 * q[k].length + e.w, p: e[k] };
    }
    let s = 0;
    const open = [];
    let inTitle = 0;
    q.toks.forEach((tok) => {
      if (hit(e.t, tok)) { s += whole(e.t, tok) ? 40 : 22; inTitle++; }
      else if (hit(e.a, tok)) s += whole(e.a, tok) ? 16 : 8;
      else open.push(tok);
    });
    if (named >= 0) s += e.borrowed ? 80 : named ? 200 : 220;
    else if (q.all > 1 && e.t.includes(` ${q.phrase}`)) s += 60;
    else if (q.all > 1 && e.a.includes(` ${q.phrase}`)) s += 30;
    if (inTitle === q.toks.length) s += 25;
    let best = null;
    let bs = 0;
    e.p.forEach((p) => {
      const got = open.filter((tok) => hit(p.i, tok)).length;
      if (open.length - got > (spare || 0)) return;
      let ps = got * 10;
      q.toks.forEach((tok) => { if (hit(p.i, tok)) ps += whole(p.i, tok) ? 3 : 2; });
      if (q.all > 1 && p.i.includes(` ${q.phrase}`)) ps += 12;
      if (ps > bs) { bs = ps; best = p; }
    });
    if (open.length > (spare || 0) && !best) return null;
    if (spare && open.length === q.toks.length && !best) return null;
    if (q.when && e.kind === "next") s += 40;
    const everyOne = q.variants && e.kind === "ver" && !open.length; // "loki variants" is about all of them, not the closest one
    if (everyOne) s += 80;
    return { e, s: s + bs + (s || bs ? e.w : 0), p: everyOne || (!open.length && inTitle === q.toks.length) ? null : best };
  }

  const search = (q, spare) => items.map((e) => rate(e, q, spare)).filter((r) => r && r.s > 0);

  /* ---------- typos ---------- */

  let vocab = null;
  function closest(word) {
    if (!vocab) {
      vocab = new Map();
      items.forEach((e) => (e.t + e.a).split(" ").forEach((w) => { if (w.length > 2 && !/^\d+$/.test(w)) vocab.set(w, (vocab.get(w) || 0) + 1); }));
    }
    const max = word.length < 4 ? 0 : word.length < 6 ? 1 : 2;
    let best = null;
    vocab.forEach((n, w) => {
      if (Math.abs(w.length - word.length) > max) return;
      const d = distance(word, w, max);
      if (d > max) return;
      const rank = d * 10 + (w[0] === word[0] ? 0 : 4) - Math.min(n, 9) / 10;
      if (!best || rank < best.rank) best = { w, rank };
    });
    return best ? best.w : "";
  }
  // Letters to add, drop, change or swap to turn one word into another.
  function distance(a, b, max) {
    let prev2 = [];
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], prev2[j - 2] + 1);
      }
      if (Math.min(...cur) > max) return max + 1;
      prev2 = prev;
      prev = cur;
    }
    return prev[b.length];
  }
  // "moonknight" is two words in the guide, side by side in a name.
  function takeApart(w) {
    for (let i = 2; i <= w.length - 2; i++) {
      const two = `${w.slice(0, i)} ${w.slice(i)}`;
      if (nameWords.has(w.slice(0, i)) && items.some((e) => e.n.some((n) => ` ${n} `.includes(` ${two} `)))) return two;
    }
    return "";
  }
  // The words that are nowhere in the guide, each swapped for one that is.
  const fixUnknown = (q) => q.phrase.split(" ").map((w) => {
    const tok = q.toks.find((t) => t.w === w);
    const known = !tok || items.some((e) => hit(e.t, tok) || hit(e.a, tok) || e.p.some((p) => hit(p.i, tok)));
    return known ? w : takeApart(w) || closest(w) || w;
  }).join(" ");
  // Or one word swapped for the nearest in a name that has the others: "scarlett witch" and "hank pim".
  function fixOne(q) {
    let best = { rank: Infinity, phrase: "" };
    if (q.toks.length > 1) q.toks.filter((t) => !t.whole && t.w.length > 2).forEach((tok) => {
      const max = tok.w.length < 6 ? 1 : 2;
      items.forEach((e) => {
        [e.t, e.t + e.a].forEach((name, i) => {
          if (!q.toks.every((t) => t === tok || hit(name, t))) return;
          name.split(" ").forEach((w) => {
            if (w[0] !== tok.w[0] || Math.abs(w.length - tok.w.length) > max) return;
            const d = distance(tok.w, w, max);
            const rank = d * 10 + i * 12;
            if (d && d <= max && rank < best.rank) best = { rank, phrase: q.phrase.split(" ").map((x) => (x === tok.w ? w : x)).join(" ") };
          });
        });
      });
    });
    return best.phrase;
  }
  // What they probably meant, as long as that finds something.
  function fixTypos(q) {
    for (const fix of [fixOne, fixUnknown]) {
      const phrase = fix(q);
      const found = phrase && phrase !== q.phrase ? search(readQuery(phrase)) : [];
      if (found.length) return { phrase, found };
    }
    return null;
  }

  /* ---------- showing results ---------- */

  const isHit = (word, toks) => toks.some((t) => t.alts.some((w) => (t.whole ? word === w : word.startsWith(w))));

  function mark(text, all) {
    let out = "";
    let at = 0;
    // "war" lights up "warning" only when there's no "war" in the text itself.
    const here = new Set(wordsOf(text));
    const toks = all.map((t) => (t.alts.some((w) => here.has(w)) ? { alts: t.alts, whole: true } : t));
    for (const m of text.matchAll(/[\p{L}\p{N}]+(?:['’‘.-][\p{L}\p{N}]+)*/gu)) {
      const parts = m[0].split("-");
      const joined = parts.length > 1 && isHit(fold(m[0].replace(/-/g, "")), toks);
      const html = joined ? `<mark>${esc(m[0])}</mark>`
        : parts.map((p) => (isHit(fold(p), toks) || (/^\p{L}['’]/u.test(p) && isHit(fold(p.slice(2)), toks)) ? `<mark>${esc(p)}</mark>` : esc(p))).join("-");
      out += esc(text.slice(at, m.index)) + html;
      at = m.index + m[0].length;
    }
    return out + esc(text.slice(at));
  }

  // About two lines of the text, around the spot with the most of the words.
  function snippet(raw, toks) {
    const s = plain(raw);
    const size = 200;
    if (s.length <= size + 30) return mark(s, toks);
    const hits = [...s.matchAll(WORD)].map((m) => ({ at: m.index, n: toks.findIndex((t) => isHit(fold(m[0]), [t])) })).filter((h) => h.n >= 0);
    let from = 0;
    let most = 0;
    hits.forEach((h, i) => {
      const got = new Set(hits.slice(i).filter((x) => x.at < h.at + size - 50).map((x) => x.n)).size;
      if (got > most) { most = got; from = h.at; }
    });
    let start = from < 70 ? 0 : from - 50;
    if (start) start = s.indexOf(" ", start) + 1;
    let end = Math.min(s.length, start + size);
    if (end < s.length) end = s.lastIndexOf(" ", end);
    return `${start ? "… " : ""}${mark(s.slice(start, end), toks)}${end < s.length ? " …" : ""}`;
  }

  const state = { q: "", kind: "", open: new Set() };
  const SHOWN = 5;
  let last = { found: [], groups: [], q: null };

  function hitHTML(r, toks) {
    const { e, p } = r;
    const face = e.hero ? R.gamePic(e.hero) : e.face ? M.portraitHTML(M.byId.get(e.face)) : "";
    const text = p ? p.text : e.lead;
    return `<li><a class="sr-hit" href="${esc(p ? p.href : e.href)}">${face}<span>
        <b>${mark(e.title, toks)}</b>${e.sub ? ` <span class="soft">${mark(plain(e.sub), toks)}</span>` : ""}
        ${text ? `<span class="sr-text">${p && p.label ? `<strong>${esc(p.label)}.</strong> ` : ""}${snippet(text, toks)}</span>` : ""}
      </span></a></li>`;
  }

  function groupHTML(g) {
    const only = state.kind === g.kind;
    const open = only || state.open.has(g.kind);
    const list = open ? g.list : g.list.slice(0, SHOWN);
    const rest = g.list.length - list.length;
    return `<section class="sr-group" data-kind="${g.kind}" aria-labelledby="sr-${g.kind}">
        <h2 class="small" id="sr-${g.kind}">${esc(kindName[g.kind])} <span class="count">${g.list.length}</span></h2>
        <div><ol>${list.map((r) => hitHTML(r, last.q.toks)).join("")}</ol>
        ${rest ? `<button type="button" class="btn light" data-more="${g.kind}">Show ${rest} more</button>` : ""}</div>
      </section>`;
  }

  const out = $("sr-out");
  const chips = $("sr-kinds");
  const say = $("sr-say");

  function draw() {
    const { groups, found } = last;
    if (state.kind && !groups.some((g) => g.kind === state.kind)) state.kind = "";
    chips.hidden = groups.length < 2;
    chips.innerHTML = [["", "Everything", found.length], ...groups.map((g) => [g.kind, kindName[g.kind], g.list.length])]
      .map(([k, name, n]) => `<button type="button" data-kind="${k}" aria-pressed="${k === state.kind}">${esc(name)}<small>${n}</small></button>`).join("");
    out.innerHTML = groups.filter((g) => !state.kind || g.kind === state.kind).map(groupHTML).join("");
    M.observePortraits(out);
  }

  function run(raw) {
    state.q = raw.trim();
    state.open.clear();
    document.title = state.q ? `${state.q} · Search · MCU Field Guide` : "MCU Field Guide · Search";
    $("sr-start").hidden = !!state.q;
    $("sr-tries").hidden = !!state.q;
    if (!state.q) {
      last = { found: [], groups: [], q: null };
      chips.hidden = true;
      out.innerHTML = "";
      say.textContent = "";
      return;
    }
    let q = readQuery(state.q);
    let found = q.toks.length ? search(q) : [];
    let note = "";
    if (!found.length && q.toks.length) {
      const fixed = fixTypos(q);
      if (fixed) {
        q = readQuery(fixed.phrase);
        found = fixed.found;
        note = `Nothing for “${state.q}”. Showing “${fixed.phrase}” instead.`;
      } else if (q.toks.length > 1) {
        found = search(q, Math.max(1, q.toks.length - 2)).sort((a, b) => b.s - a.s).slice(0, 30);
        if (found.length) note = "Nothing has all of those words together. These come closest.";
      }
    }
    found.sort((a, b) => b.s - a.s);
    const groups = [];
    found.forEach((r) => {
      let g = groups.find((x) => x.kind === r.e.kind);
      if (!g) groups.push((g = { kind: r.e.kind, list: [] }));
      g.list.push(r);
    });
    // The group with the best answer comes first; ties go to the order in KINDS.
    const order = KINDS.map((k) => k[0]);
    groups.sort((a, b) => b.list[0].s - a.list[0].s || order.indexOf(a.kind) - order.indexOf(b.kind));
    last = { found, groups, q };
    say.textContent = found.length ? note || `${found.length.toLocaleString()} ${found.length === 1 ? "result" : "results"}` : "";
    draw();
    if (!found.length) out.innerHTML = `<div class="empty"><b>Nothing found for “${esc(state.q)}”</b>Try fewer words, or a name, a film or a place.</div>`;
  }

  /* ---------- wiring ---------- */

  const box = $("sr-q");

  function remember() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.kind) p.set("in", state.kind);
    const s = p.toString();
    // Some browsers refuse this for a page opened straight from disk. The search still works.
    try { history.replaceState(null, "", s ? `?${s}` : location.pathname); } catch (e) { /* refused */ }
  }

  let timer;
  box.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { run(box.value); remember(); }, 90);
  });
  $("sr-form").addEventListener("submit", (e) => {
    e.preventDefault();
    clearTimeout(timer);
    run(box.value);
    remember();
  });

  chips.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.kind = b.dataset.kind;
    draw();
    remember();
    chips.querySelector('[aria-pressed="true"]').focus();
  });

  out.addEventListener("click", (e) => {
    const b = e.target.closest("[data-more]");
    if (!b) return;
    state.open.add(b.dataset.more);
    const had = b.closest(".sr-group").querySelectorAll(".sr-hit").length;
    draw();
    const now = out.querySelectorAll(`[data-kind="${b.dataset.more}"] .sr-hit`);
    if (now[had]) now[had].focus();
  });

  // Up and down move through the results.
  document.addEventListener("keydown", (e) => {
    if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || e.ctrlKey || e.metaKey || e.altKey) return;
    const hits = [...out.querySelectorAll(".sr-hit")];
    const at = hits.indexOf(document.activeElement);
    if (at < 0 && document.activeElement !== box) return;
    const to = at + (e.key === "ArrowDown" ? 1 : -1);
    if (to >= hits.length) return;
    e.preventDefault();
    (to < 0 ? box : hits[to]).focus();
  });

  $("sr-tries").addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    box.value = a.textContent;
    run(box.value);
    remember();
    box.focus();
  });

  $("sr-pages").innerHTML = PAGES.map(([href, title, text]) => `<li><h3><a href="${href}">${esc(title)}</a></h3><p>${esc(text)}</p></li>`).join("");

  const params = new URLSearchParams(location.search);
  state.kind = params.get("in") || "";
  box.value = params.get("q") || "";
  run(box.value);
  if (!box.value) box.focus();
})();
