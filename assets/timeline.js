/* MCU Field Guide — Timeline page: deaths and returns by year.
   The events themselves are built in assets/events.js. Open timeline.html?who=<id>
   to focus on one character. */
(function () {
  "use strict";

  const M = window.MCU;
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);
  const { KINDS, KIND, SNAP, EVENTS, DUSTED } = M.TL;

  /* ---------- focus on one character (timeline.html?who=<id>) ---------- */

  const who = M.byId.get(new URLSearchParams(location.search).get("who") || "") || null;
  const whoDusted = who ? M.TL.wasDusted(who) : false;

  /* ---------- filters (they also act as the chart legend) ---------- */

  const on = new Set(KINDS.map((k) => k.key).concat("snap"));

  function renderFilters() {
    const pills = KINDS.map((k) => `
      <button type="button" class="kind-pill" data-kind="${k.key}" aria-pressed="${on.has(k.key)}">
        <span class="swatch" style="background:${k.color}"></span>${esc(k.label)}
        <span class="pill-n">${EVENTS.filter((e) => e.kind === k.key).length}</span>
      </button>`).join("");
    const snap = `
      <button type="button" class="kind-pill snap-pill" data-kind="snap" aria-pressed="${on.has("snap")}">
        <span class="swatch snap-swatch"></span>The Snap
        <span class="pill-n">${DUSTED.length}</span>
      </button>`;
    $("filters").innerHTML = pills + snap;
  }

  $("filters").addEventListener("click", (ev) => {
    const b = ev.target.closest(".kind-pill");
    if (!b) return;
    const k = b.dataset.kind;
    if (on.has(k)) on.delete(k); else on.add(k);
    b.setAttribute("aria-pressed", on.has(k));
    render();
  });

  // The chart always shows everyone; the year list narrows to the focused character.
  const visible = () => EVENTS.filter((e) => on.has(e.kind));
  const listed = () => visible().filter((e) => !who || e.c === who);
  const listedSnaps = () => (on.has("snap") && (!who || whoDusted) ? SNAP : []);

  // Years the focused character has something in (with the current filters).
  function focusYears() {
    return new Set(listed().map((e) => e.year).concat(listedSnaps().map((s) => s.year)));
  }

  /* ---------- counting ---------- */

  function countsByYear(events) {
    const map = new Map();
    events.forEach((e) => {
      if (!map.has(e.year)) map.set(e.year, { death: 0, presumed: 0, faked: 0, return: 0 });
      map.get(e.year)[e.kind]++;
    });
    return map;
  }

  function summary(counts) {
    return KINDS.filter((k) => counts[k.key]).map((k) => {
      const n = counts[k.key];
      return `${n} ${n === 1 ? k.single : k.many}`;
    }).join(" · ");
  }

  /* ---------- chart ---------- */

  const svgNS = "http://www.w3.org/2000/svg";
  let years = [];
  const allYears = EVENTS.map((e) => e.year);
  const firstYear = Math.min(...allYears);
  const lastYear = Math.max(...allYears);
  for (let y = firstYear; y <= lastYear; y++) years.push(y);

  function el(name, attrs, parent) {
    const n = document.createElementNS(svgNS, name);
    Object.keys(attrs || {}).forEach((k) => n.setAttribute(k, attrs[k]));
    if (parent) parent.appendChild(n);
    return n;
  }

  // A bar segment: square at the baseline end, 4px rounded at the data end when it's the outermost.
  function segPath(x, y0, y1, w, roundEnd) {
    // y0 = end nearest the baseline, y1 = far end. Works upward (y1 < y0) and downward (y1 > y0).
    const r = Math.min(4, w / 2, Math.abs(y1 - y0));
    const dir = y1 < y0 ? -1 : 1;
    if (!roundEnd || r <= 0) return `M${x},${y0} V${y1} H${x + w} V${y0} Z`;
    return `M${x},${y0} V${y1 - dir * r} Q${x},${y1} ${x + r},${y1} H${x + w - r} Q${x + w},${y1} ${x + w},${y1 - dir * r} V${y0} Z`;
  }

  // The smallest clean step whose gridlines sit at least 16px apart.
  function niceStep(unit) {
    return [1, 2, 5, 10, 20, 50].find((s) => s * unit >= 16) || 100;
  }

  function renderChart() {
    const box = $("chart");
    const counts = countsByYear(visible());
    const fy = who ? focusYears() : null;
    const segClass = (y) => (fy && !fy.has(y) ? "seg dim" : "seg");
    const upKinds = KINDS.filter((k) => k.up && on.has(k.key));
    const downOn = on.has("return");

    const upTotal = (y) => upKinds.reduce((s, k) => s + ((counts.get(y) || {})[k.key] || 0), 0);
    const downTotal = (y) => (downOn ? ((counts.get(y) || {}).return || 0) : 0);
    const maxUp = Math.max(1, ...years.map(upTotal));
    const maxDown = Math.max(0, ...years.map(downTotal));

    const W = Math.max(320, box.clientWidth);
    const padL = 30, padR = 8, padT = 22;
    const unit = Math.max(5, Math.min(9, 170 / maxUp)); // px per event, same scale up and down
    const upH = maxUp * unit;
    const downH = maxDown ? Math.max(maxDown * unit, 20) : 0;
    const axisH = 24;
    const base = padT + upH;
    const H = base + downH + (downH ? 6 : 0) + axisH;
    const plotW = W - padL - padR;
    const band = plotW / years.length;
    const barW = Math.max(4, Math.min(24, band * 0.62));

    box.innerHTML = "";
    const svg = el("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img",
      "aria-label": "Deaths and returns per year. The year list below has every number." }, box);

    // Gridlines (hairline, solid) and tick labels in secondary text.
    const step = niceStep(unit);
    for (let v = step; v <= maxUp; v += step) {
      const y = base - v * unit;
      el("line", { x1: padL, x2: W - padR, y1: y, y2: y, class: "grid" }, svg);
      el("text", { x: padL - 6, y: y + 4, class: "tick", "text-anchor": "end" }, svg).textContent = v;
    }
    if (maxDown) {
      for (let v = step; v <= maxDown; v += step) {
        const y = base + v * unit;
        el("line", { x1: padL, x2: W - padR, y1: y, y2: y, class: "grid" }, svg);
        el("text", { x: padL - 6, y: y + 4, class: "tick", "text-anchor": "end" }, svg).textContent = v;
      }
    }
    el("line", { x1: padL, x2: W - padR, y1: base, y2: base, class: "baseline" }, svg);

    // Which year labels fit.
    const every = band >= 40 ? 1 : band >= 20 ? 2 : 5;

    let maxYear = years[0];
    years.forEach((y) => { if (upTotal(y) > upTotal(maxYear)) maxYear = y; });

    years.forEach((y, i) => {
      const cx = padL + band * i + band / 2;
      const x = cx - barW / 2;
      const yc = counts.get(y) || {};

      // Stacked up: deaths nearest the baseline, then presumed, then faked. 2px surface gaps.
      let y0 = base;
      const ups = upKinds.filter((k) => yc[k.key]);
      ups.forEach((k, j) => {
        const h = yc[k.key] * unit;
        const top = y0 - h;
        const gap = j < ups.length - 1 ? 2 : 0;
        el("path", { d: segPath(x, y0, top + gap, barW, j === ups.length - 1), fill: k.color, class: segClass(y) }, svg);
        y0 = top;
      });

      if (downOn && yc.return) {
        el("path", { d: segPath(x, base + 2, base + 2 + yc.return * unit, barW, true), fill: KIND.return.color, class: segClass(y) }, svg);
      }

      // Direct label: only the busiest year's total.
      if (y === maxYear && upTotal(y)) {
        el("text", { x: cx, y: base - upTotal(y) * unit - 6, class: "peak", "text-anchor": "middle" }, svg).textContent = upTotal(y);
      }

      if ((y - years[0]) % every === 0 || y === lastYear) {
        el("text", { x: cx, y: H - 6, class: fy && fy.has(y) ? "tick on" : "tick", "text-anchor": "middle" }, svg)
          .textContent = every === 1 ? y : "'" + String(y).slice(2);
      }

      // Hit target: the whole column, bigger than the bar. Links to the year in the list.
      const total = upTotal(y) + downTotal(y);
      const a = el("a", { href: total ? `#y${y}` : "#", class: "col", tabindex: total ? 0 : -1,
        "aria-label": `${y}: ${summary(yc) || "nothing in the guide"}` }, svg);
      el("rect", { x: padL + band * i, y: 0, width: band, height: H - axisH + 4, fill: "transparent" }, a);
      a.addEventListener("pointerenter", () => showTip(y, yc, cx));
      a.addEventListener("focus", () => showTip(y, yc, cx));
      a.addEventListener("pointerleave", hideTip);
      a.addEventListener("blur", hideTip);
      a.addEventListener("click", (e) => { if (!total) e.preventDefault(); });
    });

    // Small labels for the two halves, at the left where the early years are quiet.
    el("text", { x: padL + 4, y: 12, class: "half" }, svg).textContent = "↑ deaths";
    if (maxDown) el("text", { x: padL + 4, y: base + 14, class: "half" }, svg).textContent = "↓ returns";

    renderTable(counts);
  }

  // Tooltip: values lead, kind names follow. Built with textContent.
  const tip = document.createElement("div");
  tip.className = "chart-tip";
  tip.hidden = true;

  function showTip(y, yc, cx) {
    tip.innerHTML = "";
    const h = document.createElement("div");
    h.className = "tip-year";
    h.textContent = y;
    tip.appendChild(h);
    const rows = KINDS.filter((k) => on.has(k.key));
    let any = false;
    rows.forEach((k) => {
      const n = yc[k.key] || 0;
      if (!n) return;
      any = true;
      const r = document.createElement("div");
      r.className = "tip-row";
      const key = document.createElement("span");
      key.className = "tip-key";
      key.style.background = k.color;
      const b = document.createElement("b");
      b.textContent = n;
      const s = document.createElement("span");
      s.textContent = n === 1 ? k.single : k.many;
      r.append(key, b, s);
      tip.appendChild(r);
    });
    if (!any) {
      const r = document.createElement("div");
      r.className = "tip-none";
      r.textContent = "Nothing in the guide";
      tip.appendChild(r);
    }
    tip.hidden = false;
    const box = $("chart");
    const w = tip.offsetWidth;
    tip.style.left = Math.max(4, Math.min(box.clientWidth - w - 4, cx - w / 2)) + "px";
  }

  function hideTip() { tip.hidden = true; }

  function renderTable(counts) {
    const kinds = KINDS.filter((k) => on.has(k.key));
    const rows = years.filter((y) => counts.has(y));
    $("chart-table").innerHTML = `
      <table>
        <thead><tr><th scope="col">Year</th>${kinds.map((k) => `<th scope="col">${esc(k.label)}</th>`).join("")}</tr></thead>
        <tbody>${rows.map((y) => `<tr><th scope="row"><a href="#y${y}">${y}</a></th>${kinds.map((k) => `<td>${counts.get(y)[k.key] || ""}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>`;
  }

  /* ---------- the year list ---------- */

  function faceHTML(c) {
    return `<a class="face${c === who ? " me" : ""}" href="character.html?id=${encodeURIComponent(c.id)}">${M.portraitHTML(c, { hint: false })}<span>${esc(M.shortName(c))}</span></a>`;
  }

  function eventHTML(e) {
    const k = KIND[e.kind];
    const np = M.nameParts(e.c);
    // Don't repeat "(Tobey Maguire)" in both the name and the alias.
    const extra = M.shortName(e.c).slice(np.name.length).trim();
    const alias = extra && np.alias.endsWith(extra) ? np.alias.slice(0, -extra.length).trim() : np.alias;
    return `<li class="ev" style="--k:${k.color}">
      <a class="ev-pic" href="character.html?id=${encodeURIComponent(e.c.id)}" tabindex="-1" aria-hidden="true">${M.portraitHTML(e.c, { hint: false })}</a>
      <div class="ev-body">
        <div class="ev-head">
          <a class="ev-name" href="character.html?id=${encodeURIComponent(e.c.id)}">${esc(M.shortName(e.c))}</a>
          ${alias ? `<span class="ev-alias">${esc(alias)}</span>` : ""}
          <span class="ev-kind"><span class="ev-dot"></span>${esc(k.one)}</span>
        </div>
        ${e.text ? `<p>${M.rich(e.text)}</p>` : ""}
      </div>
    </li>`;
  }

  function snapHTML(s) {
    return `<li class="ev snap-ev">
      <div class="snap-body">
        <b>${esc(s.title)}</b>
        <p>${esc(s.text)}</p>
        <div class="snap-faces">${DUSTED.map(faceHTML).join("")}</div>
      </div>
    </li>`;
  }

  const KIND_ORDER = KINDS.map((k) => k.key);

  function renderYears() {
    const events = listed();
    const snaps = listedSnaps();
    const counts = countsByYear(events);
    const ys = [...new Set(events.map((e) => e.year).concat(snaps.map((s) => s.year)))].sort((a, b) => a - b);

    if (!ys.length) {
      $("years").innerHTML = who
        ? `<div class="empty"><b>Nothing to show</b>None of ${esc(M.shortName(who))}'s events match the kinds turned on above.</div>`
        : `<div class="empty"><b>Nothing to show</b>Turn on at least one kind of event above.</div>`;
      return;
    }

    $("years").innerHTML = ys.map((y) => {
      const list = events.filter((e) => e.year === y);
      const groups = new Map();
      list.forEach((e) => {
        const key = e.src || "Other";
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(e);
      });
      const snap = snaps.find((s) => s.year === y);
      if (snap && !groups.has(snap.src)) groups.set(snap.src, []);
      const ordered = [...groups.entries()].sort((a, b) => {
        const sa = snap && a[0] === snap.src ? 1 : 0;
        const sb = snap && b[0] === snap.src ? 1 : 0;
        return (b[1].length + sb * 5) - (a[1].length + sa * 5) || a[0].localeCompare(b[0]);
      });
      const yc = counts.get(y) || {};
      return `<section class="year" id="y${y}">
        <div class="year-label">
          <b>${y}</b>
          <span>${esc(summary(yc) || "The Snap")}</span>
        </div>
        <div class="year-body">
          ${ordered.map(([src, evs]) => {
            evs.sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || M.nameParts(a.c).name.localeCompare(M.nameParts(b.c).name));
            return `<div class="src-group">
              <h3 class="src">${src === "Other" ? "Other" : `<em>${esc(src)}</em>`}</h3>
              <ul class="events">
                ${snap && src === snap.src ? snapHTML(snap) : ""}
                ${evs.map(eventHTML).join("")}
              </ul>
            </div>`;
          }).join("")}
        </div>
      </section>`;
    }).join("");

    M.observePortraits($("years"), (p) => {
      const c = M.byId.get(p.dataset.imgId);
      return c ? M.nameParts(c).name : "";
    });
  }

  function renderHeadline() {
    const n = (k) => EVENTS.filter((e) => e.kind === k).length;
    $("headline").innerHTML = `
      <div class="stat static" style="--stat-color:var(--dead)"><b>${n("death")}</b><span>deaths</span></div>
      <div class="stat static" style="--stat-color:var(--presumed)"><b>${n("presumed")}</b><span>presumed dead</span></div>
      <div class="stat static" style="--stat-color:var(--alive)"><b>${n("return")}</b><span>returns</span></div>
      <div class="stat static" style="--stat-color:var(--steel)"><b>${n("faked")}</b><span>faked or survived</span></div>
      <div class="stat static" style="--stat-color:var(--battleworld)"><b>${DUSTED.length}</b><span>turned to dust in the Snap</span></div>`;
    $("span").textContent = `${firstYear}–${lastYear}`;
  }

  function render() {
    renderChart();
    renderYears();
  }

  function renderFocus() {
    const box = $("focus");
    if (!who) { box.hidden = true; return; }
    const n = M.TL.eventsFor(who.id).length + (whoDusted ? SNAP.length : 0);
    const name = M.shortName(who);
    document.title = `${name} on the timeline · MCU Field Guide`;
    box.hidden = false;
    box.innerHTML = `
      <a class="focus-pic" href="character.html?id=${encodeURIComponent(who.id)}" tabindex="-1" aria-hidden="true">${M.portraitHTML(who, { hint: false })}</a>
      <div class="focus-text">
        <b>Showing ${esc(name)} only</b>
        <span>${n} ${n === 1 ? "entry" : "entries"} in the list below. Their years are highlighted in the chart, which still counts everyone.</span>
      </div>
      <div class="focus-actions">
        <a href="character.html?id=${encodeURIComponent(who.id)}">Back to ${esc(M.nameParts(who).name)}</a>
        <a class="focus-all" href="timeline.html">Show everyone</a>
      </div>`;
    M.loadPortrait(box.querySelector(".portrait"), M.nameParts(who).name);
  }

  /* ---------- go ---------- */

  renderHeadline();
  renderFocus();
  renderFilters();
  $("chart-wrap").appendChild(tip);
  render();

  let rt = 0;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(renderChart, 120);
  });

  $("footer").textContent =
    `A fan-made study guide. Not affiliated with Marvel or Disney. Data as of ${M.formatDate(M.data.asOf)}.`;

  // Expose for checking in the browser console.
  window.MCU_TIMELINE = EVENTS;
})();
