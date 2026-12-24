/* MCU Field Guide — one film or show (title.html?id=<id>) */
(function () {
  "use strict";

  const M = window.MCU;
  const page = document.getElementById("main");
  const id = new URLSearchParams(location.search).get("id") || location.hash.slice(1);
  const t = M.titleById.get(id);

  if (!t) {
    page.innerHTML = `<div class="band"><h1 class="lost">No such film</h1>
      <p>${id ? `There's no film or show with the id “${M.esc(id)}”.` : "This address doesn't say which film or show to open."} <a href="watch.html">See every title</a>, or <a href="search.html">search the guide</a>.</p></div>`;
    return;
  }

  document.title = `${t.title} · MCU Field Guide`;
  const g = M.groupOf(t);
  const tx = M.titleText[t.id] || {};
  const cast = M.castOf(t.id);
  const DOOMSDAY = t.id === "avengers-doomsday";
  const DOOM = "victor-von-doom-doctor-doom";
  const person = (x) => `character.html?id=${encodeURIComponent(x)}`;
  const film = (x) => `title.html?id=${encodeURIComponent(x)}`;

  /* ---------- the cover: four of its people ---------- */

  // Whoever is linked first in the plot goes on the cover, unless they're picked here. An empty list means nobody.
  const TONY = "tony-stark-iron-man-main-mcu", STEVE = "steve-rogers", THOR = "thor-odinson", NAT = "natasha-romanoff-black-widow",
    PETER = "peter-parker-spider-man-tom-holland", YELENA = "yelena-belova", BUCKY = "bucky-barnes-winter-soldier", SAM = "sam-wilson-captain-america",
    QUILL = "peter-quill-star-lord", ROCKET = "rocket", GAMORA = "gamora-original", THANOS = "thanos", WANDA = "wanda-maximoff-scarlet-witch",
    MATT = "matt-murdock-daredevil", DANNY = "danny-rand-iron-fist", SCOTT = "scott-lang-ant-man", HOPE = "hope-van-dyne-wasp",
    KANG = "kang-he-who-remains-variants", STRANGE = "stephen-strange-doctor-strange", HULK = "bruce-banner-hulk", WADE = "wade-wilson-deadpool", LOGAN = "logan-wolverine",
    JANE = "jane-foster-mighty-thor", CAROL = "carol-danvers-captain-marvel", KAMALA = "kamala-khan-ms-marvel", TCHALLA = "t-challa-black-panther";
  const STARS = {
    "the-avengers": [TONY, STEVE, NAT, THOR],
    "avengers-age-of-ultron": ["ultron", TONY, WANDA, "vision"],
    "avengers-infinity-war": [THANOS, TONY, GAMORA, THOR],
    "avengers-endgame": [STEVE, TONY, NAT, THANOS],
    "avengers-doomsday": [DOOM, STEVE, "reed-richards-mister-fantastic", SAM],
    "iron-man-2": [TONY, NAT, "ivan-vanko-whiplash", "james-rhodey-rhodes-war-machine"],
    "thor": [THOR, "loki-original", JANE, "odin"],
    "captain-america-the-winter-soldier": [STEVE, BUCKY, NAT, SAM],
    "captain-america-civil-war": [STEVE, TONY, BUCKY, TCHALLA],
    "guardians-of-the-galaxy": [QUILL, GAMORA, ROCKET, "ronan-the-accuser"],
    "guardians-vol-2": [QUILL, "ego", "yondu-udonta", "mantis"],
    "guardians-vol-3": [ROCKET, "high-evolutionary", QUILL, "adam-warlock"],
    "black-panther": [TCHALLA, "erik-killmonger", "nakia", "okoye"],
    "black-panther-wakanda-forever": ["shuri-black-panther", "namor", "ramonda", "riri-williams-ironheart"],
    "spider-man-homecoming": [PETER, "adrian-toomes-vulture", TONY, "ned-leeds"],
    "spider-man-no-way-home": [PETER, "peter-parker-spider-man-tobey-maguire", "peter-parker-spider-man-andrew-garfield", STRANGE],
    "spider-man-brand-new-day": [PETER, "frank-castle-punisher", "jean-grey-mcu", "mac-gargan-scorpion"],
    "ant-man-and-the-wasp-quantumania": [SCOTT, KANG, HOPE, "cassie-lang"],
    "the-falcon-and-the-winter-soldier": [SAM, BUCKY, "john-walker-u-s-agent", "helmut-zemo"],
    "black-widow": [NAT, YELENA, "alexei-shostakov-red-guardian", "melina-vostokoff"],
    "doctor-strange-in-the-multiverse-of-madness": [STRANGE, WANDA, "america-chavez", "wong"],
    "thor-love-and-thunder": [THOR, JANE, "gorr-the-god-butcher", "valkyrie"],
    "thor-ragnarok": [THOR, "hela", HULK, "loki-original"],
    "she-hulk": ["jennifer-walters-she-hulk", HULK, "wong", MATT],
    "the-marvels": [CAROL, KAMALA, "monica-rambeau-photon", "dar-benn"],
    "thunderbolts": [YELENA, BUCKY, "bob-reynolds-sentry-the-void", "john-walker-u-s-agent"],
    "marvel-zombies": [KAMALA, "shang-chi", YELENA, "riri-williams-ironheart"],
    "marvels-the-defenders": [MATT, "jessica-jones", "luke-cage", DANNY],
    "marvels-luke-cage": ["luke-cage", "misty-knight", "claire-temple", DANNY],
    "marvels-iron-fist": [DANNY, "colleen-wing", "misty-knight", "claire-temple"],
    "deadpool-and-wolverine": [WADE, LOGAN, "cassandra-nova", "remy-lebeau-gambit"],
    "eternals": ["sersi", "ikaris", "thena", "kingo"],
    "morbius": ["michael-morbius", "adrian-toomes-vulture"],
    "captain-marvel": [CAROL, "nick-fury", "talos", "yon-rogg"],
    "thor-the-dark-world": [THOR, JANE, "malekith", "frigga"],
    "x-men-the-last-stand": [LOGAN, "professor-charles-xavier", "erik-lehnsherr-magneto", "raven-darkholme-mystique"],
    "x-men-days-of-future-past": [LOGAN, "professor-charles-xavier", "erik-lehnsherr-magneto", "raven-darkholme-mystique"],
    "marvels-daredevil": [MATT, "wilson-fisk-kingpin", "karen-page", "foggy-nelson"],
    "daredevil-born-again": [MATT, "wilson-fisk-kingpin", "benjamin-poindexter-bullseye", "karen-page"],
    "echo": ["maya-lopez-echo", "wilson-fisk-kingpin", MATT],
    "logan": [LOGAN, "professor-charles-xavier"],
    "the-wolverine": [LOGAN, "professor-charles-xavier", "erik-lehnsherr-magneto"],
    "werewolf-by-night": ["jack-russell-werewolf-by-night", "elsa-bloodstone"],
    "venom-let-there-be-carnage": ["eddie-brock-venom", "cletus-kasady-carnage"],
    "visionquest": ["vision", "ultron", "tommy-maximoff-speed", "billy-maximoff-wiccan"],
    "captain-america-brave-new-world": [SAM, "thaddeus-thunderbolt-ross-red-hulk", "joaquin-torres-falcon", "samuel-sterns-the-leader"],
    // The guide has one picture for Blade, Elektra and Laura together, and it isn't from these.
    "blade-trilogy": [], "daredevil-2003": [], "elektra": [],
  };

  const FACES = window.MCU_FACES || {};
  function starsOf(x) {
    const there = new Map(M.castOf(x.id).filter(({ c }) => FACES[c.id]).map(({ c }) => [c.id, c]));
    if (STARS[x.id]) return STARS[x.id].filter((s) => there.has(s)).map((s) => there.get(s));
    const told = [x.logline].concat((M.titleText[x.id] || {}).summary || []).flatMap(M.linkedIds).filter((s) => there.has(s));
    return Array.from(new Set(told.concat(Array.from(there.keys())))).slice(0, 4).map((s) => there.get(s));
  }

  const stars = starsOf(t);
  const cover = M.coverHTML(t.title);
  // Red for the MCU, black for everyone else's films, and Doomsday is Doom's.
  const look = DOOMSDAY ? "s-captured" : g && g.saga === "Before and beside the MCU" ? "s-dead" : "s-alive";
  document.body.classList.add(look);

  function coverHTML() {
    return `<section class="cover title-cover ${look}${stars.length ? "" : " no-stars"}">
      <div class="cover-text dark">
        <p class="caption">${g ? `${M.esc(g.name)}, ` : ""}${M.esc(M.titleYear(t))}. Full spoilers below</p>
        <div>
          <h1 style="--len:${cover.len}">${cover.html}</h1>
          <p class="lede">${M.esc(t.logline)}</p>
        </div>
      </div>
      ${stars.length ? M.panelsHTML(stars, { plain: true, label: "Who's in it" }) : ""}
    </section>`;
  }

  /* ---------- the small print, like the block at the bottom of a film poster ---------- */

  function billingHTML() {
    const rows = [["Type", t.kind === "Films" ? "Film series" : t.kind, true]];
    // "Netflix. Created by Drew Goddard" is two things. Initials have full stops too, so split at the word before "by".
    const by = t.by || "";
    const made = by.split(/(?:^|\.\s+)(?=(?:Directed|Created|Produced|Developed|Showrun) by )/).filter(Boolean);
    made.forEach((x) => {
      const m = x.match(/^((?:Directed|Created|Produced|Developed|Showrun) by) (.+)$/);
      rows.push(m ? [m[1], m[2]] : [/^Five short/.test(x) ? "These are" : "From", x]);
    });
    const first = M.releaseLabel(t);
    if (!t.years) rows.push(["Released", first]);
    else if (/never/.test(t.years)) rows.push(["Made in", t.years]);
    else rows.push([t.kind === "Series" ? "Ran" : "Released", t.years.replace(/–$/, " to now")], ["Starting", first]);
    if (t.seasons) rows.push(["In", t.seasons]);
    const when = M.STORY.when(t.id);
    if (when) rows.push(["Takes place", when]);
    if (g) rows.push(["Part of", g.saga.startsWith("The ") ? `${g.name}, ${g.saga.replace("The ", "the ")}` : g.name]);
    return `<dl class="billing">${rows.map(([k, v, hide]) => `<div><dt${hide ? ' class="unseen"' : ""}>${k}</dt> <dd>${M.esc(v)}</dd></div>`).join("")}</dl>`;
  }

  /* ---------- where it is in the story (assets/story.js) ---------- */

  function placeHTML() {
    const S = M.STORY;
    const parts = S.parts(t.id);
    const other = S.other(t.id);
    const at = (hash, label) => `<a href="timeline.html#${encodeURIComponent(hash)}">${label}</a>`;
    const near = S.around(t.id);
    let html = "";
    if (parts.length > 1) {
      // A series is spread over the story, so each part has a place of its own.
      html = `<ul class="plain-list">${parts.map((b) => `<li><strong>${at(b.at, M.esc(b.part))}.</strong> ${M.esc(S.blockWhen(b))}.</li>`).join("")}</ul>`;
    } else if (near) {
      const name = (b) => `<a href="${film(b.t.id)}">${M.esc(b.t.title)}</a>${b.part ? ` (${M.esc(b.part)})` : ""}`;
      const next = near.after ? ` and before ${name(near.after)}` : ", and that's as far as the story goes for now";
      html = `<p>It comes after ${name(near.before)}${next}. ${at(parts[0].at, "See it on the timeline")}</p>`;
    } else if (parts.length) {
      html = `<p>It doesn't run on the Avengers' clock. ${at(parts[0].at, "See it on the timeline")}</p>`;
    } else if (other && other.world) {
      html = `<p>It's set on another Earth, which has a clock of its own. ${at(`w-${other.world.id}`, other.world.items.length > 1 && !other.world.apart ? "See the others set there" : "See it on the timeline")}</p>`;
    } else if (other) {
      html = `<p>It was made to go with the films, but Marvel Studios doesn't have it on its own timeline. ${at("beside", "See the others like it")}</p>`;
    }
    return html && `<section><h3>In story order</h3>${html}</section>`;
  }

  /* ---------- the story ---------- */

  const paths = [];
  M.WATCH_PATHS.forEach((p) => p.steps.forEach(([sid, why], i) => { if (sid === t.id) paths.push({ p, n: i + 1, why }); }));

  // Doomsday has whole pages of its own.
  const own = DOOMSDAY ? [
    ["doomsday.html", "How Doom won, chapter by chapter"],
    ["multiverse.html#battleworld", "The map of Battleworld"],
    ["predictions.html", "Your Secret Wars predictions"],
  ] : [];

  function storyHTML() {
    return `<section class="band title-story">
      <article>
        <h2 id="story">What happens</h2>
        <div class="text">${(tx.summary || [`${t.logline}`]).map((p) => `<p>${M.rich(p)}</p>`).join("")}</div>
      </article>
      <aside>
        ${own.length ? `<section><h3>There's more on this one</h3><ul class="plain-list">${own.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul></section>` : ""}
        ${tx.trivia && tx.trivia.length ? `<section class="know" id="trivia"><h2 class="small">Worth knowing</h2><ul>${tx.trivia.map((x) => `<li>${M.rich(x)}</li>`).join("")}</ul></section>` : ""}
        ${placeHTML()}
        ${paths.length ? `<section><h3>On the watch list</h3><ul class="plain-list">${paths.map((x) => `<li><strong><a href="watch.html?path=${x.p.id}#paths">${M.esc(x.p.name)}</a>, number ${x.n}.</strong> ${M.rich(x.why)}</li>`).join("")}</ul></section>` : ""}
      </aside>
    </section>`;
  }

  function mattersHTML() {
    if (!tx.matters) return "";
    return `<section class="doom-band dark" id="matters">
      <div class="doom-band-pic">${M.portraitHTML(M.byId.get(DOOM), { plain: true })}</div>
      <div class="doom-band-text"><h2>${DOOMSDAY ? "Why it matters" : "Why it matters for Doomsday"}</h2><p>${M.rich(tx.matters)}</p></div>
    </section>`;
  }

  /* ---------- the cast ---------- */

  const SHOWN = 18;
  const THE_WHAT = { Series: "the series", Special: "the special", Films: "the films", Shorts: "the shorts" }[t.kind] || "the film";

  function castHTML() {
    if (!cast.length) return "";
    const some = (cls) => cast.some(({ c }) => M.statusClass(c) === cls);
    const key = [some("s-dead") ? "Black and white means dead after Doomsday." : "", some("s-captured") ? "Green means Doom has them." : ""].filter(Boolean).join(" ");
    return `<section class="band" id="cast">
      <h2>Who's in it <span class="count">${cast.length}</span></h2>
      <p>${key} The guide covers ${M.chars.length} characters, so not everyone in ${THE_WHAT} is here.</p>
      <ul class="title-cast">${cast.map(({ c, note }, i) => {
        const { name, alias } = M.nameParts(c);
        const small = [alias, note && !/^plus /i.test(note) ? note : ""].filter(Boolean).map(M.esc).join(", ");
        return `<li${i >= SHOWN ? " hidden" : ""}><a class="face" href="${person(c.id)}">${M.portraitHTML(c)}<span><b>${M.esc(M.shortName(c))}</b>${small ? `<small>${small}</small>` : ""}</span></a></li>`;
      }).join("")}</ul>
      ${cast.length > SHOWN ? `<button type="button" class="btn light" id="cast-more">Show all ${cast.length}</button>` : ""}
    </section>`;
  }

  /* ---------- credits scenes (data/credits.js) and comics (data/comics.js) ---------- */

  const CR_STATUS = window.MCU_CREDITS_STATUS || {};
  const CR_WHEN = { mid: "Mid-credits", post: "Post-credits", end: "End credits" };
  const credits = (window.MCU_CREDITS || []).filter((s) => s.t === t.id);
  const roots = (window.MCU_COMIC_ROOTS || []).find((r) => r.t === t.id);

  function creditsHTML() {
    if (!credits.length) return "";
    return `<section class="title-credits dark" id="credits">
      <h2>After the credits</h2>
      <ul>${credits.map((s) => `<li class="is-${s.status}">
        <h3>${CR_WHEN[s.when] || "Credits"}${s.ep ? `, ${M.esc(s.ep)}` : ""}</h3>
        <div><p>${M.rich(s.scene)}</p>
          <p class="payoff"><strong>${M.esc((CR_STATUS[s.status] || {}).label || s.status)}.</strong> ${M.payoffHTML(s)}</p></div>
      </li>`).join("")}</ul>
      <p><a href="credits.html#${encodeURIComponent(t.id)}">Every credits scene, and whether it paid off</a></p>
    </section>`;
  }

  function comicsHTML() {
    if (!roots) return "";
    return `<section class="band" id="comics">
      <h2>From the comics</h2>
      <div class="title-comics">
        <ul>${roots.src.map(([name, year, by]) => `<li><h3>${M.rich(name)} <span class="year">${M.esc(String(year))}</span></h3>${by ? `<p>${M.esc(by)}</p>` : ""}</li>`).join("")}</ul>
        <div class="text"><p>${M.rich(roots.took)}</p><p><a href="comics.html">What to read before Secret Wars</a></p></div>
      </div>
    </section>`;
  }

  /* ---------- deaths and returns (assets/events.js) ---------- */

  const evs = M.TL.EVENTS.filter((e) => {
    const found = e.src && M.findTitle(e.src.replace(/\s*\(.*$/, ""));
    return found && found.id === t.id;
  }).sort((a, b) => a.year - b.year);
  const snap = M.TL.SNAP.filter((s) => s.src === t.title);

  function eventsHTML() {
    if (!evs.length && !snap.length) return "";
    return `<section class="band" id="deaths">
      <h2>Deaths and returns</h2>
      ${snap.map((s) => `<p class="title-snap"><strong>${M.esc(s.title)}.</strong> ${M.esc(s.text.replace(/These characters in the guide are turned to dust:|, including all of them:/, "").trim().replace(/([^.])$/, "$1."))} For the guide, that's <a href="deaths.html#y${s.year}">${M.TL.DUSTED.length} characters</a>.</p>`).join("")}
      <ul class="people">${evs.map((e) => `<li>${M.portraitHTML(e.c, { plain: true })}<div>
          <h3><a href="${person(e.c.id)}">${M.esc(M.nameParts(e.c).name)}</a></h3>
          <p><strong>${M.esc(M.TL.KIND[e.kind].one)}.</strong> ${e.text ? M.rich(e.text) : ""}</p>
        </div></li>`).join("")}</ul>
      <p class="onward"><a href="deaths.html">Everyone who died, and when</a></p>
    </section>`;
  }

  /* ---------- the titles before and after ---------- */

  const at = M.TITLES.indexOf(t);
  function turnHTML(x, cls, label) {
    if (!x) return "";
    const star = starsOf(x)[0];
    return `<a class="${cls}" href="${film(x.id)}">${star ? M.portraitHTML(star, { plain: true }) : ""}<span><small>${label}, ${M.esc(x.released.slice(0, 4))}</small><b>${M.esc(x.title)}</b></span></a>`;
  }

  const jumps = [["story", "What happens", true], ["trivia", "Worth knowing", tx.trivia && tx.trivia.length], ["matters", "Why it matters", tx.matters], ["cast", "Who's in it", cast.length],
    ["credits", "After the credits", credits.length], ["comics", "From the comics", roots], ["deaths", "Deaths and returns", evs.length || snap.length]].filter((x) => x[2]);

  page.innerHTML = `${coverHTML()}
    <div class="title-facts">
      ${billingHTML()}
      <nav class="jumps" aria-label="On this page">${jumps.map(([key, label]) => `<a href="#${key}">${label}</a>`).join("")}<a href="watch.html#all">Every title</a></nav>
    </div>
    ${storyHTML()}
    ${mattersHTML()}
    ${castHTML()}
    ${creditsHTML()}
    ${comicsHTML()}
    ${eventsHTML()}
    ${M.relatedToTitle(t)}
    <nav class="turn" aria-label="Release order">
      ${turnHTML(M.TITLES[at - 1], "prev", "Released before")}
      ${turnHTML(M.TITLES[at + 1], "next", "Released after")}
    </nav>`;

  const more = document.getElementById("cast-more");
  if (more) more.addEventListener("click", () => {
    const rest = page.querySelectorAll(".title-cast li[hidden]");
    rest.forEach((li) => { li.hidden = false; });
    more.remove();
    rest[0].querySelector("a").focus();
  });

  M.observePortraits(page, () => "");
  M.glossify(page.querySelector(".title-story .text"));
  M.landOn(M.fromHash());
})();
