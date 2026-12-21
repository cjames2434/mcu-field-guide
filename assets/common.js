/* MCU Field Guide — shared helpers used by every page. Needs data/characters.js loaded first. */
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

  // Stable hue per team, so teammates share a colour family.
  MCU.hue = function (key) {
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    return h % 360;
  };

  MCU.isBlank = (v) => v == null || v === "" || v === "—" || v === "-";

  /* ---------- groupings for filters ---------- */

  MCU.STATUS = [
    { key: "Alive", cls: "s-alive" },
    { key: "On Battleworld", cls: "s-battleworld" },
    { key: "Captured by Doom", cls: "s-captured" },
    { key: "Presumed dead", cls: "s-presumed" },
    { key: "Dead", cls: "s-dead" },
    { key: "Unknown", cls: "s-unknown" },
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

  MCU.statusClass = function (c) {
    const g = MCU.statusGroup(c);
    return (MCU.STATUS.find((s) => s.key === g) || MCU.STATUS[5]).cls;
  };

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

  MCU.UNIVERSE_ORDER = [
    "Earth-616 (main MCU)",
    "Earth-828 (Fantastic Four)",
    "Fox universes & the Void",
    "Sony Spider-Man worlds",
    "Earth-838",
    "Steve & Peggy's reality",
    "TVA",
    "Battleworld",
    "Other or unknown",
  ];

  MCU.universeGroups = function (c) {
    const t = String(c.universe || "").toLowerCase();
    const tags = [];
    if (t.includes("earth-616")) tags.push("Earth-616 (main MCU)");
    if (t.includes("earth-828")) tags.push("Earth-828 (Fantastic Four)");
    if (t.includes("earth-10005") || t.includes("fox") || t.includes("the void")) tags.push("Fox universes & the Void");
    if (t.includes("sony")) tags.push("Sony Spider-Man worlds");
    if (t.includes("earth-838")) tags.push("Earth-838");
    if (t.includes("stayed with")) tags.push("Steve & Peggy's reality");
    if (t.includes("tva")) tags.push("TVA");
    if (t.includes("battleworld")) tags.push("Battleworld");
    if (!tags.length) tags.push("Other or unknown");
    return tags;
  };

  MCU.teams = (c) => MCU.splitSlash(String(c.team || "Misc."));

  MCU.comebackClass = function (c) {
    const v = String(c.comebackChance || "");
    if (v.startsWith("Strong") || v.startsWith("Already")) return "cb-strong";
    if (v.startsWith("Possible")) return "cb-possible";
    if (v.startsWith("Slim")) return "cb-slim";
    return "";
  };

  /* ---------- image slots ---------- */

  MCU.IMG_EXTS = ["jpg", "png", "webp", "jpeg"];
  MCU.imagePath = (id, ext) => `images/${id}.${ext || "jpg"}`;

  // Returns HTML for a portrait: a styled placeholder, which a real picture
  // covers once images/<id>.jpg|png|webp|jpeg is found.
  MCU.portraitHTML = function (c, opts) {
    opts = opts || {};
    const hue = MCU.hue(MCU.teams(c)[0] || c.id);
    const hint = opts.hint === false ? "" :
      `<div class="ph-hint">No picture yet. Add <code>${MCU.esc(MCU.imagePath(c.id))}</code></div>`;
    return `<div class="portrait" data-img-id="${MCU.esc(c.id)}">
      <div class="ph" style="--h:${hue}" aria-hidden="true"><span class="ph-initials">${MCU.esc(MCU.initials(c))}</span></div>
      ${opts.overlay || ""}
      ${hint}
    </div>`;
  };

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
      const hint = el.querySelector(".ph-hint");
      if (hint) hint.remove();
    };
    img.onerror = () => {
      i++;
      if (i < MCU.IMG_EXTS.length) img.src = MCU.imagePath(id, MCU.IMG_EXTS[i]);
      else { el.dataset.imgState = "none"; img.remove(); }
    };
    el.prepend(img);
    img.src = MCU.imagePath(id, MCU.IMG_EXTS[0]);
  };

  // Load portraits as they scroll into view.
  MCU.observePortraits = function (root, altFor) {
    const els = Array.from(root.querySelectorAll(".portrait[data-img-id]"));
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

  /* ---------- lore text ---------- */

  // Lore files (data/lore/*.js) add entries to window.MCU_LORE, keyed by character id.
  MCU.lore = window.MCU_LORE || {};

  const LINK_RE = /\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g;

  const TITLE_LINK_RE = /\{\{([a-z0-9-]+)\|([^}]+)\}\}/g;

  // Lore uses three bits of markup: _Film Title_ for italics,
  // [[character-id|shown text]] for a link to another character's page, and
  // {{title-id|shown text}} for a link to a film or show's page.
  MCU.rich = function (text) {
    return MCU.esc(text)
      .replace(/_([^_]+)_/g, "<em>$1</em>")
      .replace(LINK_RE, (m, id, label) => MCU.byId.has(id)
        ? `<a class="xref" href="character.html?id=${encodeURIComponent(id)}">${label}</a>`
        : label)
      .replace(TITLE_LINK_RE, (m, id, label) => MCU.titleById.has(id)
        ? `<a class="xref" href="title.html?id=${encodeURIComponent(id)}">${label}</a>`
        : label);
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
    return castIndex.get(titleId) || [];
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

  // Round face + name chip linking to a character page.
  MCU.faceHTML = function (c, extraClass) {
    return `<a class="face${extraClass ? " " + extraClass : ""}" href="character.html?id=${encodeURIComponent(c.id)}" title="${MCU.esc(c.character)}">
      ${MCU.portraitHTML(c, { hint: false })}<span>${MCU.esc(MCU.shortName(c))}</span></a>`;
  };
})();

/* On narrow screens the nav scrolls sideways: keep the current page's tab in view. */
(function () {
  const nav = document.querySelector(".site-nav");
  const cur = nav && nav.querySelector("[aria-current]");
  if (cur && nav.scrollWidth > nav.clientWidth) {
    nav.scrollLeft = cur.offsetLeft - nav.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;
  }
})();
