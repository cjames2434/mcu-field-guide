/* MCU Field Guide — the Infinity Stones (stones.html) */
(function () {
  "use strict";

  const M = window.MCU;
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);
  const S = window.MCU_STONES;
  const STONES = S.list;
  const stoneById = new Map(STONES.map((s) => [s.id, s]));
  const ROWS = S.rows.map((r) => ({ ...r, title: M.titleById.get(r.t) || null }));

  const gem = (id, big) => M.gemHTML(stoneById.get(id).color, big);
  const titleLink = (t, label) => `<a href="title.html?id=${encodeURIComponent(t.id)}">${esc(label || t.title)}</a>`;
  const people = (ids) => ids.map((id) => M.byId.get(id)).filter(Boolean);
  const url = (c) => `character.html?id=${encodeURIComponent(c.id)}`;

  /* ---------- work out where every Stone is, row by row ---------- */

  const now = {}; // stone id -> { now, s } as we go down the map
  STONES.forEach((s) => { now[s.id] = { now: "", s: "hidden" }; });

  ROWS.forEach((r) => {
    const all = S.path.all.filter((e) => e.t === r.t);
    r.first = all.filter((e) => e.first || r.t === "before");
    r.last = all.filter((e) => !r.first.includes(e));
    r.by = {};
    r.in = {};
    r.out = {};
    STONES.forEach((s) => {
      const evs = S.path[s.id].filter((e) => e.t === r.t);
      r.by[s.id] = evs;
      r.in[s.id] = r.t === "before" ? "none" : now[s.id].s;
      [...r.first, ...evs, ...r.last].forEach((e) => { if (e.now) now[s.id] = { now: e.now, s: e.s || "held" }; });
      r.out[s.id] = now[s.id].s;
      r[`now-${s.id}`] = now[s.id].now;
    });
    r.any = STONES.some((s) => r.by[s.id].length) || all.length > 0;
  });

  // What the map shows at this film: a gem where the Stone changes hands, a ring where it only turns up.
  const markHTML = (r, id) => {
    const evs = r.by[id];
    if (r.t !== "before" && r.in[id] !== "gone" && r.out[id] === "gone") return `<i class="cross"></i>`;
    if (r.t === "before" || evs.some((e) => e.k === "moves")) return gem(id);
    return evs.length ? `<i class="ring"></i>` : "";
  };

  /* ---------- pick a Stone ---------- */

  const state = { stone: "", open: new Set(["before"]) };
  const mapEl = $("st-map");
  const cardEl = $("st-card");
  const allBtn = $("st-all");
  const hasRow = (r) => (state.stone ? r.by[state.stone].length > 0 : r.any);
  const showStone = (id) => !state.stone || state.stone === id;

  $("st-picks").innerHTML = STONES.map((s) => `<button type="button" data-stone="${s.id}">${gem(s.id, true)}<b>${esc(s.name)}</b><span>${esc(s.inside)}</span></button>`).join("");
  $("st-picks").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-stone]");
    if (b) pick(b.dataset.stone);
  });
  cardEl.addEventListener("click", (e) => { if (e.target.closest("button")) pick(""); });

  function pick(id, keepHash) {
    state.stone = state.stone === id ? "" : id;
    state.open = new Set(state.stone ? ROWS.filter((r) => r.by[state.stone].length).map((r) => r.t) : ["before"]);
    if (!keepHash) setHash(state.stone);
    render();
  }

  function setHash(h) {
    try { history.replaceState(null, "", h ? `#${h}` : location.pathname + location.search); } catch (e) { /* opened straight from disk */ }
  }

  function renderCard(s) {
    cardEl.hidden = !s;
    if (!s) return;
    const first = M.titleById.get(s.first);
    cardEl.style.setProperty("--g", s.color);
    cardEl.innerHTML = `<div>
        <h2>The ${esc(s.name)} Stone</h2>
        <p>${esc(s.does)}</p>
        <button type="button" class="btn">Show all six again</button>
      </div>
      <dl class="facts">
        <div><dt>Kept in</dt><dd>${esc(s.inside)}</dd></div>
        <div><dt>On the Gauntlet</dt><dd>${esc(s.slot)}</dd></div>
        <div><dt>First seen in</dt><dd>${titleLink(first, `${first.title} (${M.titleYear(first)})`)}${s.id === "space" ? ", after the credits" : ""}</dd></div>
        <div><dt>In the old comics</dt><dd>It was ${esc(s.comic.name)}</dd></div>
        <div class="end"><dt>What became of it</dt><dd>${esc(s.end)}</dd></div>
      </dl>`;
  }

  /* ---------- the map ---------- */

  $("st-key").innerHTML = [[M.gemHTML("#fff"), "changes hands"], [`<i class="ring"></i>`, "on screen, same owner"], [`<i class="cross"></i>`, "destroyed"], [`<i class="line held"></i>`, "somebody has it"], [`<i class="line hidden"></i>`, "hidden"]]
    .map(([mark, what]) => `<li>${mark} ${what}</li>`).join("");
  $("st-cols").innerHTML = `<div class="tracks">${STONES.map((s) => `<span data-stone="${s.id}">${gem(s.id)}<b>${esc(s.name)}</b></span>`).join("")}</div>`;

  function tracksHTML(r) {
    return `<div class="tracks" aria-hidden="true">${STONES.map((s) => `<span${showStone(s.id) ? "" : ` class="off"`} style="--g:${s.color}"><i class="line in ${r.in[s.id]}"></i><i class="line out ${r.out[s.id]}"></i>${markHTML(r, s.id)}</span>`).join("")}</div>`;
  }

  // Who has it now: a face and a name, or just the name of a place.
  function ownerHTML(e) {
    const who = people(e.who);
    // "Now: Loki" next to Loki's own face says it twice, so the face stands in for the words.
    const same = e.took || (who.length === 1 && M.nameParts(who[0]).name.startsWith(e.now));
    return `<div class="owner"><p>${e.took ? "Taken by" : "Now"}:${same ? "" : ` <strong>${esc(e.now)}</strong>`}</p>${who.map((c) => M.faceHTML(c)).join("")}</div>`;
  }

  function eventHTML(e, id) {
    const s = stoneById.get(id);
    return `<article class="stone-event">
      <h4>${s ? `${gem(id)}${esc(s.name)} Stone` : `${STONES.map((x) => gem(x.id)).join("")}<br>All six Stones`}</h4>
      <p class="when">${esc(e.when)}</p>
      <p>${M.rich(e.text)}</p>
      ${e.now ? ownerHTML(e) : ""}
    </article>`;
  }

  function detailHTML(r) {
    const evs = [];
    r.first.forEach((e) => evs.push([e, "all"]));
    STONES.filter((s) => showStone(s.id)).forEach((s) => r.by[s.id].forEach((e) => evs.push([e, s.id])));
    if (evs.some(([e]) => e.n)) evs.sort((a, b) => (a[0].n || 0) - (b[0].n || 0));
    r.last.forEach((e) => evs.push([e, "all"]));

    // Where the Stones that don't appear are sitting.
    const rest = r.t === "before" ? [] : STONES.filter((s) => showStone(s.id) && !r.by[s.id].length && r.out[s.id] !== "gone");
    return `<div class="stone-events">${evs.map(([e, id]) => eventHTML(e, id)).join("")}</div>
      ${rest.length ? `<div class="meanwhile"><h4>Meanwhile</h4><ul>${rest.map((s) => `<li>${gem(s.id)}<strong>${esc(s.name)}:</strong> ${esc(r[`now-${s.id}`])}</li>`).join("")}</ul></div>` : ""}
      ${r.title ? `<p>${titleLink(r.title, `More about ${r.title.title}`)}</p>` : ""}`;
  }

  // Beside the film's name: who ends up with what.
  function sumHTML(r) {
    if (r.sum && !state.stone) return `<span>${esc(r.sum)}</span>`;
    return STONES.filter((s) => showStone(s.id) && r.by[s.id].length)
      .map((s) => `<span>${gem(s.id)}<span class="unseen">${esc(s.name)} Stone: </span>${esc(r.by[s.id][r.by[s.id].length - 1].now)}</span>`).join("");
  }

  function rowHTML(r, picked) {
    const name = r.title ? r.title.title : "Before the films";
    if (!hasRow(r)) {
      const note = picked && r.any ? `The ${picked.name} Stone isn't in this one.` : r.note || "No Stone on screen.";
      return `<li class="quiet" id="${esc(r.t)}">${tracksHTML(r)}<div><span class="map-year">${r.title ? esc(r.y) : ""}</span><p>${r.title ? titleLink(r.title) : `<strong>${esc(name)}</strong>`} <span>${esc(note)}</span></p></div></li>`;
    }
    const open = state.open.has(r.t);
    return `<li id="${esc(r.t)}">${tracksHTML(r)}<div>
        <h3><button type="button" data-row="${esc(r.t)}" aria-expanded="${open}" aria-controls="d-${esc(r.t)}"><span class="map-year">${r.title ? esc(r.y) : ""}</span><b>${esc(name)}</b><span class="map-sum">${sumHTML(r)}</span></button></h3>
        <div class="map-detail" id="d-${esc(r.t)}"${open ? "" : " hidden"}>${open ? detailHTML(r) : ""}</div>
      </div></li>`;
  }

  function render() {
    const s = stoneById.get(state.stone);
    $("st-picks").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.stone === state.stone)));
    $("st-cols").querySelectorAll("[data-stone]").forEach((el) => el.classList.toggle("off", !showStone(el.dataset.stone)));
    $("st-map-sub").textContent = s
      ? `Only the films the ${s.name} Stone is in are open.`
      : "The whole saga in story order, with two shows where a Stone turns up afterward. Open a film to see what happened.";
    renderCard(s);
    mapEl.innerHTML = ROWS.map((r) => rowHTML(r, s)).join("");
    const allOpen = ROWS.filter(hasRow).every((r) => state.open.has(r.t));
    allBtn.setAttribute("aria-pressed", String(allOpen));
    allBtn.textContent = allOpen ? "Close every film" : "Open every film";
    M.observePortraits(mapEl);
  }

  allBtn.addEventListener("click", () => {
    state.open = new Set(allBtn.getAttribute("aria-pressed") === "true" ? [] : ROWS.filter(hasRow).map((r) => r.t));
    render();
  });

  mapEl.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-row]");
    if (!b) return;
    const id = b.dataset.row;
    if (state.open.has(id)) state.open.delete(id); else state.open.add(id);
    render();
    const again = mapEl.querySelector(`button[data-row="${id}"]`);
    if (again) again.focus({ preventScroll: true });
  });

  render();

  /* ---------- the sections under the map ---------- */

  $("st-uses").innerHTML = S.uses.map((u) => {
    const c = M.byId.get(u.who);
    return `<li><a href="${url(c)}">${M.portraitHTML(c, { plain: true })}<b>${esc(M.shortName(c))}</b></a>
      <h3>${esc(u.title)}</h3>
      <p class="soft">${esc(u.where)}, in ${titleLink(M.titleById.get(u.t))}</p>
      <p>${M.rich(u.did)}</p>
      <p><strong>The cost:</strong> ${M.rich(u.cost)}</p></li>`;
  }).join("");
  $("st-uses-note").innerHTML = M.rich(S.usesNote);

  $("st-gauntlets").innerHTML = S.gauntlets.map((g) => `<li><h3>${esc(g.title)}</h3><p>${M.rich(g.text)}</p></li>`).join("");

  $("st-changed").innerHTML = S.changed.filter((x) => M.byId.has(x.who)).map((x) => {
    const c = M.byId.get(x.who);
    const s = stoneById.get(x.stone);
    return `<li>${M.portraitHTML(c)}<div><h3><a href="${url(c)}">${esc(M.shortName(c))}</a></h3>
      <p class="which">${s ? `${gem(s.id)}${esc(s.name)} Stone` : `${STONES.map((y) => gem(y.id)).join("")}All six`}</p><p>${M.rich(x.text)}</p></div></li>`;
  }).join("");

  $("st-elsewhere").innerHTML = S.elsewhere.map((x) => `<li><h3>${esc(x.title)}</h3><p class="soft">${titleLink(M.titleById.get(x.t))}</p><p>${M.rich(x.text)}</p></li>`).join("");
  $("st-left").innerHTML = S.left.map((p) => `<p>${M.rich(p)}</p>`).join("");

  const FILM_COLORS = { space: "blue", mind: "yellow", reality: "red", power: "purple", time: "green", soul: "orange" };
  $("st-colors").innerHTML = `<caption class="unseen">What color each Stone is in the films and was in the old comics</caption>
    <thead><tr><td></td>${STONES.map((s) => `<th scope="col">${esc(s.name)}</th>`).join("")}</tr></thead>
    <tbody><tr><th scope="row">Films</th>${STONES.map((s) => `<td>${gem(s.id, true)}${esc(FILM_COLORS[s.id])}</td>`).join("")}</tr>
    <tr><th scope="row">Old comics</th>${STONES.map((s) => `<td>${M.gemHTML(s.comic.color, true)}${esc(s.comic.name)}</td>`).join("")}</tr></tbody>`;
  $("st-comics").innerHTML = S.comics.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${M.rich(p)}</p></li>`).join("");

  M.observePortraits(document.querySelector("main"));

  /* ---------- links straight to a Stone or a film ---------- */

  function follow() {
    const h = location.hash.slice(1);
    if (stoneById.has(h)) {
      if (state.stone !== h) pick(h, true);
      M.landOn(cardEl);
    } else if (ROWS.some((r) => r.t === h)) {
      if (state.stone) pick(state.stone, true);
      state.open.add(h);
      render();
      M.landOn($(h));
    } else M.landOn(M.fromHash());
  }
  window.addEventListener("hashchange", follow);
  follow();
})();
