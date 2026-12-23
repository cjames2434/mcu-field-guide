/* MCU Field Guide — shared helpers used by every page. Needs data/characters.js and data/faces.js loaded first. */
(function () {
  "use strict";

  const DATA = window.MCU_DATA || { characters: [] };
  const MCU = (window.MCU = {});

  MCU.data = DATA;
  MCU.chars = DATA.characters;
  MCU.byId = new Map(MCU.chars.map((c) => [c.id, c]));

  /* ---------- text helpers ---------- */

  MCU.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[ch]));
  };

  // Split on " / " only when it's outside parentheses, so
  // "Tony Stark / Iron Man (main MCU)" -> ["Tony Stark", "Iron Man (main MCU)"]
  // but "Loki (2012 variant / God of Stories)" stays whole.
  MCU.splitSlash = function (text) {
    const parts = [];
    let depth = 0;
    let cur = "";
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === "(") depth++;
      else if (ch === ")") depth = Math.max(0, depth - 1);
      if (depth === 0 && text.startsWith(" / ", i)) {
        parts.push(cur.trim());
        cur = "";
        i += 2;
        continue;
      }
      cur += ch;
    }
    parts.push(cur.trim());
    return parts.filter(Boolean);
  };

  MCU.nameParts = function (c) {
    const parts = MCU.splitSlash(c.character);
    return { name: parts[0], alias: parts.slice(1).join(" / ") };
  };

  // A short name that still tells apart characters who share one
  // ("Peter Parker (Tobey Maguire)" vs "Peter Parker (Tom Holland)").
  let nameCounts = null;
  MCU.shortName = function (c) {
    if (!nameCounts) {
      nameCounts = new Map();
      MCU.chars.forEach((x) => {
        const n = MCU.nameParts(x).name;
        nameCounts.set(n, (nameCounts.get(n) || 0) + 1);
      });
    }
    const name = MCU.nameParts(c).name;
    if (nameCounts.get(name) < 2) return name;
    const paren = String(c.character).match(/\(([^()]+)\)\s*$/);
    return `${name} (${paren ? paren[1] : String(c.actor).split(",")[0]})`;
  };

  MCU.initials = function (c) {
    const base = MCU.nameParts(c).name
      .replace(/\([^)]*\)/g, " ")
      .replace(/['"‘’“”]/g, "")
      .replace(/&/g, " ");
    const words = base.split(/[\s-]+/).filter((w) => /^[A-Za-z]/.test(w));
    const skip = new Set(["von", "van", "de", "the", "of", "and", "variant", "variants"]);
    const main = words.filter((w) => !skip.has(w.toLowerCase()));
    const pick = main.length ? main : words;
    if (!pick.length) return "?";
    if (pick.length === 1) return pick[0][0].toUpperCase();
    return (pick[0][0] + pick[pick.length - 1][0]).toUpperCase();
  };

  MCU.isBlank = (v) => v == null || v === "" || v === "—" || v === "-";

  /* ---------- search boxes (search.html has its own way, in search.js) ---------- */

  // Only the words: no capitals, accents, apostrophes, dots or hyphens, so "T’Challa" is tchalla, "S.H.I.E.L.D." is
  // shield and "X-Men" is x men. "Dr." and "Mr." are written out, because people type either.
  MCU.words = (s) => String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f'’‘.]/g, "").toLowerCase()
    .replace(/&/g, " and ").replace(/[^\p{L}\p{N}]+/gu, " ").replace(/\bdr\b/g, "doctor").replace(/\bmr\b/g, "mister").trim();
  const together = (s) => MCU.words(s).replace(/ /g, "");

  // Something to search in: a text, or a list of them. Hyphenated words are also there as one (spiderman, xmen), and so
  // are the names that come with it (ironman). The | keeps words apart that only stand side by side in a list.
  MCU.searchable = function (text, names) {
    const list = [].concat(text).filter(Boolean);
    const hyphened = list.join(" ").match(/[\p{L}\p{N}'’.]+(?:-[\p{L}\p{N}'’.]+)+/gu) || [];
    return { words: ` ${list.join(",").split(/[,;]/).map(MCU.words).join(" | ")} `, joined: ` ${hyphened.concat(names || []).map(together).join(" ")} ` };
  };

  // What somebody typed, as a test for the things it's looked for in. The words side by side come first: "the thing" is
  // Ben Grimm. If that's nowhere, each word has to start a word: "ant" finds Ant-Man, and not "want". And if that's
  // nowhere either, they can be in the middle of one ("monger").
  MCU.finder = function (typed, all) {
    const say = String(typed).replace(/\b(fantastic) 4\b/i, "$1 four");
    const has = (w, before) => (t) => t.words.includes(before + w) || t.joined.includes(` ${w.replace(/ /g, "")}`);
    const words = say.split(/\s+/).map(MCU.words).filter(Boolean);
    const each = (before) => (t) => words.every((w) => has(w, before)(t)) || t.words.includes(` ${together(say)}`); // "wanda vision"
    const ways = [has(MCU.words(say), " "), each(" "), each("")];
    return ways.find((way) => all.some(way)) || ways[0];
  };

  /* ---------- groupings for filters ---------- */

  // cls: a cover in that color. pic: what it does to their picture. Color is life in this guide:
  // the dead are black and white, and the ones Doom keeps have gone green.
  MCU.STATUS = [
    { key: "Alive", cls: "s-alive", pic: "" },
    { key: "On Battleworld", cls: "s-battleworld", pic: "" },
    { key: "Captured by Doom", cls: "s-captured", pic: "is-held", words: "In Doom's vault" },
    { key: "Presumed dead", cls: "s-dead", pic: "is-dead" },
    { key: "Dead", cls: "s-dead", pic: "is-dead" },
    { key: "Unknown", cls: "s-unknown", pic: "" },
  ];

  MCU.statusGroup = function (c) {
    const t = String(c.status || "").toLowerCase();
    if (t.startsWith("alive")) return "Alive";
    if (t.startsWith("on battleworld")) return "On Battleworld";
    if (t.startsWith("captured")) return "Captured by Doom";
    if (t.includes("presumed dead")) return "Presumed dead";
    if (t.startsWith("dead")) return "Dead";
    return "Unknown";
  };

  const statusOf = (c) => MCU.STATUS.find((s) => s.key === MCU.statusGroup(c)) || MCU.STATUS[5];
  MCU.statusClass = (c) => statusOf(c).cls;
  MCU.statusWords = (c) => statusOf(c).words || statusOf(c).key;

  MCU.DOOM_ORDER = [
    "Doom himself",
    "Doom's followers",
    "Yes – serves in his court",
    "Yes – captured in his vault",
    "Partly – trapped, remembers",
    "No – free of Doom",
    "Killed in Doomsday",
    "Presumed dead in Doomsday",
    "Unclear",
    "Died before Doomsday",
    "Not in the film",
  ];

  MCU.BLIP_ORDER = ["Yes – dusted", "No – survived", "Not stated", "N/A"];

  MCU.SW_ORDER = [
    "Confirmed by Marvel",
    "Confirmed by the actor",
    "Reported",
    "Expected or rumored",
    "Not announced",
    "Says he's not in it",
    "Not listed",
  ];

  MCU.COMEBACK_ORDER = ["Already back", "Strong", "Possible", "Slim", "N/A – not dead"];

  MCU.IN_DOOMSDAY_ORDER = ["Yes", "Post-credits only", "No"];

  MCU.inDoomsdayGroup = function (c) {
    const t = String(c.inDoomsday || "").toLowerCase();
    if (t.startsWith("yes")) return "Yes";
    if (t.startsWith("post-credits")) return "Post-credits only";
    return "No";
  };

  MCU.secretWarsValue = (c) => (MCU.isBlank(c.secretWars) ? "Not listed" : c.secretWars);

  MCU.teams = (c) => MCU.splitSlash(String(c.team || "Misc."));

  /* ---------- pictures ---------- */

  MCU.IMG_EXTS = ["jpg", "png", "webp", "jpeg"];
  // True when the guide is opened from this PC. Tips on adding pictures only show then.
  MCU.isLocal = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  MCU.imagePath = (id, ext) => `images/${id}.${ext || "jpg"}`;

  // A picture of someone, cropped around their face (data/faces.js) whatever shape its box is. How big the face is
  // and where it sits come from the page's styles: --share, --tx and --ty. Until the picture is there, their initials show.
  // plain: keep the color, whatever has become of them. look: "is-dead" or "is-held", to say which.
  MCU.portraitHTML = function (c, opts) {
    const f = (window.MCU_FACES || {})[c.id];
    const o = opts || {};
    const look = o.look || (o.plain ? "" : statusOf(c).pic);
    return `<span class="pic${look ? " " + look : ""}" data-img-id="${MCU.esc(c.id)}"${f ? ` style="--x:${f[0] / 100};--y:${f[1] / 100};--s:${f[2] / 100}"` : ""}><span class="pic-blank" aria-hidden="true">${MCU.esc(MCU.initials(c))}</span></span>`;
  };

  // Just initials, for people and places without a picture.
  MCU.blankHTML = (name) => `<span class="pic" data-img-state="none"><span class="pic-blank" aria-hidden="true">${MCU.esc(/^[A-Z]{1,2}$/.test(name) ? name : MCU.initials({ character: name }))}</span></span>`;

  // Try each extension in turn; on success show the picture, otherwise keep the placeholder.
  MCU.loadPortrait = function (el, alt) {
    if (!el || el.dataset.imgState) return;
    el.dataset.imgState = "loading";
    const id = el.dataset.imgId;
    const img = new Image();
    img.alt = alt || "";
    img.decoding = "async";
    let i = 0;
    img.onload = () => {
      el.classList.add("has-img");
      el.dataset.imgState = "loaded";
    };
    img.onerror = () => {
      i++;
      if (i < MCU.IMG_EXTS.length) img.src = MCU.imagePath(id, MCU.IMG_EXTS[i]);
      else {
        el.dataset.imgState = "none";
        img.remove();
        el.dispatchEvent(new CustomEvent("nopicture", { bubbles: true }));
      }
    };
    el.prepend(img);
    img.src = MCU.imagePath(id, MCU.IMG_EXTS[0]);
  };

  // Load portraits as they scroll into view. The name is always written beside the picture, so most need no alt text.
  MCU.observePortraits = function (root, altFor) {
    altFor = altFor || (() => "");
    const els = Array.from(root.querySelectorAll(".pic[data-img-id]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => MCU.loadPortrait(el, altFor(el)));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          io.unobserve(e.target);
          MCU.loadPortrait(e.target, altFor(e.target));
        }
      });
    }, { rootMargin: "400px 0px" });
    els.forEach((el) => io.observe(el));
  };

  // The pages are written by their scripts, so what an address's # points to isn't there yet when the browser looks
  // for it. This goes there once it is, and again when the lettering has loaded, because that moves things.
  MCU.landOn = function (el) {
    if (!el) return;
    el.scrollIntoView();
    if (!document.fonts || document.fonts.status === "loaded") return;
    let left = false;
    ["wheel", "touchstart", "pointerdown", "keydown"].forEach((t) => window.addEventListener(t, () => { left = true; }, { once: true, passive: true }));
    document.fonts.ready.then(() => { if (!left) el.scrollIntoView(); });
  };
  // The id that an address's # names, and the part of the page that has it, if there is one.
  MCU.hashId = function (hash) {
    const id = (hash == null ? location.hash : hash).slice(1);
    try { return decodeURIComponent(id); } catch (e) { return id; } // not one of ours
  };
  MCU.fromHash = () => document.getElementById(MCU.hashId());

  // For a page with filters: a link to something they've hidden would do nothing. `unhide` gets the id that a link on the
  // page or the address points to, and if the filters are in the way, takes them off and returns true.
  MCU.keepReachable = function (unhide) {
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) unhide(MCU.hashId(a.hash)); // then the browser goes there
    });
    window.addEventListener("hashchange", () => { if (unhide(MCU.hashId())) MCU.landOn(MCU.fromHash()); });
    unhide(MCU.hashId());
    MCU.landOn(MCU.fromHash());
  };

  /* ---------- lore text ---------- */

  // Lore files (data/lore/*.js) add entries to window.MCU_LORE, keyed by character id.
  MCU.lore = window.MCU_LORE || {};

  const LINK_RE = /\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g;

  const TITLE_LINK_RE = /\{\{([a-z0-9-]+)\|([^}]+)\}\}/g;

  // What came of a credits scene. The label beside it already says "Dropped", so the text needn't.
  MCU.payoffHTML = function (s) {
    const text = String(s.payoff || "").replace(/^Dropped(?:[.:,]\s*|$)/, "");
    return MCU.rich(text.charAt(0).toUpperCase() + text.slice(1));
  };

  // Lore uses three bits of markup: _Film Title_ for italics,
  // [[character-id|shown text]] for a link to another character's page, and
  // {{title-id|shown text}} for a link to a film or show's page. "X-Men" and "Earth-838" stay on one line.
  MCU.rich = function (text) {
    return MCU.esc(text)
      .replace(/_([^_]+)_/g, "<em>$1</em>")
      .replace(LINK_RE, (m, id, label) => MCU.byId.has(id)
        ? `<a href="character.html?id=${encodeURIComponent(id)}">${label}</a>`
        : label)
      .replace(TITLE_LINK_RE, (m, id, label) => MCU.titleById.has(id)
        ? `<a href="title.html?id=${encodeURIComponent(id)}">${label}</a>`
        : label)
      .replace(/(<[^>]*>)|\b(?:X-[A-Z]\w*|Earth-\d\w*)/g, (m, tag) => tag || `<span class="nb">${m}</span>`);
  };

  MCU.linkedIds = function (text) {
    const seen = [];
    String(text || "").replace(LINK_RE, (m, id) => {
      if (MCU.byId.has(id) && !seen.includes(id)) seen.push(id);
      return m;
    });
    return seen;
  };

  MCU.formatDate = function (iso) {
    const d = new Date(iso + "T12:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  };

  /* ---------- films and shows (data/titles.js) ---------- */

  MCU.TITLES = (window.MCU_TITLES || []).slice().sort((a, b) => a.released.localeCompare(b.released));
  MCU.titleById = new Map(MCU.TITLES.map((t) => [t.id, t]));
  MCU.TITLE_GROUPS = window.MCU_TITLE_GROUPS || [];
  MCU.WATCH_PATHS = window.MCU_WATCH_PATHS || [];
  MCU.titleText = window.MCU_TITLE_TEXT || {};

  const titleByName = new Map();
  MCU.TITLES.forEach((t) => {
    titleByName.set(t.title, t);
    (t.match || []).forEach((m) => titleByName.set(m, t));
  });
  // Longest names first, so "Spider-Man: No Way Home" wins over "Spider-Man".
  const titleNames = Array.from(titleByName.keys()).sort((a, b) => b.length - a.length);

  // Finds the title a name refers to: exact first, then the longest title it starts with
  // ("Daredevil: Born Again season 1" -> Daredevil: Born Again).
  MCU.findTitle = function (name) {
    const n = String(name || "").trim();
    if (titleByName.has(n)) return titleByName.get(n);
    const hit = titleNames.find((k) => n.startsWith(k + " ") || n.startsWith(k + ","));
    return hit ? titleByName.get(hit) : null;
  };

  // "Loki (season 1)" -> { t: Loki, note: "season 1" }
  MCU.parseAppearance = function (raw) {
    const s = String(raw || "");
    const i = s.indexOf(" (");
    const base = (i >= 0 ? s.slice(0, i) : s).trim();
    let note = i >= 0 ? s.slice(i + 2).replace(/\)\s*\(/g, "; ").replace(/\)\s*$/, "") : "";
    const t = MCU.findTitle(base);
    // "Daredevil: Born Again season 2" -> keep "season 2" as the note.
    if (t && base !== t.title && base.startsWith(t.title)) {
      const extra = base.slice(t.title.length).replace(/^[\s,]+/, "");
      if (extra) note = note ? `${extra}; ${note}` : extra;
    }
    if (/^\d{4}(–\d{4})?$/.test(note)) note = ""; // "(2002)" only tells films apart
    return { t, base, note };
  };

  MCU.titleYear = (t) => t.years || t.released.slice(0, 4);

  MCU.releaseLabel = function (t) {
    const r = t.released;
    if (/^\d{4}-\d{2}-\d{2}$/.test(r)) {
      return new Date(r + "T12:00:00").toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    }
    if (/^\d{4}-\d{2}$/.test(r)) {
      return new Date(r + "-15T12:00:00").toLocaleDateString(undefined, { year: "numeric", month: "long" });
    }
    return r;
  };

  MCU.groupOf = (t) => MCU.TITLE_GROUPS.find((g) => g.key === t.group) || null;

  // title id -> [{ c, note }], in the order characters appear in the data.
  let castIndex = null;
  MCU.castOf = function (titleId) {
    if (!castIndex) {
      castIndex = new Map();
      MCU.chars.forEach((c) => (c.appearances || []).forEach((a) => {
        const p = MCU.parseAppearance(a);
        if (!p.t) return;
        if (!castIndex.has(p.t.id)) castIndex.set(p.t.id, []);
        const list = castIndex.get(p.t.id);
        const same = list.find((x) => x.c === c);
        if (same) { if (p.note && !same.note.includes(p.note)) same.note = same.note ? `${same.note}; ${p.note}` : p.note; }
        else list.push({ c, note: p.note });
      }));
    }
    const own = castIndex.get(titleId) || [];
    const films = (MCU.titleById.get(titleId) || {}).films;
    if (!films) return own;
    // A page for a whole series lists everyone from its films.
    const all = own.slice();
    films.forEach((id) => (castIndex.get(id) || []).forEach(({ c }) => { if (!all.some((x) => x.c === c)) all.push({ c, note: "" }); }));
    return all;
  };

  // A link to a title page for one "Main appearances" entry, with its note.
  MCU.appearanceHTML = function (raw) {
    const p = MCU.parseAppearance(raw);
    if (!p.t) return MCU.esc(raw);
    const label = p.t.title === "Fox X-Men films" || p.t.kind === "Films" ? p.t.title : `${p.t.title} (${MCU.titleYear(p.t)})`;
    return `<a href="title.html?id=${encodeURIComponent(p.t.id)}">${MCU.esc(label)}</a>${p.note ? ` <small>${MCU.esc(p.note)}</small>` : ""}`;
  };

  /* ---------- glossary (data/glossary.js) ---------- */

  MCU.GLOSS = window.MCU_GLOSSARY || [];
  MCU.glossById = new Map(MCU.GLOSS.map((g) => [g.id, g]));

  let glossRe = null;
  let glossByPhrase = null;
  function buildGlossIndex() {
    glossByPhrase = new Map();
    MCU.GLOSS.forEach((g) => (g.link || []).forEach((p) => glossByPhrase.set(p, g)));
    const phrases = Array.from(glossByPhrase.keys()).sort((a, b) => b.length - a.length)
      .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    glossRe = phrases.length ? new RegExp(`(?<![\\w-])(${phrases.join("|")})(?![\\w-])`, "g") : null;
  }

  // The first sentence of a glossary entry, for link tooltips.
  MCU.glossShort = function (g) {
    const first = String((g.def || [""])[0]).replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, "$1")
      .replace(/\{\{[a-z0-9-]+\|([^}]+)\}\}/g, "$1").replace(/_([^_]+)_/g, "$1");
    const m = first.match(/^.+?[.!?](?=\s|$)/);
    return m ? m[0] : first;
  };

  // Links the first mention of each glossary term inside `root` to its entry.
  // `used` (a Set of term ids) can be shared between calls so a term is only linked once per page.
  MCU.glossify = function (root, used) {
    if (!root || !MCU.GLOSS.length) return used;
    if (!glossRe) buildGlossIndex();
    if (!glossRe) return used;
    used = used || new Set();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement && n.parentElement.closest("a, em, i, cite, h1, h2, h3, h4, button, label, .no-gloss"))
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const text = node.nodeValue;
      glossRe.lastIndex = 0;
      let m;
      let last = 0;
      let frag = null;
      while ((m = glossRe.exec(text))) {
        const g = glossByPhrase.get(m[1]);
        if (!g || used.has(g.id)) continue;
        used.add(g.id);
        frag = frag || document.createDocumentFragment();
        frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const a = document.createElement("a");
        a.className = "gloss";
        a.href = `glossary.html#${g.id}`;
        a.title = MCU.glossShort(g);
        a.textContent = m[1];
        frag.appendChild(a);
        last = m.index + m[1].length;
      }
      if (frag) {
        frag.appendChild(document.createTextNode(text.slice(last)));
        node.parentNode.replaceChild(frag, node);
      }
    });
    return used;
  };

  /* ---------- small shared pieces ---------- */

  // The name without a note in brackets at the end: "Peter Parker (Tom Holland)" -> "Peter Parker".
  MCU.plainName = (name) => String(name).replace(/\s*\([^()]*\)\s*$/, "") || String(name);

  // A name that won't break a line inside "X-Men", "B-15" or "Spider-Man".
  MCU.nameHTML = (s) => MCU.esc(s).replace(/(?<![\w-])\w{1,7}-\w{1,4}(?![\w-])/g, `<span class="nb">$&</span>`);

  // Long names that get a hyphen where they're wider than the picture they're under, on a small phone. Takes HTML.
  MCU.softBreaks = (name) => name.replace(/([^\s<>]*(?:Cassan|Dark|Evolu|Grand|Kill|Mac|Night|Poin|Roma|Thunder))((?:dra|holme|tionary|master|monger|Taggert|crawler|dexter|noff|bolt)[^\s<>]*)/g, `<span class="long">$1&shy;$2</span>`);

  // A small face with a name under or beside it, linking to a character page.
  MCU.faceHTML = function (c) {
    return `<a class="face" href="character.html?id=${encodeURIComponent(c.id)}" title="${MCU.esc(c.character)}">${MCU.portraitHTML(c)}<b>${MCU.nameHTML(MCU.shortName(c))}</b></a>`;
  };

  // Lots of people in little space: faces with the names under them.
  MCU.tilesHTML = (people) => `<ul class="tiles">${people.map((c) => `<li><a class="tile" href="character.html?id=${encodeURIComponent(c.id)}">${MCU.portraitHTML(c)}<b>${MCU.softBreaks(MCU.nameHTML(MCU.shortName(c)))}</b></a></li>`).join("")}</ul>`;

  // A cut gem in the color of an Infinity Stone. big: with all its facets.
  MCU.gemHTML = function (color, big) {
    if (!big) return `<svg class="gem" viewBox="0 0 24 24" aria-hidden="true" style="--g:${color}"><path d="M12 1.5 20.5 7v10L12 22.5 3.5 17V7z"/><path class="a" d="M12 1.5 20.5 7 12 11.5 3.5 7z"/><path class="b" d="M12 11.5v11L3.5 17V7z"/></svg>`;
    const out = [[30, 0], [70, 0], [100, 30], [100, 90], [70, 120], [30, 120], [0, 90], [0, 30]];
    const top = [[38, 25], [62, 25], [78, 41], [78, 79], [62, 95], [38, 95], [22, 79], [22, 41]];
    const light = [.55, .24, -.12, -.36, -.48, -.3, .06, .38]; // + catches the light, - is in the shade
    const facet = (points, l) => `<path fill="${l > 0 ? "#fff" : "#000"}" opacity="${Math.abs(l)}" d="M${points.map((p) => p.join(" ")).join("L")}z"/>`;
    return `<svg class="gem big" viewBox="0 0 100 120" aria-hidden="true" style="--g:${color}"><path d="M${out.map((p) => p.join(" ")).join("L")}z"/>${
      light.map((l, i) => facet([out[i], out[(i + 1) % 8], top[(i + 1) % 8], top[i]], l)).join("")}${facet([top[0], top[1], [22, 65], top[7]], .3)}</svg>`;
  };

  // People as a strip of slanted panels, like a tier on a comic page. On a phone, more than four go on two tiers.
  MCU.tiers = (n) => (n < 5 ? "" : n === 5 || n === 6 || n === 9 ? " in-3" : " in-4");
  // The name as it fits on a panel: no nickname, and only first names for Doom's wife and son.
  const panelName = (c) => MCU.softBreaks(MCU.nameHTML(MCU.plainName(MCU.nameParts(c).name).replace(/ '[^']+'(?= )/, "").replace(/ & (\w+) von Doom$/, " &\u00a0$1")));
  MCU.panelsHTML = function (people, opts) {
    const o = opts || {};
    return `<div class="panels${MCU.tiers(people.length)}"${o.label ? ` role="group" aria-label="${MCU.esc(o.label)}"` : ""}>${people.map((c) =>
      `<a href="character.html?id=${encodeURIComponent(c.id)}">${MCU.portraitHTML(c, o)}<b>${panelName(c)}</b></a>`).join("")}</div>`;
  };

  /* ---------- cover lettering ---------- */

  // How wide each capital is in the cover lettering, as a share of its height. Anything not listed counts as .5.
  const WIDTHS = { A: .53, C: .513, D: .509, E: .462, F: .402, G: .543, H: .513, I: .263, J: .453, K: .51, L: .432, M: .705, N: .518, O: .554, P: .485, Q: .554, S: .469, T: .475, W: .729, Y: .481, Z: .475, "-": .24, "'": .213, "’": .213, ".": .222, ":": .222, "&": .566, "!": .266, 1: .371, 2: .427, 3: .44, 4: .435, 5: .437, 6: .445, 7: .389, 8: .432, 9: .445, 0: .444 };
  const wide = (word) => Array.from(word.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase()).reduce((n, ch) => n + (WIDTHS[ch] || .5), 0);

  // Lettering for the title on a cover. Tries every way to break it into lines and keeps the one that can be set
  // biggest, without leaving a small word or a number hanging. Returns the lines, and len: how wide the longest is,
  // in letter heights, so the styles can make it as big as fits. tall: for an upright shape, like a comic's cover.
  const SMALL = /^(a|an|and|of|the|in|to|for|no|far|from|vs\.?|von|van|de|[a-z]\.|&|\d+|ii|iii)$/i;
  MCU.coverHTML = function (text, tall) {
    const [w, h] = tall ? [3, 4.2] : [4.4, 3.5];
    const words = String(text).split(/\s+/).filter(Boolean);
    const lineWidth = (l) => l.reduce((n, w, i) => n + (i ? .18 : 0) + wide(w), 0);
    let best = null;
    (function go(i, lines) {
      if (i === words.length) {
        const sizes = lines.map(lineWidth);
        const len = Math.max(...sizes);
        let cost = Math.max(len / w, lines.length / h) + (len - Math.min(...sizes)) * .02 + lines.length * .001;
        lines.forEach((l, n) => {
          const end = l[l.length - 1];
          if (n < lines.length - 1 && SMALL.test(end) && (l.length > 1 || n)) cost += .22;
          if (l.length === 1 && SMALL.test(end) && (n || end !== "The")) cost += .22;
          if (l.slice(0, -1).some((w) => /[:!]$/.test(w))) cost += .3;
        });
        if (!best || cost < best.cost) best = { cost, len, lines };
        return;
      }
      if (lines.length === 5) return;
      for (let j = i + 1; j <= words.length; j++) go(j, lines.concat([words.slice(i, j)]));
    })(0, []);
    return { len: Math.max(1, best.len).toFixed(2), lines: best.lines.length, html: best.lines.map((l) => MCU.esc(l.join(" "))).join("<br>") };
  };

  /* ---------- who is from which world (assets/worlds.js) ---------- */

  // A world's name, linked to the multiverse page.
  MCU.worldHTML = (w, name) => `<a href="${MCU.esc(w.url)}">${MCU.esc(name || w.full)}</a>`;
  MCU.thenHTML = (w) => `then <a href="${MCU.esc(w.url)}">${MCU.esc(w.short)}</a>`;

  // The name to show for one version of a person.
  MCU.versionName = (v) => v.name || (v.id ? MCU.shortName(MCU.byId.get(v.id)) : "");

  // One version of a person as an entry in a list: who plays them, which world, and what to know.
  // at: the place the list is about (from MCU_WORLDS.places), which goes without saying. Names without a page then
  // link to all the versions of that person. self: the page the list is on, so it isn't linked.
  // about: the person the list is about, so an entry that would only repeat their name starts with the world.
  // face: show the picture of the ones with a page to themselves. h: the heading for each one ("h4" if left out).
  MCU.versionHTML = function (v, opts) {
    opts = opts || {};
    const place = opts.at;
    const at = place ? place.id : "";
    const c = v.id ? MCU.byId.get(v.id) : null;
    const own = c && !v.member; // they have a page to themselves, which says the rest
    const by = v.by || (own && !MCU.isBlank(c.actor) ? c.actor : "");
    const t = own ? null : MCU.titleById.get(v.t);
    const film = t && !(v.t === v.w.t && v.w.full.includes(t.title)) && !(place && place.titles.length === 1); // not if the world is named after it, or if everything in the list is from one film
    const href = c ? `character.html?id=${encodeURIComponent(v.id)}${own ? "" : "#from"}`
      : place && v.person ? `multiverse.html?q=${encodeURIComponent(v.person.name)}#versions` : "";
    const name = MCU.esc(MCU.versionName(v));
    const same = !c && v.name === opts.about;
    const world = v.w.id === at ? "" : MCU.worldHTML(v.w, v.w.one);
    const head = same ? world || name
      : href && !(c && v.id === opts.self) ? `<a href="${href}"${c ? "" : ` title="Every version of ${MCU.esc(v.person.name)}"`}>${name}</a>` : name;
    const facts = [
      by && MCU.esc(v.w.animated ? `Voiced by ${by.replace(/ \(voice\)/g, "")}` : by),
      film && `<a href="title.html?id=${encodeURIComponent(t.id)}">${MCU.esc(t.title)}</a>`,
      !same && world,
      v.to && v.to.id !== at && MCU.thenHTML(v.to),
    ].filter(Boolean);
    return `<li class="ver">${opts.face && own ? MCU.portraitHTML(c) : ""}<div><${opts.h || "h4"}>${head}</${opts.h || "h4"}>${facts.length ? `<p class="ver-facts">${facts.join(", ")}</p>` : ""}${v.note ? `<p>${MCU.rich(v.note)}</p>` : ""}</div></li>`;
  };
})();

/* The menu closes when you click elsewhere, tab out of it or press Escape. "/" jumps to search. */
(function () {
  const menu = document.querySelector(".masthead .more");
  if (menu) {
    const shut = () => { menu.open = false; };
    document.addEventListener("click", (e) => { if (menu.open && !menu.contains(e.target)) shut(); });
    menu.addEventListener("focusout", (e) => { if (e.relatedTarget && !menu.contains(e.relatedTarget)) shut(); });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !menu.open) return;
      shut();
      menu.querySelector("summary").focus();
    });
    window.addEventListener("pageshow", shut); // the Back button can bring a page back with the menu still open
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    const at = document.activeElement;
    if (at && (/^(INPUT|TEXTAREA|SELECT)$/.test(at.tagName) || at.isContentEditable)) return;
    e.preventDefault();
    // A page's own search box comes first (data-slash), then the one in the bar at the top.
    const box = document.querySelector("[data-slash]") || document.querySelector(".masthead .find input");
    if (box && box.offsetParent) box.focus();
    else location.href = "search.html";
  });
})();
