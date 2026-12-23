/* MCU Field Guide — Marvel Studios' own history (history.html) */
(function () {
  "use strict";

  const M = window.MCU;
  const esc = M.esc;
  const H = window.MCU_HISTORY;
  const $ = (id) => document.getElementById(id);

  const titleLink = (t) => `<a href="title.html?id=${encodeURIComponent(t.id)}">${esc(t.title)}</a>`;
  const withYear = (id) => {
    const t = M.titleById.get(id);
    if (!t) return "";
    const y = M.titleYear(t);
    return `${titleLink(t)}${t.title.includes(`(${y})`) ? "" : ` (${esc(y)})`}`;
  };
  const count = (n, one, many) => `${n} ${n === 1 ? one : many || `${one}s`}`;
  const url = (c) => `character.html?id=${encodeURIComponent(c.id)}`;

  // $586 million, $1.52 billion
  const money = (n) => (n >= 1e9 ? `$${(n / 1e9).toFixed(2)} billion` : `$${Math.round(n / 1e6)} million`);

  // A slanted panel: a character, or initials for somebody without a page of their own.
  const panelHTML = (p, label, href) => {
    const c = M.byId.get(p);
    const inner = `${c ? M.portraitHTML(c, { plain: true }) : M.blankHTML(p)}<b>${esc(label || (c ? M.plainName(M.nameParts(c).name) : p))}</b>`;
    return c ? `<a href="${href || url(c)}">${inner}</a>` : `<div>${inner}</div>`;
  };

  /* ---------- the cover: five of the characters, and who bought them ---------- */

  $("hs-sold").innerHTML = [["spider-man", "To Sony"], ["x-men", "To Fox"], ["hulk", "To Universal"], ["iron-man", "To New Line"], ["black-widow", "To Lionsgate"]]
    .map(([id, label]) => panelHTML(H.rights.find((r) => r.id === id).who[0], label, `#rights-${id}`)).join("");

  /* ---------- the short version ---------- */

  const box = H.box.map(([id, n]) => ({ t: M.titleById.get(id), n })).filter((b) => b.t);
  const total = box.reduce((a, b) => a + b.n, 0);

  $("hs-short").innerHTML = H.short.map((p) => `<p>${M.rich(p)}</p>`).join("");
  $("hs-stats").innerHTML = [
    [String(box.length), "films since <i>Iron Man</i> in 2008"],
    [`$${(total / 1e9).toFixed(1)} billion`, "at the box office, more than any other film series"],
    [String(box.filter((b) => b.n >= 1e9).length), "of them made more than $1 billion each"],
    ["$4 billion", "is what Disney paid for all of Marvel in 2009"],
  ].map(([n, what]) => `<div><dt>${what}</dt><dd><b>${esc(n)}</b></dd></div>`).join("");

  /* ---------- the timeline ---------- */

  const state = { kind: "", sort: "release" };
  const events = H.eras.flatMap((e) => e.events);

  $("hs-kinds").innerHTML = [["", "Everything", events.length]]
    .concat(Object.entries(H.kinds).map(([k, name]) => [k, name, events.filter((e) => e.k === k).length]))
    .map(([k, name, n]) => `<button type="button" data-kind="${k}">${esc(name)}<small>${n}</small></button>`).join("");

  const eventHTML = (e, h) => `<li${e.id ? ` id="${esc(e.id)}"` : ""}><p class="when">${esc(e.d)}</p><${h}>${esc(e.h)}</${h}><p>${M.rich(e.text)}</p></li>`;

  function renderEras() {
    const shown = H.eras.map((era) => ({ era, list: era.events.filter((e) => !state.kind || e.k === state.kind) })).filter((x) => x.list.length);
    $("hs-eras").innerHTML = shown.map(({ era, list }) => `<section class="era" id="${esc(era.id)}">
        <h3 class="saga">${esc(era.name)} <span>${esc(era.years)}</span></h3>
        <p class="era-line">${M.rich(era.line)}</p>
        <ol class="moments">${list.map((e) => eventHTML(e, "h4")).join("")}</ol>
      </section>`).join("");
    const n = shown.reduce((a, x) => a + x.list.length, 0);
    $("hs-count").textContent = state.kind ? `${count(n, "event")} about ${H.kinds[state.kind].toLowerCase()}.` : `${count(n, "event")}, 1986 to now.`;
    $("hs-kinds").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.kind === state.kind)));
  }
  $("hs-kinds").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.kind = state.kind === b.dataset.kind ? "" : b.dataset.kind;
    renderEras();
  });

  /* ---------- who owned whom ---------- */

  $("hs-rights").innerHTML = `<li class="ledger-head" aria-hidden="true"><span>Character</span><span>Film rights went to</span><span>Back at Marvel</span><span>What happened</span></li>${H.rights.map((r) => `<li id="rights-${esc(r.id)}">
      <div class="ledger-who"><h3>${esc(r.name)}</h3><div>${r.who.map((p) => M.byId.get(p)).filter(Boolean).map((c) => `<a href="${url(c)}" title="${esc(M.shortName(c))}" aria-label="${esc(M.shortName(c))}">${M.portraitHTML(c)}</a>`).join("")}</div></div>
      <p><span class="ledger-label">Film rights went to</span> ${esc(r.had)}</p>
      <p><span class="ledger-label">${r.home ? "Back at Marvel" : "Now"}</span> <strong>${esc(r.back)}</strong></p>
      <p>${M.rich(r.text)}</p>
    </li>`).join("")}`;

  /* ---------- recasts ---------- */

  const recastHTML = (c, chain, text) => `<li>${M.portraitHTML(c)}<div>
      <h3><a href="${url(c)}">${esc(M.shortName(c))}</a></h3>
      ${chain.length ? `<ol>${chain.map(([actor, id, note]) => `<li><strong>${esc(actor)}</strong>, ${[withYear(id), note ? esc(note) : ""].filter(Boolean).join(", ")}</li>`).join("")}</ol>` : ""}
      <p>${M.rich(text)}</p></div></li>`;
  $("hs-recasts").innerHTML = H.recasts.filter((r) => M.byId.has(r.who)).map((r) => recastHTML(M.byId.get(r.who), r.chain, r.text)).join("")
    + recastHTML(M.byId.get("t-challa-black-panther"), [], H.notRecast);

  /* ---------- from Kang to Doom ---------- */

  $("hs-kang-pic").innerHTML = panelHTML("kang-he-who-remains-variants", "Kang") + panelHTML("victor-von-doom-doctor-doom", "Doctor Doom");
  $("hs-kang").innerHTML = H.kang.map((e) => eventHTML(e, "h3")).join("");

  /* ---------- one actor, two roles ---------- */

  const pictured = (d) => d.roles.some(([p]) => M.byId.has(p));
  $("hs-doubles").innerHTML = H.doubles.filter(pictured).map((d) => `<li>
      <div class="panels">${d.roles.map(([p, , label]) => panelHTML(p, label)).join("")}</div>
      <h3>${esc(d.actor)}</h3>
      <p>${d.roles.map(([, id]) => withYear(id)).join(", then ")}.${d.text ? ` ${M.rich(d.text)}` : ""}</p>
    </li>`).join("");
  $("hs-doubles-more").innerHTML = H.doubles.filter((d) => !pictured(d)).map((d) => `<li>
      <h3>${esc(d.actor)}</h3>
      <p>${d.roles.map(([p, id, label]) => `${esc(label || p)} in ${withYear(id)}`).join(", then ")}.${d.text ? ` ${M.rich(d.text)}` : ""}</p>
    </li>`).join("");

  /* ---------- never made ---------- */

  $("hs-never").innerHTML = H.never.map((n) => `<li>
      <h3><span class="struck">${esc(n.name)}</span></h3>
      <p><strong>${esc(n.was)}, ${esc(n.years.charAt(0).toLowerCase() + n.years.slice(1))}.</strong> ${M.rich(n.text)}</p>
    </li>`).join("");

  /* ---------- what each film made ---------- */

  const most = Math.max(...box.map((b) => b.n));
  const barsHTML = (list, ranked) => `<ol class="bars">${list.map((b, i) => `<li>
      <span class="bar-name">${ranked ? `${i + 1}. ` : ""}${titleLink(b.t)} <span class="year">${esc(M.titleYear(b.t))}</span></span>
      <span class="bar" style="--f:${(b.n / most).toFixed(4)}"><strong>${money(b.n)}</strong></span>
    </li>`).join("")}</ol>`;

  function renderBox() {
    if (state.sort === "total") $("hs-box").innerHTML = barsHTML([...box].sort((a, b) => b.n - a.n), true);
    else {
      const groups = M.TITLE_GROUPS.map((g) => ({ g, list: box.filter((b) => b.t.group === g.key) })).filter((x) => x.list.length);
      $("hs-box").innerHTML = groups.map(({ g, list }) => `<h3 class="also">${esc(g.name)}: ${money(list.reduce((a, b) => a + b.n, 0))} from ${count(list.length, "film")}</h3>${barsHTML(list)}`).join("");
    }
    $("hs-sort").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.sort === state.sort)));
  }
  $("hs-sort").innerHTML = [["release", "In release order"], ["total", "Biggest first"]]
    .map(([k, name]) => `<button type="button" data-sort="${k}">${name}</button>`).join("");
  $("hs-sort").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    state.sort = b.dataset.sort;
    renderBox();
  });
  $("hs-boxnote").textContent = H.boxNote;

  /* ---------- people ---------- */

  $("hs-people").innerHTML = H.people.map((p) => `<li><h3>${esc(p.name)}</h3><p><strong>${esc(p.role)}.</strong> ${M.rich(p.text)}</p></li>`).join("");

  /* ---------- go ---------- */

  renderEras();
  renderBox();
  M.observePortraits(document.querySelector("main"));

  function fromHash() {
    const id = location.hash.slice(1);
    // An event that's filtered out: show everything again.
    if (id && !document.getElementById(id) && events.some((e) => e.id === id)) { state.kind = ""; renderEras(); }
    M.landOn(M.fromHash());
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
