/* MCU Field Guide — Doomsday page.
   The written story comes from data/doomsday-plot.js; every group and count is worked out
   from the character data, so editing the JSON keeps this page up to date. */
(function () {
  "use strict";

  const M = window.MCU;
  const D = window.MCU_DOOMSDAY || {};
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);

  const charHref = (c) => "character.html?id=" + encodeURIComponent(c.id);

  // Link to the home grid with filters applied, e.g. homeHref({ doom: ["Not in the film"] }).
  function homeHref(sel) {
    const p = new URLSearchParams();
    Object.keys(sel).forEach((k) => p.set(k, sel[k].join("|")));
    return "index.html#" + p.toString();
  }

  // A small round face + name that links to the character.
  function faceHTML(c) {
    return `<a class="face" href="${charHref(c)}">${M.portraitHTML(c, { hint: false })}<span>${esc(M.shortName(c))}</span></a>`;
  }

  /* ---------- the plot ---------- */

  function renderPlot() {
    $("plot-note").textContent =
      `Pieced together from the character notes in this guide's data (as of ${M.formatDate(M.data.asOf)}). ` +
      `The film's exact running order isn't in the data, so the order of the middle chapters is approximate.`;

    $("chapters").innerHTML = (D.plot || []).map((ch, i) => {
      const ids = [];
      ch.paras.forEach((p) => M.linkedIds(p).forEach((id) => { if (!ids.includes(id)) ids.push(id); }));
      return `<article class="chapter" id="ch-${esc(ch.id)}">
        <div class="chapter-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</div>
        <div class="chapter-body">
          <h3>${esc(ch.title)}</h3>
          ${ch.paras.map((p) => `<p>${M.rich(p)}</p>`).join("")}
        </div>
        <div class="chapter-cast" aria-label="Characters in this part">
          ${ids.map((id) => faceHTML(M.byId.get(id))).join("")}
        </div>
      </article>`;
    }).join("");
  }

  /* ---------- Battleworld ---------- */

  function universeCount(group) {
    return M.chars.filter((c) => M.universeGroups(c).includes(group)).length;
  }

  function worldHTML(w) {
    const n = w.universe ? universeCount(w.universe) : 0;
    const count = w.universe
      ? `<a class="world-count" href="${homeHref({ universe: [w.universe] })}">${n} ${n === 1 ? "character" : "characters"} in this guide →</a>`
      : "";
    return `<div class="world ${esc(w.fate)}">
      <h4>${esc(w.name)}</h4>
      <div class="world-sub">${esc(w.sub)}</div>
      <p>${esc(w.note)}</p>
      ${count}
    </div>`;
  }

  function renderBattleworld() {
    $("bw-text").innerHTML = (D.battleworld || []).map((p) => `<p>${M.rich(p)}</p>`).join("");

    const worlds = D.worlds || [];
    const fused = worlds.filter((w) => w.fate === "fused");
    const lost = worlds.filter((w) => w.fate !== "fused");

    const court = M.chars.filter((c) => c.doomControl === "Yes – serves in his court").length;
    const vault = M.chars.filter((c) => c.doomControl === "Yes – captured in his vault").length;
    const remember = M.chars.filter((c) => /remembers/i.test(c.status)).length;

    $("worlds").innerHTML = `
      <div class="worlds-merge">
        <div class="worlds-stack">${fused.map(worldHTML).join("")}</div>
        <div class="worlds-arrow" aria-hidden="true"><span>collide</span>→</div>
        <div class="world bw">
          <div class="world-kicker">What Doom builds</div>
          <h4>Battleworld</h4>
          <ul>
            <li>Ruled by Doom as God Emperor.</li>
            <li>Powered by the World Heart, which absorbed James Rogers.</li>
            <li>Its people were given new memories.</li>
          </ul>
          <div class="bw-counts">
            <a href="#g-court"><b>${court}</b> in Doom's court</a>
            <a href="#g-vault"><b>${vault}</b> frozen in his vault</a>
            <a href="#g-remember"><b>${remember}</b> who remember</a>
          </div>
        </div>
      </div>
      <h3 class="worlds-lost-head">The worlds that didn't make it</h3>
      <div class="worlds-lost">${lost.map(worldHTML).join("")}</div>`;
  }

  /* ---------- who ended up where ---------- */

  const GROUPS = [
    { key: "emperor", title: "The God Emperor", color: "var(--doom)",
      blurb: "Rules Battleworld.",
      test: (c) => c.doomControl === "Doom himself" },
    { key: "court", title: "Doom's court", color: "var(--battleworld)",
      blurb: "The Fantastic Four, memories wiped, serving Doom on Battleworld.",
      test: (c) => c.doomControl === "Yes – serves in his court" },
    { key: "remember", title: "The two who remember", color: "var(--battleworld)",
      blurb: "On Battleworld, and the only people there who remember the old reality.",
      test: (c) => c.doomControl === "Partly – trapped, remembers" || c.doomControl === "No – free of Doom" },
    { key: "vault", title: "Frozen in Doom's vault", color: "var(--captured)",
      blurb: "Alive, but frozen in Doom's collection. He has been taking their powers.",
      test: (c) => c.doomControl === "Yes – captured in his vault" },
    { key: "followers", title: "Doom's followers", color: "var(--steel)",
      blurb: "The witches who carry out his orders.",
      test: (c) => c.doomControl === "Doom's followers" },
    { key: "killed", title: "Killed in Doomsday", color: "var(--dead)",
      blurb: "Deaths the film shows or confirms.",
      test: (c) => c.doomControl === "Killed in Doomsday" },
    { key: "presumed", title: "Presumed dead", color: "var(--presumed)",
      blurb: "Lost in the fighting or with their worlds. None of these deaths is confirmed.",
      test: (c) => c.doomControl === "Presumed dead in Doomsday" },
    { key: "unclear", title: "Fate unclear", color: "var(--unknown)",
      blurb: "Brief appearances, the post-credits scene, and characters the recaps can't account for.",
      test: (c) => c.doomControl === "Unclear" },
    { key: "before", title: "Seen, but already dead", color: "var(--faint)",
      blurb: "Here only as a face, a flashback or a voice.",
      test: (c) => c.doomControl === "Died before Doomsday" && c.inDoomsday !== "No" },
  ];

  function fateCardHTML(c) {
    const np = M.nameParts(c);
    const flag = M.inDoomsdayGroup(c) === "Yes" ? "" :
      `<span class="fate-flag">${M.inDoomsdayGroup(c) === "Post-credits only" ? "Post-credits only" : "Not in the film"}</span>`;
    const text = M.isBlank(c.doomsday) ? c.deaths : c.doomsday;
    return `<a class="fate-card" href="${charHref(c)}">
      ${M.portraitHTML(c, { hint: false })}
      <div class="fate-body">
        <span class="badge ${M.statusClass(c)}">${esc(c.status)}</span>
        <b class="fate-name">${esc(np.name)}</b>
        ${np.alias ? `<span class="fate-alias">${esc(np.alias)}</span>` : ""}
        <p>${esc(text)}</p>
        ${flag}
      </div>
    </a>`;
  }

  function renderWhere() {
    const placed = new Set();
    const groups = GROUPS.map((g) => {
      const list = M.chars.filter((c) => !placed.has(c.id) && g.test(c));
      list.forEach((c) => placed.add(c.id));
      return Object.assign({ list }, g);
    }).filter((g) => g.list.length);

    $("where-tiles").innerHTML = groups.map((g) =>
      `<a class="stat" href="#g-${g.key}" style="--stat-color:${g.color}"><b>${g.list.length}</b><span>${esc(g.title)}</span></a>`
    ).join("");

    $("where-groups").innerHTML = groups.map((g) => `
      <section class="fate-group" id="g-${g.key}" style="--c:${g.color}">
        <h3>${esc(g.title)} <span class="n">${g.list.length}</span></h3>
        <p class="fate-blurb">${esc(g.blurb)}</p>
        <div class="fate-grid">${g.list.map(fateCardHTML).join("")}</div>
      </section>`).join("");

    // Everyone else: not in the film at all.
    const notIn = M.chars.filter((c) => c.doomControl === "Not in the film").length;
    const before = M.chars.filter((c) => c.doomControl === "Died before Doomsday").length;
    const elsewhere = M.chars.length - placed.size;
    $("where-rest").innerHTML = `
      <h3>Everyone else <span class="n">${elsewhere}</span></h3>
      <p class="fate-blurb">Not in the film. Most lived on Earth-616 or Earth-828, so they're now on Battleworld with new memories, but the film doesn't show them. The rest had died before Doomsday, or their worlds were already gone.</p>
      <div class="rest-links">
        <a href="${homeHref({ doom: ["Not in the film"] })}">See the <b>${notIn}</b> not in the film →</a>
        <a href="${homeHref({ doom: ["Died before Doomsday"] })}">See all <b>${before}</b> who died before it →</a>
      </div>`;
  }

  /* ---------- what's next ---------- */

  const SW_GROUPS = ["Confirmed by Marvel", "Confirmed by the actor", "Reported", "Expected or rumored", "Says he's not in it"];

  function renderNext() {
    $("next-film").textContent = D.nextFilm || "Avengers: Secret Wars";
    $("threads").innerHTML = (D.threads || []).map((t) => `<li>${M.rich(t)}</li>`).join("");

    const cast = SW_GROUPS.map((v) => ({ v, list: M.chars.filter((c) => c.secretWars === v) }))
      .filter((g) => g.list.length);
    $("cast").innerHTML = cast.map((g) => `
      <div class="cast-group">
        <h4>${esc(g.v)} <span class="n">${g.list.length}</span></h4>
        <div class="cast-faces">${g.list.map(faceHTML).join("")}</div>
      </div>`).join("");

    const listed = SW_GROUPS.slice(0, 4);
    $("cast-link").href = homeHref({ sw: listed });
  }

  /* ---------- go ---------- */

  renderPlot();
  renderBattleworld();
  renderWhere();
  renderNext();

  // Link glossary terms in the written sections (each term once on the page).
  const glossUsed = new Set();
  ["chapters", "bw-text", "threads"].forEach((id) => M.glossify($(id), glossUsed));

  $("footer").textContent =
    `A fan-made study guide. Not affiliated with Marvel or Disney. Data as of ${M.formatDate(M.data.asOf)}.`;

  M.observePortraits(document, (el) => {
    const c = M.byId.get(el.dataset.imgId);
    return c ? M.nameParts(c).name : "";
  });
})();
