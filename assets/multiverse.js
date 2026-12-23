/* MCU Field Guide — the Multiverse & Battleworld map (multiverse.html) */
(function () {
  "use strict";

  const M = window.MCU;
  const X = window.MCU_WORLDS;
  const D = window.MCU_MULTIVERSE;
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);

  const homeHref = (universe) => "index.html#" + new URLSearchParams({ universe }).toString();
  const chars = (ids) => (ids || []).map((id) => M.byId.get(id)).filter(Boolean);
  // The face that stands for a place, or its initials.
  const placePic = (p, look) => (M.byId.has(p.face) ? M.portraitHTML(M.byId.get(p.face), look ? { look } : { plain: true }) : M.blankHTML(p.initials || p.name.replace(/'s world$/, "")));
  const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const glide = (el) => el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });

  /* ---------- one place: what it is, and who's from it ---------- */

  const page = (v) => v.id && !v.member; // has a page to themselves, so a face says enough
  const facesOf = (list) => M.tilesHTML(list.map((v) => M.byId.get(v.id)));
  const block = (head, n, html) => (n ? `<section><h3>${head}${n > 1 ? ` <span class="count">${n}</span>` : ""}</h3>${html}</section>` : "");
  const rowsHTML = (list, at) => `<ul class="vers">${list.map((v) => M.versionHTML(v, { at })).join("")}</ul>`; // at: the place they're listed under

  // People from or in a place: faces for those with a page of their own, then a row for everyone else.
  const peopleHTML = (head, list, at) => {
    const own = list.filter(page);
    const rest = list.filter((v) => !page(v));
    return block(head, list.length, (own.length ? facesOf(own) : "") + (rest.length ? rowsHTML(rest, at) : ""));
  };

  // One entry can cover several worlds, like the ones in What If…?. Each opens to show who's from it.
  function partsHTML(p, from) {
    return `<section><h3>Who's from each one</h3><div class="parts">${p.parts.map((part) => {
      const list = from.filter((v) => v.w.part === part.id);
      return `<details class="part" data-part="${esc(part.id)}">
        <summary><b>${esc(part.name)}</b>${part.ep ? ` <small>${esc(part.ep)}</small>` : ""}<b class="count"><span class="unseen">People in the guide: </span>${list.length}</b></summary>
        ${part.note ? `<p>${M.rich(part.note)}</p>` : ""}
        ${rowsHTML(list, p)}
      </details>`;
    }).join("")}</div></section>`;
  }

  // Who's from a world, who left it for good and who came: [beside the text, below it].
  function whoHTML(p, kind) {
    if (kind === "bw") {
      const who = p.rule === "vault" ? M.chars.filter((c) => /captured in his vault/i.test(c.doomControl || "")) : chars(p.who);
      return [block("Who's here", who.length, M.tilesHTML(who)), ""];
    }
    const { from, came } = X.inWorld(p.id);
    if (kind === "outside") {
      // Everyone the data puts here, and the visitors picked by hand.
      const been = (p.who || []).filter((id) => !from.some((v) => v.id === id));
      const own = [...new Set(been.concat(came.filter(page).map((v) => v.id)))];
      const rest = came.filter((v) => !page(v) && !own.includes(v.id));
      return [peopleHTML("Who's from here", from, p) + block("Who's been here", own.length + rest.length, M.tilesHTML(chars(own))), rest.length ? rowsHTML(rest, p) : ""];
    }
    if (p.id === X.MAIN) {
      // Most of the guide is from here, so this names the ones to know about.
      const now = M.chars.filter((c) => X.groups(c.id).includes(p.filter) && /^yes/i.test(c.inDoomsday || ""));
      return [block("In Doomsday from this world", now.length, M.tilesHTML(now)),
        `${peopleHTML("Left for good", from.filter((v) => v.to), p)}${peopleHTML("Came here from elsewhere", came, p)}
        ${peopleHTML("Also from here", from.filter((v) => !page(v)), p)}`];
    }
    const own = from.filter(page);
    const rest = from.filter((v) => !page(v));
    const arrived = peopleHTML("Came here from elsewhere", came, p);
    if (p.parts) return [block("Who's from here", from.length, own.length ? facesOf(own) : "") + arrived, partsHTML(p, from)];
    return [block("Who's from here", own.length, facesOf(own)) + arrived, block(own.length ? "Also from here" : "Who's from here", rest.length, rowsHTML(rest, p))];
  }

  function placeHTML(p, kind) {
    const fate = kind === "bw" ? (p.postCredits ? "Seen in the post-credits scene" : "") : D.fates[kind === "outside" ? "outside" : p.fate].label;
    const [side, wide] = whoHTML(p, kind);
    const count = p.filter ? M.chars.filter((c) => X.groups(c.id).includes(p.filter)).length : 0;
    const line = [p.sub, fate].filter(Boolean).map((x) => `${esc(x)}.`).join(" ");
    const seen = (p.titles || []).map((id) => M.titleById.get(id)).filter(Boolean);
    return `<div class="world-about">
        <h2>${esc(p.name)}</h2>
        ${line ? `<p class="world-line">${line}</p>` : ""}
        <p class="world-note">${M.rich(p.note || "")}</p>
        ${seen.length ? `<h3>Seen in</h3><ul class="world-titles">${seen.map((t) => `<li><a class="strong" href="title.html?id=${encodeURIComponent(t.id)}">${esc(t.title)}</a> <span class="soft">${esc(M.titleYear(t))}</span></li>`).join("")}</ul>` : ""}
        ${count > 1 ? `<p class="onward"><a href="${homeHref(p.filter)}">All ${count} characters filed under “${esc(p.filter)}”</a></p>` : ""}
        ${kind === "bw" ? "" : `<p class="onward"><a href="#tree">Back to the tree</a></p>`}
      </div>
      ${side ? `<div class="world-people">${side}</div>` : ""}
      ${wide.trim() ? `<div class="world-more">${wide}</div>` : ""}`;
  }

  // Buttons with a data-id in `within` pick what `panel` shows.
  function makeSelector(panel, within, places, kind, firstId) {
    // ref: a place's id, or "what-if:zombies" to open one part of it.
    function select(ref, picked) {
      const [id, part] = ref.split(":");
      const p = places.find((x) => x.id === id);
      if (!p) return;
      panel.innerHTML = placeHTML(p, p.outside ? "outside" : kind);
      M.observePortraits(panel);
      M.glossify(panel.querySelector(".world-note"));
      const open = part && Array.from(panel.querySelectorAll(".part")).find((d) => d.dataset.part === part);
      if (open) { open.open = true; open.id = "mv-part"; }
      within.querySelectorAll("[data-id]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
      if (!picked) return;
      if (kind !== "bw") $("mv-say").textContent = `${p.name}: details below the tree.`; // for screen readers
      const r = panel.getBoundingClientRect();
      if (r.top > window.innerHeight - 260 || r.bottom < 120) glide(panel);
    }
    within.addEventListener("click", (e) => {
      const b = e.target.closest("[data-id]");
      if (b) select(b.dataset.id, true);
    });
    return { select, start: () => select(firstId) };
  }

  /* ---------- the tree ---------- */

  const onTree = D.realities.filter((r) => r.x);
  const alive = (r) => r.fate === "fused" || r.fate === "unclear";
  const W = 1200, H = 740, TOP = 610;       // the wide tree, and where its trunk ends
  const TALL = 1090;                        // the narrow one, for phones

  function drawTree() {
    // Branches bend up from the trunk. Low ones bend less, so they don't dip below where they start.
    const wide = onTree.map((r) => {
      const bend = Math.min(150, Math.max(30, (TOP - r.y) * .6));
      return `<path class="is-${r.fate}" d="M600,${TOP} C600,${TOP - 100} ${r.x},${r.y + bend} ${r.x},${r.y}"></path>`;
    }).join("");
    const tall = onTree.map((r) => {
      const [x, y] = r.phone;
      return `<path class="is-${r.fate}" d="M50,${y + 118} C50,${y + 52} ${x},${y + 84} ${x},${y}"></path>`;
    }).join("");
    const fused = onTree.filter((r) => r.fate === "fused");
    $("mv-tree").innerHTML = `
      <svg class="lines wide" id="mv-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${wide}
        <path class="trunk" d="M600,${H} V${TOP}"></path>
        <path class="fuse" d="${fused.map((r) => `M${r.x},${r.y - 36} L${r.x < 600 ? 575 : 625},110`).join(" ")}"></path></svg>
      <svg class="lines tall" viewBox="0 0 100 ${TALL}" preserveAspectRatio="none" aria-hidden="true">${tall}
        <path class="trunk" d="M50,${TALL} V${Math.min(...onTree.map((r) => r.phone[1])) + 118}"></path>
        <path class="fuse" d="${fused.map((r) => `M${r.phone[0]},${r.phone[1] - 30} L${r.phone[0] < 50 ? 42 : 58},84`).join(" ")}"></path></svg>
      <a class="tree-top" href="#battleworld">${M.portraitHTML(M.byId.get("victor-von-doom-doctor-doom"), { plain: true })}<b>Battleworld</b></a>
      ${onTree.map((r) => `<button type="button" data-id="${r.id}" aria-pressed="false" style="--left:${+(r.x / W * 100).toFixed(2)};--top:${+(r.y / H * 100).toFixed(2)};--left-tall:${r.phone[0]};--top-tall:${r.phone[1]}">
        ${placePic(r, alive(r) ? "" : "is-dead")}<b>${esc((r.map || r.name).replace(/^The /, ""))}</b> <small>${esc(D.fates[r.fate].short)}</small></button>`).join("")}`;

    $("mv-outside").innerHTML = D.outside.map((o) => `<button type="button" data-id="${o.id}" aria-pressed="false">${placePic(o)}<b>${esc(o.name)}</b></button>`).join("");

    const apart = D.realities.filter((r) => !r.x);
    $("mv-list").innerHTML = `Not on the tree, because they've never met the MCU: ${apart.map((r) => `<button type="button" class="link" data-id="${r.id}" aria-pressed="false">${esc(r.name)}</button>`).join(", ").replace(/, (?!.*, )/, " and ")}.`;
    M.observePortraits($("tree"));
  }
  drawTree();
  const places = D.realities.concat(D.outside.map((o) => Object.assign({ outside: true }, o)));
  const treeSel = makeSelector($("mv-panel"), $("tree"), places, "reality", X.MAIN);

  /* ---------- one person, many worlds ---------- */

  const strip = (s) => s.replace(/(?:\[\[|\{\{)[a-z0-9-]+\|([^\]}]+)(?:\]\]|\}\})/g, "$1").replace(/_/g, "");
  const titleOf = (id) => (M.titleById.get(id) || {}).title || "";
  const crowd = X.people.map((p) => ({
    p,
    names: [p.name, p.aka].filter(Boolean).map((s) => M.words(s).replace(/^the /, "")),
    text: M.searchable([p.name, p.aka, p.note, ...p.versions.flatMap((v) => [M.versionName(v), v.by || (page(v) ? M.byId.get(v.id).actor : ""), v.w.full, v.w.name, v.to ? v.to.full : "", titleOf(v.t), v.note])].map((s) => strip(s || "")), [p.name, p.aka]),
  })).sort((a, b) => b.p.versions.length - a.p.versions.length || a.p.name.localeCompare(b.p.name));
  const texts = crowd.map((x) => x.text);

  const cards = $("vp-cards");
  const box = $("vp-q");
  const more = $("vp-more");
  const FIRST = 24;
  let all = false;

  // One person: open it to see all their versions.
  function cardHTML({ p }, open) {
    const face = X.faceOf(p);
    return `<details class="many"${open ? " open" : ""}>
      <summary>${face ? M.portraitHTML(M.byId.get(face), { plain: true }) : M.blankHTML(p.name)}<span><b>${esc(p.name)} <span class="count">${p.versions.length}<span class="unseen"> versions</span></span></b>${p.aka ? `<small>${esc(p.aka.replace(/^the /, "The "))}</small>` : ""}</span></summary>
      ${p.note ? `<p>${M.rich(p.note)}</p>` : ""}
      <ul class="vers">${p.versions.map((v) => M.versionHTML(v, { about: p.name, face: true, h: "h3" })).join("")}</ul>
    </details>`;
  }

  // Everyone whose name, actors, worlds or notes have all the words. Someone whose own name was typed comes first, opened.
  function drawPeople() {
    const q = M.words(box.value).replace(/^the (?=.)/, "");
    const typed = M.finder(box.value.trim().replace(/^the (?=.)/i, ""), texts);
    const exact = q ? crowd.filter((x) => x.names.includes(q)) : [];
    const list = exact.concat(crowd.filter((x) => !exact.includes(x) && typed(x.text)));
    const show = all ? list : list.slice(0, FIRST);
    cards.innerHTML = show.map((x, i) => cardHTML(x, exact.includes(x) || (q ? list.length === 1 : !i && !all))).join("")
      || `<div class="empty"><b>Nobody by that name</b>No one in this list matches “${esc(box.value.trim())}”. Try <a href="search.html?q=${encodeURIComponent(box.value.trim())}">the whole guide</a>.</div>`;
    more.hidden = show.length === list.length;
    more.textContent = `Show all ${list.length}`;
    $("vp-count").textContent = q ? `${list.length} of ${crowd.length} people` : "";
    M.observePortraits(cards);
  }
  $("vp-total").textContent = `${crowd.length} people with ${crowd.reduce((n, x) => n + x.p.versions.length, 0)} versions between them`;
  box.addEventListener("input", () => { all = false; drawPeople(); });
  more.addEventListener("click", () => {
    all = true;
    drawPeople();
    const next = cards.children[FIRST];
    if (next) next.querySelector("summary").focus({ preventScroll: true });
  });

  /* ---------- how it ended ---------- */

  $("mv-ending").innerHTML = D.ending.map((x, i) => `<li><b class="step-n">${i + 1}</b><div><p>${M.rich(x.text)}</p></div></li>`).join("");
  M.glossify($("mv-ending"));

  /* ---------- Battleworld ---------- */

  // Two worlds pressed into one, with the crack still showing.
  $("bw-land").innerHTML = `
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path class="land-616" d="M3,38 L9,19 L19,22 L24,8 L38,12 L45,3 L52,9 L49,24 L53,37 L48,50 L52,63 L47,77 L51,90 L42,97 L33,91 L22,95 L17,84 L6,81 L9,66 L1,55 Z"></path>
      <path class="land-828" d="M52,9 L63,4 L70,12 L83,8 L87,21 L96,27 L93,42 L99,56 L91,68 L94,80 L81,85 L76,95 L62,92 L51,90 L47,77 L52,63 L48,50 L53,37 L49,24 Z"></path>
      <path class="crack" d="M52,9 L49,24 L53,37 L48,50 L52,63 L47,77 L51,90"></path>
    </svg>
    <span class="land-name" style="left:4%">Earth-616</span><span class="land-name" style="right:4%">Earth-828</span>
    ${D.battleworld.map((p) => `<button type="button" data-id="${p.id}" aria-pressed="false" style="--left:${p.x};--top:${p.y}">${placePic(p)}<b>${esc(p.name)}</b>${p.postCredits ? " <small>Post-credits scene</small>" : ""}</button>`).join("")}`;
  M.observePortraits($("bw-land"));
  const bwSel = makeSelector($("bw-panel"), $("bw-land"), D.battleworld, "bw", "court");
  bwSel.start();

  /* ---------- not on Battleworld ---------- */

  const onMap = new Set();
  D.battleworld.forEach((p) => (p.who || []).forEach((id) => onMap.add(id)));
  M.chars.filter((c) => /captured in his vault/i.test(c.doomControl || "")).forEach((c) => onMap.add(c.id));

  const groups = [
    { name: "Killed in Doomsday", test: /^killed in doomsday/i },
    { name: "Presumed dead", test: /^presumed dead/i },
    { name: "Fate not shown", test: /^unclear/i },
  ];
  $("mv-lost").innerHTML = groups.map((gr) => {
    const list = M.chars.filter((c) => /^yes/i.test(c.inDoomsday || "") && gr.test.test(c.doomControl || "") && !onMap.has(c.id));
    return `<h3 class="also">${esc(gr.name)} <span class="count">${list.length}</span></h3>${M.tilesHTML(list)}`;
  }).join("");
  M.observePortraits($("mv-lost"));

  // Links pick what to show: ?place=vault#battleworld, ?place=earth-838#mv-panel, ?place=what-if:zombies#mv-part, ?q=Loki#versions.
  let at = ""; // the ? part of the address that the page shows now
  function follow(address, jump) {
    const q = new URLSearchParams(address.search);
    const want = q.get("place") || "";
    if (D.battleworld.some((p) => p.id === want)) bwSel.select(want);
    else if (X.places.has(want.split(":")[0])) treeSel.select(want);
    // What's typed in the search box stays, unless the address has a search in it or had one before.
    if (q.has("q") || new URLSearchParams(at).has("q")) {
      box.value = q.get("q") || "";
      all = false;
      drawPeople();
    }
    at = address.search;
    const spot = address.hash && document.getElementById(address.hash.slice(1));
    if (jump || want || q.has("q")) M.landOn(spot);
  }
  treeSel.start();
  drawPeople();
  follow(location, false);

  // Links from here to here don't need to load the page again. The plain one, in the menu, starts it over.
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="multiverse.html"]');
    if (!a || !(a.search || a.hash) || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    try { history.pushState(null, "", a.href); } catch (err) { return; } // opened straight from disk: a normal link
    e.preventDefault();
    follow(a, true);
  });
  // Browsers also say "popstate" for a link to a part of this page, and then there's nothing to pick.
  window.addEventListener("popstate", () => { if (location.search !== at) follow(location, true); });
})();
