/* MCU Field Guide — the Multiverse & Battleworld map (multiverse.html) */
(function () {
  "use strict";

  const M = window.MCU;
  const D = window.MCU_MULTIVERSE;
  const SVG = "http://www.w3.org/2000/svg";
  const esc = M.esc;

  const homeHref = (universe) => "index.html#" + new URLSearchParams({ universe }).toString();
  const chars = (ids) => (ids || []).map((id) => M.byId.get(id)).filter(Boolean);
  const facesHTML = (list) => `<div class="cast-faces">${list.map((c) => M.faceHTML(c)).join("")}</div>`;
  const titleChips = (ids) => `<div class="mv-titles">${(ids || []).map((id) => {
    const t = M.titleById.get(id);
    return t ? `<a href="title.html?id=${encodeURIComponent(id)}">${esc(t.title)} <small>${esc(M.titleYear(t))}</small></a>` : "";
  }).join("")}</div>`;

  // Small helper for building SVG elements.
  function el(name, attrs, parent) {
    const n = document.createElementNS(SVG, name);
    Object.keys(attrs || {}).forEach((k) => n.setAttribute(k, attrs[k]));
    if (parent) parent.appendChild(n);
    return n;
  }
  function text(parent, x, y, str, cls, anchor) {
    const t = el("text", { x, y, class: cls || "", "text-anchor": anchor || "middle" }, parent);
    t.textContent = str;
    return t;
  }

  // Everyone in Doomsday from a given home-page universe group (used for Earth-616's long list).
  function doomsdayFrom(group) {
    return M.chars.filter((c) => M.universeGroups(c).includes(group) && /^yes/i.test(c.inDoomsday || ""));
  }

  /* ---------- the shared details panel ---------- */

  function placeHTML(p, kind) {
    const fate = kind === "outside" ? D.fates.outside : kind === "bw" ? null : D.fates[p.fate];
    let who = chars(p.who);
    if (p.rule === "vault") who = M.chars.filter((c) => /captured in his vault/i.test(c.doomControl || ""));
    let peopleHead = kind === "bw" ? "Who's here" : "Who's from here";
    if (p.id === "earth-616") {
      who = doomsdayFrom("Earth-616 (main MCU)");
      peopleHead = "In Doomsday from this world";
    }
    const count = p.universe
      ? M.chars.filter((c) => M.universeGroups(c).includes(p.universe)).length : 0;
    return `<div class="mv-p-main">
      <p class="eyebrow mv-fate ${kind === "bw" ? "fate-bw" : "fate-" + esc(kind === "outside" ? "outside" : p.fate)}">
        <span class="mv-dot"></span>${esc(fate ? fate.label : p.postCredits ? "Battleworld · post-credits scene" : "Battleworld")}</p>
      <h3>${esc(p.name)}</h3>
      ${p.sub ? `<p class="mv-sub">${esc(p.sub)}</p>` : ""}
      <p class="mv-note">${M.rich(p.note || "")}</p>
      </div><div class="mv-p-side">
      ${who.length ? `<h4>${peopleHead} <span class="n">${who.length}</span></h4>${facesHTML(who)}` : ""}
      ${p.titles && p.titles.length ? `<h4>Seen in</h4>${titleChips(p.titles)}` : ""}
      ${count ? `<a class="cast-link" href="${homeHref(p.universe)}">All ${count} characters filed under “${esc(p.universe)}” →</a>` : ""}
      </div>`;
  }

  function makeSelector(panel, svg, list, places, kind, firstId) {
    let current = null;
    function select(id, fromList) {
      const p = places.find((x) => x.id === id);
      if (!p) return;
      current = id;
      panel.innerHTML = placeHTML(p, p.kindOverride || kind);
      M.observePortraits(panel, (n) => (M.byId.get(n.dataset.imgId) || {}).character || "");
      M.glossify(panel.querySelector(".mv-note"));
      svg.querySelectorAll("[data-id]").forEach((n) => {
        const on = n.dataset.id === id;
        n.classList.toggle("is-on", on);
        n.setAttribute("aria-pressed", String(on));
      });
      list.querySelectorAll("button[data-id]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === id)));
      // The panel sits below the diagram: if it's out of sight, bring it into view.
      if (fromList !== null) {
        const r = panel.getBoundingClientRect();
        if (r.top > window.innerHeight - 140 || r.bottom < 80) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    function wire(node, id) {
      node.addEventListener("click", () => select(id));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(id); }
      });
    }
    list.innerHTML = places.map((p) => {
      const fate = p.kindOverride === "outside" ? "outside" : kind === "bw" ? (p.postCredits ? "post" : "bw") : p.fate;
      const label = p.kindOverride === "outside" ? D.fates.outside.short
        : kind === "bw" ? (p.postCredits ? "Post-credits" : "Battleworld") : D.fates[p.fate].short;
      return `<li><button type="button" data-id="${esc(p.id)}" aria-pressed="false" class="fate-${esc(fate)}">
        <span class="mv-dot"></span><b>${esc(p.name)}</b><small>${esc(label)}${p.sub ? " · " + esc(p.sub) : ""}</small></button></li>`;
    }).join("");
    list.querySelectorAll("button[data-id]").forEach((b) => b.addEventListener("click", () => select(b.dataset.id, true)));
    select(firstId, null);
    return { wire, select, get current() { return current; } };
  }

  /* ---------- 01 · the multiverse tree ---------- */

  const mvSvg = document.getElementById("mv-svg");
  const places = D.realities.concat(D.outside.map((o) => Object.assign({ kindOverride: "outside" }, o)));
  const treeSel = makeSelector(document.getElementById("mv-panel"), mvSvg, document.getElementById("mv-list"), places, "reality", "earth-616");

  (function drawTree() {
    const g = el("g", {}, mvSvg);
    const trunkTop = { x: 500, y: 520 };

    // Branches first, so nodes sit on top of them.
    const branches = el("g", { class: "mv-branches" }, g);
    D.realities.forEach((r) => {
      el("path", {
        d: `M${trunkTop.x},${trunkTop.y} C${trunkTop.x},${trunkTop.y - 90} ${r.x},${r.y + 130} ${r.x},${r.y}`,
        class: `mv-branch fate-${r.fate}`,
      }, branches);
    });
    // The trunk, from the end of time up to where the branches split.
    el("path", { d: `M500,578 L500,${trunkTop.y}`, class: "mv-trunk" }, g);
    text(g, 512, 553, "World Heart torn out by Doom", "mv-trunk-note", "start");

    // Battleworld: where Earth-616 and Earth-828 end up.
    const fused = D.realities.filter((r) => r.fate === "fused");
    fused.forEach((r) => el("path", { d: `M${r.x},${r.y - 16} L500,104`, class: "mv-fuse" }, g));
    const bw = el("g", { class: "mv-bw", tabindex: "0", role: "link", "aria-label": "Battleworld: jump to the Battleworld diagram" }, g);
    el("circle", { cx: 500, cy: 80, r: 24 }, bw);
    text(bw, 500, 86, "BW", "mv-bw-mark");
    text(bw, 500, 42, "Battleworld", "mv-label");
    const goBw = () => document.getElementById("battleworld").scrollIntoView({ behavior: "smooth" });
    bw.addEventListener("click", goBw);
    bw.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goBw(); } });

    // Reality nodes.
    D.realities.forEach((r) => {
      const n = el("g", {
        class: `mv-node fate-${r.fate}`, "data-id": r.id, tabindex: "0", role: "button",
        "aria-label": `${r.name}, ${D.fates[r.fate].label}`, "aria-pressed": "false",
      }, g);
      el("circle", { cx: r.x, cy: r.y, r: 22, class: "mv-hit" }, n);
      el("circle", { cx: r.x, cy: r.y, r: 12, class: "mv-ring" }, n);
      // Fused worlds are labeled to the side, so the lines up to Battleworld stay clear.
      if (r.fate === "fused") {
        const left = r.x < 500;
        const x = left ? r.x - 22 : r.x + 22;
        text(n, x, r.y + 1, r.name, "mv-label", left ? "end" : "start");
        text(n, x, r.y + 17, D.fates[r.fate].short, "mv-fate-text", left ? "end" : "start");
      } else {
        text(n, r.x, r.y - 34, r.name, "mv-label");
        text(n, r.x, r.y - 20, D.fates[r.fate].short, "mv-fate-text");
      }
      treeSel.wire(n, r.id);
    });

    // Places outside the universes, along the bottom.
    D.outside.forEach((o) => {
      const w = o.id === "end-of-time" ? 200 : 170;
      const n = el("g", {
        class: "mv-node mv-out", "data-id": o.id, tabindex: "0", role: "button",
        "aria-label": `${o.name}, outside the universes`, "aria-pressed": "false",
      }, g);
      el("rect", { x: o.x - w / 2, y: o.y - 22, width: w, height: 44, rx: 10, class: "mv-box" }, n);
      text(n, o.x, o.y - 3, o.name, "mv-label");
      text(n, o.x, o.y + 13, o.sub, "mv-fate-text");
      treeSel.wire(n, o.id);
    });
  })();

  document.getElementById("mv-legend").innerHTML = ["fused", "destroyed", "gone", "unclear", "outside"]
    .map((f) => `<span class="fate-${f}"><span class="mv-dot"></span>${esc(D.fates[f].label)}</span>`).join("");

  /* ---------- 02 · how it ended ---------- */

  const endingEl = document.getElementById("mv-ending");
  endingEl.innerHTML = D.ending.map((s) => `<li><p>${M.rich(s.text)}</p></li>`).join("");
  M.glossify(endingEl);

  /* ---------- 03 · Battleworld ---------- */

  const bwSvg = document.getElementById("bw-svg");
  const bwSel = makeSelector(document.getElementById("bw-panel"), bwSvg, document.getElementById("bw-list"), D.battleworld, "bw", "court");

  const ICONS = {
    castle: "M-12,10 H12 V-6 H8 V-2 H4 V-6 H0 V-2 H-4 V-6 H-8 V-2 H-12 Z",
    vault: "M-10,-10 H10 V10 H-10 Z M0,-7 V7 M-6,-4 L6,4 M6,-4 L-6,4",
    heart: "M0,10 C-15,0 -10,-13 0,-5 C10,-13 15,0 0,10 Z",
    pits: "M-9,-9 L9,9 M9,-9 L-9,9 M-11,-5 L-5,-11 M11,-5 L5,-11",
    crash: "M-14,-12 L-3,-2 M-9,-14 L0,-5 M4,4 m-6,0 a6,6 0 1,0 12,0 a6,6 0 1,0 -12,0",
    hulk: "M0,-11 L11,9 H-11 Z",
  };

  (function drawBattleworld() {
    const g = el("g", {}, bwSvg);
    // Two worlds pressed into one.
    el("ellipse", { cx: 360, cy: 290, rx: 320, ry: 225, class: "bw-land bw-616" }, g);
    el("ellipse", { cx: 640, cy: 290, rx: 320, ry: 225, class: "bw-land bw-828" }, g);
    el("path", { d: "M500,92 L488,150 L510,210 L490,280 L512,350 L492,420 L500,488", class: "bw-seam" }, g);
    text(g, 170, 520, "from Earth-616", "bw-side", "middle");
    text(g, 830, 520, "from Earth-828", "bw-side", "middle");

    D.battleworld.forEach((p) => {
      const n = el("g", {
        class: `mv-node bw-place${p.postCredits ? " is-post" : ""}`, "data-id": p.id, tabindex: "0", role: "button",
        "aria-label": `${p.name}${p.postCredits ? ", post-credits scene" : ""}`, "aria-pressed": "false",
      }, g);
      el("circle", { cx: p.x, cy: p.y, r: 30, class: "bw-pin" }, n);
      el("path", { d: ICONS[p.icon] || ICONS.hulk, transform: `translate(${p.x},${p.y})`, class: "bw-icon" }, n);
      text(n, p.x, p.y + 50, p.name, "mv-label");
      bwSel.wire(n, p.id);
    });
  })();

  /* ---------- 04 · not on Battleworld ---------- */

  const onMap = new Set();
  D.battleworld.forEach((p) => (p.who || []).forEach((id) => onMap.add(id)));
  M.chars.filter((c) => /captured in his vault/i.test(c.doomControl || "")).forEach((c) => onMap.add(c.id));

  const groups = [
    { name: "Killed in Doomsday", cls: "dead", test: /^killed in doomsday/i },
    { name: "Presumed dead", cls: "presumed", test: /^presumed dead/i },
    { name: "Fate not shown", cls: "unknown", test: /^unclear/i },
  ];
  document.getElementById("mv-lost").innerHTML = groups.map((gr) => {
    const list = M.chars.filter((c) => /^yes/i.test(c.inDoomsday || "") && gr.test.test(c.doomControl || "") && !onMap.has(c.id));
    return `<div class="mv-lost-group ${gr.cls}">
      <h3>${esc(gr.name)} <span class="n">${list.length}</span></h3>
      ${facesHTML(list)}
    </div>`;
  }).join("");

  M.observePortraits(document.getElementById("mv-lost"), (n) => (M.byId.get(n.dataset.imgId) || {}).character || "");

  // On narrow screens the diagrams scroll sideways: start them centered.
  document.querySelectorAll(".mv-figure").forEach((f) => {
    if (f.scrollWidth > f.clientWidth) f.scrollLeft = (f.scrollWidth - f.clientWidth) / 2;
  });

  // A link like multiverse.html?place=vault#battleworld opens that place.
  const want = new URLSearchParams(location.search).get("place");
  if (want) {
    if (D.battleworld.some((p) => p.id === want)) bwSel.select(want, null);
    else if (places.some((p) => p.id === want)) treeSel.select(want, null);
  }
})();
