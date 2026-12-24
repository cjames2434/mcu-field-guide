/* MCU Field Guide — one hero of Marvel Rivals (rival.html?id=<id>) */
(function () {
  "use strict";

  const M = window.MCU;
  const R = window.MCU_RIVALS;
  const esc = M.esc;
  const page = document.getElementById("main");
  const id = new URLSearchParams(location.search).get("id") || location.hash.slice(1);
  const h = R.byId.get(id);

  // Back to the list as it was left (rivals.js saves that).
  let saved = "";
  try { saved = sessionStorage.getItem("mcu-rivals") || ""; } catch (e) { /* storage blocked */ }
  const back = "rivals.html" + (saved ? "?" + saved : "");

  if (!h) {
    document.body.classList.add("on-yellow");
    page.innerHTML = `<div class="band"><h1 class="lost">Nobody here</h1>
      <p>${id ? `There's no hero with the id “${esc(id)}” in Marvel Rivals.` : "This address doesn't say which hero to show."} <a href="rivals.html">See all of them</a>, or <a href="search.html">search the guide</a>.</p></div>`;
    return;
  }

  document.title = `${h.name} in Marvel Rivals · MCU Field Guide`;
  document.body.style.setProperty("--tab", h.color); // the tab in the menu follows the cover
  document.body.style.setProperty("--tab-text", h.black ? "var(--ink)" : "#fff");

  const lore = (window.MCU_RIVALS_LORE || {})[h.id] || {};
  const s = h.screen;
  const season = R.season.get(h.joined);
  const text = (list) => (list || []).map((p) => `<p>${R.rich(p)}</p>`).join("");
  const small = (words) => (words ? `<p>${words}</p>` : "");

  /* ---------- the cover: both of them, side by side ---------- */

  const cover = M.coverHTML(h.name);
  function coverHTML() {
    return `<section class="cover rival-cover${h.black ? " black" : ""}" style="${R.paint(h)}">
      <div class="cover-text${h.black ? "" : " dark"}">
        <p class="caption">${esc(R.roleOf(h))} in Marvel Rivals</p>
        <div>
          <h1 style="--len:${cover.len}">${cover.html}</h1>
          ${h.real ? `<p class="char-alias">${esc(h.real)}</p>` : ""}
          <p class="lede"><a href="${esc(back)}">Back to all the heroes</a></p>
        </div>
      </div>
      <div class="rival-pics">
        <figure class="rival-screen">${R.screenPic(h, s.comic ? `${h.name} in the comics` : s.who ? `${s.who}'s ${h.name}` : `${h.name} on screen`, true)}<figcaption><b>${s.comic ? "In the comics" : "On screen"}</b></figcaption></figure>
        <figure class="rival-game"><img src="images/rivals/game/${h.id}.webp" alt="${esc(h.name)} in Marvel Rivals" decoding="async"><figcaption><b>In the game</b></figcaption></figure>
      </div>
    </section>`;
  }

  /* ---------- facts ---------- */

  function factsHTML() {
    const [issue, when, by, note] = h.comic;
    const facts = [
      ["Role", esc(R.roleOf(h)), h.role.length > 1 ? "You choose before the match." : esc(R.roles.find((r) => r.id === h.role[0]).say)],
      ["Joined the game", R.date(season.date), h.joined === "0" ? "There from the start" : `Season ${h.joined}`],
      ["On screen", esc(R.screenLine(h)), s.from && !s.comic ? `The picture is from ${R.rich(s.from)}.` : ""],
      ["Voice in the game", esc(h.voice || ""), ""],
      ["First comic", esc(issue), `${esc(when)}${by ? `, by ${esc(by)}` : ""}.${note ? ` ${esc(note)}` : ""}`],
    ];
    return `<dl class="facts">${facts.filter(([, v]) => v).map(([k, v, more]) => `<div><dt>${k}</dt><dd>${v}${small(more)}</dd></div>`).join("")}</dl>`;
  }

  function creditHTML() {
    const pic = (window.MCU_PICS || {})[R.guidePic(h)] || {};
    const from = [].concat(s.source || pic.source || []);
    const what = s.comic ? `Comic picture: ${R.rich(s.from)}.` : "Screen picture: from the film or show.";
    return `<p class="pic-credit">Game picture: NetEase Games and Marvel, from <a href="https://www.marvelrivals.com/heroes/${encodeURIComponent(h.official)}/" target="_blank" rel="noopener">the game's own site</a>.
      ${what}${from.map((u) => ` <a href="${esc(u)}" target="_blank" rel="noopener">Source</a>`).join(",")}</p>`;
  }

  /* ---------- beside the story ---------- */

  function asideHTML() {
    const guide = (h.guide || []).map((x) => M.byId.get(x)).filter(Boolean);
    return `${guide.length ? `<section><h2 class="small">In the main guide</h2>
        <div class="faces one">${guide.map((c) => M.faceHTML(c)).join("")}</div></section>` : ""}
      ${h.stories ? `<section><h2 class="small">Short stories in the game</h2><ul class="seen">${h.stories.map(([name, n]) => `<li><b class="plainer">${esc(name)}</b> <span class="soft">Season ${n}</span></li>`).join("")}</ul></section>` : ""}`;
  }

  /* ---------- how they play ---------- */

  function playHTML() {
    if (!lore.play) return "";
    const partners = (ids) => ids.map((x) => R.byId.get(x)).filter(Boolean);
    return `<section class="rival-play dark" id="play" style="${R.paint(h)}">
      <div class="rival-play-top">
        <div><h2>In a match</h2><p>${R.rich(lore.play)}</p></div>
        <div class="rival-ult${h.black ? " black" : ""}"><p>Ultimate</p><h3>${esc(lore.ult[0])}</h3><p>${R.rich(lore.ult[1])}</p></div>
      </div>
      <ul class="moves">${lore.moves.map(([name, what]) => `<li><h3>${esc(name)}</h3><p>${R.rich(what)}</p></li>`).join("")}</ul>
      ${(lore.team || []).length ? `<h3 class="also">Team-ups</h3>
      <ul class="people">${lore.team.map(([name, ids, what]) => `<li>${partners(ids).map((o) => `<a href="${R.url(o)}" tabindex="-1" aria-hidden="true">${R.gamePic(o)}</a>`).join("")}<div><h4>${esc(name)}</h4><p class="with">with ${partners(ids).map((o) => `<a href="${R.url(o)}">${esc(o.name)}</a>`).join(" and ")}</p><p>${R.rich(what)}</p></div></li>`).join("")}</ul>` : ""}
      <p class="rival-asof">As of Season ${R.now}, ${new Date(R.asOf + "T12:00:00").toLocaleDateString(undefined, { year: "numeric", month: "long" })}. The game changes these now and then.</p>
    </section>`;
  }

  /* ---------- the people around them ---------- */

  function peopleHTML() {
    const list = (lore.people || []).map(([x, what]) => [R.byId.get(x), what]).filter(([o]) => o);
    return list.length ? `<section class="band" id="people"><h2>Relationships</h2>
      <ul class="people">${list.map(([o, what]) => `<li><a href="${R.url(o)}" tabindex="-1" aria-hidden="true">${R.gamePic(o)}</a><div><h3><a href="${R.url(o)}">${M.nameHTML(o.name)}</a></h3><p>${R.rich(what)}</p></div></li>`).join("")}</ul></section>` : "";
  }

  /* ---------- put it together ---------- */

  const n = R.heroes.indexOf(h);
  const turn = (o, cls, label) => (o ? `<a class="${cls}" href="${R.url(o)}">${R.gamePic(o)}<span><small>${label}</small><b>${M.nameHTML(o.name)}</b></span></a>` : "");
  const jumps = [["#story", "The story in the game"], lore.play && ["#play", "In a match"], ["#screen", s.comic ? "Not on screen yet" : "On screen"], ["#comics", "In the comics"], ["#people", "Relationships"]].filter(Boolean);

  page.innerHTML = `
    ${coverHTML()}
    <div class="char-facts">
      ${factsHTML()}
      ${creditHTML()}
      <nav class="jumps" aria-label="On this page">${jumps.map(([to, t]) => `<a href="${to}">${t}</a>`).join("")}</nav>
    </div>
    <div class="band char-main">
      <article>
        <p class="who">${R.rich(lore.who || "")}</p>
        <h2 class="mid" id="story">The story in the game</h2>
        <div class="text">${text(lore.story)}</div>
      </article>
      <aside>${asideHTML()}</aside>
    </div>
    ${playHTML()}
    <section class="band two-up">
      <div id="screen"><h2 class="mid">${s.comic ? "Not on screen yet" : "On screen"}</h2>${text(lore.screen)}</div>
      <div id="comics"><h2 class="mid">In the comics</h2>${text(lore.comics)}</div>
    </section>
    ${peopleHTML()}
    <nav class="turn" aria-label="More heroes">${turn(R.heroes[n - 1], "prev", "Before")}${turn(R.heroes[n + 1], "next", "Next")}</nav>`;

  M.observePortraits(page);
  M.landOn(M.fromHash());
})();
