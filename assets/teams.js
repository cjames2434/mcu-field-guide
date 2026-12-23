/* MCU Field Guide — the teams (teams.html) */
(function () {
  "use strict";

  const M = window.MCU;
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);
  const T = window.MCU_TEAMS;
  const BIG = T.big;
  const teamById = new Map(BIG.map((t) => [t.id, t]));

  // What each way of leaving is called, and how the picture changes.
  const OUT = {
    died: ["Dies", "is-dead"],
    dusted: ["Dusted", "is-maybe"],
    left: ["Leaves", ""],
    captured: ["Captured", "is-held"],
    doom: ["Serves Doom", ""],
    unclear: ["Fate unknown", "is-maybe"],
  };

  /* ---------- people ---------- */

  // A person is a character id, or ["Name", "id or empty", true or a word that tells two people apart].
  const keyOf = (p) => (Array.isArray(p) ? `~${p[0]}${typeof p[2] === "string" ? `|${p[2]}` : ""}` : p);
  // Who they are across teams: true in third place means it's the same person as that id.
  const whoOf = (p) => (Array.isArray(p) && p[2] === true ? p[1] : keyOf(p));
  const idOf = (p) => (Array.isArray(p) ? p[1] : p);
  const nameOf = (p) => (Array.isArray(p) ? p[0] : M.shortName(M.byId.get(p) || { character: p }));
  const has = (list, p) => (list || []).some((x) => keyOf(x) === keyOf(p));
  const hasPage = (p) => idOf(p) && M.byId.has(idOf(p));

  // The picture, or initials: a name written out in the data is somebody without a picture of their own.
  const picHTML = (p, look) => {
    const c = Array.isArray(p) ? null : M.byId.get(p);
    return c ? M.portraitHTML(c, look == null ? {} : { plain: true, look }) : M.blankHTML(nameOf(p));
  };
  // quiet: for a picture right beside the same link in words, so that keys and screen readers don't meet it twice.
  const linked = (p, cls, inner, quiet) => {
    const k = `class="${cls}" data-p="${esc(whoOf(p))}"${quiet ? ` tabindex="-1" aria-hidden="true"` : ""}`;
    return hasPage(p) ? `<a ${k} href="character.html?id=${encodeURIComponent(idOf(p))}">${inner}</a>` : `<span ${k}>${inner}</span>`;
  };
  const tilesHTML = (list, tagOf, look) => `<ul class="tiles">${list.map((p) => {
    const tag = tagOf ? tagOf(p) : "";
    return `<li>${linked(p, "tile", `${picHTML(p, look)}<b>${M.softBreaks(esc(nameOf(p)))}</b>${tag ? `<small${tag === "Leads" ? ` class="leads"` : ""}>${esc(tag)}</small>` : ""}`)}</li>`;
  }).join("")}</ul>`;
  const titleLink = (id) => {
    const t = M.titleById.get(id);
    return t ? `<a href="title.html?id=${encodeURIComponent(t.id)}">${esc(t.title)}</a>` : "";
  };

  /* ---------- new, back or neither ---------- */

  BIG.forEach((team) => {
    let seen = new Set();
    let prev = null;
    team.lineups.forEach((l) => {
      l.tags = new Map();
      if (!l.on) return;
      if (l.fresh) { seen = new Set(); prev = null; }
      l.on.forEach((p) => {
        const k = keyOf(p);
        if (has(l.lead, p)) l.tags.set(k, "Leads");
        else if (prev && !seen.has(k)) l.tags.set(k, "New");
        else if (prev && !has(prev.on, p)) l.tags.set(k, "Back");
      });
      l.on.forEach((p) => seen.add(keyOf(p)));
      prev = l;
    });
  });

  /* ---------- who's been on what ---------- */

  const people = new Map(); // character id or ~name -> { key, p, teams: Map(team id -> { name, hash }) }
  function note(p, teamId, name, hash) {
    const key = whoOf(p);
    if (!people.has(key)) people.set(key, { key, p: M.byId.has(key) ? key : p, teams: new Map() });
    const t = people.get(key).teams;
    if (!t.has(teamId)) t.set(teamId, { name, hash });
  }
  BIG.forEach((team) => team.lineups.forEach((l) => (l.on || []).forEach((p) => note(p, team.id, team.name, `${team.id}-${l.id}`))));
  T.small.forEach((s) => s.who.forEach((p) => note(p, s.id, s.name, s.id)));
  const allPeople = Array.from(people.values()).map((x) => {
    const c = M.byId.get(x.key);
    x.name = nameOf(x.p);
    x.hay = M.searchable([x.name, c && c.character], [M.plainName(x.name), ...(c ? M.splitSlash(c.character).map(M.plainName) : [])]);
    return x;
  });
  const texts = allPeople.map((x) => x.hay);

  // Someone and all their teams.
  const loyalHTML = (x) => `<li data-p="${esc(x.key)}">${linked(x.p, "", picHTML(x.p), true)}<div>${linked(x.p, "", `<b>${esc(x.name)}</b>`)}
      <p>${Array.from(x.teams.values()).map((t) => `<a class="to-team" href="#${t.hash}">${esc(t.name)}</a>`).join(", ")}</p></div></li>`;

  /* ---------- picking a team ---------- */

  const state = { team: BIG[0].id, person: "" };
  const panel = $("tm-panel");

  $("tm-picks").innerHTML = BIG.map((t) => `<button type="button" data-team="${t.id}" aria-pressed="false"><span class="trio">${
    t.faces.map((id) => M.portraitHTML(M.byId.get(id), { plain: true })).join("")}</span><b>${esc(t.short)}</b></button>`).join("");
  $("tm-picks").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-team]");
    if (!b) return;
    state.person = "";
    show(b.dataset.team);
    setHash(b.dataset.team);
    if (panel.getBoundingClientRect().top > window.innerHeight * .7) panel.scrollIntoView({ block: "start" });
  });

  function setHash(h) {
    try { history.replaceState(null, "", `#${h}`); } catch (e) { /* opened straight from disk */ }
  }

  /* ---------- the who-was-on-it-when table ---------- */

  function rosterHTML(team) {
    const cols = team.lineups.filter((l) => l.on);
    const rows = [];
    cols.forEach((l) => l.on.forEach((p) => { if (!has(rows, p)) rows.push(p); }));
    const cell = (l, p) => {
      if (!has(l.on, p)) return `<td><span class="unseen">No</span></td>`;
      const out = (l.out || []).find((o) => keyOf(o[0]) === keyOf(p));
      const lead = has(l.lead, p);
      const kind = out && (out[1] === "died" || out[1] === "dusted") ? out[1] : "";
      return `<td class="${lead ? "lead " : ""}${kind}">${picHTML(p, kind ? OUT[kind][1] : "")}<span class="unseen">${lead ? "Leads the team" : "On the team"}${kind ? `, ${OUT[kind][0].toLowerCase()}` : ""}</span></td>`;
    };
    const today = (p) => {
      const c = Array.isArray(p) ? null : M.byId.get(p);
      return `<td class="today">${c ? esc(String(c.status).split(" (")[0]) : `<span class="soft">Not known</span>`}</td>`;
    };
    const sample = (cls, look, what) => `<li class="${cls}">${picHTML(team.faces[0], look)} ${what}</li>`;
    return `<section class="band" aria-labelledby="tm-roster-h">
      <h2 class="mid" id="tm-roster-h">Who was on it, and when</h2>
      <ul class="roster-key" aria-hidden="true">${sample("lead", "", "leads")}${sample("", "", "on the team")}${sample("dusted", "is-maybe", "turned to dust")}${sample("died", "is-dead", "dies")}</ul>
      <div class="roster" tabindex="0" role="region" aria-labelledby="tm-roster-h"><table>
        <thead><tr><th scope="col">${rows.length} members</th>${cols.map((l) => `<th scope="col"><a href="#${team.id}-${l.id}"><b>${esc(l.y)}</b>${esc(l.label)}</a></th>`).join("")}<th scope="col"><b>Now</b></th></tr></thead>
        <tbody>${rows.map((p) => `<tr><th scope="row">${linked(p, "tile", esc(nameOf(p)))}</th>${cols.map((l) => cell(l, p)).join("")}${today(p)}</tr>`).join("")}</tbody>
      </table></div>
    </section>`;
  }

  /* ---------- one lineup ---------- */

  function lineupHTML(team, l) {
    const on = l.on || [];
    const tagOf = (p) => (has(on, p) ? l.tags.get(keyOf(p)) : "Not on the team");
    return `<li class="lineup" id="${team.id}-${l.id}">
      <div class="lineup-when"><b>${esc(l.y)}</b>${M.titleById.has(l.t) ? `<p>${titleLink(l.t)}</p>` : ""}${on.length ? `<p>${on.length} ${on.length === 1 ? "member" : "members"}</p>` : ""}</div>
      <div>
        <h3>${esc(l.label)}</h3>
        <p class="lineup-text">${M.rich(l.text)}</p>
        ${l.sides ? `<div class="sides">${l.sides.map(([name, list]) => `<div><h4>${M.rich(name)}</h4>${tilesHTML(list, tagOf, "")}</div>`).join("")}</div>` : on.length ? tilesHTML(on, tagOf, "") : ""}
        ${l.with ? `<h4>Beside them</h4><div class="beside">${tilesHTML(l.with, null, "")}</div>` : ""}
        ${l.out ? `<h4>By the end</h4><ul class="outs">${l.out.map(([p, kind, why]) => `<li>${linked(p, "", picHTML(p, OUT[kind][1]), true)}<p>${linked(p, "", `<b>${esc(nameOf(p))}</b>`)}<strong>${OUT[kind][0]}</strong>${why ? `: ${M.rich(why)}` : ""}</p></li>`).join("")}</ul>` : ""}
      </div>
    </li>`;
  }

  /* ---------- the chosen team ---------- */

  function show(id) {
    const team = teamById.get(id);
    state.team = id;
    $("tm-picks").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.team === id)));
    panel.innerHTML = `<header class="squad dark">
        <div><h2>${esc(team.name)}</h2><p id="tm-what">${M.rich(team.what)}</p></div>
        <dl class="facts">${team.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${M.rich(v)}</dd></div>`).join("")}</dl>
      </header>
      ${team.grid ? rosterHTML(team) : ""}
      <section class="band" aria-labelledby="tm-lineups-h">
        <h2 class="mid" id="tm-lineups-h">${team.lineups.length > 1 ? "Lineup by lineup" : "The lineup"}</h2>
        <ol class="lineups">${team.lineups.map((l) => lineupHTML(team, l)).join("")}</ol>
      </section>
      ${team.others ? `<section class="band" aria-labelledby="tm-others-h"><h2 class="mid" id="tm-others-h">Other versions</h2><ul class="notes">${team.others.map(([name, t, text]) =>
        `<li><h3>${esc(name)}</h3>${M.titleById.has(t) ? `<p class="soft">${titleLink(t)}</p>` : ""}<p>${M.rich(text)}</p></li>`).join("")}</ul></section>` : ""}`;
    M.observePortraits(panel);
    M.glossify($("tm-what"));
    mark();
  }

  // Light up one person wherever they appear in the chosen team.
  function mark() {
    document.querySelectorAll(".tile.hit").forEach((el) => el.classList.remove("hit"));
    if (state.person) document.querySelectorAll(`.tile[data-p="${CSS.escape(state.person)}"]`).forEach((el) => el.classList.add("hit"));
  }

  /* ---------- find someone ---------- */

  const qEl = $("tm-q");
  const resEl = $("tm-res");

  function find() {
    const q = M.words(qEl.value);
    if (q.length < 2) { resEl.innerHTML = ""; state.person = ""; mark(); return; }
    const typed = M.finder(qEl.value, texts);
    const first = (x) => x.hay.words.startsWith(` ${q}`);
    const hits = allPeople.filter((x) => typed(x.hay))
      .sort((a, b) => first(b) - first(a) || b.teams.size - a.teams.size)
      .slice(0, 6);
    state.person = hits.length === 1 ? hits[0].key : "";
    resEl.innerHTML = hits.length
      ? `<ul class="loyal">${hits.map(loyalHTML).join("")}</ul>`
      : `<p>Nobody on this page matches that. They may not have been on a team.</p>`;
    M.observePortraits(resEl);
    mark();
  }
  qEl.addEventListener("input", find);
  resEl.addEventListener("click", (e) => {
    const li = e.target.closest("li[data-p]");
    if (li && e.target.closest(".to-team")) { state.person = li.dataset.p; mark(); }
  });

  /* ---------- smaller teams, and people on several ---------- */

  // Faces for the ones there's a picture of, then the names of the others.
  const crewHTML = (who) => {
    const seen = who.filter((p) => !Array.isArray(p));
    const names = who.filter((p) => Array.isArray(p)).map((p) => linked(p, "", esc(nameOf(p))));
    const line = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names.join("");
    return `${seen.length ? tilesHTML(seen, null, "") : ""}${line ? `<p class="crew">${seen.length ? "With " : ""}${line}.</p>` : ""}`;
  };
  $("tm-small").innerHTML = T.small.map((s) => `<li id="${s.id}"><h3>${esc(s.name)}</h3>
      <p class="soft">${esc(s.y)}${M.titleById.has(s.t) ? `, ${titleLink(s.t)}` : ""}</p>
      <p>${M.rich(s.text)}</p>${crewHTML(s.who)}</li>`).join("");
  $("tm-most").innerHTML = allPeople.filter((x) => x.teams.size > 1)
    .sort((a, b) => b.teams.size - a.teams.size || a.name.localeCompare(b.name)).map(loyalHTML).join("");
  M.observePortraits(document.querySelector("main"));

  /* ---------- links straight to a team or lineup ---------- */

  function fromHash(first) {
    const h = M.hashId();
    const team = BIG.find((t) => h === t.id || t.lineups.some((l) => h === `${t.id}-${l.id}`));
    document.querySelectorAll(".is-target").forEach((el) => el.classList.remove("is-target"));
    if (team && (first || team.id !== state.team)) show(team.id);
    else if (first) show(state.team);
    else mark();
    if (!h) return;
    const el = team && h === team.id ? panel : $(h);
    if (!el) return;
    if (el !== panel) el.classList.add("is-target");
    M.landOn(el);
  }
  window.addEventListener("hashchange", () => fromHash(false));
  fromHash(true);
})();
