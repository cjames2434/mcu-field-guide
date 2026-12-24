/* MCU Field Guide — who died and when: deaths and returns, by the year the film or show came out.
   The events themselves are built in assets/events.js. Open deaths.html?who=<id>
   to focus on one character. */
(function () {
  "use strict";

  const M = window.MCU;
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);
  const { KINDS, KIND, SNAP, EVENTS, DUSTED } = M.TL;
  const url = (c) => `character.html?id=${encodeURIComponent(c.id)}`;

  /* ---------- focus on one character (deaths.html?who=<id>) ---------- */

  const who = M.byId.get(new URLSearchParams(location.search).get("who") || "") || null;
  const whoDusted = who ? M.TL.wasDusted(who) : false;

  function renderFocus() {
    if (!who) return;
    const n = M.TL.eventsFor(who.id).length + (whoDusted ? SNAP.length : 0);
    const name = M.shortName(who);
    document.title = `${name}: deaths and returns · MCU Field Guide`;
    $("focus").hidden = false;
    $("focus").innerHTML = `${M.portraitHTML(who)}<div>
        <b>Only ${esc(name)}</b>
        <p>${n ? `${n === 1 ? "One entry" : `${n} entries`} in the list below. The chart still has everyone, with theirs picked out.` : "This page is about deaths and returns, and has none for them."} <a href="${url(who)}">Back to their page</a>, or <a href="deaths.html">show everyone</a>.</p>
      </div>`;
    M.loadPortrait($("focus").querySelector(".pic"));
  }

  /* ---------- the key, which is also the filter ---------- */

  // How each kind of event looks: a picture of someone it happened to, treated the same way as everywhere else on the page.
  const SAMPLE = { death: "natasha-romanoff-black-widow", presumed: "namor", faked: "loki-original", return: "bucky-barnes-winter-soldier", snap: "wanda-maximoff-scarlet-witch" };
  const LOOK = { death: "is-dead", presumed: "is-dead is-maybe", faked: "is-half", return: "", snap: "is-dead" };
  const picHTML = (c, kind) => M.portraitHTML(c, LOOK[kind] ? { look: LOOK[kind] } : { plain: true });

  const on = new Set(KINDS.map((k) => k.key).concat("snap"));
  $("filters").innerHTML = KINDS.map((k) => [k.key, k.label, EVENTS.filter((e) => e.kind === k.key).length]).concat([["snap", "The Snap", DUSTED.length]])
    .map(([key, label, n]) => `<button type="button" data-kind="${key}" aria-pressed="true">${picHTML(M.byId.get(SAMPLE[key]), key)}<b>${esc(label)} <span>${n}</span></b></button>`).join("");
  M.observePortraits($("filters"));

  $("filters").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-kind]");
    if (!b) return;
    const k = b.dataset.kind;
    if (on.has(k)) on.delete(k); else on.add(k);
    b.setAttribute("aria-pressed", String(on.has(k)));
    render();
  });

  // The chart always shows everyone; the year list narrows to the focused character.
  const visible = () => EVENTS.filter((e) => on.has(e.kind));
  const listed = () => visible().filter((e) => !who || e.c === who);
  const listedSnaps = () => (on.has("snap") && (!who || whoDusted) ? SNAP : []);

  /* ---------- the chart: one face for each event ---------- */

  const allYears = EVENTS.map((e) => e.year);
  const firstYear = Math.min(...allYears);
  const lastYear = Math.max(...allYears);
  const KIND_ORDER = KINDS.map((k) => k.key);
  const byKind = (a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || M.nameParts(a.c).name.localeCompare(M.nameParts(b.c).name);

  // Every entry's own address. Somebody can die twice in a year, like Kang in 2023.
  const ids = new Map();
  EVENTS.forEach((e) => {
    let id = `e-${e.year}-${e.kind}-${e.c.id}`;
    while ([...ids.values()].includes(id)) id += "-2";
    ids.set(e, id);
  });

  function counts(events) {
    const map = new Map();
    events.forEach((e) => {
      if (!map.has(e.year)) map.set(e.year, { death: 0, presumed: 0, faked: 0, return: 0 });
      map.get(e.year)[e.kind]++;
    });
    return map;
  }
  const summary = (n) => KINDS.filter((k) => n[k.key]).map((k) => `${n[k.key]} ${n[k.key] === 1 ? k.single : k.many}`).join(", ");

  function renderChart() {
    const events = visible().sort(byKind);
    const perYear = counts(events);
    // With one person picked, everyone else's entries are on the full page.
    const to = (id, here) => (here ? "" : "deaths.html") + "#" + id;
    const own = who ? new Set(listed().map((e) => e.year).concat(listedSnaps().map((s) => s.year))) : null;
    const faces = (list) => list.map((e) => `<a href="${to(ids.get(e), !who || e.c === who)}" tabindex="-1"${e.c === who ? ' class="me"' : ""} data-tip="${esc(M.shortName(e.c))}|${esc(KIND[e.kind].one + (e.src ? ", " + e.src : ""))}">${picHTML(e.c, e.kind)}</a>`).join("");
    let html = "";
    for (let y = firstYear; y <= lastYear; y++) {
      const list = events.filter((e) => e.year === y);
      html += `<div class="toll-year${list.length ? "" : " none"}">
        <div class="up" aria-hidden="true">${faces(list.filter((e) => KIND[e.kind].up))}</div>
        ${list.length ? `<a class="toll-label" href="${to(`y${y}`, !who || own.has(y))}" aria-label="${y}: ${esc(summary(perYear.get(y)))}" data-tip="${y}|${esc(summary(perYear.get(y)))}">${y}</a>` : `<span class="toll-label"></span>`}
        <div class="down" aria-hidden="true">${faces(list.filter((e) => !KIND[e.kind].up))}</div>
      </div>`;
    }
    $("chart").innerHTML = html;
    $("chart").classList.toggle("has-focus", !!who);
    M.observePortraits($("chart"));
    $("tip").hidden = true;

    const kinds = KINDS.filter((k) => on.has(k.key));
    $("chart-table").innerHTML = `<table>
        <thead><tr><th scope="col">Year</th>${kinds.map((k) => `<th scope="col">${esc(k.label)}</th>`).join("")}</tr></thead>
        <tbody>${[...perYear.keys()].sort((a, b) => a - b).map((y) => `<tr><th scope="row"><a href="${to(`y${y}`, !who || own.has(y))}">${y}</a></th>${kinds.map((k) => `<td>${perYear.get(y)[k.key] || ""}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>`;
  }

  // How tall the chart is, in rows of two faces, whatever's turned off. The busiest year stands beside the title,
  // so the whole chart moves up by as much as that year is taller than the next.
  (function () {
    const rows = [], down = [];
    let gaps = 0;
    for (let y = firstYear; y <= lastYear; y++) {
      const list = EVENTS.filter((e) => e.year === y);
      if (!list.length) { gaps++; continue; }
      const up = list.filter((e) => KIND[e.kind].up).length;
      rows.push(Math.ceil(up / 2));
      down.push(Math.ceil((list.length - up) / 2));
    }
    rows.sort((a, b) => b - a);
    const style = $("chart").style;
    style.setProperty("--years", rows.length);
    style.setProperty("--gaps", gaps);
    style.setProperty("--rows", rows[0]);
    style.setProperty("--lift", rows[0] - rows[1]);
    style.setProperty("--down", Math.max(...down));
  })();

  // Point at a face or a year, and it says who or how many.
  function showTip(ev) {
    const a = ev.target.closest("[data-tip]");
    const tip = $("tip");
    tip.hidden = !a || (ev.type === "pointerover" && ev.pointerType !== "mouse");
    if (tip.hidden) return;
    const [head, text] = a.dataset.tip.split("|");
    tip.innerHTML = `<b>${esc(head)}</b> ${esc(text)}`;
    const box = $("box").getBoundingClientRect();
    const at = a.getBoundingClientRect();
    const left = at.left - box.left + at.width / 2 - tip.offsetWidth / 2;
    tip.style.left = Math.max(0, Math.min(box.width - tip.offsetWidth, left)) + "px";
    tip.style.top = (a.closest(".up") ? at.top - box.top - tip.offsetHeight - 7 : at.bottom - box.top + 7) + "px";
  }
  $("chart").addEventListener("pointerover", showTip);
  $("chart").addEventListener("focusin", showTip);
  ["pointerleave", "focusout"].forEach((t) => $("chart").addEventListener(t, () => { $("tip").hidden = true; }));

  /* ---------- the year list ---------- */

  function eventHTML(e) {
    const { name, alias } = M.nameParts(e.c);
    // Don't repeat "(Tobey Maguire)" in both the name and the alias.
    const extra = M.shortName(e.c).slice(name.length).trim();
    const also = extra && alias.endsWith(extra) ? alias.slice(0, -extra.length).trim() : alias;
    return `<li id="${ids.get(e)}">${picHTML(e.c, e.kind)}<div>
      <h4><a href="${url(e.c)}">${esc(M.shortName(e.c))}</a></h4>
      ${also ? `<p class="soft">${esc(also)}</p>` : ""}
      <p><strong>${esc(KIND[e.kind].one)}.</strong> ${e.text ? M.rich(e.text) : ""}</p>
    </div></li>`;
  }

  const snapHTML = (s) => `<div class="toll-snap"><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p>${M.tilesHTML(DUSTED)}</div>`;

  function renderYears() {
    const events = listed();
    const snaps = listedSnaps();
    const perYear = counts(events);
    const ys = [...new Set(events.map((e) => e.year).concat(snaps.map((s) => s.year)))].sort((a, b) => a - b);

    if (!ys.length) {
      $("years").innerHTML = `<div class="empty"><b>Nothing to show</b>${!who ? "Turn on at least one kind above." : EVENTS.some((e) => e.c === who) || whoDusted ? `None of ${esc(M.shortName(who))}'s entries are of the kinds turned on above.` : `There are no deaths or returns here for ${esc(M.shortName(who))}.`}</div>`;
      return;
    }

    $("years").innerHTML = ys.map((y) => {
      const groups = new Map();
      events.filter((e) => e.year === y).forEach((e) => {
        const key = e.src || "Other";
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(e);
      });
      const snap = snaps.find((s) => s.year === y);
      if (snap && !groups.has(snap.src)) groups.set(snap.src, []);
      const weight = ([src, evs]) => evs.length + (snap && src === snap.src ? 5 : 0);
      const ordered = [...groups.entries()].sort((a, b) => weight(b) - weight(a) || a[0].localeCompare(b[0]));
      return `<section class="toll-entry" id="y${y}">
        <div class="toll-when"><h2>${y}</h2><p>${esc(perYear.has(y) ? summary(perYear.get(y)) : "The Snap")}</p></div>
        <div>${ordered.map(([src, evs]) => {
          const t = src === "Other" ? null : M.findTitle(src.replace(/\s*\(.*$/, ""));
          return `<div class="toll-film"><h3>${t ? `<a href="title.html?id=${encodeURIComponent(t.id)}">${esc(src)}</a>` : esc(src)}</h3>
            ${snap && src === snap.src ? snapHTML(snap) : ""}
            ${evs.length ? `<ul class="people">${evs.sort(byKind).map(eventHTML).join("")}</ul>` : ""}</div>`;
        }).join("")}</div>
      </section>`;
    }).join("");
    M.observePortraits($("years"));
  }

  function render() {
    renderChart();
    renderYears();
  }

  /* ---------- go ---------- */

  $("span").textContent = `${firstYear} to ${lastYear}`;
  $("dusted").textContent = DUSTED.length;
  renderFocus();
  render();
  M.landOn(M.fromHash());

  $("footer").textContent =
    `A fan-made study guide. Not affiliated with Marvel or Disney. Data as of ${M.formatDate(M.data.asOf)}.`;
})();
