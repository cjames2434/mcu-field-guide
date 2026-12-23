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

  /* ---------- the plot ---------- */

  function renderPlot() {
    $("plot-note").textContent =
      `Pieced together from the character notes in this guide (as of ${M.formatDate(M.data.asOf)}). ` +
      `They don't say exactly what happens when, so the order of the middle chapters is approximate.`;

    $("chapters").innerHTML = (D.plot || []).map((ch) => `<article class="chapter" id="ch-${esc(ch.id)}">
        ${M.panelsHTML((ch.cast || []).map((id) => M.byId.get(id)).filter(Boolean), { label: "Who's in this part" })}
        <div><h3>${esc(ch.title)}</h3>
          <div class="text">${ch.paras.map((p) => `<p>${M.rich(p)}</p>`).join("")}</div></div>
      </article>`).join("");
  }

  /* ---------- Battleworld ---------- */

  // How many characters are from a world, linked to a list of them.
  function peopleFrom(w) {
    const X = window.MCU_WORLDS;
    const n = w.universe ? M.chars.filter((c) => X.groups(c.id).includes(w.universe)).length : w.place ? X.inWorld(w.place).from.length : 0;
    const href = w.universe ? homeHref({ universe: [w.universe] }) : `multiverse.html?place=${w.place}#mv-panel`;
    return n ? ` <a href="${href}">${n} ${n === 1 ? "character" : "characters"}</a> in the guide.` : "";
  }

  function renderBattleworld() {
    $("bw-text").innerHTML = (D.battleworld || []).map((p) => `<p>${M.rich(p)}</p>`).join("");
    const worlds = D.worlds || [];
    const about = (w) => `${esc(w.sub)}. ${esc(w.note)}${peopleFrom(w)}`;
    $("worlds").innerHTML = `
      <h3>The two he used</h3>
      <ul class="worlds">${worlds.filter((w) => w.fate === "fused").map((w) => `<li><b>${esc(w.name)}</b><p>${about(w)}</p></li>`).join("")}</ul>
      <h3>The ones that didn't make it</h3>
      <ul class="worlds gone">${worlds.filter((w) => w.fate !== "fused").map((w) => `<li><b>${esc(w.name)}</b><p>${about(w)}</p></li>`).join("")}</ul>`;
  }

  /* ---------- who ended up where ---------- */

  // say: how it's put in the sentence at the top. usual: the status that goes without saying in this group.
  const GROUPS = [
    { key: "emperor", title: "The God Emperor", say: "rules it all",
      blurb: "Rules Battleworld.",
      test: (c) => c.doomControl === "Doom himself" },
    { key: "court", title: "Doom's court", say: "serve in his court", usual: "On Battleworld – memory wiped",
      blurb: "The Fantastic Four, serving Doom with their memories wiped.",
      test: (c) => c.doomControl === "Yes – serves in his court" },
    { key: "remember", title: "The two who remember", say: "remember how it was",
      blurb: "On Battleworld, and the only people there who remember the old reality.",
      test: (c) => c.doomControl === "Partly – trapped, remembers" || c.doomControl === "No – free of Doom" },
    { key: "vault", title: "Frozen in Doom's vault", say: "are frozen in his vault", usual: "Captured by Doom",
      blurb: "Alive, but frozen in Doom's collection. He has been taking their powers.",
      test: (c) => c.doomControl === "Yes – captured in his vault" },
    { key: "followers", title: "Doom's followers", say: "his witches carry out his orders", whole: true,
      blurb: "The witches who carry out his orders.",
      test: (c) => c.doomControl === "Doom's followers" },
    { key: "killed", title: "Killed in Doomsday", say: "were killed", usual: "Dead",
      blurb: "Deaths the film shows or confirms.",
      test: (c) => c.doomControl === "Killed in Doomsday" },
    { key: "presumed", title: "Presumed dead", say: "are presumed dead", usual: "Presumed dead",
      blurb: "Lost in the fighting or with their worlds. None of these deaths is confirmed.",
      test: (c) => c.doomControl === "Presumed dead in Doomsday" },
    { key: "unclear", title: "Fate unclear", say: "nobody can account for", usual: "Unknown",
      blurb: "Brief appearances, the post-credits scene, and characters the recaps can't account for.",
      test: (c) => c.doomControl === "Unclear" },
    { key: "before", title: "Seen, but already dead", say: "were dead already", usual: "Dead",
      blurb: "Here only as a face, a flashback or a voice.",
      test: (c) => c.doomControl === "Died before Doomsday" && c.inDoomsday !== "No" },
  ];

  function personHTML(c, g) {
    const { name, alias } = M.nameParts(c);
    const inIt = M.inDoomsdayGroup(c);
    const facts = [c.status === g.usual ? "" : c.status, inIt === "Yes" ? "" : inIt === "Post-credits only" ? "Post-credits scene only" : "Not in the film"].filter(Boolean);
    return `<li>${M.portraitHTML(c)}<div>
      <h4><a href="${charHref(c)}">${esc(M.plainName(name))}</a></h4>
      ${alias || facts.length ? `<p class="soft">${[alias].concat(facts).filter(Boolean).map(esc).join(". ")}</p>` : ""}
      <p>${esc(M.isBlank(c.doomsday) ? c.deaths : c.doomsday)}</p>
    </div></li>`;
  }

  function renderWhere() {
    const placed = new Set();
    const groups = GROUPS.map((g) => {
      const list = M.chars.filter((c) => !placed.has(c.id) && g.test(c));
      list.forEach((c) => placed.add(c.id));
      return Object.assign({ list }, g);
    }).filter((g) => g.list.length);

    const words = ["No one", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
    const parts = groups.map((g, i) => {
      const n = words[g.list.length] || String(g.list.length);
      return `<a href="#g-${g.key}">${g.whole ? "" : `${i ? n.toLowerCase() : n} `}${g.say}</a>`;
    });
    $("where-tiles").innerHTML = `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}.`;

    $("where-groups").innerHTML = groups.map((g) => `<section class="fate" id="g-${g.key}">
        <h3>${esc(g.title)}${g.list.length > 1 ? ` <span class="count">${g.list.length}</span>` : ""}</h3>
        <p>${esc(g.blurb)}</p>
        <ul class="people">${g.list.map((c) => personHTML(c, g)).join("")}</ul>
      </section>`).join("");

    // Everyone else: not in the film at all.
    const notIn = M.chars.filter((c) => c.doomControl === "Not in the film").length;
    const before = M.chars.filter((c) => c.doomControl === "Died before Doomsday").length;
    const elsewhere = M.chars.length - placed.size;
    $("where-rest").innerHTML = `<div class="fate">
      <h3>Everyone else <span class="count">${elsewhere}</span></h3>
      <p>Not in the film. Most lived on Earth-616 or Earth-828, so they're now on Battleworld with new memories, but the film doesn't show them. The rest had died before Doomsday, or their worlds were already gone.</p>
      <p class="onward"><a href="${homeHref({ doom: ["Not in the film"] })}">The ${notIn} who aren't in the film</a>, and <a href="${homeHref({ doom: ["Died before Doomsday"] })}">the ${before} who died before it</a></p>
    </div>`;
  }

  /* ---------- what's next ---------- */

  const SW_GROUPS = ["Confirmed by Marvel", "Confirmed by the actor", "Reported", "Expected or rumored", "Says he's not in it"];

  function renderNext() {
    $("next-film").textContent = D.nextFilm || "Avengers: Secret Wars";
    $("threads").innerHTML = (D.threads || []).map((t) => `<li>${M.rich(t)}</li>`).join("");

    const cast = SW_GROUPS.map((v) => ({ v, list: M.chars.filter((c) => c.secretWars === v) }))
      .filter((g) => g.list.length);
    $("cast").innerHTML = cast.map((g) => `<h3 class="also">${esc(g.v)} <span class="count">${g.list.length}</span></h3>
      ${M.tilesHTML(g.list)}`).join("");

    const listed = SW_GROUPS.slice(0, 4);
    $("cast-link").href = homeHref({ sw: listed });
  }

  /* ---------- go ---------- */

  const DOOM = M.byId.get("victor-von-doom-doctor-doom");
  $("dd-doom").innerHTML = M.portraitHTML(DOOM, { plain: true });
  M.loadPortrait($("dd-doom").firstElementChild, "Doctor Doom");
  const turn = (cls, id, href, small, big) => `<a class="${cls}" href="${href}">${M.portraitHTML(M.byId.get(id), { plain: true })}<span><small>${small}</small><b>${big}</b></span></a>`;
  $("dd-turn").innerHTML = turn("prev", "loki-2012-variant-god-of-stories", "multiverse.html", "What he destroyed", "The multiverse") +
    turn("next", "tony-stark-variant-stark-solutions", "predictions.html", "What happens next?", "Your predictions");

  renderPlot();
  renderBattleworld();
  renderWhere();
  renderNext();

  // Link glossary terms in the written sections (each term once on the page).
  const glossUsed = new Set();
  ["chapters", "bw-text", "threads"].forEach((id) => M.glossify($(id), glossUsed));

  $("footer").textContent =
    `A fan-made study guide. Not affiliated with Marvel or Disney. Data as of ${M.formatDate(M.data.asOf)}.`;

  M.observePortraits(document);
})();
