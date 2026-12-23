/* MCU Field Guide — what's coming next (next.html) */
(function () {
  "use strict";

  const M = window.MCU;
  const esc = M.esc;
  const N = window.MCU_NEXT;
  const $ = (id) => document.getElementById(id);

  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const count = (n, one, many) => `${n} ${n === 1 ? one : many || `${one}s`}`;
  const titleLink = (id) => {
    const t = M.titleById.get(id);
    return t ? `<a href="title.html?id=${encodeURIComponent(id)}">${esc(t.title)}</a>` : "";
  };

  /* ---------- dates ---------- */

  // "2027-01-13", "2027-03" or "2027"
  const parse = (when) => {
    const [y, m, d] = when.split("-").map(Number);
    return { y, m: m || 0, d: d || 0 };
  };
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const DAY = 86400000;
  const startOf = (w) => new Date(w.y, (w.m || 1) - 1, w.d || 1);
  // The last day it could come out and still be on time.
  const endOf = (w) => (w.d ? startOf(w) : w.m ? new Date(w.y, w.m, 0) : new Date(w.y, 11, 31));
  const daysTo = (date) => Math.round((date - today) / DAY);
  const longDate = (when) => {
    const w = parse(when);
    return w.d ? `${MONTHS[w.m - 1]} ${w.d}, ${w.y}` : w.m ? `${MONTHS[w.m - 1]} ${w.y}` : String(w.y);
  };
  const howLong = (w) => {
    if (!w.d) {
      if (!w.m) return w.y === today.getFullYear() ? "this year" : w.y === today.getFullYear() + 1 ? "next year" : `in ${w.y}`;
      const months = (w.y - today.getFullYear()) * 12 + (w.m - 1 - today.getMonth());
      return months <= 0 ? "this month" : months === 1 ? "next month" : `in about ${months} months`;
    }
    const n = daysTo(startOf(w));
    if (n === 0) return "today";
    if (n === 1) return "tomorrow";
    if (n < 22) return `in ${n} days`;
    if (n < 70) return `in ${Math.round(n / 7)} weeks`;
    return n < 700 ? `in about ${Math.round(n / 30.44)} months` : `in about ${(n / 365.25).toFixed(1).replace(/\.0$/, "")} years`;
  };

  // Exact days first within a month, then "some time that month", then "some time that year".
  const sortKey = (w) => w.y * 10000 + (w.m || 13) * 100 + (w.d || 32);
  const items = N.dated.map((x) => ({ ...x, w: parse(x.when) })).sort((a, b) => sortKey(a.w) - sortKey(b.w));
  const late = items.filter((x) => endOf(x.w) < today);
  const ahead = items.filter((x) => endOf(x.w) >= today);

  /* ---------- the next one, and Secret Wars ---------- */

  const nextUp = ahead.find((x) => x.w.d) || ahead[0];
  const sw = ahead.find((x) => x.id === "secret-wars" && x.w.d);
  const where = (x) => (x.where === "Theaters" ? "in theaters" : `on ${x.where}`);

  // The big number: how many days, or months when there's no day yet.
  const cap = (t) => t[0].toUpperCase() + t.slice(1);
  function countdown(x) {
    const n = x.w.d ? daysTo(startOf(x.w)) : x.w.m ? (x.w.y - today.getFullYear()) * 12 + x.w.m - 1 - today.getMonth() : 0;
    const [big, unit] = n > 1 ? [n, x.w.d ? "days until" : "months until"] : [cap(howLong(x.w)), ""];
    return `<a href="#${esc(x.id)}"><b class="${n > 1 ? "number" : "word"}">${big}</b><span>${unit}<b>${esc(x.title)}</b>${esc(longDate(x.when))}, ${esc(where(x))}</span></a>`;
  }
  $("nx-top").innerHTML = [nextUp, sw].filter((x, i, a) => x && a.indexOf(x) === i).map(countdown).join("");

  // Once this page is a couple of months old, say so.
  const age = -daysTo(startOf(parse(N.checked)));
  if (age > 60) {
    $("nx-stale").hidden = false;
    $("nx-stale").textContent = `These dates were last checked on ${longDate(N.checked)}, so some of them have probably moved.`;
  }

  /* ---------- the calendar ---------- */

  const state = { kind: "", main: false };
  const passes = (x) => (!state.kind || x.kind === state.kind) && (!state.main || !x.own);

  const kindsEl = $("nx-kinds");
  kindsEl.innerHTML = [["", "Everything", ahead.length]]
    .concat(Object.entries(N.kinds).map(([k, name]) => [k, name, ahead.filter((x) => x.kind === k).length]))
    .map(([k, name, n]) => `<button type="button" data-kind="${k}" aria-pressed="${k === ""}">${esc(name)}<small>${n}</small></button>`).join("")
    + `<button type="button" data-main aria-pressed="false">Main MCU story only<small>${ahead.filter((x) => !x.own).length}</small></button>`;

  const firstHTML = (x) => (x.first && x.first.length ? `<div class="next-first"><strong>Watch first</strong><ul>${x.first.map(([id, why]) => `<li>${titleLink(id)}<br>${esc(why)}</li>`).join("")}</ul></div>` : "");
  // Everyone cast so far: a face, who they play, and who's playing them.
  const castHTML = (x) => {
    if (!x.cast) return x.who ? M.tilesHTML(x.who.map((id) => M.byId.get(id)).filter(Boolean)) : "";
    return `<p><strong>${count(x.cast.length, "name")} so far</strong></p><ul class="tiles">${x.cast.map(([actor, role, id, how]) => {
      const c = M.byId.get(id);
      const inner = `${c ? M.portraitHTML(c, { plain: true }) : M.blankHTML(role)}<b>${esc(role)}</b>`;
      return `<li>${c ? `<a class="tile" href="character.html?id=${encodeURIComponent(id)}">${inner}</a>` : `<span class="tile">${inner}</span>`}<small>${esc(actor)}${how === "reported" ? ", reported" : ""}</small></li>`;
    }).join("")}</ul>`;
  };
  const dayHTML = (w) => (w.d ? `<b>${w.d}</b>${MONTHS[w.m - 1]}` : w.m ? `<b class="word">${MONTHS[w.m - 1].slice(0, 3)}</b>Day not set` : `<b class="word">${w.y}</b>Month not set`);
  const metaHTML = (x) => `<p class="soft">${x.kind === "film" ? "Film" : "Series"} ${esc(where(x))}, ${esc(endOf(x.w) < today ? `was due ${longDate(x.when)}` : howLong(x.w))}${x.own ? ". Outside the main MCU story" : ""}</p>`;

  const itemHTML = (x) => `<li class="next-item${x.minor ? " minor" : ""}" id="${esc(x.id)}">
      <p class="next-when">${dayHTML(x.w)}</p>
      <div>
        <h4>${esc(x.title)}</h4>
        ${metaHTML(x)}
        ${x.text ? `<p>${M.rich(x.text)}</p>` : ""}
        ${castHTML(x)}
        ${x.links ? `<p>${x.links.map(([href, label]) => `<a href="${esc(href)}">${esc(label)}</a>`).join(", ")}</p>` : ""}
      </div>
      ${firstHTML(x)}
    </li>`;

  // The year at a glance.
  const gridHTML = (list) => {
    const link = (x) => `<a class="k-${x.kind}" href="#${esc(x.id)}">${esc(x.short)}</a>`;
    const some = list.filter((x) => !x.w.m);
    return `<ol class="next-months" aria-label="Month by month">${MONTHS.map((m, i) => `<li><b>${m.slice(0, 3)}</b>${list.filter((x) => x.w.m === i + 1).map(link).join("")}</li>`).join("")}</ol>
      ${some.length ? `<p class="next-some">Some time in ${some[0].w.y}: ${some.map(link).join(" ")}</p>` : ""}`;
  };

  // Doomsday at home: nobody has said, so go by how long the last few films took.
  const homeHTML = () => {
    const H = N.home;
    const gap = (from, to) => Math.round((startOf(parse(to)) - startOf(parse(from))) / DAY);
    const at = (n) => new Date(startOf(parse(H.opened)).getTime() + n * DAY + DAY / 2);
    const stream = H.last.map(([, a, , c]) => gap(a, c));
    const buy = H.last.map(([, a, b]) => gap(a, b));
    const [lo, hi] = [at(Math.min(...stream)), at(Math.max(...stream))];
    if (hi < today) return "";
    const md = (d) => `${MONTHS[d.getMonth()]} ${d.getDate()}`;
    return `<div class="next-home">
        <h4>When can you watch ${esc((M.titleById.get(H.film) || {}).title || "it")} at home?</h4>
        <p>Nothing has been announced. The last ${H.last.length} Marvel Studios films took ${Math.min(...buy)} to ${Math.max(...buy)} days to go on sale online and ${Math.min(...stream)} to ${Math.max(...stream)} days to reach Disney+. If Doomsday does the same, you could buy it from about ${esc(md(at(Math.min(...buy))))} and stream it between ${esc(md(lo))} and ${esc(md(hi))}.</p>
      </div>`;
  };

  function render() {
    const list = ahead.filter(passes);
    const years = [...new Set(list.map((x) => x.w.y))];
    $("nx-count").textContent = `${count(list.length, "release")} with a date or a year. Last checked ${longDate(N.checked)}.`;
    $("nx-years").innerHTML = years.map((y, i) => {
      const of = list.filter((x) => x.w.y === y);
      const main = of.filter((x) => !x.minor);
      const minor = of.filter((x) => x.minor);
      return `<section class="next-year" aria-labelledby="nx-y${y}">
          <h3 id="nx-y${y}">${y}</h3>
          ${of.length > 1 ? gridHTML(of) : ""}
          ${main.length ? `<ol>${main.map(itemHTML).join("")}</ol>` : ""}
          ${minor.length ? `${main.length ? `<h4 class="also">Also in ${y}</h4>` : ""}<ol>${minor.map(itemHTML).join("")}</ol>` : ""}
          ${i === 0 ? homeHTML() : ""}
        </section>`;
    }).join("") || `<div class="empty"><b>Nothing here</b>Try another filter.</div>`;
    const old = late.filter(passes);
    $("nx-late").innerHTML = old.length
      ? `<section class="next-year"><h3>Should be out by now</h3><p>These dates have passed since the page was last checked.</p><ol>${old.map(itemHTML).join("")}</ol></section>` : "";
    M.observePortraits($("calendar"));
    M.glossify($("calendar"));
  }

  function pick(kind, main) {
    Object.assign(state, { kind, main });
    const on = (c) => ("main" in c.dataset ? state.main : c.dataset.kind ? c.dataset.kind === state.kind : !state.kind && !state.main);
    kindsEl.querySelectorAll("button").forEach((c) => c.setAttribute("aria-pressed", String(on(c))));
    render();
  }
  kindsEl.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if ("main" in b.dataset) pick(state.kind, !state.main);
    else pick(b.dataset.kind, b.dataset.kind ? state.main : false);
  });

  render();

  /* ---------- an .ics file for phone and desktop calendars ---------- */

  const icsText = () => {
    const stamp = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    const clean = (s) => s.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1");
    // Lines longer than 75 characters continue on the next one after a space.
    const fold = (s) => s.match(/.{1,70}/g).join("\r\n ");
    const events = ahead.filter((x) => x.w.d && passes(x)).flatMap((x) => {
      const start = startOf(x.w);
      return [
        "BEGIN:VEVENT", `UID:${x.id}@mcu-field-guide`, `DTSTAMP:${N.checked.replace(/-/g, "")}T000000Z`,
        `DTSTART;VALUE=DATE:${stamp(start)}`, `DTEND;VALUE=DATE:${stamp(new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1))}`,
        fold(`SUMMARY:${clean(x.title)}`), fold(`DESCRIPTION:${clean(`${x.where}. Date checked ${longDate(N.checked)}; it may have moved.`)}`),
        "TRANSP:TRANSPARENT", "END:VEVENT",
      ];
    });
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MCU Field Guide//Upcoming releases//EN", "CALSCALE:GREGORIAN", ...events, "END:VCALENDAR", ""].join("\r\n");
  };
  $("nx-ics").addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([icsText()], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "marvel-releases.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  /* ---------- everything below the calendar ---------- */

  $("nx-saga").innerHTML = N.saga.map((p) => `<p>${M.rich(p)}</p>`).join("");

  $("nx-undated").innerHTML = N.undated.map((x) => `<li id="${esc(x.id)}">
      <h3>${esc(x.title)}</h3>
      <p>${M.rich(x.text)}</p>
      ${x.first ? `<p>Watch first: ${titleLink(x.first)}</p>` : ""}
    </li>`).join("");

  $("nx-talk").innerHTML = N.talk.map((x) => {
    const c = M.byId.get(x.who);
    return c ? `<li>${M.portraitHTML(c)}<div><h3><a href="character.html?id=${encodeURIComponent(c.id)}">${esc(M.shortName(c))}</a></h3><p>${M.rich(x.text)}</p></div></li>` : "";
  }).join("");
  M.observePortraits($("nx-talk"));

  $("nx-off").innerHTML = N.off.map((x) => `<li><h3>${/^on hold/i.test(x.state) ? esc(x.title) : `<span class="struck">${esc(x.title)}</span>`}</h3><p><strong>${esc(x.state)}.</strong> ${M.rich(x.text)}</p></li>`).join("");

  // The dates each film has had, crossed out up to the last one, and how far it has slipped.
  $("nx-moved").innerHTML = N.moved.map((x) => {
    const real = x.dates.filter(([d]) => d).map(([d]) => startOf(parse(d)));
    const last = x.dates.length - 1;
    const slip = Math.round((real[real.length - 1] - real[0]) / DAY / 30.44);
    const out = x.dates[last][0];
    return `<li>
        <p class="slip">${out ? `<b>${slip}</b> ${slip === 1 ? "month" : "months"} later than first planned` : "<b>Never</b> came out"}</p>
        <div><h3>${esc(x.title)}</h3>
        <p>${x.dates.map(([d, note], i) => [d ? (i === last ? `<strong>${esc(longDate(d))}</strong>` : `<s>${esc(longDate(d))}</s>`) : "", note ? esc(note) : ""].filter(Boolean).join(", ")).join("<br>")}</p></div>
      </li>`;
  }).join("");

  // next.html#<id> goes to one entry.
  M.keepReachable((id) => {
    if ($(id) || !items.some((x) => x.id === id)) return false;
    pick("", false);
    return true;
  });
})();
