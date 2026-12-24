/* MCU Field Guide — Movies & shows: where to start, follow one person, every title. */
(function () {
  "use strict";

  const M = window.MCU;
  const $ = (id) => document.getElementById(id);
  const S = M.STORY;
  const T = M.TITLES;

  $("w-count").textContent = T.length;

  const yearOf = (t) => M.titleYear(t);
  const url = (t) => `title.html?id=${encodeURIComponent(t.id)}`;

  /* ---------- the cover: a face for each phase ---------- */

  // [whose picture, label, the group to jump to, where the face sits]
  const PHASES = [
    ["tony-stark-iron-man-main-mcu", "Phase One", "p1", .36],
    ["bucky-barnes-winter-soldier", "Phase Two", "p2", .4],
    ["t-challa-black-panther", "Phase Three", "p3", .4],
    ["wanda-maximoff-scarlet-witch", "Phase Four", "p4", .4],
    ["wade-wilson-deadpool", "Phase Five", "p5", .4],
    ["reed-richards-mister-fantastic", "Phase Six", "p6", .38],
    ["peter-parker-spider-man-tobey-maguire", "Before and beside", "fox", .4],
  ];
  $("w-phases").innerHTML = PHASES.map(([id, label, group, ty]) => `<a href="#${group}" style="--ty:${ty}">${M.portraitHTML(M.byId.get(id), { plain: true })}<b>${label}</b></a>`).join("");
  $("w-phases").querySelectorAll(".pic").forEach((el) => M.loadPortrait(el));

  /* ---------- where to start ---------- */

  const params = new URLSearchParams(location.search);
  let pathId = params.get("path") && M.WATCH_PATHS.some((p) => p.id === params.get("path")) ? params.get("path") : M.WATCH_PATHS[0].id;

  function stepHTML(t, n, why, note) {
    return `<li><b class="step-n">${n}</b><div>
      <h3><a href="${url(t)}">${M.esc(t.title)}</a> <span class="year">${M.esc(yearOf(t))}</span></h3>
      ${note ? `<p class="soft">${M.esc(note[0].toUpperCase() + note.slice(1))}</p>` : ""}${why ? `<p>${M.rich(why)}</p>` : ""}
    </div></li>`;
  }

  function renderPaths() {
    $("path-tabs").innerHTML = M.WATCH_PATHS.map((p) => `<button type="button" role="tab" data-path="${p.id}" aria-selected="${p.id === pathId}">${M.esc(p.name)}<small>${p.steps.length}</small></button>`).join("");
    const p = M.WATCH_PATHS.find((x) => x.id === pathId);
    $("path-body").innerHTML = `<p class="path-say">${M.esc(p.blurb)}</p>
      <ol class="steps">${p.steps.map(([id, why], i) => stepHTML(M.titleById.get(id), i + 1, why)).join("")}</ol>`;
  }

  $("path-tabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-path]");
    if (!b) return;
    pathId = b.dataset.path;
    renderPaths();
    $("path-tabs").querySelector('[aria-selected="true"]').focus();
    const q = new URLSearchParams(location.search);
    q.set("path", pathId);
    history.replaceState(null, "", "?" + q.toString() + location.hash);
  });
  renderPaths();

  /* ---------- follow one person ---------- */

  const sorted = M.chars.slice().sort((a, b) => M.shortName(a).localeCompare(M.shortName(b)));
  $("follow-select").innerHTML = `<option value="">Choose…</option>` +
    sorted.map((c) => `<option value="${M.esc(c.id)}">${M.esc(M.shortName(c))}${M.nameParts(c).alias ? ", " + M.esc(M.nameParts(c).alias) : ""}</option>`).join("");

  const FEW = ["tony-stark-iron-man-main-mcu", "steve-rogers", "natasha-romanoff-black-widow", "thor-odinson", "loki-original", "wanda-maximoff-scarlet-witch", "peter-parker-spider-man-tom-holland", "bucky-barnes-winter-soldier"].filter((id) => M.byId.has(id));
  $("follow-few").innerHTML = FEW.map((id) => `<button type="button" data-who="${id}" aria-pressed="false">${M.portraitHTML(M.byId.get(id), { plain: true })}<b>${M.esc(M.plainName(M.nameParts(M.byId.get(id)).name))}</b></button>`).join("");
  M.observePortraits($("follow-few"));

  let following = "";
  function renderFollow(id) {
    following = id;
    $("follow-few").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.who === id)));
    const c = M.byId.get(id);
    if (!c) { $("follow-out").innerHTML = ""; return; }
    const seen = new Map();
    (c.appearances || []).forEach((a) => {
      const p = M.parseAppearance(a);
      if (!p.t) return;
      if (seen.has(p.t.id)) { if (p.note) seen.get(p.t.id).note += `; ${p.note}`; }
      else seen.set(p.t.id, { t: p.t, note: p.note });
    });
    // What they do in each one, from the "Key moments" on their own page.
    const moments = ((window.MCU_DEEP || {})[id] || {}).moments || [];
    const does = new Map();
    moments.forEach(([tid, text]) => {
      does.set(tid, does.has(tid) ? `${does.get(tid)} ${text}` : text);
      if (!seen.has(tid) && M.titleById.has(tid)) seen.set(tid, { t: M.titleById.get(tid) });
    });
    const rows = Array.from(seen.values()).sort((a, b) => a.t.released.localeCompare(b.t.released));
    const { name, alias } = M.nameParts(c);
    $("follow-out").innerHTML = `<div class="follow">
      <a class="follow-who" href="character.html?id=${encodeURIComponent(id)}">${M.portraitHTML(c, { plain: true })}<b>${M.esc(M.plainName(name))}</b>
        <span>${alias ? `${M.esc(alias)}, in` : "In"} ${rows.length === 1 ? "one title" : `${rows.length} titles`}. These are the main appearances, not every cameo.</span></a>
      <div><ol class="steps">${rows.map((r, i) => stepHTML(r.t, i + 1, does.get(r.t.id) || "", r.note)).join("")}</ol>
        <p class="onward"><a href="timeline.html?who=${encodeURIComponent(id)}">The same story in the order it happens</a></p></div>
    </div>`;
    M.observePortraits($("follow-out"));
  }

  window.addEventListener("load", () => { if (following) renderFollow(following); });

  const startWho = params.get("who");
  if (startWho && M.byId.has(startWho)) {
    $("follow-select").value = startWho;
    renderFollow(startWho);
    // A link that names a character is about them, so start there.
    if (!location.hash) requestAnimationFrame(() => $("follow").scrollIntoView({ block: "start" }));
  }
  function follow(id) {
    $("follow-select").value = id;
    renderFollow(id);
    const q = new URLSearchParams(location.search);
    if (id) q.set("who", id); else q.delete("who");
    history.replaceState(null, "", (q.toString() ? "?" + q.toString() : location.pathname) + "#follow");
  }
  $("follow-select").addEventListener("change", (e) => follow(e.target.value));
  $("follow-few").addEventListener("click", (e) => {
    const b = e.target.closest("[data-who]");
    if (b) follow(b.dataset.who === following ? "" : b.dataset.who);
  });

  /* ---------- every title ---------- */

  let kind = "";
  let groupBy = ["year", "story"].includes(params.get("order")) ? params.get("order") : "phase";
  let query = "";
  let typed = null; // the test for it

  // Search text: title, logline, summary and the names of everyone in it.
  const searchText = new Map(T.map((t) => {
    const tx = M.titleText[t.id] || {};
    const cast = M.castOf(t.id).flatMap((x) => [x.c.character, x.c.actor]);
    const list = [t.title, t.logline, ...(tx.summary || []), tx.matters, ...cast, t.by].filter(Boolean)
      .map((s) => s.replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, "$1").replace(/\{\{[a-z0-9-]+\|([^}]+)\}\}/g, "$1").replace(/_/g, ""));
    return [t.id, M.searchable(list, [t.title])];
  }));
  const allText = [...searchText.values()];

  const homework = new Set((M.WATCH_PATHS.find((p) => p.id === "homework") || { steps: [] }).steps.map((x) => x[0]));

  function entryHTML(t) {
    const n = M.castOf(t.id).length;
    const facts = [`${t.kind}, ${yearOf(t)}.`, n ? `${n} character${n === 1 ? "" : "s"}.` : "", homework.has(t.id) ? "Doomsday homework." : ""].filter(Boolean).join(" ");
    return `<li><h4><a href="${url(t)}">${M.esc(t.title)}</a></h4><p>${M.esc(t.logline)} <span class="soft">${M.esc(facts)}</span></p></li>`;
  }

  // The same in story order. b: which part of it this is, with the year it's set in.
  function setHTML(t, { part = "", when = "", first = true, out } = {}) {
    const facts = [S.facts(t, { out }), first && homework.has(t.id) ? "Doomsday homework." : ""].filter(Boolean).join(" ");
    return `<li><h4><a href="${url(t)}">${M.esc(t.title)}</a>${part ? ` <span class="year">${M.esc(part)}</span>` : ""}</h4>
      <p>${when ? `<strong>${M.esc(when)}.</strong> ` : ""}${first ? `${M.esc(t.logline)} ` : ""}<span class="soft">${M.esc(facts)}</span></p></li>`;
  }

  // First the main story, year by year, then the other Earths, then the shows it doesn't count.
  function storyHTML(list) {
    const on = new Set(list.map((t) => t.id));
    const band = (name, years) => `<h3 class="saga">${M.esc(name)}${years ? ` <span>${M.esc(years)}</span>` : ""}</h3>`;
    const eras = S.eras.map((era) => {
      const stops = era.stops.map((stop) => {
        const items = stop.items.filter((x) => x.t && on.has(x.t)).map(S.blockOf);
        if (!items.length) return "";
        return `<section class="t-group by-year"><h3${stop.label.length > 4 ? ' class="long"' : ""}>${M.esc(stop.label)}</h3>
          <ul>${items.map((b) => setHTML(b.t, { part: b.part, when: b.when, first: S.parts(b.t.id)[0] === b, out: b.item.out })).join("")}</ul></section>`;
      }).join("");
      return stops && band(era.name, era.years) + stops;
    }).join("");
    // A page about a whole series goes with the first film in it.
    const series = list.filter((t) => t.films);
    const worlds = S.worlds.map((w) => {
      const items = series.filter((t) => w.items.some((x) => x.t === t.films[0])).map((t) => setHTML(t))
        .concat(w.items.filter((x) => on.has(x.t)).map((x) => setHTML(M.titleById.get(x.t), x)));
      return items.length ? `<section class="t-group"><h3>${M.esc(w.name)}</h3><ul>${items.join("")}</ul></section>` : "";
    }).join("");
    const beside = S.beside.filter((x) => on.has(x.t)).map((x) => setHTML(M.titleById.get(x.t), x)).join("");
    return eras + (worlds && band("On other Earths") + worlds) + (beside && `${band("Beside the main story")}<section class="t-group"><ul>${beside}</ul></section>`);
  }

  function matches(t) {
    if (kind && !(t.kind === kind || (kind === "Film" && t.kind === "Films") || (kind === "Special" && t.kind === "Shorts"))) return false;
    return !query || typed(searchText.get(t.id));
  }

  function renderAll() {
    const list = T.filter(matches);
    let html = "";
    if (groupBy === "phase") {
      let saga = "";
      M.TITLE_GROUPS.forEach((g) => {
        const items = list.filter((t) => t.group === g.key);
        if (!items.length) return;
        if (g.saga !== saga) { saga = g.saga; html += `<h3 class="saga">${M.esc(saga)}</h3>`; }
        const ys = items.map((t) => t.released.slice(0, 4));
        html += `<section class="t-group" id="${g.key}">
          <h3>${M.esc(g.name)}</h3>
          <p>${M.esc(g.sub)}, ${ys[0]}${ys[ys.length - 1] !== ys[0] ? "–" + ys[ys.length - 1] : ""}</p>
          <ul>${items.map(entryHTML).join("")}</ul>
        </section>`;
      });
    } else if (groupBy === "story") {
      html = storyHTML(list);
    } else {
      Array.from(new Set(list.map((t) => t.released.slice(0, 4)))).forEach((y) => {
        html += `<section class="t-group by-year"><h3>${y}</h3><ul>${list.filter((t) => t.released.startsWith(y)).map(entryHTML).join("")}</ul></section>`;
      });
    }
    $("t-groups").innerHTML = html;
    $("t-say").hidden = groupBy !== "story" || !list.length;
    $("t-empty").hidden = list.length > 0;
    $("t-count").textContent = list.length === T.length ? "" : `${list.length} of ${T.length}`;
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
  // The order is in the address too, so that it can be linked to.
  function sortBy(order) {
    groupBy = order;
    press($("t-group"), "group", order);
    renderAll();
    const q = new URLSearchParams(location.search);
    if (order === "phase") q.delete("order"); else q.set("order", order);
    history.replaceState(null, "", (q.toString() ? "?" + q.toString() : location.pathname) + location.hash);
  }
  $("t-group").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) sortBy(b.dataset.group);
  });
  let timer = null;
  $("t-search").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      query = e.target.value.trim();
      typed = M.finder(query, allText);
      renderAll();
    }, 120);
  });

  press($("t-group"), "group", groupBy);
  renderAll();

  // The panels on the cover jump to a phase, whatever is picked down here.
  function toGroup(key) {
    if (!M.TITLE_GROUPS.some((g) => g.key === key)) return false;
    if (kind || query || groupBy !== "phase") {
      kind = "";
      query = "";
      $("t-search").value = "";
      press($("t-kind"), "kind", "");
      sortBy("phase");
    }
    M.landOn($(key));
    return true;
  }
  $("w-phases").addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (a && toGroup(a.hash.slice(1))) { e.preventDefault(); history.replaceState(null, "", a.hash); }
  });
  if (location.hash) toGroup(location.hash.slice(1));
})();
