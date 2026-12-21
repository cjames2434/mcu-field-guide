/* MCU Field Guide — Movies & Shows: watch paths, follow a character, every title. */
(function () {
  "use strict";

  const M = window.MCU;
  const $ = (id) => document.getElementById(id);
  const T = M.TITLES;

  $("w-eyebrow").textContent = `${T.length} films and shows · ${T[0].released.slice(0, 4)}–${T[T.length - 1].released.slice(0, 4)}`;

  const yearOf = (t) => M.titleYear(t);
  const sagaClass = (t) => {
    const g = M.groupOf(t);
    if (!g) return "saga-other";
    return g.saga === "The Infinity Saga" ? "saga-infinity" : g.saga === "The Multiverse Saga" ? "saga-multiverse" : "saga-other";
  };
  const kindLabel = (t) => (t.kind === "Films" ? "Films" : t.kind);

  // Which titles are on which watch path, for the little tags.
  const onPath = new Map();
  M.WATCH_PATHS.forEach((p) => p.steps.forEach(([id], i) => {
    if (!onPath.has(id)) onPath.set(id, []);
    onPath.get(id).push({ p, n: i + 1 });
  }));

  /* ---------- 01 · watch paths ---------- */

  const params = new URLSearchParams(location.search);
  let pathId = params.get("path") && M.WATCH_PATHS.some((p) => p.id === params.get("path")) ? params.get("path") : M.WATCH_PATHS[0].id;

  function stepRow(t, n, why, note) {
    return `<li class="step ${sagaClass(t)}">
      <span class="step-n">${n}</span>
      <div class="step-body">
        <a class="step-title" href="title.html?id=${encodeURIComponent(t.id)}">${M.esc(t.title)}</a>
        <span class="step-meta">${M.esc(yearOf(t))} · ${M.esc(kindLabel(t))}${note ? ` · ${M.esc(note)}` : ""}</span>
        ${why ? `<p>${M.rich(why)}</p>` : ""}
      </div>
    </li>`;
  }

  function renderPaths() {
    $("path-tabs").innerHTML = M.WATCH_PATHS.map((p) => `<button type="button" role="tab" class="kind-pill" data-path="${p.id}"
      aria-selected="${p.id === pathId}" aria-pressed="${p.id === pathId}">${M.esc(p.name)} <span class="pill-n">${p.steps.length}</span></button>`).join("");
    const p = M.WATCH_PATHS.find((x) => x.id === pathId);
    $("path-body").innerHTML = `<div class="path-card" role="tabpanel">
      <p class="path-blurb">${M.esc(p.blurb)}</p>
      <ol class="steps">${p.steps.map(([id, why], i) => stepRow(M.titleById.get(id), i + 1, why)).join("")}</ol>
    </div>`;
  }

  $("path-tabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-path]");
    if (!b) return;
    pathId = b.dataset.path;
    renderPaths();
    const q = new URLSearchParams(location.search);
    q.set("path", pathId);
    history.replaceState(null, "", "?" + q.toString() + location.hash);
  });
  renderPaths();

  /* ---------- 02 · follow a character ---------- */

  const sorted = M.chars.slice().sort((a, b) => M.shortName(a).localeCompare(M.shortName(b)));
  $("follow-select").innerHTML = `<option value="">Choose a character…</option>` +
    sorted.map((c) => `<option value="${M.esc(c.id)}">${M.esc(M.shortName(c))}${M.nameParts(c).alias ? " · " + M.esc(M.nameParts(c).alias) : ""}</option>`).join("");

  function renderFollow(id) {
    const c = M.byId.get(id);
    if (!c) { $("follow-out").innerHTML = ""; return; }
    const seen = new Map();
    (c.appearances || []).forEach((a) => {
      const p = M.parseAppearance(a);
      if (!p.t) return;
      if (seen.has(p.t.id)) { if (p.note) seen.get(p.t.id).note += `; ${p.note}`; }
      else seen.set(p.t.id, { t: p.t, note: p.note });
    });
    const rows = Array.from(seen.values()).sort((a, b) => a.t.released.localeCompare(b.t.released));
    $("follow-out").innerHTML = `<div class="path-card follow-card">
      <div class="follow-head">
        ${M.faceHTML(c)}
        <span>${rows.length} title${rows.length === 1 ? "" : "s"} in the guide's data</span>
      </div>
      <ol class="steps">${rows.map((r, i) => stepRow(r.t, i + 1, "", r.note)).join("")}</ol>
      <p class="follow-note">The guide lists each character's main appearances, not every cameo.</p>
    </div>`;
    M.observePortraits($("follow-out"), () => c.character);
  }

  const startWho = params.get("who");
  if (startWho && M.byId.has(startWho)) {
    $("follow-select").value = startWho;
    renderFollow(startWho);
  }
  $("follow-select").addEventListener("change", (e) => {
    renderFollow(e.target.value);
    const q = new URLSearchParams(location.search);
    if (e.target.value) q.set("who", e.target.value); else q.delete("who");
    history.replaceState(null, "", (q.toString() ? "?" + q.toString() : location.pathname) + "#follow");
  });

  /* ---------- 03 · every title ---------- */

  let kind = "";
  let groupBy = "phase";
  let query = "";

  // Search text: title, logline, summary and the names of everyone in it.
  const searchText = new Map(T.map((t) => {
    const tx = M.titleText[t.id] || {};
    const cast = M.castOf(t.id).map((x) => `${x.c.character} ${x.c.actor}`).join(" ");
    const s = [t.title, t.logline, (tx.summary || []).join(" "), tx.matters || "", cast, t.by || ""].join(" ")
      .replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, "$1").replace(/\{\{[a-z0-9-]+\|([^}]+)\}\}/g, "$1");
    return [t.id, s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()];
  }));

  function card(t) {
    const n = M.castOf(t.id).length;
    const paths = onPath.get(t.id) || [];
    return `<a class="t-card ${sagaClass(t)}" href="title.html?id=${encodeURIComponent(t.id)}">
      <div class="t-top"><span>${M.esc(kindLabel(t))}</span><span>${M.esc(yearOf(t))}</span></div>
      <h3>${M.esc(t.title)}</h3>
      <p>${M.esc(t.logline)}</p>
      <div class="t-foot">
        <span>${n} character${n === 1 ? "" : "s"}</span>
        ${paths.some((x) => x.p.id === "homework") ? `<span class="tag hw">Doomsday homework</span>` : ""}
      </div>
    </a>`;
  }

  function matches(t) {
    if (kind && !(t.kind === kind || (kind === "Film" && t.kind === "Films"))) return false;
    if (!query) return true;
    const s = searchText.get(t.id);
    return query.split(/\s+/).every((w) => s.includes(w));
  }

  function renderAll() {
    const list = T.filter(matches);
    let html = "";
    if (groupBy === "phase") {
      let saga = "";
      M.TITLE_GROUPS.forEach((g) => {
        const items = list.filter((t) => t.group === g.key);
        if (!items.length) return;
        if (g.saga !== saga) { saga = g.saga; html += `<h3 class="saga-head">${M.esc(saga)}</h3>`; }
        const ys = items.map((t) => t.released.slice(0, 4));
        html += `<section class="t-group">
          <div class="t-group-head"><h4>${M.esc(g.name)}</h4><span>${M.esc(g.sub)} · ${ys[0]}${ys[ys.length - 1] !== ys[0] ? "–" + ys[ys.length - 1] : ""} · ${items.length} title${items.length === 1 ? "" : "s"}</span></div>
          <div class="t-grid">${items.map(card).join("")}</div>
        </section>`;
      });
    } else {
      const years = Array.from(new Set(list.map((t) => t.released.slice(0, 4))));
      years.forEach((y) => {
        const items = list.filter((t) => t.released.startsWith(y));
        html += `<section class="t-group">
          <div class="t-group-head"><h4>${y}</h4><span>${items.length} title${items.length === 1 ? "" : "s"}</span></div>
          <div class="t-grid">${items.map(card).join("")}</div>
        </section>`;
      });
    }
    $("t-groups").innerHTML = html;
    $("t-empty").hidden = list.length > 0;
    $("t-count").innerHTML = list.length === T.length
      ? `<strong>${T.length}</strong> titles`
      : `<strong>${list.length}</strong> of ${T.length} titles`;
  }

  function press(groupEl, attr, value) {
    groupEl.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset[attr] === value)));
  }

  $("t-kind").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    kind = b.dataset.kind;
    press($("t-kind"), "kind", kind);
    renderAll();
  });
  $("t-group").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    groupBy = b.dataset.group;
    press($("t-group"), "group", groupBy);
    renderAll();
  });
  let timer = null;
  $("t-search").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      query = e.target.value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
      renderAll();
    }, 120);
  });

  renderAll();
})();
