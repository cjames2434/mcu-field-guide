/* MCU Field Guide — After the credits (credits.html) */
(function () {
  "use strict";

  const M = window.MCU;
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);
  const STATUS = window.MCU_CREDITS_STATUS || {};
  const ORDER = ["waiting", "partial", "paid", "dropped", "fun"];
  const WHEN = { mid: "Mid-credits", post: "Post-credits", end: "End credits" };
  const studioOf = (g) => (/^p\d$/.test(g) ? "mcu" : g === "fox" || g === "sony" ? "films" : "tv");
  const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  const plain = (s) => String(s || "")
    .replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, "$1")
    .replace(/\{\{[a-z0-9-]+\|([^}]+)\}\}/g, "$1")
    .replace(/_([^_]+)_/g, "$1");

  // Scenes in release order, keeping each title's scenes in the order written.
  const scenes = (window.MCU_CREDITS || [])
    .map((s, i) => ({ ...s, i, title: M.titleById.get(s.t) }))
    .filter((s) => s.title)
    .sort((a, b) => a.title.released.localeCompare(b.title.released) || a.i - b.i);
  scenes.forEach((s) => {
    s.studio = studioOf(s.title.group);
    s.hay = M.searchable([s.title.title, s.ep, s.scene, s.setup, s.payoff].map(plain), [s.title.title]);
  });
  const texts = scenes.map((s) => s.hay);

  const state = { status: "", studio: "", q: "" };

  // One line of the roll: what it is on the left, the thing itself on the right.
  const row = (label, text, cls) => `<div${cls ? ` class="${cls}"` : ""}><dt>${label}</dt><dd>${text}</dd></div>`;

  /* ---------- how many of each, to press ---------- */

  $("cr-stats").innerHTML = [["", "All of them", scenes.length], ...ORDER.map((st) => [st, STATUS[st].label, scenes.filter((s) => s.status === st).length])]
    .map(([st, label, n]) => `<button type="button" data-status="${st}"${st ? ` class="is-${st}"` : ""}><b>${n}</b>${esc(label)}</button>`).join("");
  $("cr-stats").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.status = state.status === b.dataset.status ? "" : b.dataset.status;
    render();
    $("scenes").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  /* ---------- loose ends, newest first ---------- */

  const loose = (st) => scenes.filter((s) => s.status === st).reverse().map((s) =>
    row(`<a href="#${esc(s.t)}">${esc(s.title.title)}</a>`, M.rich(s.setup || ""))).join("");
  $("cr-loose").innerHTML = `
    <h2 id="cr-loose-h">Still waiting</h2>
    <p>Set up on screen, and nobody has come back for them.</p>
    <dl class="roll-names">${loose("waiting")}</dl>
    <h3>Half answered</h3>
    <dl class="roll-names">${loose("partial")}</dl>`;

  /* ---------- finding a scene ---------- */

  $("cr-studio").innerHTML = [["", "All"], ["mcu", "Marvel Studios"], ["films", "Fox and Sony"], ["tv", "Other TV"]].map(([k, label]) =>
    `<button type="button" data-studio="${k}">${label}<small>${k ? scenes.filter((s) => s.studio === k).length : scenes.length}</small></button>`).join("");
  $("cr-studio").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.studio = b.dataset.studio;
    render();
  });
  $("cr-q").addEventListener("input", () => { state.q = $("cr-q").value.trim(); render(); });

  /* ---------- the roll ---------- */

  const sceneHTML = (s) => `<dl>
      ${row((WHEN[s.when] || "Credits") + (s.ep ? `<span>, </span><br>${esc(s.ep)}` : ""), M.rich(s.scene), "scene")}
      ${s.setup ? row("Set up", M.rich(s.setup)) : ""}
      ${s.payoff ? row(`<b class="is-${s.status}">${esc(STATUS[s.status].label)}</b>`, M.payoffHTML(s)) : ""}
    </dl>`;

  function render() {
    $("cr-stats").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.status === state.status)));
    $("cr-studio").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.studio === state.studio)));

    const typed = M.finder(state.q, texts);
    const shown = scenes.filter((s) =>
      (!state.status || s.status === state.status) &&
      (!state.studio || s.studio === state.studio) &&
      typed(s.hay));

    const groups = [];
    shown.forEach((s) => {
      const last = groups[groups.length - 1];
      if (last && last.t === s.title) last.list.push(s);
      else groups.push({ t: s.title, list: [s] });
    });

    $("cr-list").innerHTML = groups.length ? groups.map(({ t, list }) => {
      const g = M.groupOf(t);
      return `<section class="roll-film" id="${esc(t.id)}">
        <h3><a href="title.html?id=${encodeURIComponent(t.id)}">${esc(t.title)}</a></h3>
        <p>${esc(M.titleYear(t))}${g ? `, ${esc(g.name)}` : ""}</p>
        ${list.map(sceneHTML).join("")}
      </section>`;
    }).join("") : `<div class="empty"><b>No scenes match</b>Try another word, or take the filters off.</div>`;

    const st = STATUS[state.status];
    $("cr-count").innerHTML = `${count(shown.length, "scene", "scenes")} from ${count(groups.length, "film or show", "films and shows")}.${st ? ` <strong class="is-${state.status}">${esc(st.label)}</strong>: ${esc(st.blurb.charAt(0).toLowerCase() + st.blurb.slice(1))}` : ""}`;
  }

  render();

  /* ---------- titles without one ---------- */

  const none = (window.MCU_NO_CREDITS || []).filter((x) => M.titleById.has(x.t));
  $("cr-none").hidden = !none.length;
  $("cr-none").innerHTML = `
    <h2 id="cr-none-h">Nothing after the credits</h2>
    <p>Plenty of titles skip it. These have a story behind it.</p>
    <dl class="roll-names">${none.map((x) => {
      const t = M.titleById.get(x.t);
      return row(`<a href="title.html?id=${encodeURIComponent(t.id)}">${esc(t.title)}</a>`, M.rich(x.note));
    }).join("")}</dl>`;

  // credits.html#<title-id> jumps to that title's scenes.
  M.keepReachable((id) => {
    if ($(id) || !scenes.some((s) => s.t === id)) return false;
    Object.assign(state, { status: "", studio: "", q: "" });
    $("cr-q").value = "";
    render();
    return true;
  });
})();
