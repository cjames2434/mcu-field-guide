/* MCU Field Guide — home page: everyone in the guide, with a search box and filters */
(function () {
  "use strict";

  const M = window.MCU;
  const chars = M.chars;
  const $ = (sel) => document.querySelector(sel);

  /* ---------- the cover ---------- */

  // [whose picture, label, page, how much of the panel's height the face fills, where it sits: across, down]
  const PANELS = [
    ["victor-von-doom-doctor-doom", "Doomsday", "doomsday.html", .27, .5, .33],
    ["stephen-strange-doctor-strange", "Multiverse", "multiverse.html", .25, .5, .34],
    ["thanos", "Infinity Stones", "stones.html", .27, .5, .32],
    ["logan-wolverine", "Teams", "teams.html", .23, .5, .3],
    ["wanda-maximoff-scarlet-witch", "Timeline", "timeline.html", .27, .5, .34],
    ["nick-fury", "After the credits", "credits.html", .24, .5, .32],
  ];
  $("#panels").innerHTML = PANELS.map(([id, label, href, share, tx, ty]) =>
    `<a href="${href}" style="--share:${share};--tx:${tx};--ty:${ty}">${M.portraitHTML(M.byId.get(id), { plain: true })}<b>${label}</b></a>`).join("");
  $("#panels").querySelectorAll(".pic").forEach((el) => M.loadPortrait(el));
  $("#total").textContent = chars.length;

  /* ---------- filters ---------- */

  // In the order they're shown.
  const FACETS = [
    { key: "team", label: "Team", get: M.teams },
    { key: "universe", label: "Universe", get: (c) => window.MCU_WORLDS.groups(c.id), order: window.MCU_WORLDS.order },
    { key: "status", label: "Status", get: (c) => [M.statusGroup(c)], order: M.STATUS.map((s) => s.key) },
    { key: "indd", label: "In Doomsday?", get: (c) => [M.inDoomsdayGroup(c)], order: M.IN_DOOMSDAY_ORDER },
    { key: "doom", label: "Doom's control", get: (c) => [c.doomControl], order: M.DOOM_ORDER },
    { key: "blip", label: "The Snap", get: (c) => [c.blipped], order: M.BLIP_ORDER },
    { key: "sw", label: "Secret Wars", get: (c) => [M.secretWarsValue(c)], order: M.SW_ORDER },
    { key: "comeback", label: "Comeback chance", get: (c) => [c.comebackChance], order: M.COMEBACK_ORDER },
  ];

  // Precompute each character's facet values and search text.
  const rows = chars.map((c, index) => {
    const vals = {};
    FACETS.forEach((f) => (vals[f.key] = f.get(c)));
    const text = M.searchable([c.character, c.actor, c.team, c.universe, ...vals.universe, ...(c.appearances || [])], M.splitSlash(c.character).map(M.plainName));
    return { c, index, vals, text, el: null };
  });

  const texts = rows.map((r) => r.text);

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

  /* ---------- what's picked (kept in the address, after the #, so Back restores it) ---------- */

  const state = { q: "", sort: "featured", sel: {} };
  FACETS.forEach((f) => (state.sel[f.key] = new Set()));

  function readHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    state.q = p.get("q") || "";
    state.sort = Object.keys(sorters).includes(p.get("sort")) ? p.get("sort") : "featured";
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

  function matches(r, typed, skipKey) {
    if (!typed(r.text)) return false;
    for (const f of FACETS) {
      if (f.key === skipKey) continue;
      const sel = state.sel[f.key];
      if (sel.size && !r.vals[f.key].some((v) => sel.has(v))) return false;
    }
    return true;
  }

  /* ---------- the wall ---------- */

  // Under a name: who they are, or who plays them if they go by one name or share it with somebody else.
  const named = new Map();
  chars.forEach((c) => { const n = M.plainName(M.nameParts(c).name); named.set(n, (named.get(n) || 0) + 1); });

  const grid = $("#grid");
  rows.forEach(({ c }, i) => {
    const { name, alias } = M.nameParts(c);
    const shown = M.plainName(name);
    const actor = M.isBlank(c.actor) ? "" : c.actor;
    const line = alias && named.get(shown) === 1 ? M.plainName(alias) : actor || M.plainName(alias);
    const li = document.createElement("li");
    li.innerHTML = `<a class="tile" href="character.html?id=${encodeURIComponent(c.id)}" title="${M.esc(c.character + (actor ? `, played by ${actor}` : ""))}">
      ${M.portraitHTML(c)}<b>${M.softBreaks(M.esc(shown))}</b>${line ? `<small>${M.esc(line)}</small>` : ""}<small>${M.esc(M.statusWords(c))}</small></a>`;
    rows[i].el = li;
  });

  /* ---------- the drop-downs ---------- */

  const facetsEl = $("#facets");
  const wide = window.matchMedia("(min-width: 721px)");

  function buildFacets() {
    facetsEl.innerHTML = FACETS.map((f) => `<details class="facet">
      <summary>${M.esc(f.label)}<em data-on="${f.key}"></em></summary>
      <fieldset class="facet-list${f.options.length > 14 ? " many" : ""}"><legend class="unseen">${M.esc(f.label)}</legend><div>
        ${f.options.map((v) => `<label><input type="checkbox" data-facet="${f.key}" value="${M.esc(v)}">${M.esc(v)}<span data-count="${f.key}" data-value="${M.esc(v)}"></span></label>`).join("")}
      </div></fieldset></details>`).join("");

    facetsEl.addEventListener("change", (e) => {
      const t = e.target;
      const sel = state.sel[t.dataset.facet];
      if (!sel) return;
      if (t.checked) sel.add(t.value);
      else sel.delete(t.value);
      update();
    });

    // On a wide screen only one is open at a time, and it closes when you're done with it.
    const all = Array.from(facetsEl.children);
    const shut = (but) => all.forEach((d) => { if (d !== but) d.open = false; });
    // A list that would go over the right edge of the window moves left until it fits.
    const fit = (d) => {
      const list = d.querySelector(".facet-list");
      list.style.marginLeft = "";
      const over = list.getBoundingClientRect().right + 12 - document.documentElement.clientWidth;
      if (wide.matches && over > 0) list.style.marginLeft = `${-over}px`;
    };
    all.forEach((d) => d.addEventListener("toggle", () => {
      if (!d.open) return;
      if (wide.matches) shut(d);
      fit(d);
    }));
    window.addEventListener("resize", () => all.forEach((d) => { if (d.open) fit(d); }));
    document.addEventListener("click", (e) => { if (wide.matches && !facetsEl.contains(e.target)) shut(); });
    document.addEventListener("keydown", (e) => {
      const d = all.find((x) => x.open);
      if (e.key !== "Escape" || !d || !wide.matches) return;
      shut();
      d.querySelector("summary").focus();
    });
  }

  function syncControls() {
    $("#search").value = state.q;
    $("#sort").value = state.sort;
    facetsEl.querySelectorAll("input[data-facet]").forEach((inp) => {
      inp.checked = state.sel[inp.dataset.facet].has(inp.value);
    });
  }

  function updateCounts(typed) {
    FACETS.forEach((f) => {
      const counts = new Map();
      rows.forEach((r) => {
        if (!matches(r, typed, f.key)) return;
        r.vals[f.key].forEach((v) => counts.set(v, (counts.get(v) || 0) + 1));
      });
      facetsEl.querySelectorAll(`[data-count="${f.key}"]`).forEach((el) => {
        const n = counts.get(el.dataset.value) || 0;
        el.textContent = n;
        el.parentElement.classList.toggle("none", n === 0);
      });
      facetsEl.querySelector(`[data-on="${f.key}"]`).textContent = state.sel[f.key].size ? ` ${state.sel[f.key].size}` : "";
    });
  }

  /* ---------- the key: what the pictures mean, and a few ready-made filters ---------- */

  const count = (fn) => chars.filter(fn).length;
  const status = (s) => count((c) => M.statusGroup(c) === s);
  const PRESETS = [
    { sel: { status: ["Dead"] }, label: "dead" },
    { sel: { status: ["Presumed dead"] }, label: "presumed dead" },
    { sel: { status: ["Captured by Doom"] }, label: "in Doom's vault" },
    { sel: { indd: ["Yes"] }, label: `${count((c) => M.inDoomsdayGroup(c) === "Yes")} people in Doomsday` },
    { sel: { status: ["On Battleworld"] }, label: `${status("On Battleworld")} on Battleworld` },
    { sel: { blip: ["Yes – dusted"] }, label: `${count((c) => c.blipped === "Yes – dusted")} the Snap took` },
    { sel: { sw: ["Confirmed by Marvel", "Confirmed by the actor"] }, label: `${count((c) => /^Confirmed/.test(c.secretWars || ""))} confirmed for Secret Wars` },
  ];

  const keyEl = $("#key");
  const preset = (i) => `<a href="#${new URLSearchParams(Object.entries(PRESETS[i].sel).map(([k, v]) => [k, v.join("|")]))}" data-preset="${i}">${M.esc(PRESETS[i].label)}</a>`;
  keyEl.innerHTML = `Black and white means ${preset(0)}, all ${status("Dead")} of them, or ${preset(1)}. Green means ${preset(2)}. `
    + `You can also see just the ${preset(3)}, the ${preset(4)}, the ${preset(5)}, or the ${preset(6)}.`;

  function presetActive(p) {
    if (state.q) return false;
    return FACETS.every((f) => {
      const want = p.sel[f.key] || [];
      const have = state.sel[f.key];
      return want.length === have.size && want.every((v) => have.has(v));
    });
  }

  keyEl.addEventListener("click", (e) => {
    const a = e.target.closest("[data-preset]");
    if (!a) return;
    e.preventDefault();
    const p = PRESETS[+a.dataset.preset];
    const was = presetActive(p);
    state.q = "";
    FACETS.forEach((f) => (state.sel[f.key] = new Set(was ? [] : p.sel[f.key] || [])));
    syncControls();
    update();
  });

  /* ---------- show it ---------- */

  const STATUS_RANK = Object.fromEntries(M.STATUS.map((s, i) => [s.key, i]));
  const sorters = {
    featured: (a, b) => a.index - b.index,
    name: (a, b) => a.c.character.localeCompare(b.c.character),
    "first-asc": (a, b) => (a.c.firstOnScreen || 9999) - (b.c.firstOnScreen || 9999) || a.index - b.index,
    "first-desc": (a, b) => (b.c.firstOnScreen || 0) - (a.c.firstOnScreen || 0) || a.index - b.index,
    status: (a, b) => STATUS_RANK[a.vals.status[0]] - STATUS_RANK[b.vals.status[0]] || a.index - b.index,
  };

  function pickedHTML() {
    const cross = '<i aria-hidden="true">×</i><span class="unseen">, remove</span>';
    const out = [];
    if (state.q) out.push(`<button type="button" class="picked" data-clear="q">“${M.esc(state.q)}”${cross}</button>`);
    FACETS.forEach((f) => state.sel[f.key].forEach((v) => {
      // "Yes" and "Slim" say nothing without the question.
      const label = /^(Yes|No|N\/A|Not |Unclear|Unknown|Post|Partly|Confirmed|Reported|Expected|Says|Already|Strong|Possible|Slim)/.test(v) ? `${f.label} ${v}` : v;
      out.push(`<button type="button" class="picked" data-clear="${f.key}" data-value="${M.esc(v)}">${M.esc(label)}${cross}</button>`);
    }));
    if (out.length > 1) out.push('<button type="button" class="link" data-clear="all">Clear all</button>');
    return out.join("");
  }

  function update() {
    const typed = M.finder(state.q, texts);
    const sorted = rows.slice().sort(sorters[state.sort] || sorters.featured);
    let shown = 0;
    const frag = document.createDocumentFragment();
    sorted.forEach((r) => {
      const ok = matches(r, typed);
      r.el.hidden = !ok;
      if (ok) shown++;
      frag.appendChild(r.el);
    });
    grid.appendChild(frag);

    updateCounts(typed);

    const anyFilter = !!state.q || FACETS.some((f) => state.sel[f.key].size);
    $("#result-line").innerHTML = !anyFilter ? "" :
      `<span>${shown} of ${rows.length}</span>${pickedHTML()}${state.q && shown
        ? `<a href="search.html?q=${encodeURIComponent(state.q)}">Search the whole guide for it</a>` : ""}`;
    $("#empty-search").href = state.q ? `search.html?q=${encodeURIComponent(state.q)}` : "search.html";
    $("#filters-clear").hidden = !anyFilter;
    $("#filters-done").textContent = shown === rows.length ? `Show all ${shown}` : shown === 1 ? "Show the one who fits" : `Show ${shown}`;
    $("#empty").hidden = shown > 0;

    keyEl.querySelectorAll("[data-preset]").forEach((a) => {
      if (presetActive(PRESETS[+a.dataset.preset])) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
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
  M.observePortraits(grid);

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
    if (key === "all") return clearAll();
    if (key === "q") state.q = "";
    else state.sel[key].delete(chip.dataset.value);
    syncControls();
    update();
  });

  $("#filters-clear").addEventListener("click", clearAll);
  $("#empty-clear").addEventListener("click", clearAll);

  window.addEventListener("hashchange", () => {
    readHash();
    syncControls();
    update();
  });

  // On a phone the filters fill the screen.
  const filtersEl = $("#filters");
  const toggle = $("#filters-toggle");
  function setOpen(open) {
    if (filtersEl.classList.contains("open") === open) return;
    filtersEl.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
    toggle.setAttribute("aria-expanded", String(open));
    if (open) filtersEl.querySelector("summary").focus({ focusVisible: false });
    else { toggle.focus({ focusVisible: false }); $("#finder").scrollIntoView(); }
  }
  toggle.addEventListener("click", () => setOpen(true));
  $("#filters-done").addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  wide.addEventListener("change", () => setOpen(false));

  // The footer names the data and its date.
  $("#footer").textContent = `From ${M.data.title || "marvel-characters.json"}${M.data.asOf ? `, as of ${M.formatDate(M.data.asOf)}` : ""}. A fan-made study guide, not affiliated with Marvel or Disney.`;
})();
