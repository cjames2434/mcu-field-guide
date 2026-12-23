/* MCU Field Guide — Glossary (glossary.html) */
(function () {
  "use strict";

  const M = window.MCU;
  const CATS = window.MCU_GLOSSARY_CATS || {};
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);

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
  const haystack = new Map(entries.map((g) => {
    const names = [g.term, ...(g.aka || [])];
    return [g.id, M.searchable([...names, ...g.def, g.dd, g.comics].map(plain), names)];
  }));
  const texts = [...haystack.values()];

  const titleLink = (id) => {
    const t = M.titleById.get(id);
    return t ? `<a href="title.html?id=${encodeURIComponent(id)}">${esc(t.title)}</a> <span class="year">${esc(M.titleYear(t))}</span>` : "";
  };

  /* ---------- the entries ---------- */

  const line = (label, items) => (items.length ? `<div><dt>${label}</dt> <dd>${items.join(", ")}</dd></div>` : "");

  function entryHTML(g) {
    const people = (g.chars || []).map((id) => M.byId.get(id)).filter(Boolean);
    const seen = (g.seen || []).filter((id) => id !== g.first).map(titleLink).filter(Boolean);
    const see = (g.see || []).map((id) => M.glossById.get(id)).filter(Boolean).map((x) => `<a href="#${esc(x.id)}">${esc(x.term)}</a>`);
    return `<article class="entry" id="${esc(g.id)}" data-cat="${esc(g.cat)}" tabindex="-1">
      <h3><a href="#${esc(g.id)}">${esc(g.term)}</a></h3>
      <p class="soft">${esc(CATS[g.cat] || g.cat)}${g.aka && g.aka.length ? `. Also: ${g.aka.map(esc).join(", ")}` : ""}</p>
      ${g.def.map((p) => `<p>${M.rich(p)}</p>`).join("")}
      ${g.dd ? `<p><strong>In Doomsday:</strong> ${M.rich(g.dd)}</p>` : ""}
      ${g.comics ? `<p><strong>In the comics:</strong> ${M.rich(g.comics)}</p>` : ""}
      <dl>
        ${line("First in", g.first ? [titleLink(g.first)] : [])}
        ${line(g.first ? "Also in" : "Seen in", seen)}
        ${line("See also", see)}
        ${line("In the guide", (g.pages || []).map(([href, label]) => `<a href="${esc(href)}">${esc(label)}</a>`))}
      </dl>
      ${people.length ? M.tilesHTML(people) : ""}
    </article>`;
  }

  const list = $("g-list");
  const letters = [...new Set(entries.map(letterOf))];
  list.innerHTML = letters.map((L) => `<section class="gloss-letter" id="letter-${L}" data-letter="${L}"><h2>${L}</h2>
      <div>${entries.filter((g) => letterOf(g) === L).map(entryHTML).join("")}</div></section>`).join("");

  // Link other terms inside each definition (never an entry to itself).
  list.querySelectorAll(".entry").forEach((el) => {
    const used = new Set([el.id]);
    el.querySelectorAll(":scope > p:not(.soft)").forEach((p) => M.glossify(p, used));
  });
  M.observePortraits(list);

  /* ---------- filters ---------- */

  const q = $("g-q");
  let cat = "";
  $("g-cats").innerHTML = [["", "All", entries.length]].concat(Object.keys(CATS).map((k) => [k, CATS[k], entries.filter((g) => g.cat === k).length]))
    .map(([k, name, n]) => `<button type="button" data-cat="${esc(k)}">${esc(name)}<small>${n}</small></button>`).join("");

  function apply() {
    const typed = M.finder(q.value, texts);
    let shown = 0;
    $("g-cats").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
    list.querySelectorAll(".entry").forEach((el) => {
      const ok = (!cat || el.dataset.cat === cat) && typed(haystack.get(el.id));
      el.hidden = !ok;
      if (ok) shown += 1;
    });
    const live = new Set();
    list.querySelectorAll(".gloss-letter").forEach((sec) => {
      const any = !!sec.querySelector(".entry:not([hidden])");
      sec.hidden = !any;
      if (any) live.add(sec.dataset.letter);
    });
    $("g-az").innerHTML = letters.map((L) => (live.has(L) ? `<a href="#letter-${L}">${L}</a>` : `<span aria-hidden="true">${L}</span>`)).join("");
    $("g-count").textContent = shown === entries.length ? ""
      : shown ? `${shown} of ${entries.length} terms` : "No terms match. Try fewer words, or pick All.";
  }

  q.addEventListener("input", apply);
  $("g-cats").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    cat = b.dataset.cat;
    apply();
  });

  /* ---------- open the entry named in the address ---------- */

  function showHash() {
    const el = M.fromHash();
    if (!el || !el.classList.contains("entry")) return;
    list.querySelectorAll(".is-target").forEach((x) => x.classList.remove("is-target"));
    el.classList.add("is-target");
    M.landOn(el);
    el.focus({ preventScroll: true });
  }

  apply();
  M.keepReachable((id) => {
    const el = $(id);
    if (!el || !el.hidden) return false;
    q.value = "";
    cat = "";
    apply();
    return true;
  });
  window.addEventListener("hashchange", showHash);
  showHash();
})();
