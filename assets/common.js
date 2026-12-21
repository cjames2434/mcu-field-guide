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

  // Lore uses two bits of markup: _Film Title_ for italics, and
  // [[character-id|shown text]] for a link to another character's page.
  MCU.rich = function (text) {
    return MCU.esc(text)
      .replace(/_([^_]+)_/g, "<em>$1</em>")
      .replace(LINK_RE, (m, id, label) => MCU.byId.has(id)
        ? `<a class="xref" href="character.html?id=${encodeURIComponent(id)}">${label}</a>`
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
})();

/* On narrow screens the nav scrolls sideways: keep the current page's tab in view. */
(function () {
  const nav = document.querySelector(".site-nav");
  const cur = nav && nav.querySelector("[aria-current]");
  if (cur && nav.scrollWidth > nav.clientWidth) {
    nav.scrollLeft = cur.offsetLeft - nav.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;
  }
})();
