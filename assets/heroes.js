/* MCU Field Guide — what the Marvel Rivals pages have in common: rivals.html (everybody), rival.html (one hero),
   and the links to them from a character's page. Works on data/rivals.js and adds these helpers to it. */
(function () {
  "use strict";

  const M = window.MCU;
  const R = window.MCU_RIVALS;
  const esc = M.esc;

  R.byId = new Map(R.heroes.map((h) => [h.id, h]));
  R.season = new Map(R.seasons.map((s) => [s.n, s]));
  R.url = (h) => `rival.html?id=${encodeURIComponent(h.id)}`;

  // "Duelist". Deadpool can be any of the three: "Vanguard, Duelist or Strategist".
  R.roleOf = (h) => h.role.join(", ").replace(/, ([^,]+)$/, " or $1");

  // Who's in the second picture.
  R.screenLine = (h) => h.screen.line || `${h.screen.voice ? "Voiced" : "Played"} by ${h.screen.who}`;

  R.date = (iso) => new Date(iso + "T12:00:00").toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });

  // The guide's own markup (see MCU.rich), and ((hero-id|text)) for a link to another hero of the game.
  R.rich = (text) => M.rich(text).replace(/\(\(([a-z0-9-]+)\|([^()]*)\)\)/g, (m, id, label) => (R.byId.has(id) ? `<a href="${R.url(R.byId.get(id))}">${label}</a>` : label));

  // Their color, and a darker one for the dots printed on it.
  R.paint = function (h) {
    const n = parseInt(h.color.slice(1), 16);
    const dark = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * .86).toString(16).padStart(2, "0")).join("");
    return `--c:${h.color};--dots:#${dark}`;
  };

  /* ---------- pictures ---------- */

  const at = (f) => (f ? `--x:${f[0] / 100};--y:${f[1] / 100};--s:${f[2] / 100};` : "");
  const initials = (h) => esc(h.name.split(/[\s-]+/).filter((w) => /^[A-Z]/.test(w) && w !== "The").map((w) => w[0]).slice(0, 2).join(""));
  const img = (src, alt, now) => `<img src="${esc(src)}" alt="${esc(alt || "")}" decoding="async"${now ? "" : ` loading="lazy"`}>`;

  // Head and shoulders from the game, on the hero's color. alt: only if no name stands beside it. now: don't wait for scrolling.
  R.gamePic = (h, alt, now) => `<span class="pic in-game" style="${at(h.face)}${R.paint(h)}"><span class="pic-blank" aria-hidden="true">${initials(h)}</span>${img(`images/rivals/bust/${h.id}.webp`, alt, now)}</span>`;

  // The film or show. A picture the guide already had is listed in data/faces.js.
  R.guidePic = (h) => (h.screen.pic.match(/^images\/([^/]+)\.jpg$/) || [])[1] || "";
  R.screenPic = (h, alt, now) => `<span class="pic" style="${at(h.screen.face || (window.MCU_FACES || {})[R.guidePic(h)])}"><span class="pic-blank" aria-hidden="true">${initials(h)}</span>${img(h.screen.pic, alt, now)}</span>`;

  // Both, side by side.
  R.pairHTML = (h) => `<span class="panels"><span>${R.gamePic(h)}</span><span>${R.screenPic(h)}</span></span>`;

  // A face with the name beside it, linked to their page.
  R.faceHTML = (h) => `<a class="face" href="${R.url(h)}">${R.gamePic(h)}<b>${M.nameHTML(h.name)}</b></a>`;

  // A picture that doesn't load leaves the initials. (The guide's own portraits, with a data-img-id, see to that themselves.)
  document.addEventListener("error", (e) => {
    const pic = e.target.tagName === "IMG" && e.target.closest(".pic:not([data-img-id])");
    if (!pic) return;
    pic.dataset.imgState = "none";
    e.target.remove();
  }, true);
})();
