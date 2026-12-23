// What's coming after Avengers: Doomsday (next.html).
// checked: the day these dates were last gone over. Release dates move, so update it whenever you change the list.
// dated: [{ id, title, short, kind: "film" | "tv", when, where, own?, text, who?, cast?, first?, links?, minor? }]
//   when: "2027-01-13" for an exact day, "2027-03" for a month, "2027" when only the year is known.
//   own: set when it takes place outside the MCU's main story. short: the label in the year-at-a-glance grid.
//   who: [character ids]. cast: [[actor, role, character id or "", "reported"?]].
//   first: what to watch before it, [[title id, why]]. links: [[page address, label]]. minor: shown as one line.
// undated: [{ id, title, kind, text, first? }]. talk: [{ who: character id, text }]. off: [{ title, state, text }].
// moved: [{ title, dates: [[date, note?]] }], oldest first.
window.MCU_NEXT = {
  checked: "2026-12-22",

  kinds: { film: "Films", tv: "Series and specials" },

  dated: [
    {
      id: "brand-new-day-longer", kind: "film", when: "2026-12-29", where: "Netflix in the US",
      title: "Spider-Man: Brand New Day, the longer version", short: "Brand New Day",
      text: "Ten extra minutes, in theaters since December 4. Peter meets [[claire-temple|Claire Temple]] at a hospital and gets another scene with [[mj-michelle-jones-watson|MJ]]. The two new credits scenes matter more: Bill Metzger drives off with the device that switches off powers, and [[stephen-strange-doctor-strange|Strange]] tells [[wong|Wong]] that Doom is collecting everyone who could stop him.",
      links: [["credits.html#spider-man-brand-new-day", "Its credits scenes"]],
    },
    {
      id: "friendly-neighborhood-2", kind: "tv", when: "2027-01-13", where: "Disney+", own: true,
      title: "Your Friendly Neighborhood Spider-Man, season 2", short: "Spider-Man (animated)",
      text: "Ten animated episodes. Peter starts his second year of high school with the Venom symbiote attached to him, and his friends Lonnie, Harry, Nico and Gwen are all changing too. The Lizard, Rhino, Shocker and Electro show up.",
      first: [["your-friendly-neighborhood-spider-man", "Season 1, where Norman Osborn is his mentor and not Tony Stark."]],
    },
    {
      id: "daredevil-3", kind: "tv", when: "2027-03", where: "Disney+",
      title: "Daredevil: Born Again, season 3", short: "Daredevil",
      text: "The last season, eight episodes, set six months after season 2. Matt is in prison for being Daredevil and Fisk is in exile. Luke Cage has a big part. Danny Rand is back for the first time since the Netflix shows, and so is Elektra, who was last seen under a collapsing building.",
      who: ["matt-murdock-daredevil", "wilson-fisk-kingpin", "karen-page", "benjamin-poindexter-bullseye", "jessica-jones", "luke-cage", "danny-rand-iron-fist", "elektra-natchios"],
      first: [["daredevil-born-again", "Seasons 1 and 2."], ["marvels-the-defenders", "Daredevil, Jessica, Luke and Danny's one team-up, and the last of Elektra."], ["marvels-daredevil", "All three seasons, if you have the time. Fisk, Karen and Bullseye start here."]],
    },
    {
      id: "beyond-the-spider-verse", kind: "film", when: "2027-06-18", where: "Theaters", own: true,
      title: "Spider-Man: Beyond the Spider-Verse", short: "Beyond the Spider-Verse",
      text: "The last of Sony's three animated films. It starts right on the cliffhanger: [[miles-morales|Miles]] is stuck on Earth-42, where the local Miles is the Prowler, and he has to get home to save his family from the Spot. When Sony put Brand New Day's credits scene online this month, it ran straight into footage from this. Kevin Feige says Miles will join the live-action films once it's out.",
      who: ["miles-morales", "gwen-stacy-spider-woman", "miguel-o-hara-spider-man-2099"],
      first: [["into-the-spider-verse", "How Miles got his powers."], ["across-the-spider-verse", "Ends halfway through the story."]],
    },
    {
      id: "marvel-zombies-winter-soldier", kind: "tv", when: "2027-10", where: "Disney+", own: true,
      title: "Marvel Zombies: The Winter Soldier", short: "Zombies: Winter Soldier",
      text: "The first of three animated Halloween specials, two episodes each. The title points to Bucky, who wasn't in the first season.",
      first: [["what-if", "Season 1, episode 5, where the zombies start."], ["marvel-zombies", "Four episodes, with an ending that needs explaining."]],
    },
    {
      id: "secret-wars", kind: "film", when: "2027-12-17", where: "Theaters",
      title: "Avengers: Secret Wars", short: "Secret Wars",
      text: "The sequel to Doomsday, by the same directors and writers, and the end of the Multiverse Saga. Doom rules Battleworld, and hardly anyone on it remembers their old life. Kevin Feige says it will leave a \"streamlined, simplified, single universe\" for the films after it. The main shoot starts on January 6 in England and should take about six months.",
      cast: [
        ["Robert Downey Jr.", "Doctor Doom", "victor-von-doom-doctor-doom"],
        ["Chris Evans", "Steve Rogers, now the gladiator Nomad", "steve-rogers"],
        ["Pedro Pascal", "Reed Richards, Doom's herald", "reed-richards-mister-fantastic"],
        ["Vanessa Kirby", "Sue Storm", "sue-storm-invisible-woman"],
        ["Ebon Moss-Bachrach", "Ben Grimm", "ben-grimm-the-thing"],
        ["Joseph Quinn", "Johnny Storm", "johnny-storm-human-torch"],
        ["Anthony Mackie", "Sam Wilson", "sam-wilson-captain-america"],
        ["Florence Pugh", "Yelena Belova", "yelena-belova"],
        ["Letitia Wright", "Shuri", "shuri-black-panther"],
        ["Simu Liu", "Shang-Chi", "shang-chi"],
        ["Benedict Cumberbatch", "Stephen Strange", "stephen-strange-doctor-strange"],
        ["Hayley Atwell", "Peggy Carter", "peggy-carter"],
        ["Paul Bettany", "Vision", "vision"],
        ["Samuel L. Jackson", "Nick Fury", "nick-fury"],
        ["Sadie Sink", "Jean Grey", "jean-grey-mcu", "reported"],
        ["Ryan Gosling", "Ghost Rider", "", "reported"],
        ["Noah Jupe", "Role not announced", ""],
      ],
      first: [["avengers-doomsday", "It carries straight on from here."], ["the-fantastic-four-first-steps", "Who the Fantastic Four were before Doom rewrote them."], ["loki", "Whose heart is powering Battleworld, and how he got to be that important."], ["visionquest", "Where Vision is now."], ["spider-man-brand-new-day", "Introduces Jean Grey."]],
      links: [["doomsday.html#next", "Threads left open, and everyone linked to it"], ["predictions.html", "Make your predictions"], ["comics.html#read", "The comics to read first"]],
    },
    {
      id: "x-men-97-3", kind: "tv", when: "2027", where: "Disney+", own: true,
      title: "X-Men '97, season 3", short: "X-Men '97",
      text: "No month yet. Season 2 left Graydon Creed, who hates mutants, elected president, and Mystique disguised as the head of the government's own mutant team.",
      first: [["x-men-97", "Seasons 1 and 2. The 1990s cartoon before them helps, but you can manage without."]],
    },
    {
      id: "x-men", kind: "film", when: "2028-05-05", where: "Theaters",
      title: "X-Men", short: "X-Men",
      text: "The start of Phase Seven and of what Feige calls the Mutant Saga. It has no proper title yet. The cast is new and younger than Fox's was. Only Sadie Sink's Jean Grey is already in the MCU. Jake Schreier of {{thunderbolts|Thunderbolts*}} directs.",
      cast: [
        ["Sadie Sink", "Jean Grey", "jean-grey-mcu"],
        ["Kit Connor", "Cyclops", ""],
        ["Maya Boyd", "Storm", ""],
        ["Inde Navarrette", "Rogue", ""],
        ["Samara Weaving", "Emma Frost", ""],
        ["Christopher Abbott", "Professor X", ""],
        ["Adam Driver", "Mister Sinister", ""],
        ["Asa Germann", "Angel", "", "reported"],
        ["Ben Wang", "Iceman", "", "reported"],
      ],
      first: [["spider-man-brand-new-day", "Jean Grey's first film."], ["avengers-doomsday", "The older X-Men's last stand."]],
    },
    {
      id: "ghost-rider", kind: "film", when: "2028-07-28", where: "Theaters",
      title: "Ghost Rider", short: "Ghost Rider",
      text: "Ryan Gosling said he wanted this part back in 2022. He plays Johnny Blaze, and Shawn Levy of {{deadpool-and-wolverine|Deadpool & Wolverine}} directs. Filming should start in New York in 2027. He's reported to turn up in Secret Wars first.",
      first: [["ghost-rider", "Only if you're curious. The Nicolas Cage films have the same character but aren't connected."]],
    },
    {
      id: "black-panther-3", kind: "film", when: "2028-12-15", where: "Theaters",
      title: "Black Panther III", short: "Black Panther III",
      text: "Ryan Coogler writes and directs again. David Jonsson plays [[toussaint-t-challa-ii|Toussaint]], T'Challa's son, grown up and taking over as Black Panther. Denzel Washington has a part Coogler wrote for him, and [[shuri-black-panther|Shuri]] and [[m-baku|M'Baku]] are back.",
      first: [["black-panther", "T'Challa's story."], ["black-panther-wakanda-forever", "Introduces Toussaint, in the credits scene."]],
    },
    {
      id: "zodiac", kind: "tv", when: "2028", where: "Disney+",
      title: "Zodiac", short: "Zodiac",
      text: "A spy thriller about two agents who hunt targets with special abilities, announced in October 2026. It films in London from early 2027. In the comics, Zodiac is a crime ring of twelve people who each take a star sign.",
    },
    { id: "friendly-neighborhood-3", kind: "tv", when: "2028", where: "Disney+", own: true, minor: true, title: "Your Friendly Neighborhood Spider-Man, season 3", short: "Spider-Man (animated)", text: "Marvel wants a season a year." },
    { id: "x-men-97-4", kind: "tv", when: "2028", where: "Disney+", own: true, minor: true, title: "X-Men '97, season 4", short: "X-Men '97", text: "Scripts were being written in May 2026." },
    { id: "marvel-zombies-fist-of-khonshu", kind: "tv", when: "2028-10", where: "Disney+", own: true, minor: true, title: "Marvel Zombies: The Fist of Khonshu", short: "Zombies: Fist of Khonshu", text: "The second Halloween special. The name belongs to Moon Knight." },
    { id: "marvel-2029-a", kind: "film", when: "2029-05-04", where: "Theaters", minor: true, title: "An unnamed Marvel Studios film", short: "Unnamed film", text: "Disney has booked the date and hasn't said what for." },
    { id: "marvel-2029-b", kind: "film", when: "2029-07-13", where: "Theaters", minor: true, title: "An unnamed Marvel Studios film", short: "Unnamed film", text: "" },
    { id: "marvel-2029-c", kind: "film", when: "2029-11-09", where: "Theaters", minor: true, title: "An unnamed Marvel Studios film", short: "Unnamed film", text: "" },
    { id: "marvel-zombies-last-guardian", kind: "tv", when: "2029-10", where: "Disney+", own: true, minor: true, title: "Marvel Zombies: The Last Guardian", short: "Zombies: Last Guardian", text: "The third and last special." },
    { id: "friendly-neighborhood-4", kind: "tv", when: "2029", where: "Disney+", own: true, minor: true, title: "Your Friendly Neighborhood Spider-Man, season 4", short: "Spider-Man (animated)", text: "Work on it began in October 2026." },
  ],

  // Doomsday at home hasn't been announced, so the page works it out from the last four films: [title id, opened, to buy, on Disney+].
  home: {
    film: "avengers-doomsday", opened: "2026-12-18",
    last: [
      ["deadpool-and-wolverine", "2024-07-26", "2024-10-01", "2024-11-12"],
      ["captain-america-brave-new-world", "2025-02-14", "2025-04-15", "2025-05-28"],
      ["thunderbolts", "2025-05-02", "2025-07-01", "2025-08-27"],
      ["the-fantastic-four-first-steps", "2025-07-25", "2025-09-23", "2025-11-05"],
    ],
  },

  undated: [
    { id: "shang-chi-2", kind: "film", title: "A second Shang-Chi film", text: "Announced in December 2021. Destin Daniel Cretton is directing, and writing it with David Callaham, who said in November 2026 that it was early days but there had been \"some real movement\".", first: "shang-chi" },
    { id: "spider-man-5", kind: "film", title: "Tom Holland's next Spider-Man film", text: "{{spider-man-brand-new-day|Brand New Day}} was planned as the first of three. In July 2026 Feige said Holland and Zendaya were taking a break before anything gets settled.", first: "spider-man-brand-new-day" },
    { id: "nova", kind: "film", title: "Nova", text: "Richard Rider, a human in the space police called the Nova Corps. It spent three years as a planned series. Now Michael Waldron is writing it as a film, and wants to direct.", first: "guardians-of-the-galaxy" },
    { id: "deadpool-x-men", kind: "film", title: "Deadpool with the X-Men", text: "Ryan Reynolds has been writing a team film with three or four X-Men characters and Deadpool in a supporting part. There's no director yet.", first: "deadpool-and-wolverine" },
    { id: "armor-wars", kind: "film", title: "Armor Wars", text: "[[james-rhodey-rhodes-war-machine|Rhodey]] against people using Tony Stark's stolen technology. Announced as a series in 2020, turned into a film in 2022, and moving slowly since.", first: "secret-invasion" },
    { id: "fantastic-four-2", kind: "film", title: "A second Fantastic Four film", text: "Reported in June 2025. Matt Shakman, who directed the first, has since signed on to a _Planet of the Apes_ film.", first: "the-fantastic-four-first-steps" },
    { id: "spider-verse-spin-offs", kind: "film", title: "Spider-Women and Spider-Punk", text: "Two animated Sony films meant to come after _Beyond the Spider-Verse_. Daniel Kaluuya, the voice of Spider-Punk, is co-writing his.", first: "across-the-spider-verse" },
  ],

  talk: [
    { who: "stephen-strange-doctor-strange", text: "Benedict Cumberbatch said in January 2025 that he'd be back for a third film of his own." },
    { who: "sam-wilson-captain-america", text: "Anthony Mackie wants to play him for another ten years, and hopes for a second Captain America film after Secret Wars." },
    { who: "thor-odinson", text: "Chris Hemsworth has talked about a last film to \"close the book\". Taika Waititi wouldn't be the one directing it." },
    { who: "peter-quill-star-lord", text: "Vol. 3 ends by promising he'll return. Chris Pratt said in January 2026 that he'd taken an idea to Feige." },
    { who: "marc-spector-moon-knight", text: "There's no second season planned. In February 2025 Marvel said he'd come back in something else." },
    { who: "vision", text: "After {{visionquest|VisionQuest}}, Marvel was talking about where its characters go next." },
    { who: "agatha-harkness", text: "Marvel said in February 2025 that it wanted a second season, once there was a good enough story." },
    { who: "mephisto", text: "In July 2025 he was reported to be the next big villain. He's only been in {{ironheart|Ironheart}} so far." },
  ],

  off: [
    { title: "Blade", state: "Believed canceled, July 2026", text: "Seven years, two directors and seven writers. Mahershala Ali has moved on." },
    { title: "Wonder Man, season 2", state: "Canceled, July 2026", text: "Marvel renewed it in March and dropped it four months later, just before the writers' room was due to open." },
    { title: "Spider-Noir, season 2", state: "Canceled, September 2026", text: "It won five Emmys, and still got only one season." },
    { title: "Okoye's own series", state: "Dropped by February 2025", text: "An origin story for [[okoye|Okoye]], who leads Wakanda's royal guard." },
    { title: "Strange Academy", state: "On hold since February 2025", text: "[[wong|Wong]] running a school for young magicians." },
    { title: "Terror Inc.", state: "On hold since February 2025", text: "From a comic about a hired killer who replaces his own body parts with other people's." },
  ],

  moved: [
    { title: "Avengers: Doomsday", dates: [["2025-05-02", "as The Kang Dynasty"], ["2026-05-01"], ["2026-12-18"]] },
    { title: "Avengers: Secret Wars", dates: [["2025-11-07"], ["2026-05-01"], ["2027-05-07"], ["2027-12-17"]] },
    { title: "Spider-Man: Beyond the Spider-Verse", dates: [["2024-03-29"], ["2027-06-04"], ["2027-06-25"], ["2027-06-18"]] },
    { title: "Blade", dates: [["2023-11-03"], ["2024-09-06"], ["2025-02-14"], ["2025-11-07"], ["", "off the calendar"]] },
  ],

  saga: [
    "Secret Wars closes the Multiverse Saga. After it come three more Phases, which Feige calls the Mutant Saga, with the X-Men at the center.",
    "In 2025 Marvel said it was aiming for one to three films a year and about one live-action series. A few years earlier it had been making up to four of each.",
  ],
};
