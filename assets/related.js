/* MCU Field Guide — what the Stones, Teams, Credits, Studio history and What's next pages say
   about one title or one character, at the end of title.html and character.html. */
(function () {
  "use strict";

  const M = window.MCU;
  const esc = M.esc;
  const S = window.MCU_STONES || { list: [], path: {}, changed: [] };
  const T = window.MCU_TEAMS || { big: [], small: [] };
  const H = window.MCU_HISTORY || { eras: [], rights: [], recasts: [], doubles: [], box: [] };
  const N = window.MCU_NEXT || { dated: [], undated: [], talk: [] };
  const SCENES = window.MCU_CREDITS || [];

  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const longDate = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return d ? `${MONTHS[m - 1]} ${d}, ${y}` : m ? `${MONTHS[m - 1]} ${y}` : String(y);
  };
  const titleName = (id) => (M.titleById.get(id) || {}).title || "";
  const nameOf = (id) => (M.byId.has(id) ? M.shortName(M.byId.get(id)) : id);
  const a = (href, label) => `<a href="${esc(href)}">${esc(label)}</a>`;
  const line = (main, small) => `<li>${main}${small ? ` <span class="soft">${small}</span>` : ""}</li>`;
  const row = (label, items) => (items.length ? `<div><h3>${esc(label)}</h3><ul>${items.join("")}</ul></div>` : "");
  const panel = (rows) => {
    const html = rows.join("");
    return html ? `<section class="band related"><h2 class="mid">Elsewhere in the guide</h2><div>${html}</div></section>` : "";
  };
  const lineups = (team, list) => list.map((l) => a(`teams.html#${team.id}-${l.id}`, l.label)).join(", ");
  const gem = (s) => M.gemHTML(s.color);

  /* ---------- a film or show ---------- */

  M.relatedToTitle = function (t) {
    // Where each Stone is by the end of it.
    const at = (id) => (S.path[id] || []).filter((e) => e.t === t.id).pop();
    const all = at("all");
    const stones = all
      ? [line(a(`stones.html#${t.id}`, "All six"), esc(all.now))]
      : S.list.filter((s) => at(s.id)).map((s) => line(`<a href="stones.html#${t.id}">${gem(s)}${esc(s.name)} Stone</a>`, esc(at(s.id).now)));

    const teams = T.big.map((team) => {
      const list = team.lineups.filter((l) => l.t === t.id);
      return list.length ? line(`<strong>${esc(team.name)}</strong>`, lineups(team, list)) : "";
    }).filter(Boolean).concat(T.small.filter((x) => x.t === t.id).map((x) => line(a(`teams.html#${x.id}`, x.name))));

    const made = H.eras.flatMap((era) => era.events).filter((e) => e.t === t.id)
      .map((e) => line(a(`history.html#${e.id}`, e.d), M.rich(e.text)));
    H.recasts.forEach((r) => r.chain.forEach(([actor, id], i) => {
      if (id !== t.id || !i || r.chain.slice(0, i).some((x) => x[0] === actor)) return;
      made.push(line(a("history.html#recasts", `${actor} takes over as ${nameOf(r.who)}`), `After ${esc(r.chain[i - 1][0])}`));
    }));
    const place = H.box.slice().sort((x, y) => y[1] - x[1]).findIndex((x) => x[0] === t.id) + 1;
    const gross = place && H.box.find((x) => x[0] === t.id)[1];
    if (place) {
      const money = gross >= 1e9 ? `$${(gross / 1e9).toFixed(2)} billion` : `$${Math.round(gross / 1e6)} million`;
      made.push(line(a("history.html#box", `${money} worldwide`), `Number ${place} of ${H.box.length} Marvel Studios films`));
    }

    const next = N.dated.filter((x) => (x.first || []).some((f) => f[0] === t.id)).map((x) => line(a(`next.html#${x.id}`, x.title), esc(longDate(x.when))))
      .concat(N.undated.filter((x) => x.first === t.id).map((x) => line(a(`next.html#${x.id}`, x.title), "No date yet")));

    return panel([row("Infinity Stones by the end", stones), row("Teams", teams), row("Behind the scenes", made), row("Watch it before", next)]);
  };

  /* ---------- a character ---------- */

  const WHEN = { mid: "Mid-credits", post: "Post-credits", end: "End credits" };
  // Other worlds with their own versions of people. Their scenes only count for someone who's listed as being in them.
  const APART = ["x-men-97", "daredevil-2003", "what-if"];
  // Stories that belong to one person.
  const OWN = { "kang-he-who-remains-variants": [["history.html#kang", "How Kang became Doom", "Marvel's first plan for these films"]] };

  M.relatedToCharacter = function (c) {
    const id = c.id;
    // On a team list, ["Name", "id", true] is the same person at another age or under another name. Without the true it's
    // another world's version, unless this page covers several people, like "Black Order (Ebony Maw, ...)".
    const several = /\([^)]*,[^)]*\)/.test(c.character);
    const them = (p) => (Array.isArray(p) ? p[1] === id && (p[2] === true || (several && !p[2])) : p === id);

    const teams = T.big.map((team) => {
      const on = team.lineups.filter((l) => (l.on || []).concat((l.sides || []).flatMap((s) => s[1])).some(them));
      const by = team.lineups.filter((l) => !on.includes(l) && (l.with || []).some(them));
      return on.length || by.length ? line(`<strong>${esc(team.name)}</strong>`, [lineups(team, on), by.length ? `Beside them: ${lineups(team, by)}` : ""].filter(Boolean).join("<br>")) : "";
    }).filter(Boolean).concat(T.small.filter((x) => x.who.some(them)).map((x) => line(a(`teams.html#${x.id}`, x.name))));

    const stones = S.list.map((s) => {
      const held = [...new Set((S.path[s.id] || []).filter((e) => e.who.includes(id)).map((e) => e.t))].filter((t) => M.titleById.has(t));
      const changed = S.changed.some((x) => x.who === id && x.stone === s.id) ? a("stones.html#changed", "What it did to them") : "";
      const parts = held.map((t) => a(`stones.html#${t}`, titleName(t))).concat(changed || []);
      return parts.length ? line(`${gem(s)}<strong>${esc(s.name)}</strong>`, parts.join(", ")) : "";
    }).filter(Boolean);
    if ((S.uses || []).some((u) => u.who === id)) stones.push(line(a("stones.html#uses", "Used all six at once")));

    const scenes = SCENES.filter((s) => s.scene.includes(`[[${id}|`) && (!APART.includes(s.t) || M.castOf(s.t).some((x) => x.c === c)))
      .sort((x, y) => (M.titleById.get(x.t) || {}).released.localeCompare((M.titleById.get(y.t) || {}).released))
      .map((s) => line(a(`credits.html#${s.t}`, titleName(s.t)), [WHEN[s.when], s.ep].filter(Boolean).map(esc).join(", ")));

    const made = (OWN[id] || []).map(([href, label, small]) => line(a(href, label), esc(small)));
    H.recasts.filter((r) => r.who === id).forEach((r) => made.push(line(a("history.html#recasts", "Recast"), r.chain.map((x) => esc(x[0])).join(", then "))));
    H.doubles.filter((d) => d.roles.some((x) => x[0] === id)).forEach((d) => {
      const other = d.roles.filter((x) => x[0] !== id).map(([who, t, label]) => `${esc(label || nameOf(who))} in ${esc(titleName(t))}`);
      made.push(line(a("history.html#doubles", `${d.actor} is also`), other.join(", ")));
    });
    H.rights.filter((r) => r.who.includes(id)).forEach((r) => made.push(line(a(`history.html#rights-${r.id}`, "Film rights"),
      `${esc(r.had)}. ${r.home ? `Back at Marvel: ${esc(r.back.replace(/^(In|By) /, (w) => w.toLowerCase()))}` : esc(r.back)}`)));

    const next = N.dated.map((x) => {
      const cast = (x.cast || []).find((y) => y[2] === id);
      if (!cast && !(x.who || []).includes(id)) return "";
      return line(a(`next.html#${x.id}`, x.title), `${esc(longDate(x.when))}${cast && cast[3] ? `, ${esc(cast[3])}` : ""}`);
    }).filter(Boolean);
    if (N.talk.some((x) => x.who === id)) next.push(line(a("next.html#talk", "Will they be back?"), "What's been said so far"));

    return panel([row("Teams", teams), row("Infinity Stones", stones), row("Credits scenes", scenes), row("Behind the scenes", made), row("Coming up", next)]);
  };
})();
