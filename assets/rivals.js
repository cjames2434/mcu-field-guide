/* MCU Field Guide — everybody in Marvel Rivals (rivals.html) */
(function () {
  "use strict";

  const M = window.MCU;
  const R = window.MCU_RIVALS;
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);

  $("rv-total").textContent = R.heroes.length;

  /* ---------- the heroes ---------- */

  const joined = (h) => R.season.get(h.joined).date;
  const rows = R.heroes.map((h) => {
    const el = document.createElement("li");
    el.innerHTML = `<a class="duo" href="${R.url(h)}">${R.pairHTML(h)}<b>${M.nameHTML(h.name)}</b><small>${esc(R.roleOf(h))}</small><small>${esc(R.screenLine(h))}</small></a>`;
    // What they can be found by: the screen side too, so "Wesley Snipes" finds Blade.
    const text = M.searchable([h.name, h.real, h.screen.who, h.screen.line, `season ${h.joined}`], [h.name]);
    return { h, el, text };
  });
  const sorters = {
    name: rows.slice(),
    new: rows.slice().sort((a, b) => joined(b.h).localeCompare(joined(a.h))),
  };

  /* ---------- what's picked (kept in the address, so that Back brings it back) ---------- */

  const state = { role: "", q: "", sort: "name" };
  const roleById = new Map(R.roles.map((r) => [r.id.toLowerCase(), r]));

  function read() {
    const p = new URLSearchParams(location.search);
    state.role = roleById.has(p.get("role")) ? p.get("role") : "";
    state.q = (p.get("q") || "").trim();
    state.sort = sorters[p.get("sort")] ? p.get("sort") : "name";
  }
  function write() {
    const p = new URLSearchParams();
    if (state.role) p.set("role", state.role);
    if (state.q) p.set("q", state.q);
    if (state.sort !== "name") p.set("sort", state.sort);
    const s = p.toString();
    history.replaceState(null, "", (s ? "?" + s : location.pathname) + location.hash);
    try { sessionStorage.setItem("mcu-rivals", s); } catch (e) { /* storage blocked */ }
  }

  /* ---------- showing them ---------- */

  const grid = $("rv-grid");
  const has = (h, role) => !role || h.role.some((x) => x.toLowerCase() === role);

  function update() {
    const typed = M.finder(state.q, rows.map((r) => r.text));
    const found = rows.filter((r) => !state.q || typed(r.text));
    const shown = new Set(found.filter((r) => has(r.h, state.role)));

    grid.append(...sorters[state.sort].map((r) => { r.el.hidden = !shown.has(r); return r.el; }));
    $("rv-roles").innerHTML = [["", "All"], ...R.roles.map((r) => [r.id.toLowerCase(), r.many])].map(([id, name]) =>
      `<button type="button" data-role="${id}" aria-pressed="${id === state.role}">${name} <small>${found.filter((r) => has(r.h, id)).length}</small></button>`).join("");
    $("rv-say").textContent = state.role ? roleById.get(state.role).say : "The picture on the left is from the game. The one on the right is from a film or a show.";
    $("rv-count").textContent = `${shown.size} ${shown.size === 1 ? "hero" : "heroes"}`;
    $("rv-empty").hidden = shown.size > 0;
    $("rv-elsewhere").href = `search.html${state.q ? `?q=${encodeURIComponent(state.q)}` : ""}`;
    write();
  }

  function pick(change) {
    Object.assign(state, change);
    $("rv-q").value = state.q;
    $("rv-sort").value = state.sort;
    update();
  }

  $("rv-roles").addEventListener("click", (e) => {
    const b = e.target.closest("[data-role]");
    if (!b) return;
    pick({ role: b.dataset.role });
    $("rv-roles").querySelector(`[data-role="${state.role}"]`).focus();
  });
  $("rv-sort").addEventListener("change", (e) => pick({ sort: e.target.value }));
  $("rv-clear").addEventListener("click", () => { pick({ q: "", role: "" }); $("rv-q").focus(); });
  let timer;
  $("rv-q").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.q = e.target.value.trim(); update(); }, 120);
  });

  /* ---------- the roles, in words ---------- */

  $("rv-kinds").innerHTML = R.roles.map((r) => `<div><dt><a href="?role=${r.id.toLowerCase()}#heroes" data-kind="${r.id.toLowerCase()}">${r.many}</a></dt><dd>${esc(r.say)}</dd></div>`).join("");
  $("rv-kinds").addEventListener("click", (e) => {
    const a = e.target.closest("[data-kind]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    pick({ role: a.dataset.kind, q: "" });
    $("heroes").scrollIntoView();
  });

  /* ---------- the story, season by season ---------- */

  const tile = (h, n) => `<li><a class="tile" href="${R.url(h)}">${R.gamePic(h)}<b>${M.softBreaks(M.nameHTML(h.name))}</b>${n ? `<small>Season ${n}</small>` : ""}</a></li>`;
  const full = R.seasons.filter((s) => s.name);
  $("rv-seasons").innerHTML = full.map((s) => {
    const half = R.seasons.find((x) => x.n === `${s.n}.5`);
    const newcomers = [s, half].filter(Boolean).flatMap((x) => R.heroes.filter((h) => h.joined === x.n).map((h) => tile(h, x === half ? x.n : "")));
    return `<li class="lineup" id="s${s.n}">
      <div class="lineup-when"><b><i>Season</i> ${s.n}</b><p>${R.date(s.date)}</p></div>
      <div><h3>${esc(s.name)}</h3>
        <p class="lineup-text">${R.rich(s.text)}</p>
        ${half ? `<h4>Season ${half.n} <span class="soft">${R.date(half.date)}</span></h4><p class="lineup-text">${R.rich(half.text)}</p>` : ""}
        ${newcomers.length ? `<h4>${s.n === "0" ? "There from the start" : "New in the game"}</h4><ul class="tiles">${newcomers.join("")}</ul>` : ""}
      </div></li>`;
  }).join("");

  /* ---------- wiring ---------- */

  read();
  pick({});
  window.addEventListener("popstate", () => { read(); pick({}); });
  // A link straight to a season marks it.
  function toSeason() {
    const el = M.fromHash();
    document.querySelectorAll(".is-target").forEach((x) => x.classList.remove("is-target"));
    if (el && el.matches(".lineup")) el.classList.add("is-target");
    M.landOn(el);
  }
  window.addEventListener("hashchange", toSeason);
  toSeason();

  $("footer").textContent = `Heroes, roles and dates from marvelrivals.com, as of ${R.date(R.asOf)} (Season ${R.now}). A fan-made study guide, not affiliated with Marvel, Disney or NetEase.`;
})();
