/* MCU Field Guide — one film or show (title.html?id=<id>) */
(function () {
  "use strict";

  const M = window.MCU;
  const page = document.getElementById("page");
  const id = new URLSearchParams(location.search).get("id") || location.hash.slice(1);
  const t = M.titleById.get(id);

  if (!t) {
    page.innerHTML = `
      <div class="crumbs"><a href="watch.html">← All movies &amp; shows</a></div>
      <div class="empty"><b>Title not found</b>No film or show has the id “${M.esc(id || "")}”.</div>`;
    return;
  }

  document.title = `${t.title} · MCU Field Guide`;
  const g = M.groupOf(t);
  const tx = M.titleText[t.id] || {};
  const cast = M.castOf(t.id);

  /* ---------- facts ---------- */

  const facts = [
    ["Released", t.years ? `${t.years} (first: ${M.releaseLabel(t)})` : M.releaseLabel(t)],
    ["Type", t.kind === "Films" ? "Film series" : t.kind],
    ["Era", g ? `${g.name}${g.saga.startsWith("The ") ? ` · ${g.saga}` : ""}` : "—"],
  ];
  if (t.seasons) facts.push(["Seasons", t.seasons]);
  if (t.when) facts.push(["Set in", t.when]);
  if (t.by) facts.push(["Made by", t.by]);
  facts.push(["Characters in this guide", String(cast.length)]);

  /* ---------- watch paths it's on ---------- */

  /* Avengers: Doomsday gets links to the pages built around it. */
  const related = t.id === "avengers-doomsday" ? [
    ["doomsday.html", "The full Doomsday breakdown"],
    ["multiverse.html#battleworld", "Battleworld map"],
    ["predictions.html", "Secret Wars predictions"],
  ] : [];

  const paths = [];
  M.WATCH_PATHS.forEach((p) => p.steps.forEach(([sid, why], i) => {
    if (sid === t.id) paths.push({ p, n: i + 1, why });
  }));

  /* ---------- deaths and returns (assets/events.js) ---------- */

  const evs = (M.TL ? M.TL.EVENTS : []).filter((e) => {
    const found = e.src && M.findTitle(e.src.replace(/\s*\(.*$/, ""));
    return found && found.id === t.id;
  });
  const snap = (M.TL ? M.TL.SNAP : []).filter((s) => s.src === t.title);

  function eventsHTML() {
    if (!evs.length && !snap.length) return "";
    const rows = evs.slice().sort((a, b) => a.year - b.year).map((e) => {
      const k = M.TL.KIND[e.kind];
      const { name } = M.nameParts(e.c);
      return `<li class="ev" style="--k:${k.color}">
        <div class="ev-pic">${M.portraitHTML(e.c, { hint: false })}</div>
        <div>
          <div class="ev-head"><a class="ev-name" href="character.html?id=${encodeURIComponent(e.c.id)}">${M.esc(name)}</a>
            <span class="ev-kind"><span class="ev-dot"></span>${M.esc(k.one)}</span></div>
          ${e.text ? `<p>${M.rich(e.text)}</p>` : ""}
        </div>
      </li>`;
    }).join("");
    const snapRows = snap.map((s) => `<li class="ev snap-ev"><div class="snap-body"><b>${M.esc(s.title)}</b><p>${M.esc(s.text.replace(/These characters in the guide are turned to dust:|including all of them:/, "").trim())} <a class="xref" href="timeline.html#y${s.year}">${M.TL.DUSTED.length} characters in the guide</a>.</p></div></li>`).join("");
    return `<section class="t-section">
      <h2 class="t-h2">Deaths and returns</h2>
      <p class="t-sub">From the guide's <a href="timeline.html">timeline</a>, for characters in the guide.</p>
      <ul class="events">${snapRows}${rows}</ul>
    </section>`;
  }

  /* ---------- the cast ---------- */

  const CAST_SHOWN = 18;

  function castHTML() {
    if (!cast.length) return "";
    return `<section class="panel connected t-cast">
      <h2>In this ${t.kind === "Series" ? "series" : t.kind === "Special" ? "special" : "film"} <span class="n">${cast.length}</span></h2>
      <ul>${cast.map(({ c, note }, i) => {
        const parts = M.nameParts(c);
        return `<li${i >= CAST_SHOWN ? ' class="more"' : ""}><a href="character.html?id=${encodeURIComponent(c.id)}">
          <span class="mini-pic">${M.portraitHTML(c, { hint: false })}</span>
          <span><b>${M.esc(M.shortName(c))}</b>${parts.alias ? `<small>${M.esc(parts.alias)}</small>` : ""}${note && !/^plus /i.test(note) ? `<small class="cast-note">${M.esc(note)}</small>` : ""}</span>
          <span class="dot ${M.statusClass(c)}" title="${M.esc(c.status)}"></span>
        </a></li>`;
      }).join("")}</ul>
      ${cast.length > CAST_SHOWN ? `<button type="button" class="t-more" aria-expanded="false">Show all ${cast.length}</button>` : ""}
      <p class="t-sub">Dots show where each character stands after Doomsday. The guide covers ${M.chars.length} characters, so not everyone in the ${t.kind === "Series" ? "series" : "film"} is listed.</p>
    </section>`;
  }

  /* ---------- the story ---------- */

  function storyHTML() {
    if (!tx.summary) {
      return `<article class="lore"><p class="eyebrow">The story</p><p class="lore-who">${M.esc(t.logline)}</p></article>`;
    }
    return `<article class="lore t-story">
      <p class="eyebrow">The story · spoilers</p>
      <p class="lore-who">${M.esc(t.logline)}</p>
      ${tx.summary.map((p) => `<p>${M.rich(p)}</p>`).join("")}
      ${tx.matters ? `<h2 class="lore-dd-head">Why it matters for Doomsday</h2><p>${M.rich(tx.matters)}</p>` : ""}
      ${tx.trivia && tx.trivia.length ? `<h2>Worth knowing</h2><ul class="t-trivia">${tx.trivia.map((x) => `<li>${M.rich(x)}</li>`).join("")}</ul>` : ""}
    </article>`;
  }

  /* ---------- before / after ---------- */

  const idx = M.TITLES.indexOf(t);
  const prev = M.TITLES[idx - 1];
  const next = M.TITLES[idx + 1];
  const pagerLink = (x, cls, label) => x
    ? `<a class="${cls}" href="title.html?id=${encodeURIComponent(x.id)}"><small>${label}</small><span>${M.esc(x.title)} (${M.esc(x.released.slice(0, 4))})</span></a>`
    : "";

  page.innerHTML = `
    <div class="crumbs"><a href="watch.html">← All movies &amp; shows</a></div>

    <div class="t-hero ${g ? (g.saga === "The Infinity Saga" ? "saga-infinity" : g.saga === "The Multiverse Saga" ? "saga-multiverse" : "saga-other") : ""}">
      <p class="eyebrow">${M.esc(g ? g.name : "")} · ${M.esc(t.kind === "Films" ? "Film series" : t.kind)} · ${M.esc(M.titleYear(t))}</p>
      <h1>${M.esc(t.title)}</h1>
      <dl class="facts">
        ${facts.map(([k, v]) => `<div class="fact"><dt>${k}</dt><dd>${M.esc(v)}</dd></div>`).join("")}
      </dl>
      ${paths.length || related.length ? `<div class="t-paths">${related.map(([href, label]) => `<a class="tl-link" href="${href}">${label} <span aria-hidden="true">→</span></a>`).join("")}${paths.map((x) => `<a class="tl-link" href="watch.html?path=${x.p.id}#paths">Step ${x.n} of ${M.esc(x.p.name)} <span aria-hidden="true">→</span></a>`).join("")}</div>` : ""}
    </div>

    <div class="panels">
      <div>
        ${storyHTML()}
        ${eventsHTML()}
      </div>
      <aside>
        ${castHTML()}
      </aside>
    </div>

    <nav class="pager" aria-label="Release order">
      ${pagerLink(prev, "prev", "← Released before")}
      ${pagerLink(next, "next", "Released after →")}
    </nav>`;

  const more = page.querySelector(".t-more");
  if (more) more.addEventListener("click", () => {
    const panel = more.closest(".t-cast");
    const open = panel.classList.toggle("open");
    more.setAttribute("aria-expanded", String(open));
    more.textContent = open ? "Show fewer" : `Show all ${cast.length}`;
  });

  M.observePortraits(page, (el) => (M.byId.get(el.dataset.imgId) || {}).character || "");
  M.glossify(page.querySelector(".t-story"));
})();
