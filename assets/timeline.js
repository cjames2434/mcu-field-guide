/* MCU Field Guide — the whole story, in the order it happens (timeline.html). The story itself is data/timeline.js.
   Open timeline.html?who=<id> to follow one person through it. */
(function () {
  "use strict";

  // Deaths and returns by release year were here once. Links to them still work.
  if (/^#e-\d{4}-/.test(location.hash)) {
    location.replace("deaths.html" + location.search + location.hash);
    return;
  }

  const M = window.MCU;
  const S = M.STORY;
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);
  const FACES = window.MCU_FACES || {};
  const personUrl = (id) => `character.html?id=${encodeURIComponent(id)}`;
  const titleUrl = (t) => `title.html?id=${encodeURIComponent(t.id)}`;
  const titleLink = (t) => `<a href="${titleUrl(t)}">${esc(t.title)}</a>`;

  const params = new URLSearchParams(location.search);
  const state = { titles: false, who: M.byId.has(params.get("who")) ? params.get("who") : "" };

  /* ---------- the cover: a face for each part of the story ---------- */

  $("tl-jump").innerHTML = S.eras.map((era) => {
    const label = [era.name, era.years].filter(Boolean).join(", ");
    return `<a href="#${era.id}" aria-label="${esc(label)}" title="${esc(label)}">${M.portraitHTML(M.byId.get(era.face), { plain: true })}<b>${esc(era.tab)}</b></a>`;
  }).join("");
  $("tl-jump").querySelectorAll(".pic").forEach((el) => M.loadPortrait(el));

  /* ---------- one event ---------- */

  // Up to three of the people in it. shown: whoever already has a picture beside the same film or show.
  // The names are links in the text as well, so these are only for the eye and the mouse.
  function facesHTML(e, shown) {
    const ids = S.people(e).filter((id) => FACES[id] && id !== state.who && !shown.has(id)).slice(0, 3);
    if (!ids.length) return "";
    ids.forEach((id) => shown.add(id));
    return `<div class="tl-faces n-${ids.length}" aria-hidden="true">${M.panelsHTML(ids.map((id) => M.byId.get(id)), { plain: true }).replace(/<a /g, '<a tabindex="-1" ')}</div>`;
  }

  // Where time splits: a line that leaves the main one, and what's on it.
  const branchHTML = (e) => `<p class="tl-branch${e.cut ? " is-cut" : ""}"><svg viewBox="0 0 90 46" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><path d="M3 0c0 26 14 40 40 40h47"/></svg>${e.to ? `<a href="#${esc(e.to)}">${esc(e.branch)}</a>` : `<span>${esc(e.branch)}</span>`}${e.cut ? `<i class="cross"></i>` : ""}</p>`;

  function fromHTML(ids) {
    const links = ids.map((id) => titleLink(M.titleById.get(id)));
    return `<p class="tl-from">Shown in ${links.length < 2 ? links.join("") : `${links.slice(0, -1).join(", ")} and ${links[links.length - 1]}`}</p>`;
  }

  // h: the heading's level. from: the films and shows it's seen in, for one that stands on its own.
  function eventHTML(e, h, shown, from) {
    return `<${h}>${esc(e.h)}</${h}>
      ${facesHTML(e, shown)}
      <div class="tl-say">${e.when ? `<p class="when">${esc(e.when)}</p>` : ""}<p>${M.rich(e.text)}</p>${from ? fromHTML(from) : ""}${e.branch ? branchHTML(e) : ""}</div>`;
  }

  /* ---------- the other Earths, whose lines run beside the main one in Doomsday ---------- */

  const EARTHS = [["earth-828", "Earth-828"], ["earth-10005", "Earth-10005"]]; // from the inside out

  // What each event has beside it: at says if an Earth's line starts, goes on, ends or runs into the main one, and
  // one is there once everything is Battleworld.
  function linesOf(list) {
    const on = new Set();
    let one = "";
    return new Map(list.map((e) => {
      const at = {};
      on.forEach((w) => { at[w] = "on"; });
      (e.joins || []).forEach((w) => { on.add(w); at[w] = "start"; });
      if (e.ends) { on.delete(e.ends); at[e.ends] = "end"; }
      if (e.merges) { on.delete(e.merges); at[e.merges] = "merge"; one = "start"; }
      const row = { at, one };
      if (one) one = "on";
      return [e, row];
    }));
  }
  const linesHTML = (row) => EARTHS.map(([w], i) => {
    const how = row.at[w];
    if (!how) return "";
    if (how === "merge") return `<svg class="tl-merge w-${w}" viewBox="0 0 24 44" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M21 0c0 24-18 18-18 44"/></svg>`;
    return `<i class="tl-line w-${w} is-${how}" style="--n:${i + 1}"></i>${how === "end" ? `<i class="cross w-${w}" style="--n:${i + 1}"></i>` : ""}`;
  }).join("") + (row.one ? `<i class="tl-line w-battleworld is-${row.one}" style="--n:0"></i>` : "");
  const earthKey = `<ul class="tl-key no-gloss"><li><i class="tl-dash"></i>Earth-616</li>${EARTHS.map(([w, name]) => `<li><i class="tl-dash w-${w}"></i>${name}</li>`).join("")}</ul>`;

  /* ---------- a film or show, and a year ---------- */

  // their: what one person goes through, if we're following somebody.
  function blockHTML(b, their) {
    const list = state.titles ? [] : b.item.events.filter((e) => !their || their.own.has(e));
    const lines = !their && list.some((e) => e.joins) ? linesOf(list) : null;
    const shown = new Set();
    let say = "";
    if (!list.length && their) {
      // Nothing here names them, so this is what their own page says about it. Once, for a series with seasons.
      const does = (their.titles.get(b.t.id) || {}).does;
      if (does && !their.told.has(b.t.id)) say = M.rich(does);
      their.told.add(b.t.id);
    } else if (!list.length && S.parts(b.t.id)[0] === b) say = esc(b.t.logline);
    return `<article class="tl-film" id="${b.at}">
      <h3><a href="${titleUrl(b.t)}">${esc(b.t.title)}</a>${b.part ? ` <span class="year">${esc(b.part)}</span>` : ""}</h3>
      <p class="tl-facts">${b.when ? `<strong>${esc(b.when)}.</strong> ` : ""}<span class="soft">${esc(S.facts(b.t, b.item))}</span></p>
      ${list.length ? `<ol${lines ? ' class="has-lines"' : ""}>${list.map((e) => `<li class="tl-event" id="${e.id}">${lines ? linesHTML(lines.get(e)) : ""}${eventHTML(e, "h4", shown)}${lines && e.joins ? earthKey : ""}</li>`).join("")}</ol>` : ""}
      ${say ? `<p class="tl-short">${say}</p>` : ""}
    </article>`;
  }

  function stopHTML(stop, their) {
    const items = stop.items.filter((item) => {
      if (item.t) return !their || their.isIn(S.blockOf(item));
      return !state.titles && (!their || their.own.has(item));
    });
    if (!items.length) return "";
    const id = S.stopId(stop);
    return `<li class="tl-stop"${id ? ` id="${id}"` : ""} data-place="${esc(stop.label)}">
      <p class="tl-year${stop.label.length > 4 ? " long" : ""}">${esc(stop.label)}</p>
      <div class="tl-items">
        ${stop.note && !their ? `<p class="tl-note">${esc(stop.note)}</p>` : ""}
        ${items.map((item) => (item.t ? blockHTML(S.blockOf(item), their)
          : `<article class="tl-event tl-moment" id="${item.id}">${eventHTML(item, "h3", new Set(), item.from)}</article>`)).join("")}
      </div>
    </li>`;
  }

  function eraHTML(era, their) {
    const stops = era.stops.map((stop) => stopHTML(stop, their)).join("");
    if (!stops) return "";
    return `<section class="tl-era${era.id === "elsewhere" ? " tl-apart" : ""}" id="${era.id}">
      <h2 class="saga">${esc(era.name)}${era.years ? ` <span>${esc(era.years)}</span>` : ""}</h2>
      ${their ? "" : `<p class="era-line">${M.rich(era.line)}</p>`}
      <ol class="tl-stops">${stops}</ol>
    </section>`;
  }

  /* ---------- the films and shows that aren't in the main story ---------- */

  function otherHTML(x, h, text) {
    const t = M.titleById.get(x.t);
    return `<li><${h}>${titleLink(t)}</${h}><p>${x.when ? `<strong>${esc(x.when)}.</strong> ` : ""}<span class="soft">${esc(S.facts(t, x))}</span>${text ? ` ${M.rich(text)}` : ""}</p></li>`;
  }

  // Returns how many it shows.
  function renderOthers(their) {
    const mine = (x) => !their || their.titles.has(x.t);
    const does = (x) => (their ? their.titles.get(x.t).does : "");
    // The page about all of the X-Men films isn't a film, so it's only here for people who have nothing closer.
    const whole = their && their.titles.has("fox-x-men-films") ? [{ t: "fox-x-men-films" }] : [];
    const worlds = S.worlds.map((w) => ({ w, items: w.items.filter(mine).concat(w.id === "earth-10005" ? whole : []) })).filter((x) => x.items.length);
    $("tl-worlds").innerHTML = worlds.map(({ w, items }) => `<li id="w-${w.id}">
        <h3><a href="multiverse.html?place=${w.id}#mv-panel">${esc(w.name)}</a></h3>
        ${their ? "" : `<p>${M.rich(w.line)}</p>`}
        <ul>${items.map((x) => otherHTML(x, "h4", does(x))).join("")}</ul>
      </li>`).join("");
    $("worlds").hidden = !worlds.length;
    const beside = S.beside.filter(mine);
    $("tl-beside").innerHTML = beside.map((x) => otherHTML(x, "h3", their ? does(x) : x.text)).join("");
    $("beside").hidden = !beside.length;
    return worlds.reduce((n, x) => n + x.items.length, 0) + beside.length;
  }

  $("tl-clashes").innerHTML = S.clashes.map((x) => `<li id="${x.id}"><h3>${esc(x.h)}</h3><p>${M.rich(x.text)}</p></li>`).join("");

  /* ---------- following one person ---------- */

  $("tl-who").innerHTML = `<option value="">Everyone</option>` + M.chars.slice().sort((a, b) => M.shortName(a).localeCompare(M.shortName(b)))
    .map((c) => `<option value="${esc(c.id)}">${esc(M.shortName(c))}${M.nameParts(c).alias ? `, ${esc(M.nameParts(c).alias)}` : ""}</option>`).join("");

  function renderFocus(their, others) {
    $("focus").hidden = !their;
    if (!their) { $("focus").innerHTML = ""; return; }
    const moments = their.own.size;
    const titles = new Set(S.blocks.filter(their.isIn).map((b) => b.t.id)).size + others;
    const what = [moments ? `${moments} ${moments === 1 ? "moment" : "moments"}` : "", titles ? `${titles} ${titles === 1 ? "film or show" : "films and shows"}` : ""].filter(Boolean).join(" and ");
    $("focus").innerHTML = `${M.portraitHTML(their.c, { plain: true })}<div>
        <b>Only ${esc(M.shortName(their.c))}</b>
        <p>${what}, in the order it all happens. <a href="${personUrl(their.c.id)}">Read their page</a>, or <a href="timeline.html">show everyone</a>.</p>
      </div>`;
    M.loadPortrait($("focus").querySelector(".pic"));
  }

  /* ---------- the whole page ---------- */

  const usual = document.title;
  function render() {
    const their = state.who ? S.of(state.who) : null;
    if (their) their.told = new Set();
    $("tl").className = `tl${state.titles ? " only-titles" : ""}${their ? " one-person" : ""}`;
    $("tl").innerHTML = S.eras.map((era) => eraHTML(era, their)).join("");
    renderFocus(their, renderOthers(their));
    $("tl-who").value = state.who;
    // A list of titles has no rings and no branches in it.
    document.querySelectorAll(".tl-tools .tl-key li:not(:first-child)").forEach((li) => { li.hidden = state.titles; });
    $("tl-mode").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.mode === "titles") === state.titles)));
    document.title = their ? `${M.shortName(their.c)}, in order · MCU Field Guide` : usual;
    M.observePortraits($("tl"));
    M.glossify($("tl"));
  }

  const follow = function (id) {
    state.who = id;
    render();
    history.replaceState(null, "", id ? `?who=${encodeURIComponent(id)}` : location.pathname);
  };
  $("tl-mode").addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    state.titles = b.dataset.mode === "titles";
    render();
  });
  $("tl-who").addEventListener("change", (ev) => follow(ev.target.value));
  $("focus").addEventListener("click", (ev) => {
    if (!ev.target.closest('a[href="timeline.html"]') || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    ev.preventDefault();
    follow("");
    $("tl-who").focus();
  });

  render();
  // What they do in each film is in files that come after this one.
  window.addEventListener("load", () => {
    if (!state.who) return;
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  });

  /* ---------- addresses ---------- */

  const stops = S.eras.flatMap((era) => era.stops);
  const known = new Set(S.events.map((x) => x.e.id).concat(S.blocks.map((b) => b.at), S.eras.map((era) => era.id), stops.map(S.stopId), S.worlds.map((w) => `w-${w.id}`)).filter(Boolean));

  // Something that's out of sight, because we're following somebody or only listing the titles: show it all again.
  M.keepReachable((id) => {
    const m = /^(y|bc)(\d+)$/.exec(id);
    if (m && !known.has(id)) {
      // A year with no place of its own goes to the one before it: 2020 is in "2019 to 2022".
      const year = m[1] === "y" ? Number(m[2]) : -Number(m[2]);
      const stop = stops.filter((x) => x.y != null && x.y <= year).pop();
      if (stop) location.hash = S.stopId(stop);
      return false;
    }
    if (!known.has(id) || $(id)) return false;
    state.who = "";
    state.titles = false;
    render();
    history.replaceState(null, "", location.pathname + location.hash);
    return true;
  });
})();
