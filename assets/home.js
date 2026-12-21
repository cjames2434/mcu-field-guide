/* MCU Field Guide — home page: searchable, filterable character grid */
(function () {
  "use strict";

  const M = window.MCU;
  const chars = M.chars;
  const $ = (sel) => document.querySelector(sel);

  /* ---------- facet definitions ---------- */

  const statusColor = {
    "Alive": "var(--alive)",
    "On Battleworld": "var(--battleworld)",
    "Captured by Doom": "var(--captured)",
    "Presumed dead": "var(--presumed)",
    "Dead": "var(--dead)",
    "Unknown": "var(--unknown)",
  };

  // Listed in the order they appear in the sidebar.
  const FACETS = [
    { key: "team", label: "Team", type: "select", all: "All teams", get: M.teams },
    { key: "universe", label: "Universe", get: M.universeGroups, order: M.UNIVERSE_ORDER },
    { key: "status", label: "Status now", get: (c) => [M.statusGroup(c)], order: M.STATUS.map((s) => s.key), color: (v) => statusColor[v] },
    { key: "indd", label: "In Doomsday?", get: (c) => [M.inDoomsdayGroup(c)], order: M.IN_DOOMSDAY_ORDER },
    { key: "doom", label: "Under Doom's control", get: (c) => [c.doomControl], order: M.DOOM_ORDER },
    { key: "blip", label: "Blipped in the snap", get: (c) => [c.blipped], order: M.BLIP_ORDER },
    { key: "sw", label: "Secret Wars casting", get: (c) => [M.secretWarsValue(c)], order: M.SW_ORDER },
    { key: "comeback", label: "Comeback chance", get: (c) => [c.comebackChance], order: M.COMEBACK_ORDER },
  ];
  const FACET = Object.fromEntries(FACETS.map((f) => [f.key, f]));

  // Precompute each character's facet values and search text.
  const rows = chars.map((c, index) => {
    const vals = {};
    FACETS.forEach((f) => (vals[f.key] = f.get(c)));
    const text = [c.character, c.actor, c.team, c.universe, (c.appearances || []).join(" ")]
      .join(" ")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    return { c, index, vals, text, el: null };
  });

  // Option lists: known order first, then anything unexpected in the data.
  FACETS.forEach((f) => {
    const counts = new Map();
    rows.forEach((r) => r.vals[f.key].forEach((v) => counts.set(v, (counts.get(v) || 0) + 1)));
    if (f.order) {
      const known = f.order.filter((v) => counts.has(v));
      const extra = [...counts.keys()].filter((v) => !f.order.includes(v)).sort();
      f.options = known.concat(extra);
    } else {
      f.options = [...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a) || a.localeCompare(b));
    }
  });

  /* ---------- state (kept in the URL hash so Back restores it) ---------- */

  const state = { q: "", sort: "featured", sel: {} };
  FACETS.forEach((f) => (state.sel[f.key] = new Set()));

  function readHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    state.q = p.get("q") || "";
    state.sort = p.get("sort") || "featured";
    FACETS.forEach((f) => {
      const raw = p.get(f.key);
      state.sel[f.key] = new Set(raw ? raw.split("|").filter((v) => f.options.includes(v)) : []);
    });
  }

  function writeHash() {
    const p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.sort !== "featured") p.set("sort", state.sort);
    FACETS.forEach((f) => {
      if (state.sel[f.key].size) p.set(f.key, [...state.sel[f.key]].join("|"));
    });
    const h = p.toString();
    history.replaceState(null, "", h ? "#" + h : location.pathname + location.search);
    try { sessionStorage.setItem("mcu-home-hash", h); } catch (e) { /* storage blocked */ }
  }

  /* ---------- matching ---------- */

  function tokens() {
    return state.q.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(/\s+/).filter(Boolean);
  }

  function matches(r, toks, skipKey) {
    for (const t of toks) if (!r.text.includes(t)) return false;
    for (const f of FACETS) {
      if (f.key === skipKey) continue;
      const sel = state.sel[f.key];
      if (sel.size && !r.vals[f.key].some((v) => sel.has(v))) return false;
    }
    return true;
  }

  /* ---------- cards ---------- */

  function cardHTML(c) {
    const { name, alias } = M.nameParts(c);
    const group = M.statusGroup(c);
    const tags = [];
    tags.push(`<span class="tag" title="Team">${M.esc(M.teams(c)[0])}</span>`);
    if (c.blipped === "Yes – dusted") tags.push(`<span class="tag dust" title="Turned to dust in the snap">Dusted</span>`);
    if (/^(Confirmed|Reported)/.test(c.secretWars || "")) {
      tags.push(`<span class="tag sw" title="Secret Wars: ${M.esc(c.secretWars)}">Secret Wars</span>`);
    }
    const cb = c.comebackChance || "";
    if (cb && !cb.startsWith("N/A")) {
      tags.push(`<span class="tag ${M.comebackClass(c)}" title="Comeback chance">${cb === "Already back" ? "Back" : "Comeback: " + M.esc(cb)}</span>`);
    }

    const inDd = M.inDoomsdayGroup(c);
    const ddFlag = inDd === "No" ? "" :
      `<span class="doomsday-flag${inDd === "Yes" ? "" : " pc"}" title="${inDd === "Yes" ? "Appears in Avengers: Doomsday" : "Only in Doomsday's post-credits scene"}">${inDd === "Yes" ? "In Doomsday" : "Doomsday post-credits"}</span>`;

    return `
      <span class="badge ${M.statusClass(c)}" title="${M.esc(c.status)}">${M.esc(group)}</span>
      ${M.portraitHTML(c, { overlay: ddFlag })}
      <div class="card-body">
        <h3 class="card-name">${M.esc(name)}</h3>
        ${alias ? `<div class="card-alias">${M.esc(alias)}</div>` : ""}
        ${M.isBlank(c.actor) ? "" : `<div class="card-actor">${M.esc(c.actor)}</div>`}
        <div class="card-tags">${tags.join("")}</div>
      </div>`;
  }

  const grid = $("#grid");
  rows.forEach((r) => {
    const a = document.createElement("a");
    a.className = "card";
    a.href = "character.html?id=" + encodeURIComponent(r.c.id);
    a.innerHTML = cardHTML(r.c);
    r.el = a;
  });

  /* ---------- sidebar ---------- */

  const facetsEl = $("#facets");

  function buildFacets() {
    facetsEl.innerHTML = FACETS.map((f) => {
      if (f.type === "select") {
        return `<div class="facet">
          <label class="facet-label" for="facet-${f.key}">${M.esc(f.label)}</label>
          <select class="select" id="facet-${f.key}" data-facet="${f.key}">
            <option value="">${M.esc(f.all)}</option>
            ${f.options.map((v) => `<option value="${M.esc(v)}">${M.esc(v)}</option>`).join("")}
          </select>
        </div>`;
      }
      return `<fieldset class="facet">
        <legend>${M.esc(f.label)}</legend>
        ${f.options.map((v) => `
          <label class="facet-opt">
            <input type="checkbox" data-facet="${f.key}" value="${M.esc(v)}">
            ${f.color ? `<span class="dot" style="--c:${f.color(v)}"></span>` : ""}
            <span class="txt">${M.esc(v)}</span>
            <span class="count" data-count="${f.key}" data-value="${M.esc(v)}"></span>
          </label>`).join("")}
      </fieldset>`;
    }).join("");

    facetsEl.addEventListener("change", (e) => {
      const t = e.target;
      const key = t.dataset.facet;
      if (!key) return;
      const sel = state.sel[key];
      if (t.tagName === "SELECT") {
        sel.clear();
        if (t.value) sel.add(t.value);
      } else if (t.checked) sel.add(t.value);
      else sel.delete(t.value);
      update();
    });
  }

  function syncControls() {
    $("#search").value = state.q;
    $("#sort").value = state.sort;
    facetsEl.querySelectorAll("input[data-facet]").forEach((inp) => {
      inp.checked = state.sel[inp.dataset.facet].has(inp.value);
    });
    facetsEl.querySelectorAll("select[data-facet]").forEach((s) => {
      s.value = [...state.sel[s.dataset.facet]][0] || "";
    });
  }

  function updateCounts(toks) {
    FACETS.forEach((f) => {
      const counts = new Map();
      rows.forEach((r) => {
        if (!matches(r, toks, f.key)) return;
        r.vals[f.key].forEach((v) => counts.set(v, (counts.get(v) || 0) + 1));
      });
      if (f.type === "select") {
        const s = document.getElementById("facet-" + f.key);
        Array.from(s.options).forEach((o) => {
          if (!o.value) return;
          const n = counts.get(o.value) || 0;
          o.textContent = `${o.value} (${n})`;
          o.disabled = n === 0 && !state.sel[f.key].has(o.value);
        });
      } else {
        facetsEl.querySelectorAll(`[data-count="${f.key}"]`).forEach((el) => {
          const n = counts.get(el.dataset.value) || 0;
          el.textContent = n;
          el.closest(".facet-opt").classList.toggle("is-empty", n === 0);
        });
      }
    });
  }

  /* ---------- stats tiles (quick filters) ---------- */

  const count = (fn) => chars.filter(fn).length;
  const PRESETS = [
    { label: "characters", n: chars.length, sel: {}, color: "var(--text)" },
    { label: "appear in Doomsday", n: count((c) => M.inDoomsdayGroup(c) === "Yes"), sel: { indd: ["Yes"] }, color: "var(--doom)" },
    { label: "captured by Doom", n: count((c) => M.statusGroup(c) === "Captured by Doom"), sel: { status: ["Captured by Doom"] }, color: "var(--captured)" },
    { label: "trapped on Battleworld", n: count((c) => M.statusGroup(c) === "On Battleworld"), sel: { status: ["On Battleworld"] }, color: "var(--battleworld)" },
    { label: "dead", n: count((c) => M.statusGroup(c) === "Dead"), sel: { status: ["Dead"] }, color: "var(--dead)" },
    { label: "dusted by the snap", n: count((c) => c.blipped === "Yes – dusted"), sel: { blip: ["Yes – dusted"] }, color: "var(--steel)" },
    { label: "confirmed for Secret Wars", n: count((c) => /^Confirmed/.test(c.secretWars || "")), sel: { sw: ["Confirmed by Marvel", "Confirmed by the actor"] }, color: "var(--battleworld)" },
  ];

  const statsEl = $("#stats");
  statsEl.innerHTML = PRESETS.map((p, i) =>
    `<button type="button" class="stat" data-preset="${i}" style="--stat-color:${p.color}" aria-pressed="false"><b>${p.n}</b><span>${M.esc(p.label)}</span></button>`
  ).join("");

  function presetActive(p) {
    if (state.q) return false;
    return FACETS.every((f) => {
      const want = p.sel[f.key] || [];
      const have = state.sel[f.key];
      return want.length === have.size && want.every((v) => have.has(v));
    });
  }

  statsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-preset]");
    if (!btn) return;
    const p = PRESETS[+btn.dataset.preset];
    const wasActive = presetActive(p);
    state.q = "";
    FACETS.forEach((f) => (state.sel[f.key] = new Set(wasActive ? [] : p.sel[f.key] || [])));
    syncControls();
    update();
    document.querySelector(".browser").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- render ---------- */

  const STATUS_RANK = Object.fromEntries(M.STATUS.map((s, i) => [s.key, i]));
  const sorters = {
    featured: (a, b) => a.index - b.index,
    name: (a, b) => a.c.character.localeCompare(b.c.character),
    "first-asc": (a, b) => (a.c.firstOnScreen || 9999) - (b.c.firstOnScreen || 9999) || a.index - b.index,
    "first-desc": (a, b) => (b.c.firstOnScreen || 0) - (a.c.firstOnScreen || 0) || a.index - b.index,
    status: (a, b) => STATUS_RANK[a.vals.status[0]] - STATUS_RANK[b.vals.status[0]] || a.index - b.index,
  };

  function renderActiveChips() {
    const chips = [];
    if (state.q) chips.push(`<button type="button" class="active-chip" data-clear="q"><span>Search</span>“${M.esc(state.q)}”<i>×</i></button>`);
    FACETS.forEach((f) => {
      state.sel[f.key].forEach((v) => {
        chips.push(`<button type="button" class="active-chip" data-clear="${f.key}" data-value="${M.esc(v)}"><span>${M.esc(f.label)}</span>${M.esc(v)}<i>×</i></button>`);
      });
    });
    return chips.join("");
  }

  function update() {
    const toks = tokens();
    const sorted = rows.slice().sort(sorters[state.sort] || sorters.featured);
    let shown = 0;
    const frag = document.createDocumentFragment();
    sorted.forEach((r) => {
      const ok = matches(r, toks);
      r.el.hidden = !ok;
      if (ok) shown++;
      frag.appendChild(r.el);
    });
    grid.appendChild(frag);

    updateCounts(toks);

    const anyFilter = !!state.q || FACETS.some((f) => state.sel[f.key].size);
    $("#result-line").innerHTML =
      `<span>Showing <strong>${shown}</strong> of ${rows.length}</span>${renderActiveChips()}`;
    $("#clear-all").hidden = !anyFilter;
    $("#empty").hidden = shown > 0;

    // Tile 0 ("all characters") is a reset button, so it never shows as pressed.
    statsEl.querySelectorAll("[data-preset]").forEach((b) => {
      const i = +b.dataset.preset;
      b.setAttribute("aria-pressed", String(i !== 0 && presetActive(PRESETS[i])));
    });

    writeHash();
  }

  function clearAll() {
    state.q = "";
    FACETS.forEach((f) => state.sel[f.key].clear());
    syncControls();
    update();
  }

  /* ---------- wiring ---------- */

  buildFacets();
  readHash();
  syncControls();
  update();
  M.observePortraits(grid, (el) => (M.byId.get(el.dataset.imgId) || {}).character || "");

  let searchTimer;
  $("#search").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.q = e.target.value.trim();
      update();
    }, 120);
  });

  $("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    update();
  });

  $("#result-line").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-clear]");
    if (!chip) return;
    const key = chip.dataset.clear;
    if (key === "q") state.q = "";
    else state.sel[key].delete(chip.dataset.value);
    syncControls();
    update();
  });

  $("#clear-all").addEventListener("click", clearAll);
  $("#empty-clear").addEventListener("click", clearAll);

  window.addEventListener("hashchange", () => {
    readHash();
    syncControls();
    update();
  });

  // "/" jumps to search.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    e.preventDefault();
    $("#search").focus();
  });

  // Filters drawer on small screens.
  const filtersEl = $("#filters");
  const scrim = $("#scrim");
  const toggle = $("#filters-toggle");
  function setDrawer(open) {
    filtersEl.classList.toggle("open", open);
    scrim.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", () => setDrawer(!filtersEl.classList.contains("open")));
  scrim.addEventListener("click", () => setDrawer(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setDrawer(false); });

  // Footer + lede use the data's own title and date.
  const asOf = M.data.asOf ? M.formatDate(M.data.asOf) : "";
  $("#footer").textContent =
    `Data: ${M.data.title || "marvel-characters.json"}${asOf ? " · as of " + asOf : ""} · A fan-made study guide, not affiliated with Marvel or Disney.`;
})();
