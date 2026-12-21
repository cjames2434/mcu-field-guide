/* MCU Field Guide — one character's page (character.html?id=<id>) */
(function () {
  "use strict";

  const M = window.MCU;
  const page = document.getElementById("page");
  const id = new URLSearchParams(location.search).get("id") || location.hash.slice(1);
  const c = M.byId.get(id);

  // Back link returns to the grid with whatever filters were active (home.js saves them).
  let savedHash = "";
  try { savedHash = sessionStorage.getItem("mcu-home-hash") || ""; } catch (e) { /* storage blocked */ }
  const backHref = "index.html" + (savedHash ? "#" + savedHash : "");

  if (!c) {
    page.innerHTML = `
      <div class="crumbs"><a href="index.html">← All characters</a></div>
      <div class="empty"><b>Character not found</b>No character has the id “${M.esc(id || "")}”.</div>`;
    return;
  }

  const { name, alias } = M.nameParts(c);
  document.title = `${c.character} · MCU Field Guide`;

  const show = (v) => (M.isBlank(v) ? "—" : M.esc(v));
  const facts = [
    ["Status now", c.status],
    ["In Doomsday?", c.inDoomsday],
    ["Under Doom's control?", c.doomControl],
    ["Death year", c.deathYear],
    ["Blipped in the snap?", c.blipped],
    ["Secret Wars casting", M.secretWarsValue(c)],
    ["Comeback chance", c.comebackChance],
    ["Team", c.team],
    ["Universe", c.universe],
    ["First on screen", c.firstOnScreen],
  ];

  const panel = (cls, title, text) =>
    M.isBlank(text) ? "" : `<section class="panel ${cls}"><h2>${title}</h2><p>${M.esc(text)}</p></section>`;

  /* ---------- lore (data/lore/*.js) ---------- */

  const lore = M.lore[c.id];
  const loreText = lore ? [lore.who, ...(lore.story || []), lore.doomsday].join(" ") : "";

  function loreHTML() {
    if (!lore) {
      return `<section class="panel lore-pending"><h2>Lore</h2><p>No lore written for this character yet.</p></section>`;
    }
    const paras = (list) => list.map((p) => `<p>${M.rich(p)}</p>`).join("");
    return `<article class="lore">
      <p class="eyebrow">Lore</p>
      <h2>Who they are</h2>
      <p class="lore-who">${M.rich(lore.who)}</p>
      <h2>Their story so far</h2>
      ${paras(lore.story || [])}
      <h2 class="lore-dd-head">How they connect to Avengers: Doomsday</h2>
      <p>${M.rich(lore.doomsday)}</p>
    </article>`;
  }

  /* ---------- in depth (data/deep/*.js) ---------- */

  const deep = (window.MCU_DEEP || {})[c.id];

  function deepHTML() {
    if (!deep) return "";
    const moments = (deep.moments || []).map(([tid, text]) => {
      const t = M.titleById.get(tid);
      return `<li class="moment">
        <div class="m-head"><a href="title.html?id=${encodeURIComponent(tid)}">${M.esc(t ? t.title : tid)}</a>${t ? `<span>${M.esc(M.titleYear(t))}</span>` : ""}</div>
        <p>${M.rich(text)}</p>
      </li>`;
    }).join("");
    const bonds = (deep.bonds || []).map(([oid, text]) => {
      const o = M.byId.get(oid);
      if (!o) return "";
      const parts = M.nameParts(o);
      return `<li class="bond">
        <a class="bond-who" href="character.html?id=${encodeURIComponent(oid)}">
          <span class="mini-pic">${M.portraitHTML(o, { hint: false })}</span>
          <span><b>${M.esc(M.shortName(o))}</b>${parts.alias ? `<small>${M.esc(parts.alias)}</small>` : ""}</span>
        </a>
        <p>${M.rich(text)}</p>
      </li>`;
    }).join("");
    const qs = deep.questions || [];
    return `<article class="lore deep" id="in-depth">
      <p class="eyebrow">In depth</p>
      ${moments ? `<h2>Key moments</h2><ol class="moments">${moments}</ol>` : ""}
      ${bonds ? `<h2>Relationships</h2><ul class="bonds">${bonds}</ul>` : ""}
      ${deep.powers ? `<h2>Powers and gear</h2><p>${M.rich(deep.powers)}</p>` : ""}
      ${deep.comics ? `<h2>In the comics</h2><p>${M.rich(deep.comics)}</p>` : ""}
      ${qs.length ? `<h2 class="lore-dd-head">Questions for Secret Wars</h2>
        <ul class="deep-qs">${qs.map((q) => `<li>${M.rich(q)}</li>`).join("")}</ul>
        <p class="deep-links"><a class="tl-link" href="predictions.html">Make your calls <span aria-hidden="true">→</span></a>
        <a class="tl-link" href="multiverse.html#battleworld">Battleworld map <span aria-hidden="true">→</span></a></p>` : ""}
    </article>`;
  }

  // Characters the lore links to, in the order they're first mentioned.
  function connectedHTML() {
    const ids = M.linkedIds(loreText).filter((x) => x !== c.id);
    if (!ids.length) return "";
    return `<section class="panel connected">
      <h2>Connected characters</h2>
      <ul>${ids.map((x) => {
        const o = M.byId.get(x);
        const parts = M.nameParts(o);
        return `<li><a href="character.html?id=${encodeURIComponent(x)}">
          <span class="dot ${M.statusClass(o)}"></span>
          <span><b>${M.esc(parts.name)}</b>${parts.alias ? `<small>${M.esc(parts.alias)}</small>` : ""}</span>
        </a></li>`;
      }).join("")}</ul>
    </section>`;
  }

  /* ---------- picture credit (data/pictures.js) ---------- */

  const pic = (window.MCU_PICS || {})[c.id];
  const PIC_KIND = {
    still: "Still from the film or show",
    film: "From the film or show",
    costume: "The actor in costume",
    comic: "Comic art. No film picture was available",
    actor: "The actor, out of costume. No film picture was available",
  };
  const picSource = pic && pic.source
    ? ` · <a href="${M.esc(pic.source)}" target="_blank" rel="noopener">source</a>`
    : "";
  const picCredit = pic && PIC_KIND[pic.kind]
    ? `<p class="pic-credit" id="pic-credit" hidden>${PIC_KIND[pic.kind]}${picSource}</p>`
    : "";

  /* ---------- timeline (assets/events.js) ---------- */

  const tlEvents = M.TL.eventsFor(c.id);
  const tlDusted = M.TL.wasDusted(c);
  const tlHref = tlEvents.length || tlDusted ? `timeline.html?who=${encodeURIComponent(c.id)}` : "";

  // Their deaths, returns and Snap rows, oldest first; each links to that year on the timeline.
  function timelineHTML() {
    if (!tlHref) return "";
    const rows = tlEvents.map((e) => ({ year: e.year, color: M.TL.KIND[e.kind].color, label: M.TL.KIND[e.kind].one, src: e.src }));
    if (tlDusted) {
      rows.push({ year: M.TL.SNAP[0].year, snap: true, label: "Turned to dust in the Snap", src: M.TL.SNAP[0].src });
      rows.push({ year: M.TL.SNAP[1].year, snap: true, label: "Back when the Blip was reversed", src: M.TL.SNAP[1].src });
    }
    rows.sort((a, b) => a.year - b.year);
    return `<section class="panel tl-panel">
      <h2>On the timeline</h2>
      <ul class="tl-mini">${rows.map((r) => `<li><a href="${tlHref}#y${r.year}">
        <b>${r.year}</b>
        <span><span class="tl-kind"><span class="${r.snap ? "tl-dot snap" : "tl-dot"}"${r.snap ? "" : ` style="--k:${r.color}"`}></span>${M.esc(r.label)}</span>
        ${r.src ? `<em>${M.esc(r.src)}</em>` : ""}</span>
      </a></li>`).join("")}</ul>
      <a class="tl-more" href="${tlHref}">See on timeline <span aria-hidden="true">→</span></a>
    </section>`;
  }

  const idx = M.chars.indexOf(c);
  const prev = M.chars[idx - 1];
  const next = M.chars[idx + 1];
  const pagerLink = (x, cls, label) => x
    ? `<a class="${cls}" href="character.html?id=${encodeURIComponent(x.id)}"><small>${label}</small><span>${M.esc(x.character)}</span></a>`
    : "";

  page.innerHTML = `
    <div class="crumbs"><a href="${M.esc(backHref)}">← All characters</a></div>

    <div class="char-hero">
      <div>
        ${M.portraitHTML(c, { hint: false })}
        <p class="slot-note" id="slot-note">No picture yet. To add one, save it as <code>images/${M.esc(c.id)}.jpg</code> (or .png / .webp).</p>
        ${picCredit}
      </div>
      <div class="char-title">
        <span class="badge ${M.statusClass(c)}" title="${M.esc(c.status)}">${M.esc(c.status)}</span>
        <h1>${M.esc(name)}</h1>
        ${alias ? `<div class="alias">${M.esc(alias)}</div>` : ""}
        ${M.isBlank(c.actor) ? "" : `<div class="actor">Played by ${M.esc(c.actor)}</div>`}
        <dl class="facts">
          ${facts.map(([k, v]) => `<div class="fact"><dt>${k}</dt><dd>${show(v)}</dd></div>`).join("")}
        </dl>
        <div class="t-paths">
          ${deep ? `<a class="tl-link" href="#in-depth">In depth <span aria-hidden="true">↓</span></a>` : ""}
          ${tlHref ? `<a class="tl-link" href="${tlHref}">See on timeline <span aria-hidden="true">→</span></a>` : ""}
        </div>
      </div>
    </div>

    <div class="panels">
      <div>
        ${loreHTML()}
        ${deepHTML()}
        <p class="eyebrow data-eyebrow">Quick notes from the data</p>
        ${panel("doomsday", "In Avengers: Doomsday", c.doomsday)}
        ${panel("deaths", "Deaths: when and how", c.deaths)}
        ${panel("loophole", "Comeback loophole", c.comebackLoophole)}
      </div>
      <aside>
        ${timelineHTML()}
        ${connectedHTML()}
        <section class="panel">
          <h2>Main appearances</h2>
          <ol class="appearances">${(c.appearances || []).map((a) => `<li>${M.appearanceHTML(a)}</li>`).join("")}</ol>
        </section>
      </aside>
    </div>

    <nav class="pager" aria-label="More characters">
      ${pagerLink(prev, "prev", "← Previous")}
      ${pagerLink(next, "next", "Next →")}
    </nav>`;

  M.observePortraits(page.querySelector(".panels"), (el) => (M.byId.get(el.dataset.imgId) || {}).character || "");
  const glossUsed = new Set();
  page.querySelectorAll(".lore").forEach((el) => M.glossify(el, glossUsed));

  const portrait = page.querySelector(".portrait");
  M.loadPortrait(portrait, c.character);
  // Once a picture loads, swap the "add a picture" note for the picture's credit.
  new MutationObserver(() => {
    if (!portrait.classList.contains("has-img")) return;
    document.getElementById("slot-note").hidden = true;
    const credit = document.getElementById("pic-credit");
    if (credit) credit.hidden = false;
  }).observe(portrait, { attributes: true, attributeFilter: ["class"] });
})();
