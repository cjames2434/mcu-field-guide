/* MCU Field Guide — Glossary (glossary.html) */
(function () {
  "use strict";

  const M = window.MCU;
  const CATS = window.MCU_GLOSSARY_CATS || {};
  const esc = M.esc;

  // Alphabetize by the headword without a leading "The".
  const sortKey = (g) => g.term.replace(/^the\s+/i, "").toLowerCase();
  const letterOf = (g) => {
    const ch = sortKey(g).charAt(0).toUpperCase();
    return /[A-Z]/.test(ch) ? ch : "#";
  };
  const entries = M.GLOSS.slice().sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  const plain = (s) => String(s || "")
    .replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, "$1")
    .replace(/\{\{[a-z0-9-]+\|([^}]+)\}\}/g, "$1")
    .replace(/_([^_]+)_/g, "$1");
  const haystack = new Map(entries.map((g) => [g.id, [g.term, (g.aka || []).join(" "), ...g.def, g.dd, g.comics]
    .map(plain).join(" ").toLowerCase()]));

  const titleLink = (id) => {
    const t = M.titleById.get(id);
    return t ? `<a href="title.html?id=${encodeURIComponent(id)}">${esc(t.title)}</a> <small>${esc(M.titleYear(t))}</small>` : "";
  };

  function entryHTML(g) {
    const people = (g.chars || []).map((id) => M.byId.get(id)).filter(Boolean);
    const seen = (g.seen || []).filter((id) => id !== g.first);
    return `<article class="g-entry" id="${esc(g.id)}" data-cat="${esc(g.cat)}" tabindex="-1">
      <header class="g-head">
        <h3><a href="#${esc(g.id)}" class="g-anchor">${esc(g.term)}</a></h3>
        <span class="g-cat">${esc(CATS[g.cat] || g.cat)}</span>
      </header>
      ${g.aka && g.aka.length ? `<p class="g-aka">Also: ${g.aka.map(esc).join(" · ")}</p>` : ""}
      <div class="g-def">${g.def.map((p) => `<p>${M.rich(p)}</p>`).join("")}</div>
      ${g.dd ? `<div class="g-box g-dd"><b>In Doomsday</b><p>${M.rich(g.dd)}</p></div>` : ""}
      ${g.comics ? `<div class="g-box g-comics"><b>In the comics</b><p>${M.rich(g.comics)}</p></div>` : ""}
      <dl class="g-meta">
        ${g.first ? `<div><dt>First in</dt><dd>${titleLink(g.first)}</dd></div>` : ""}
        ${seen.length ? `<div><dt>${g.first ? "Also in" : "Seen in"}</dt><dd>${seen.map(titleLink).join(", ")}</dd></div>` : ""}
        ${g.see && g.see.length ? `<div><dt>See also</dt><dd class="g-see">${g.see.map((id) => {
          const x = M.glossById.get(id);
          return x ? `<a href="#${esc(id)}">${esc(x.term)}</a>` : "";
        }).join("")}</dd></div>` : ""}
      </dl>
      ${people.length ? `<div class="cast-faces g-people">${people.map((c) => M.faceHTML(c)).join("")}</div>` : ""}
    </article>`;
  }

  /* ---------- render ---------- */

  const list = document.getElementById("g-list");
  const letters = [];
  let html = "";
  entries.forEach((g) => {
    const L = letterOf(g);
    if (!letters.includes(L)) {
      if (letters.length) html += `</div></section>`;
      letters.push(L);
      html += `<section class="g-letter" id="letter-${L}" data-letter="${L}"><h2 class="g-L">${L}</h2><div class="g-entries">`;
    }
    html += entryHTML(g);
  });
  if (letters.length) html += `</div></section>`;
  list.innerHTML = html;

  // Link other terms inside each definition (never an entry to itself).
  list.querySelectorAll(".g-entry").forEach((el) => {
    const used = new Set([el.id]);
    el.querySelectorAll(".g-def p, .g-box p").forEach((p) => M.glossify(p, used));
  });
  M.observePortraits(list, (el) => (M.byId.get(el.dataset.imgId) || {}).character || "");

  /* ---------- filters ---------- */

  const q = document.getElementById("g-q");
  const catBox = document.getElementById("g-cats");
  const az = document.getElementById("g-az");
  const count = document.getElementById("g-count");
  let cat = "";

  const catCounts = {};
  entries.forEach((g) => { catCounts[g.cat] = (catCounts[g.cat] || 0) + 1; });
  catBox.innerHTML = [["", "All", entries.length]].concat(Object.keys(CATS).map((k) => [k, CATS[k], catCounts[k] || 0]))
    .map(([k, name, n]) => `<button type="button" class="chip" data-cat="${esc(k)}" aria-pressed="${k === cat}">${esc(name)} <span class="n">${n}</span></button>`).join("");

  function apply() {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    list.querySelectorAll(".g-entry").forEach((el) => {
      const hay = haystack.get(el.id);
      const ok = (!cat || el.dataset.cat === cat) && words.every((w) => hay.includes(w));
      el.hidden = !ok;
      if (ok) shown += 1;
    });
    const live = new Set();
    list.querySelectorAll(".g-letter").forEach((sec) => {
      const any = !!sec.querySelector(".g-entry:not([hidden])");
      sec.hidden = !any;
      if (any) live.add(sec.dataset.letter);
    });
    az.innerHTML = letters.map((L) => (live.has(L)
      ? `<a href="#letter-${L}">${L}</a>`
      : `<span aria-hidden="true">${L}</span>`)).join("");
    count.textContent = shown === entries.length ? `${entries.length} terms`
      : shown ? `${shown} of ${entries.length} terms` : "No terms match. Try fewer words, or pick All.";
  }

  q.addEventListener("input", apply);
  catBox.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-cat]");
    if (!b) return;
    cat = b.dataset.cat;
    catBox.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    apply();
  });

  /* ---------- open the entry named in the address ---------- */

  function showHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (!el || !el.classList.contains("g-entry")) return;
    if (el.hidden) {
      // Clear filters so the linked entry is visible.
      q.value = "";
      cat = "";
      catBox.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.cat === "")));
      apply();
    }
    list.querySelectorAll(".g-entry.is-target").forEach((x) => x.classList.remove("is-target"));
    el.classList.add("is-target");
    el.scrollIntoView({ block: "start" });
    el.focus({ preventScroll: true });
  }

  // Entries scroll to just below the sticky search bar, whatever height it wraps to.
  const tools = document.querySelector(".g-tools");
  const measure = () => document.documentElement.style.setProperty("--g-tools-h", tools.offsetHeight + "px");

  apply();
  measure();
  window.addEventListener("resize", measure);
  window.addEventListener("hashchange", showHash);
  if (location.hash) {
    // Jump now, and again once fonts and pictures have settled the layout.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    showHash();
    window.addEventListener("load", () => { measure(); showHash(); }, { once: true });
  }
})();
