/* MCU Field Guide — the story in the order it happens, read from data/timeline.js: when each film and show is set,
   what comes before and after it, and what one person goes through. The Timeline page, Movies & shows, title pages,
   character pages and search all ask here. Load it after assets/common.js and data/timeline.js. */
(function () {
  "use strict";

  const M = window.MCU;
  const D = window.MCU_TIMELINE;
  const S = (M.STORY = { eras: D.eras, worlds: D.worlds, beside: D.beside, clashes: D.clashes });

  // blocks: every film and show in the main story, in order. One that comes back later, like the seasons of a series,
  //   is there once for each part. at: its address on the Timeline page, which is the title's id, then -2, -3.
  // events: everything that happens, in order. from: the films and shows it's seen in.
  const blocks = (S.blocks = []);
  const events = (S.events = []);
  const blockOf = new Map();
  D.eras.forEach((era) => era.stops.forEach((stop) => stop.items.forEach((item) => {
    if (!item.t) { events.push({ e: item, era, stop, block: null, from: item.from }); return; }
    const n = blocks.filter((b) => b.t.id === item.t).length + 1;
    const block = { t: M.titleById.get(item.t), part: item.part || "", when: item.when || "", at: n > 1 ? `${item.t}-${n}` : item.t, item, era, stop };
    blocks.push(block);
    blockOf.set(item, block);
    item.events.forEach((e) => events.push({ e, era, stop, block, from: [item.t] }));
  })));
  S.blockOf = (item) => blockOf.get(item);

  // A year's address. Years before 1 are negative.
  S.stopId = (stop) => (stop.y == null ? "" : stop.y < 0 ? `bc${-stop.y}` : `y${stop.y}`);

  // Whoever an event names, in that order.
  const people = new Map();
  S.people = function (e) {
    if (!people.has(e)) people.set(e, [...new Set(M.linkedIds(e.text).concat(e.who || []))]);
    return people.get(e);
  };

  /* ---------- when a film or show is set ---------- */

  const small = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  const list = (words) => (words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`);

  // "2027, five months after Ross's election". The year is left out if the words have one already.
  S.blockWhen = function (b) {
    const place = b.stop.label;
    if (!b.when) return place;
    if (/^Earth-/.test(place)) return `${place}, ${small(b.when)}`;
    return b.stop.y == null || /\d{4}/.test(b.when) ? b.when : `${place}, ${small(b.when)}`;
  };

  // The ones that aren't in the main story: on other Earths, or beside it.
  const others = new Map();
  D.worlds.forEach((w) => w.items.forEach((x) => others.set(x.t, { world: w, when: x.when || "" })));
  D.beside.forEach((x) => others.set(x.t, { world: null, when: x.when || "", text: x.text }));
  S.other = (id) => others.get(id) || null;

  S.parts = (id) => blocks.filter((b) => b.t.id === id);

  // Empty if nobody says.
  S.when = function (id) {
    const own = S.parts(id);
    if (own.length === 1) return S.blockWhen(own[0]);
    if (own.length) return list([...new Set(own.map((b) => b.stop.label))]);
    return (others.get(id) || { when: "" }).when;
  };

  // "Film, released in 2013." x: how it's listed in data/timeline.js. A season or a short has a year of its own there.
  S.facts = function (t, x) {
    if (x && x.out) return t.kind === "Shorts" ? `One of the short films, released in ${x.out}.` : `${t.kind}. This season was released in ${x.out}.`;
    const kind = { Films: "Film series", Special: "TV special", Shorts: "Short films" }[t.kind] || t.kind;
    const y = M.titleYear(t);
    if (/never/.test(y)) return `${kind}, made in ${y.slice(0, 4)} but never released.`;
    if (/–$/.test(y)) return `${kind}, running since ${y.slice(0, 4)}.`;
    return `${kind}, released ${y.includes("–") ? y.replace("–", " to ") : `in ${y}`}.`;
  };

  // The films and shows right before and after one in the story. Not for a series that's spread over it, or for
  // the ones that happen outside time or on another Earth.
  const main = blocks.filter((b) => b.era.id !== "elsewhere");
  S.around = function (id) {
    const i = main.findIndex((b) => b.t.id === id);
    if (i < 0 || S.parts(id).length > 1) return null;
    return { before: main[i - 1] || null, after: main[i + 1] || null };
  };

  /* ---------- one person's story ---------- */

  const seasonsIn = function (s) {
    const m = String(s).match(/seasons? (\d)(?:–(\d))?/i);
    if (!m) return [];
    const out = [];
    for (let n = Number(m[1]); n <= Number(m[2] || m[1]); n++) out.push(n);
    return out;
  };

  // own: the events that name them. titles: every film and show they're in, and what they do in it, from "Key moments" on
  // their page (if data/deep is loaded). isIn: whether they're in a film or show, or in one part of it.
  S.of = function (id) {
    const c = M.byId.get(id);
    const own = new Set(events.filter((x) => S.people(x.e).includes(id)).map((x) => x.e));
    const titles = new Map();
    const title = (t) => { if (!titles.has(t)) titles.set(t, { note: "", does: "" }); return titles.get(t); };
    const more = (a, b) => [a, b].filter(Boolean);
    (c.appearances || []).forEach((a) => {
      const p = M.parseAppearance(a);
      if (p.t) title(p.t.id).note = more(title(p.t.id).note, p.note).join("; ");
    });
    (((window.MCU_DEEP || {})[id] || {}).moments || []).forEach(([t, text]) => { if (M.titleById.has(t)) title(t).does = more(title(t).does, text).join(" "); });
    const isIn = function (b) {
      if (b.item.events.some((e) => own.has(e))) return true;
      if (!titles.has(b.t.id)) return false;
      const parts = S.parts(b.t.id);
      if (parts.length === 1) return true;
      const theirs = seasonsIn(titles.get(b.t.id).note);
      const this_ = seasonsIn(b.part);
      if (this_.length) return !theirs.length || theirs.includes(this_[0]);
      // Shorts and episodes: the ones that name them, or else the first.
      return b === parts[0] && !parts.some((p) => p.item.events.some((e) => own.has(e)));
    };
    return { c, own, titles, isIn };
  };
})();
