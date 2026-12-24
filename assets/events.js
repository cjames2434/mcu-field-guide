/* MCU Field Guide — deaths and returns, shared by deaths.html, title pages and character pages.
   Most events are read straight from each character's "Death year" and "Deaths" fields.
   Characters whose history is too tangled for that (faked deaths, comebacks, several
   versions) are spelled out in EXPLICIT below. Years are the release year of the film
   or show the event happens in. */
(function () {
  "use strict";

  const M = window.MCU;
  /* ---------- event kinds ---------- */

  // up: above the line in the chart on deaths.html.
  const KINDS = [
    { key: "death", label: "Deaths", one: "Died", many: "deaths", single: "death", up: true },
    { key: "presumed", label: "Presumed dead", one: "Presumed dead", many: "presumed dead", single: "presumed dead", up: true },
    { key: "faked", label: "Faked or survived", one: "Faked or survived", many: "faked or survived", single: "faked or survived", up: true },
    { key: "return", label: "Returns", one: "Came back", many: "returns", single: "return", up: false },
  ];
  const KIND = Object.fromEntries(KINDS.map((k) => [k.key, k]));

  /* ---------- hand-written events ---------- */

  const DD = "Avengers: Doomsday";
  const MOM = "Doctor Strange in the Multiverse of Madness";

  // dd: true means "use this character's Doomsday note as the text".
  const EXPLICIT = {
    "peggy-carter": [
      { year: 2016, kind: "death", src: "Captain America: Civil War", text: "The main-timeline Peggy dies of old age; her funeral is in the film. _Avengers: Doomsday_ later shows the Peggy Steve stayed with in the past living with him on Earth-828." },
    ],
    "bucky-barnes-winter-soldier": [
      { year: 2011, kind: "faked", src: "Captain America: The First Avenger", text: "Falls from a train and is presumed dead, but survives." },
      { year: 2014, kind: "return", src: "Captain America: The Winter Soldier", text: "Revealed alive, brainwashed into the Winter Soldier." },
    ],
    "sue-storm-invisible-woman": [
      { year: 2025, kind: "death", src: "The Fantastic Four: First Steps", text: "Dies after using all her strength to force Galactus through the portal." },
      { year: 2025, kind: "return", src: "The Fantastic Four: First Steps", text: "Brought back by baby Franklin's powers." },
    ],
    "wanda-maximoff-scarlet-witch": [
      { year: 2022, kind: "death", src: MOM, text: "Brings Mount Wundagore down on herself, with no body shown." },
      { year: 2026, kind: "return", src: "VisionQuest", text: "An end-credits scene shows Doom waking her at Mount Wundagore. In _Avengers: Doomsday_ she's alive, frozen in Doom's vault." },
    ],
    "professor-charles-xavier": [
      { year: 2017, kind: "death", src: "Logan", text: "Logan's version of Xavier is killed by X-24." },
      { year: 2022, kind: "death", src: MOM, text: "The Earth-838 Xavier is killed by Wanda." },
      { year: 2026, kind: "presumed", src: DD, dd: true },
    ],
    "scott-summers-cyclops": [
      { year: 2006, kind: "death", src: "X-Men: The Last Stand", text: "Killed by Jean Grey as Phoenix." },
      { year: 2026, kind: "death", src: DD, dd: true },
    ],
    "valeria-malachi-von-doom": [
      { year: 2026, kind: "death", src: DD, text: "Seen in flashback: killed when Steve and Peggy's arrival on Earth-828 blew up Doom's experiment." },
    ],
    "doom-s-witches": [
      { year: 2026, kind: "death", src: DD, text: "Thor kills one, disguised as Mobius, and Yelena kills another." },
    ],
    "kang-he-who-remains-variants": [
      { year: 2021, kind: "death", src: "Loki (season 1)", text: "He Who Remains is killed by Sylvie." },
      { year: 2023, kind: "death", src: "Ant-Man and the Wasp: Quantumania", text: "Kang the Conqueror is pulled into the core of his own engine." },
      { year: 2023, kind: "death", src: "Loki (season 2)", text: "Victor Timely is erased." },
    ],
    "vision": [
      { year: 2018, kind: "death", src: "Avengers: Infinity War", text: "Thanos rips the Mind Stone out of his head." },
      { year: 2021, kind: "death", src: "WandaVision", text: "The Vision Wanda made fades when her hex ends." },
      { year: 2021, kind: "return", src: "WandaVision", text: "The rebuilt White Vision leaves with the old Vision's memories." },
      { year: 2026, kind: "death", src: "VisionQuest", text: "Mortally wounded early in the series, and struck down again in the finale." },
      { year: 2026, kind: "return", src: "VisionQuest", text: "Revived both times by Wanda's sons: by Tommy, then by Tommy and Billy together." },
    ],
    "ultron": [
      { year: 2015, kind: "death", src: "Avengers: Age of Ultron", text: "Seemingly destroyed by Vision." },
      { year: 2026, kind: "return", src: "VisionQuest", text: "Revealed to be alive: Vision had uploaded him into his own mind. He gets a body back and survives the finale." },
    ],
    "agatha-harkness": [
      { year: 2024, kind: "death", src: "Agatha All Along", text: "Taken by Death (Rio Vidal)." },
      { year: 2024, kind: "return", src: "Agatha All Along", text: "Comes back as a ghost who sticks with Billy." },
    ],
    "nick-fury": [
      { year: 2014, kind: "faked", src: "Captain America: The Winter Soldier", text: "Fakes his own death." },
    ],
    "phil-coulson": [
      { year: 2012, kind: "death", src: "The Avengers", text: "Stabbed by Loki." },
      { year: 2013, kind: "return", src: "Agents of S.H.I.E.L.D.", text: "The TV series revives him, though how much the show counts is debated." },
    ],
    "howard-stark": [
      { year: 2016, kind: "death", src: "Captain America: Civil War", text: "Revealed to have been killed in 1991 by the brainwashed Winter Soldier." },
    ],
    "red-skull": [
      { year: 2011, kind: "faked", src: "Captain America: The First Avenger", text: "Seems to die when the Tesseract zaps him away." },
      { year: 2018, kind: "return", src: "Avengers: Infinity War", text: "Turns up alive on Vormir, stranded as the Soul Stone's keeper." },
    ],
    "loki-original": [
      { year: 2011, kind: "faked", src: "Thor", text: "Lets himself fall into space and is presumed dead." },
      { year: 2012, kind: "return", src: "The Avengers", text: "Returns to lead the Chitauri invasion of New York." },
      { year: 2013, kind: "faked", src: "Thor: The Dark World", text: "Fakes his death on Svartalfheim, then takes Odin's throne in disguise." },
      { year: 2018, kind: "death", src: "Avengers: Infinity War", text: "Strangled by Thanos." },
    ],
    "other-loki-variants-classic-kid-boastful-alligator": [
      { year: 2021, kind: "death", src: "Loki (season 1)", text: "Classic Loki dies distracting Alioth. The others were last seen in the Void." },
    ],
    "love-gorr-s-daughter": [
      { year: 2022, kind: "death", src: "Thor: Love and Thunder", text: "Dies in the desert in her father's arms, which sets him against the gods." },
      { year: 2022, kind: "return", src: "Thor: Love and Thunder", text: "Gorr uses his one wish to bring her back." },
    ],
    "marc-spector-moon-knight": [
      { year: 2022, kind: "death", src: "Moon Knight", text: "Shot dead by Arthur Harrow." },
      { year: 2022, kind: "return", src: "Moon Knight", text: "The goddess Taweret helps him and Steven, who shares his body, back from the Egyptian afterlife." },
    ],
    "wade-wilson-deadpool": [
      { year: 2018, kind: "death", src: "Deadpool 2", text: "Takes a bullet meant for the young mutant Russell, wearing a collar that switches off his healing factor." },
      { year: 2018, kind: "return", src: "Deadpool 2", text: "Cable goes a few minutes back in time and saves him." },
    ],
    "zeus": [
      { year: 2022, kind: "faked", src: "Thor: Love and Thunder", text: "Seemingly killed by Thor with his own thunderbolt, but the mid-credits scene shows him alive." },
    ],
    "groot": [
      { year: 2014, kind: "death", src: "Guardians of the Galaxy", text: "The original Groot dies shielding the team." },
      { year: 2014, kind: "return", src: "Guardians of the Galaxy", text: "A new Groot grows from a cutting." },
    ],
    "no-way-home-villains-green-goblin-doc-ock-electro-sandman-lizard": [
      { year: 2002, kind: "death", src: "Spider-Man", text: "The Green Goblin dies in his own film." },
      { year: 2004, kind: "death", src: "Spider-Man 2", text: "Doctor Octopus dies in his own film." },
      { year: 2014, kind: "death", src: "The Amazing Spider-Man 2", text: "Electro dies in his own film." },
      { year: 2021, kind: "return", src: "Spider-Man: No Way Home", text: "Pulled into the MCU from just before their deaths, then cured and sent home." },
    ],
    "maria-rambeau": [
      { year: 2021, kind: "death", src: "WandaVision", text: "Revealed to have died of cancer between _Captain Marvel_ and _WandaVision_." },
    ],
    "sara-grey": [
      { year: 2026, kind: "death", src: "Spider-Man: Brand New Day", text: "Jean learns that Sara died after Damage Control kidnapped her." },
    ],
    "doctor-strange-variants-defender-sinister-earth-838-s-supreme": [
      { year: 2022, kind: "death", src: MOM, text: "All die in or just before the film." },
    ],
    "malekith": [
      { year: 2013, kind: "death", src: "Thor: The Dark World", text: "Crushed by his own ship in the final battle." },
    ],
    "elektra-natchios": [
      { year: 2016, kind: "death", src: "Marvel's Daredevil (season 2)", text: "Dies taking a blade meant for Matt Murdock." },
      { year: 2017, kind: "return", src: "Marvel's The Defenders", text: "Brought back by the Hand. A building later comes down on her, and what happened to her isn't shown." },
    ],
    "darren-cross-yellowjacket-m-o-d-o-k": [
      { year: 2015, kind: "faked", src: "Ant-Man", text: "Shrinks out of sight and is presumed dead, but lands in the Quantum Realm." },
      { year: 2023, kind: "return", src: "Ant-Man and the Wasp: Quantumania", text: "Turns up alive as M.O.D.O.K., rebuilt by Kang." },
      { year: 2023, kind: "death", src: "Ant-Man and the Wasp: Quantumania", text: "Dies helping to bring down Kang." },
    ],
    "j-a-r-v-i-s": [
      { year: 2015, kind: "faked", src: "Avengers: Age of Ultron", text: "Seems to be destroyed by Ultron, but has scattered himself across the internet. He then becomes part of Vision." },
      { year: 2026, kind: "death", src: "VisionQuest", text: "Deletes himself to save Vision and the other A.I.s." },
    ],
    "captain-carter-earth-838-peggy": [
      { year: 2022, kind: "death", src: MOM, text: "The Earth-838 Captain Carter is killed by Wanda with her own shield." },
      { year: 2024, kind: "death", src: "What If…?", text: "The animated Captain Carter gives her life in the last episode to save her team and the Watcher." },
    ],
    "f-r-i-d-a-y": [
      { year: 2026, kind: "faked", src: "VisionQuest", text: "Ultron throws her out of the Mindspace and seems to delete her, but it turns out he was saving her." },
    ],
  };

  // The Snap and its reversal, shown as one row each. Not counted in the chart.
  const SNAP = [
    { year: 2018, src: "Avengers: Infinity War", title: "The Snap",
      text: "Thanos wipes out half of all life with the Infinity Stones. These characters in the guide are turned to dust:" },
    { year: 2019, src: "Avengers: Endgame", title: "The Blip is reversed",
      text: "Bruce Banner's snap brings everyone back five years later, including all of them:" },
  ];

  /* ---------- building the list of events ---------- */

  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  function parseYears(v) {
    return (String(v).match(/\b(?:19|20)\d{2}\b/g) || []).map(Number);
  }

  // "Iron Man (2008) – killed in the arc reactor explosion." -> source + text
  function describe(c, year, howMany) {
    const d = String(c.deaths || "");
    let src = null;
    let text = d;
    const m = d.match(/^(.+?) \(([^)]*)\)\s*[–—-]\s*(.+)$/);
    if (m && (howMany === 1 || m[2].includes(String(year)))) {
      src = m[1];
      text = cap(m[3]);
      if (!/^\s*\d{4}\s*$/.test(m[2])) text = text.replace(/\.?$/, ` (${m[2]}).`);
    } else {
      const m2 = d.match(/^(.+?) \((\d{4})\)\.?$/);
      if (m2 && (c.appearances || []).some((a) => a.startsWith(m2[1]))) {
        src = m2[1];
        text = "";
      }
    }
    // "Daredevil: Born Again season 1, episode 1" -> group under the season, keep the episode in the text.
    const ep = src && src.match(/^(.*?),\s*(episode \d+)$/i);
    if (ep) {
      src = ep[1];
      text = `${cap(ep[2])}: ${text}`;
    }
    if (src && src.includes(DD) && !M.isBlank(c.doomsday)) text = c.doomsday;
    return { src, text };
  }

  function buildEvents() {
    const out = [];
    M.chars.forEach((c) => {
      const fixed = EXPLICIT[c.id];
      if (fixed) {
        fixed.forEach((e) => out.push({ c, year: e.year, kind: e.kind, src: e.src, text: e.dd ? c.doomsday : e.text }));
        return;
      }
      const years = parseYears(c.deathYear);
      if (!years.length) return;
      const presumed = /presumed|left open/i.test(String(c.deathYear)) || /^presumed/i.test(String(c.status));
      years.forEach((y) => {
        const d = describe(c, y, years.length);
        out.push({ c, year: y, kind: presumed ? "presumed" : "death", src: d.src, text: d.text });
      });
    });
    return out;
  }

  const EVENTS = buildEvents();
  const DUSTED = M.chars.filter((c) => /^yes/i.test(String(c.blipped)));

  // Everything a page needs. eventsFor(id) is one character's events, oldest first.
  M.TL = {
    KINDS, KIND, SNAP, EVENTS, DUSTED,
    eventsFor: (id) => EVENTS.filter((e) => e.c.id === id).sort((a, b) => a.year - b.year),
    wasDusted: (c) => DUSTED.includes(c),
  };
})();
