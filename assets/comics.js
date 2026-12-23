/* MCU Field Guide — From the comics (comics.html) */
(function () {
  "use strict";

  const M = window.MCU;
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);
  const MCU_GROUPS = new Set(["p1", "p2", "p3", "p4", "p5", "p6"]);
  const TIER = { essential: "Essential", background: "Background", recent: "Recent" };

  const plain = (s) => String(s || "")
    .replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, "$1")
    .replace(/\{\{[a-z0-9-]+\|([^}]+)\}\}/g, "$1")
    .replace(/_([^_]+)_/g, "$1");

  /* ---------- the reading list ---------- */

  // Each one gets a cover of our own: its name, its years and who made it, in one flat color.
  const books = window.MCU_READING || [];
  const COLORS = ["blue", "red", "green", "yellow", "black", "white", "steel", "purple", "red", "green"];
  function coverHTML(i, tag) {
    const r = books[i];
    const title = M.coverHTML(r.name, true);
    return `<div class="comic is-${COLORS[i % COLORS.length]}"><p>${esc(r.years)}</p><${tag} style="--len:${title.len};--rows:${title.lines}">${title.html}</${tag}><p>${esc(r.by)}</p></div>`;
  }
  $("cm-read-list").innerHTML = books.map((r, i) => `<li id="book-${i + 1}">${coverHTML(i, "h3")}
      <div><h4${r.tier === "essential" ? ' class="count"' : ""}>${esc(TIER[r.tier] || r.tier)}</h4><p>${M.rich(r.why)}</p></div></li>`).join("");

  // Three of them on the cover of the page.
  $("cm-pile").innerHTML = [0, 1, 7].filter((i) => books[i]).map((i) =>
    `<a href="#book-${i + 1}" aria-label="${esc(books[i].name)}, ${esc(books[i].years)}">${coverHTML(i, "b")}</a>`).join("");

  /* ---------- where each title came from ---------- */

  const roots = (window.MCU_COMIC_ROOTS || [])
    .map((r) => ({ ...r, title: M.titleById.get(r.t) }))
    .filter((r) => r.title)
    .sort((a, b) => a.title.released.localeCompare(b.title.released));
  roots.forEach((r) => {
    r.mcu = MCU_GROUPS.has(r.title.group);
    r.hay = M.searchable([r.title.title, r.took, ...r.src.map((s) => s.join(" "))].map(plain), [r.title.title]);
  });
  const texts = roots.map((r) => r.hay);

  const state = { studio: "", q: "" };
  $("cm-studio").innerHTML = [["", "All"], ["mcu", "Marvel Studios"], ["other", "Fox, Sony and TV"]].map(([k, label]) =>
    `<button type="button" data-studio="${k}">${label}<small>${k ? roots.filter((r) => (k === "mcu") === r.mcu).length : roots.length}</small></button>`).join("");
  $("cm-studio").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.studio = b.dataset.studio;
    render();
  });
  $("cm-q").addEventListener("input", () => { state.q = $("cm-q").value.trim(); render(); });

  function rootHTML(r) {
    const t = r.title;
    const g = M.groupOf(t);
    return `<article id="${esc(t.id)}">
      <div><h3><a href="title.html?id=${encodeURIComponent(t.id)}">${esc(t.title)}</a></h3><p class="soft">${esc(M.titleYear(t))}${g ? `, ${esc(g.name)}` : ""}</p></div>
      <ul>${r.src.map(([name, year, by]) => `<li><strong>${M.rich(name)}</strong> <span class="whole">(${esc(String(year))})</span>${by ? `<small>${esc(by)}</small>` : ""}</li>`).join("")}</ul>
      <p>${M.rich(r.took)}</p>
    </article>`;
  }

  function render() {
    $("cm-studio").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.studio === state.studio)));
    const typed = M.finder(state.q, texts);
    const shown = roots.filter((r) =>
      (!state.studio || (state.studio === "mcu") === r.mcu) &&
      typed(r.hay));
    $("cm-list").innerHTML = shown.length ? shown.map(rootHTML).join("")
      : `<div class="empty"><b>Nothing matches</b>Try another word, or go back to All.</div>`;
    $("cm-count").textContent = `${shown.length} ${shown.length === 1 ? "title" : "titles"}`;
  }

  render();

  // comics.html#<title-id> jumps to that title.
  M.keepReachable((id) => {
    if ($(id) || !roots.some((r) => r.t === id)) return false;
    Object.assign(state, { studio: "", q: "" });
    $("cm-q").value = "";
    render();
    return true;
  });
})();
