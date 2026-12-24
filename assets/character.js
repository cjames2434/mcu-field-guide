/* MCU Field Guide — one character's page (character.html?id=<id>) */
(function () {
  "use strict";

  const M = window.MCU;
  const page = document.getElementById("main");
  const id = new URLSearchParams(location.search).get("id") || location.hash.slice(1);
  const c = M.byId.get(id);

  // Back link returns to the wall with whatever filters were on (home.js saves them).
  let savedHash = "";
  try { savedHash = sessionStorage.getItem("mcu-home-hash") || ""; } catch (e) { /* storage blocked */ }
  const backHref = "index.html" + (savedHash ? "#" + savedHash : "");

  if (!c) {
    page.innerHTML = `<div class="band"><h1 class="lost">Nobody here</h1>
      <p>${id ? `There's no character with the id “${M.esc(id)}”.` : "This address doesn't say which character to show."} <a href="index.html">See all the characters</a>, or <a href="search.html">search the guide</a>.</p></div>`;
    return;
  }

  const url = (x) => `character.html?id=${encodeURIComponent(x)}`;
  const { name, alias } = M.nameParts(c);
  document.title = `${c.character} · MCU Field Guide`;
  const DOOM = "victor-von-doom-doctor-doom";
  const look = c.id === DOOM ? "s-captured" : M.statusClass(c); // green is his color
  document.body.classList.add(look);

  /* ---------- the cover ---------- */

  const actor = M.isBlank(c.actor) ? "" : c.actor;
  // "Iron Man (main MCU)" is set as a big "Iron Man" and a small "main MCU". Not needed if it only repeats the actor.
  const inBrackets = (s) => { const m = s.match(/\(([^()]+)\)\s*$/); return m && m[1] !== actor ? m[1] : ""; };
  const cover = M.coverHTML(M.plainName(name));
  const alsoKnown = alias || inBrackets(name)
    ? `<p class="char-alias">${alias ? `<b>${M.esc(M.plainName(alias))}</b> ` : ""}${M.esc(inBrackets(name) || inBrackets(alias))}</p>` : "";

  function coverHTML() {
    return `<section class="cover char-cover ${look}">
      <div class="cover-text dark">
        <p class="caption">${M.esc(c.status)}</p>
        <div>
          <h1 style="--len:${cover.len}">${cover.html}</h1>
          ${alsoKnown}
          <p class="lede">${actor ? `Played by ${M.esc(actor)}${actor.endsWith(".") ? "" : "."} ` : ""}<a href="${M.esc(backHref)}">Back to all characters</a></p>
        </div>
      </div>
      <div class="cover-pic">${M.portraitHTML(c, { plain: true })}</div>
    </section>`;
  }

  /* ---------- facts ---------- */

  const X = window.MCU_WORLDS;
  const people = X.everyone().filter((v) => v.id === c.id); // one, unless the page is about several people
  const several = people.length > 1;

  const facts = [
    ["Status now", c.status],
    ["In Doomsday?", c.inDoomsday],
    ["Under Doom's control?", c.doomControl],
    ["Death year", c.deathYear],
    ["Blipped in the Snap?", c.blipped],
    ["Secret Wars casting", M.secretWarsValue(c)],
    ["Comeback chance", c.comebackChance],
    ["Team", c.team],
    ["First on screen", c.firstOnScreen],
  ];

  function homeHTML() {
    const { from, to } = X.summary(c.id);
    const note = several ? '<a href="#from">Where each one is from</a>' : people[0].note ? M.rich(people[0].note) : "";
    return `<div><dt>${from.length > 1 ? "Home worlds" : "Home world"}</dt>
      <dd>${from.map((w) => M.worldHTML(w)).join(", ")}${to ? `, ${M.thenHTML(to)}` : ""}${note ? `<p>${note}</p>` : ""}</dd></div>`;
  }

  /* ---------- picture credit (data/pictures.js) ---------- */

  const pic = (window.MCU_PICS || {})[c.id];
  const PIC_KIND = {
    still: "a still from the film or show",
    film: "from the film or show",
    poster: "from a poster for the film or show",
    costume: "the actor in costume",
    comic: "comic art, because there's no film picture",
    actor: "the actor out of costume, because there's no film picture",
  };
  function creditHTML() {
    if (!pic || !PIC_KIND[pic.kind]) return "";
    const by = pic.by ? ` Photo: ${M.esc(pic.by)}${pic.licence ? `, ${M.esc(pic.licence)}` : ""}.` : "";
    const src = pic.source ? ` ${[].concat(pic.source).map((u, i, all) => `<a href="${M.esc(u)}" target="_blank" rel="noopener">Source${all.length > 1 ? ` ${i + 1}` : ""}</a>`).join(", ")}` : "";
    return `<p class="pic-credit" id="pic-credit" hidden>Picture: ${PIC_KIND[pic.kind]}.${by}${src}</p>`;
  }

  /* ---------- the story (data/lore/*.js) ---------- */

  const lore = M.lore[c.id];
  const deep = (window.MCU_DEEP || {})[c.id] || {};

  function storyHTML() {
    if (!lore) return "<p>No story written for this character yet.</p>";
    return `<p class="who">${M.rich(lore.who)}</p>
      <h2 class="mid" id="story">The story so far</h2>
      <div class="text">${(lore.story || []).map((p) => `<p>${M.rich(p)}</p>`).join("")}</div>`;
  }

  // For a page about several people: who's who, and from where.
  function fromHTML() {
    return several ? `<h2 class="mid" id="from">Where each one is from</h2>
      <ul class="vers">${people.map((v) => M.versionHTML(v, { self: c.id, h: "h3" })).join("")}</ul>` : "";
  }

  /* ---------- beside it: what they're in, and their deaths and returns (assets/events.js) ---------- */

  function seenInHTML() {
    const list = (c.appearances || []).map((a) => {
      const p = M.parseAppearance(a);
      if (!p.t) return `<li>${M.esc(a)}</li>`;
      const year = p.t.title === "Fox X-Men films" || p.t.kind === "Films" ? "" : M.titleYear(p.t);
      return `<li><a class="strong" href="title.html?id=${encodeURIComponent(p.t.id)}">${M.esc(p.t.title)}</a> <span class="soft">${[year, M.esc(p.note)].filter(Boolean).join(", ")}</span></li>`;
    });
    const titles = new Set((c.appearances || []).map((a) => M.parseAppearance(a).t).filter(Boolean)).size;
    return `<section><h2 class="small">Seen in</h2><ol class="seen">${list.join("")}</ol>
      ${titles > 1 ? `<p class="onward"><a href="watch.html?who=${encodeURIComponent(c.id)}">Watch them in order</a></p>
      <p class="onward"><a href="timeline.html?who=${encodeURIComponent(c.id)}">Follow them through the timeline</a></p>` : ""}</section>`;
  }

  // Their deaths, returns and the Snap, oldest first. Each links to that year on the page about everyone's.
  function deathsHTML() {
    const events = M.TL.eventsFor(c.id).map((e) => ({ year: e.year, label: M.TL.KIND[e.kind].one, src: e.src }));
    if (M.TL.wasDusted(c)) {
      events.push({ year: M.TL.SNAP[0].year, label: "Turned to dust in the Snap", src: M.TL.SNAP[0].src });
      events.push({ year: M.TL.SNAP[1].year, label: "Back when the Blip was reversed", src: M.TL.SNAP[1].src });
    }
    if (!events.length) return "";
    const href = `deaths.html?who=${encodeURIComponent(c.id)}`;
    events.sort((a, b) => a.year - b.year);
    return `<section><h2 class="small">Deaths and returns</h2>
      <ol class="years">${events.map((r) => `<li><a href="${href}#y${r.year}"><b>${r.year}</b><span>${M.esc(r.label)}${r.src ? ` <span class="soft">${M.esc(r.src)}</span>` : ""}</span></a></li>`).join("")}</ol>
      <p class="onward"><a href="deaths.html">Everyone who died, and when</a></p></section>`;
  }

  /* ---------- the same person in the game (data/rivals.js) ---------- */

  function rivalsHTML() {
    const R = window.MCU_RIVALS;
    const heroes = R.heroes.filter((h) => (h.guide || []).includes(c.id));
    return heroes.length ? `<section><h2 class="small">In Marvel Rivals</h2><div class="faces one">${heroes.map(R.faceHTML).join("")}</div></section>` : "";
  }

  /* ---------- Doomsday ---------- */

  const inIt = M.inDoomsdayGroup(c) !== "No";
  function doomsdayHTML() {
    const notes = [["In short", c.doomsday, "doomsday"], ["Deaths", c.deaths, "deaths"], ["Comeback loophole", c.comebackLoophole, "loophole"]].filter(([, t]) => !M.isBlank(t));
    if (!lore && !notes.length) return "";
    return `<section class="doom-band dark" id="in-doomsday">
      ${inIt && c.id !== DOOM ? `<div class="doom-band-pic">${M.portraitHTML(M.byId.get(DOOM), { plain: true })}</div>` : ""}
      <div class="doom-band-text">
        <h2>${inIt ? "In Doomsday" : "The Doomsday connection"}</h2>
        ${lore ? `<p>${M.rich(lore.doomsday)}</p>` : ""}
        <div class="char-notes">${notes.map(([t, text, anchor]) => `<div id="${anchor}"><h3 class="strong">${t}</h3><p>${M.esc(text)}</p></div>`).join("")}</div>
      </div>
    </section>`;
  }

  /* ---------- in depth (data/deep/*.js) ---------- */

  function momentsHTML() {
    if (!(deep.moments || []).length) return "";
    const seen = new Set();
    return `<section class="band" id="moments"><h2>Key moments</h2><ol class="moments">${deep.moments.map(([tid, text]) => {
      const t = M.titleById.get(tid);
      const anchor = seen.has(tid) ? "" : ` id="m-${M.esc(tid)}"`;
      seen.add(tid);
      return `<li${anchor}><h3><a href="title.html?id=${encodeURIComponent(tid)}">${M.esc(t ? t.title : tid)}</a>${t ? ` <span class="count">${M.esc(M.titleYear(t))}</span>` : ""}</h3><p>${M.rich(text)}</p></li>`;
    }).join("")}</ol></section>`;
  }

  const bonds = (deep.bonds || []).filter(([x]) => M.byId.has(x));
  function bondsHTML() {
    // Everyone else their story mentions, in the order they come up.
    const told = new Set(bonds.map(([x]) => x).concat(c.id));
    const rest = M.linkedIds(lore ? [lore.who, ...(lore.story || []), lore.doomsday].join(" ") : "").filter((x) => !told.has(x));
    if (!bonds.length && !rest.length) return "";
    return `<section class="band" id="bonds">${bonds.length ? `<h2>Relationships</h2>
      <ul class="people">${bonds.map(([x, text]) => {
        const o = M.byId.get(x);
        return `<li>${M.portraitHTML(o)}<div><h3><a href="${url(x)}">${M.esc(M.shortName(o))}</a></h3><p>${M.rich(text)}</p></div></li>`;
      }).join("")}</ul>` : ""}
      ${rest.length ? `<h3 class="also">${bonds.length ? "Also in their story" : "In their story"}</h3><div class="faces">${rest.map((x) => M.faceHTML(M.byId.get(x))).join("")}</div>` : ""}
    </section>`;
  }

  function powersHTML() {
    if (!deep.powers && !deep.comics) return "";
    return `<section class="band two-up">
      ${deep.powers ? `<div id="powers"><h2 class="mid">Powers and gear</h2><p>${M.rich(deep.powers)}</p></div>` : ""}
      ${deep.comics ? `<div id="comics"><h2 class="mid">In the comics</h2><p>${M.rich(deep.comics)}</p></div>` : ""}
    </section>`;
  }

  function questionsHTML() {
    const qs = deep.questions || [];
    return qs.length ? `<section class="talk" id="questions"><h2 class="mid">Questions to talk over</h2>
      <ul>${qs.map((q) => `<li>${M.rich(q)}</li>`).join("")}</ul>
      <p>Then <a href="predictions.html">make your calls for Secret Wars</a>, or look at <a href="multiverse.html#battleworld">the map of Battleworld</a>.</p></section>` : "";
  }

  /* ---------- the same people in other worlds (data/variants.js) ---------- */

  const others = X.othersOf(c.id);
  const LONG = 12; // longer lists carry on on the multiverse page
  function versionsHTML() {
    if (!others.length) return "";
    const total = others.reduce((n, o) => n + o.versions.length, 0);
    return `<section class="band" id="versions"><h2>${total === 1 ? "One other version" : `Other versions <span class="count">${total}</span>`}</h2>
      ${others.map(({ person, versions }) => `${others.length > 1 ? `<h3 class="also">${M.esc(person.name)}</h3>` : ""}
        <ul class="vers">${versions.slice(0, LONG).map((v) => M.versionHTML(v, { about: person.name, face: true, h: others.length > 1 ? "h4" : "h3" })).join("")}</ul>
        ${versions.length > LONG ? `<p class="onward"><a href="multiverse.html?q=${encodeURIComponent(person.name)}#versions">All ${person.versions.length} versions of ${M.esc(person.name)}</a></p>` : ""}`).join("")}
    </section>`;
  }

  /* ---------- the people before and after them on the wall ---------- */

  const at = M.chars.indexOf(c);
  const turn = (x, cls, label) => (x ? `<a class="${cls}" href="${url(x.id)}">${M.portraitHTML(x)}<span><small>${label}</small><b>${M.esc(M.plainName(M.nameParts(x).name))}</b></span></a>` : "");

  /* ---------- put it together ---------- */

  const jumps = [
    lore && ["#story", "The story so far"], ["#in-doomsday", inIt ? "In Doomsday" : "The Doomsday connection"], (deep.moments || []).length && ["#moments", "Key moments"],
    bonds.length && ["#bonds", "Relationships"], deep.powers && ["#powers", "Powers and gear"], deep.comics && ["#comics", "In the comics"], others.length && ["#versions", "Other versions"],
  ].filter(Boolean);

  page.innerHTML = `
    ${coverHTML()}
    <div class="char-facts">
      <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${M.isBlank(v) ? (k === "Death year" ? "Hasn't died" : "Not stated") : M.esc(v)}</dd></div>`).join("")}${homeHTML()}</dl>
      <p class="pic-credit" id="slot-note" hidden>No picture yet.${M.isLocal ? ` To add one, save it as <code>images/${M.esc(c.id)}.jpg</code>.` : ""}</p>
      ${creditHTML()}
      <nav class="jumps" aria-label="On this page">${jumps.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</nav>
    </div>
    <div class="band char-main">
      <article>${storyHTML()}${fromHTML()}</article>
      <aside>${seenInHTML()}${deathsHTML()}${rivalsHTML()}</aside>
    </div>
    ${doomsdayHTML()}
    <div id="in-depth">${momentsHTML()}${bondsHTML()}${powersHTML()}${questionsHTML()}</div>
    ${versionsHTML()}
    ${M.relatedToCharacter(c)}
    <nav class="turn" aria-label="More characters">${turn(M.chars[at - 1], "prev", "Before")}${turn(M.chars[at + 1], "next", "Next")}</nav>`;

  const main = page.querySelector(".cover-pic .pic");
  const credit = document.getElementById("pic-credit");
  main.addEventListener("nopicture", () => { document.getElementById("slot-note").hidden = false; });
  new MutationObserver(() => { if (credit && main.classList.contains("has-img")) credit.hidden = false; }).observe(main, { attributes: true, attributeFilter: ["class"] });
  M.loadPortrait(main, c.character);
  M.observePortraits(page);

  // Link the first mention of each glossary term, reading down the page.
  const used = new Set();
  page.querySelectorAll(".char-main article, .doom-band-text > p, .moments p, .people p, .two-up p, .talk li").forEach((el) => M.glossify(el, used));
  M.landOn(M.fromHash());
})();
