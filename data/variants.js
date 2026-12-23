/* Who is from which world, and who else is them somewhere else.
   Used by character pages, the multiverse page, the home page's Universe filter and search.

   w    the world: an id from data/multiverse.js ("earth-838"), or one of its parts ("what-if:zombies").
        "battleworld" is Doom's world.
   to   where they ended up, if they left home for good.
   as   the name to show, if it isn't the person's own.
   by   who plays them. Leave out if nobody is credited, or it's a child who isn't already in the guide.
   t    where to see them: a title id. Leave out if the world or its part already says it.
   note a sentence or two. Markup as everywhere: _Title_, [[character-id|text]], {{title-id|text}}.

   homes   character pages. A page that isn't here is from Earth-616, and never left it for good.
           Pages about several people have a list of `members`.
   people  everyone with more than one version. `who` lists the versions: a page ("character-id"), someone
           on a page about several people ("character-id#Name"), or { as, by, w, to, t, note } for a version
           with no page of its own.

   The "universe" text in characters.js and marvel-characters.json is made from `homes`.
   After changing it, run  node tools/set-worlds.js  and then  node tools/check-site.js. */
window.MCU_VARIANTS = {
  homes: {
    /* ---------- Earth-616, but not for good, or not quite what they say ---------- */
    "steve-rogers": { w: "earth-616", to: "earth-828", note: `A Loki variant moved him and Peggy to Earth-828 to hide them from the TVA.` },
    "peggy-carter": { w: "earth-616", to: "earth-828", note: `A Loki variant moved her and Steve to Earth-828 to hide them from the TVA.` },
    "monica-rambeau-photon": { w: "earth-616", to: "binary", note: `She closed the hole between two universes from the wrong side.` },
    "adrian-toomes-vulture": { w: "earth-616", to: "earth-688", note: `Strange's spell in {{spider-man-no-way-home|No Way Home}} dropped him there.` },
    "quentin-beck-mysterio": { w: "earth-616", note: `He says he's from Earth-833. He made it up.` },

    /* ---------- Earth-828 ---------- */
    "victor-von-doom-doctor-doom": { w: "earth-828" },
    "reed-richards-mister-fantastic": { w: "earth-828" },
    "sue-storm-invisible-woman": { w: "earth-828" },
    "johnny-storm-human-torch": { w: "earth-828" },
    "ben-grimm-the-thing": { w: "earth-828" },
    "franklin-richards": { w: "earth-828" },
    "valeria-malachi-von-doom": { w: "earth-828" },
    "harvey-elder-mole-man": { w: "earth-828" },
    "galactus": { w: "earth-828", note: `He's older than the universe he turns up in.` },
    "shalla-bal-silver-surfer": { w: "earth-828", note: `Her own planet is Zenn-La.` },
    "james-rogers": { w: "earth-828", note: `He grew up here. His parents are from Earth-616.` },
    "doom-s-witches": { w: "earth-828", note: `They serve Doom in Latveria. He says that he found one of them in the land of the dead.` },

    /* ---------- Earth-10005 ---------- */
    "professor-charles-xavier": { w: "earth-10005" },
    "erik-lehnsherr-magneto": { w: "earth-10005" },
    "scott-summers-cyclops": { w: "earth-10005" },
    "hank-mccoy-beast": { w: "earth-10005" },
    "kurt-wagner-nightcrawler": { w: "earth-10005" },
    "raven-darkholme-mystique": { w: "earth-10005" },
    "colossus": { w: "earth-10005" },
    "wade-wilson-deadpool": { w: "earth-10005" },
    "cable": { w: "earth-10005", note: `He comes from its future.` },
    "cassandra-nova": { w: "earth-10005", to: "void", note: `Charles Xavier's twin. The TVA sent her to the Void, and she took it over.` },
    "other-fox-x-men-jean-grey-storm-rogue-etc": {
      members: [
        { as: "Jean Grey", w: "earth-10005", by: "Famke Janssen, then Sophie Turner", t: "x-men", note: `She becomes the Phoenix twice, in {{x-men-the-last-stand|The Last Stand}} and in {{dark-phoenix|Dark Phoenix}}.` },
        { as: "Storm", w: "earth-10005", by: "Halle Berry, then Alexandra Shipp", t: "x-men", note: `She takes over the school in {{x-men-the-last-stand|The Last Stand}}.` },
        { as: "Rogue", w: "earth-10005", by: "Anna Paquin", t: "x-men", note: `She takes the "cure" in {{x-men-the-last-stand|The Last Stand}}.` },
      ],
    },

    /* ---------- other worlds Fox and New Line made ---------- */
    "logan-wolverine": { w: "worst-wolverine", to: "earth-10005", note: `Wade brought him to replace the Logan who died in {{logan|Logan}}.` },
    "remy-lebeau-gambit": { w: "unnamed:void", to: "earth-10005", note: `{{deadpool-and-wolverine|Deadpool & Wolverine}} finds him in the Void, and he doesn't know himself. By Doomsday he's one of Earth-10005's X-Men.` },
    "johnny-storm-human-torch-fox-version": { w: "fox-ff", to: "void", note: `The TVA pruned him.` },
    "void-survivors-elektra-blade-x-23": {
      members: [
        { as: "Elektra", w: "elektra", to: "void", by: "Jennifer Garner", t: "deadpool-and-wolverine", note: `Pruned along with her world's Daredevil.` },
        { as: "Blade", w: "blade", to: "void", by: "Wesley Snipes", t: "deadpool-and-wolverine", note: `Pruned some time after his three films.` },
        { as: "Laura (X-23)", w: "earth-10005", by: "Dafne Keen", t: "logan", note: `The same Laura as in {{logan|Logan}}, some years on. She gets out of the Void and makes it to Wade's party.` },
      ],
    },

    /* ---------- Sony's worlds ---------- */
    "peter-parker-spider-man-tobey-maguire": { w: "raimi" },
    "mary-jane-watson": { w: "raimi" },
    "peter-parker-spider-man-andrew-garfield": { w: "webb" },
    "gwen-stacy": { w: "webb" },
    "no-way-home-villains-green-goblin-doc-ock-electro-sandman-lizard": {
      members: [
        { as: "Green Goblin", w: "raimi", by: "Willem Dafoe", t: "spider-man-2002", note: `Norman Osborn, who dies on his own glider.` },
        { as: "Doctor Octopus", w: "raimi", by: "Alfred Molina", t: "spider-man-2", note: `Otto Octavius, who drowns his own machine to save the city.` },
        { as: "Sandman", w: "raimi", by: "Thomas Haden Church", t: "spider-man-3", note: `Flint Marko, who shot Uncle Ben by accident.` },
        { as: "Lizard", w: "webb", by: "Rhys Ifans", t: "the-amazing-spider-man", note: `Dr. Curt Connors, who wanted his arm back.` },
        { as: "Electro", w: "webb", by: "Jamie Foxx", t: "the-amazing-spider-man-2", note: `Max Dillon, whom nobody ever noticed.` },
      ],
    },
    "j-jonah-jameson": {
      members: [
        { as: "The MCU's Jameson", w: "earth-616", by: "J. K. Simmons", t: "spider-man-far-from-home", note: `Runs TheDailyBugle.net, and tells the world who Spider-Man is.` },
        { as: "The Raimi films' Jameson", w: "raimi", by: "J. K. Simmons", t: "spider-man-2002", note: `Edits a newspaper, shouts, and buys Peter's photos.` },
      ],
    },
    "eddie-brock-venom": { w: "earth-688", note: `Strange's spell pulled him to Earth-616 for a while, and he left a piece of the symbiote behind.` },
    "cletus-kasady-carnage": { w: "earth-688" },
    "michael-morbius": { w: "earth-688" },
    "sergei-kravinoff-kraven": { w: "earth-688" },
    "miles-morales": { w: "spider-verse:1610" },
    "gwen-stacy-spider-woman": { w: "spider-verse:65" },
    "miguel-o-hara-spider-man-2099": { w: "spider-verse:928" },

    /* ---------- Marvel Studios' other worlds ---------- */
    "tony-stark-variant-stark-solutions": { w: "earth-1438", to: "battleworld", note: `He got out in an escape pod as an incursion took his world.` },
    "america-chavez": { w: "utopian-parallel", to: "earth-616", note: `She stays at Kamar-Taj to learn magic.` },
    "earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x": {
      members: [
        { as: "Black Bolt", w: "earth-838", by: "Anson Mount", t: "doctor-strange-in-the-multiverse-of-madness", note: `One whisper from him kills. Wanda takes away his mouth.` },
        { as: "Reed Richards", w: "earth-838", by: "John Krasinski", t: "doctor-strange-in-the-multiverse-of-madness", note: `The smartest man alive, who tells Wanda how to beat Black Bolt.` },
        { as: "Maria Rambeau", w: "earth-838", by: "Lashana Lynch", t: "doctor-strange-in-the-multiverse-of-madness", note: `Captain Marvel, in Carol's place.` },
        { as: "Professor X", w: "earth-838", by: "Patrick Stewart", t: "doctor-strange-in-the-multiverse-of-madness", note: `He speaks up for Strange, and Wanda kills him inside her own mind.` },
      ],
    },
    "captain-carter-earth-838-peggy": {
      members: [
        { as: "The Illuminati's Captain Carter", w: "earth-838", by: "Hayley Atwell", t: "doctor-strange-in-the-multiverse-of-madness", note: `Wanda kills her with her own shield.` },
        { as: "The Watcher's Captain Carter", w: "what-if:captain-carter", by: "Hayley Atwell", note: `The heart of the show for three seasons. She dies in the last episode to save the Watcher and her friends.` },
      ],
    },
    "doctor-strange-variants-defender-sinister-earth-838-s-supreme": {
      members: [
        { as: "Defender Strange", w: "earth-617", by: "Benedict Cumberbatch", t: "doctor-strange-in-the-multiverse-of-madness", note: `Dies trying to take America Chavez's power. Our Strange borrows his body later.` },
        { as: "Supreme Strange", w: "earth-838", by: "Benedict Cumberbatch", t: "doctor-strange-in-the-multiverse-of-madness", note: `Used the Darkhold to look for a way to beat Thanos, destroyed another universe by doing it, and was executed by the Illuminati.` },
        { as: "Sinister Strange", w: "incursion", by: "Benedict Cumberbatch", t: "doctor-strange-in-the-multiverse-of-madness", note: `Alone in the ruins of his world with the Darkhold and a third eye.` },
        { as: "Strange Supreme", w: "what-if:strange-supreme", by: "Benedict Cumberbatch", note: `Swallows monsters for centuries to become strong enough to save Christine.` },
      ],
    },
    "kahhori": { w: "what-if:kahhori" },

    /* ---------- branches, and the people the TVA took from them ---------- */
    "gamora-2014-variant": { w: "branches:2014", to: "earth-616", note: `She came to 2023 with her father's army, turned on him, and stayed.` },
    "loki-2012-variant-god-of-stories": { w: "branches:2012", to: "end-of-time", note: `He got away with the Tesseract, and the TVA caught him.` },
    "sylvie": { w: "branches:sylvie", note: `She escaped from the TVA as a girl, and hid in one apocalypse after another.` },
    "other-loki-variants-classic-kid-boastful-alligator": {
      members: [
        { as: "Classic Loki", w: "branches:lokis", to: "void", by: "Richard E. Grant", note: `Hid from Thanos, and lived alone for years until he missed his brother.` },
        { as: "Kid Loki", w: "branches:lokis", to: "void", note: `His crime was killing Thor.` },
        { as: "Boastful Loki", w: "branches:lokis", to: "void", by: "DeObia Oparei", note: `Says he beat the Avengers and took all six Infinity Stones.` },
        { as: "Alligator Loki", w: "branches:lokis", to: "void", note: `Ate the wrong neighbor's cat.` },
        { as: "President Loki", w: "branches:lokis", to: "void", by: "Tom Hiddleston", note: `Turns up with an army, and loses a hand to the alligator.` },
      ],
    },
    "mobius-m-mobius": { w: "branches:tva", to: "tva", note: `The TVA took him from a life of his own, and made him forget it.` },
    "hunter-b-15-verity-willis": { w: "branches:tva", to: "tva", note: `The TVA took her from a life of her own, and made her forget it.` },
    "ouroboros-o-b": { w: "branches:tva", to: "tva", note: `The TVA took him from a life of his own, and made him forget it.` },
    "ravonna-renslayer": { w: "branches:tva", to: "void", note: `The TVA took her from a life of her own, and in the end it pruned her too.` },
    "mr-paradox": { w: "tva" },
    "miss-minutes": { w: "tva", note: `He Who Remains made her.` },
    "kang-he-who-remains-variants": {
      members: [
        { as: "He Who Remains", w: "branches:kangs", to: "end-of-time", by: "Jonathan Majors", t: "loki", note: `Won his variants' war, built the TVA to stop another, and waited at the end of time for someone to take over.` },
        { as: "Kang the Conqueror", w: "branches:kangs", to: "quantum-realm", by: "Jonathan Majors", note: `The other Kangs were so afraid of him that they threw him out of time.` },
        { as: "Victor Timely", w: "branches:timely", by: "Jonathan Majors", note: `An inventor who shows off his Temporal Loom at the 1893 World's Fair.` },
        { as: "Immortus, Rama-Tut and Centurion", w: "branches:kangs", by: "Jonathan Majors", note: `The three who call the Council of Kangs together after the Conqueror falls.` },
      ],
    },

    /* ---------- outside the universes ---------- */
    "uatu-the-watcher": { w: "watchers" },
    "dormammu": { w: "dark-dimension" },
    "clea": { w: "dark-dimension", note: `She comes to Earth-616 to fetch Strange.` },

    /* ---------- Battleworld ---------- */
    "red-hulk-army": { w: "battleworld", note: `Marvel hasn't said where they were from before Doom made it.` },
    "devil-dinosaur": { w: "battleworld", note: `Marvel hasn't said where it was from before Doom made it.` },
  },

  people: [
    /* ---------- Spider-Man's people ---------- */
    {
      name: "Peter Parker", aka: "Spider-Man", note: `{{across-the-spider-verse|Across the Spider-Verse}} has hundreds more.`,
      who: [
        "peter-parker-spider-man-tom-holland",
        "peter-parker-spider-man-tobey-maguire",
        "peter-parker-spider-man-andrew-garfield",
        { as: "The Peter of Miles' world", w: "spider-verse:1610", by: "Chris Pine", t: "into-the-spider-verse", note: `The Kingpin kills him, and Miles sees it.` },
        { as: "Peter B. Parker", w: "spider-verse:616b", by: "Jake Johnson", t: "into-the-spider-verse", note: `Tired, divorced, and the best teacher Miles could have had.` },
        { as: "Spider-Man Noir", w: "spider-verse:others", by: "Nicolas Cage", t: "into-the-spider-verse", note: `From a black-and-white 1933.` },
        { as: "Peter Porker, Spider-Ham", w: "spider-verse:others", by: "John Mulaney", t: "into-the-spider-verse", note: `A cartoon pig.` },
        { as: "Gwen's Peter", w: "spider-verse:65", by: "Jack Quaid", t: "across-the-spider-verse", note: `He turned himself into the Lizard, and died. Gwen's father blames Spider-Woman.` },
        { as: "The Spider-Society's Peters", w: "spider-verse:others", by: "Andy Samberg, Josh Keaton, Yuri Lowenthal and Nic Novicki", t: "across-the-spider-verse", note: `Some of the others in Miguel's headquarters: the Scarlet Spider, the Peters of _The Spectacular Spider-Man_ and of the PlayStation games, and one made of LEGO.` },
        { w: "what-if:zombies", by: "Hudson Thames", t: "what-if", note: `Gets away to Wakanda with [[t-challa-black-panther|T'Challa]] and Scott Lang's living head. He dies in {{marvel-zombies|Marvel Zombies}}.` },
        { w: "yfn-spider-man", by: "Hudson Thames", note: `Fifteen, with Norman Osborn for a mentor.` },
        { as: "Ben Reilly, the Spider", w: "spider-noir", by: "Nicolas Cage", note: `An aging private eye in 1933, who used to be the Spider.` },
        { w: "x-men-97", note: `The Spider-Man of the 1994 cartoon _Spider-Man_. He's out of costume, and he's found Mary Jane.` },
      ],
    },
    {
      name: "Miles Morales", aka: "Spider-Man",
      who: [
        "miles-morales",
        { as: "Miles G. Morales, the Prowler", w: "spider-verse:42", by: "Jharrel Jerome", t: "across-the-spider-verse", note: `The spider meant for him bit the other Miles.` },
      ],
    },
    {
      name: "Miguel O'Hara", aka: "Spider-Man 2099",
      who: [
        "miguel-o-hara-spider-man-2099",
        { as: "The Miguel with a daughter", w: "spider-verse:others", t: "across-the-spider-verse", note: `He was killed, so our Miguel moved in and took his place. Then that whole universe fell apart.` },
      ],
    },
    {
      name: "Aaron Davis", aka: "the Prowler", note: `Miles' uncle.`,
      who: [
        { w: "earth-616", by: "Donald Glover", t: "spider-man-homecoming", note: `Tells Spider-Man where to find the arms dealers, because he has a nephew in the neighborhood. Glover is also the Prowler in Miguel's cage in {{across-the-spider-verse|Across the Spider-Verse}}.` },
        { w: "spider-verse:1610", by: "Mahershala Ali", t: "into-the-spider-verse", note: `The Kingpin's man, who can't bring himself to kill Miles.` },
        { w: "spider-verse:42", by: "Mahershala Ali", t: "across-the-spider-verse", note: `Alive here, and at Miles G.'s side.` },
      ],
    },
    {
      name: "Gwen Stacy", aka: "Spider-Woman",
      who: [
        "gwen-stacy",
        "gwen-stacy-spider-woman",
        { w: "raimi", by: "Bryce Dallas Howard", t: "spider-man-3", note: `Peter's classmate, whom he uses to make Mary Jane jealous.` },
        { as: "Gwen Stacy, Ghost-Spider", w: "yfn-spider-man", by: "Dalila Bela", note: `Joins in season 2.` },
      ],
    },
    {
      name: "Mary Jane Watson", aka: "MJ",
      who: [
        "mj-michelle-jones-watson",
        "mary-jane-watson",
        { as: "Mary Jane Parker", w: "spider-verse:1610", by: "Zoë Kravitz", t: "into-the-spider-verse", note: `The widow of Miles' world's Peter.` },
        { as: "Peter B.'s Mary Jane", w: "spider-verse:616b", by: "Zoë Kravitz, then Melissa Sturm", t: "across-the-spider-verse", note: `They split up, and found their way back. They have a baby, Mayday.` },
        { as: "MJ", w: "spider-verse:65", by: "Nicole Delaney", t: "across-the-spider-verse", note: `Plays in Gwen's band.` },
        { w: "x-men-97", note: `The 1994 cartoon _Spider-Man_ ended with Peter still looking for her. Here they're together.` },
      ],
    },
    {
      name: "May Parker", aka: "Aunt May",
      who: [
        "may-parker",
        { w: "raimi", by: "Rosemary Harris", t: "spider-man-2002", note: `Gives Peter the sort of advice Ben used to.` },
        { w: "webb", by: "Sally Field", t: "the-amazing-spider-man", note: `Studies nursing to help pay the bills.` },
        { w: "spider-verse:1610", by: "Lily Tomlin", t: "into-the-spider-verse", note: `Takes in every Spider-Person who turns up at her door.` },
        { w: "spider-verse:65", by: "Elizabeth Perkins", t: "across-the-spider-verse" },
        { w: "yfn-spider-man", by: "Kari Wahlgren" },
      ],
    },
    {
      name: "Ben Parker", aka: "Uncle Ben", note: `The MCU has never shown its own.`,
      who: [
        { w: "raimi", by: "Cliff Robertson", t: "spider-man-2002", note: `"With great power comes great responsibility." The Sandman shot him by accident.` },
        { w: "webb", by: "Martin Sheen", t: "the-amazing-spider-man", note: `Killed by a robber Peter had let go.` },
        { w: "earth-688", by: "Adam Scott", t: "madame-web", note: `A paramedic in 2003, whose sister-in-law is about to have a baby.` },
      ],
    },
    {
      name: "Harry Osborn",
      who: [
        { w: "raimi", by: "James Franco", t: "spider-man-2002", note: `Hates Spider-Man for his father's death, finds out who he is, and dies saving him.` },
        { w: "webb", by: "Dane DeHaan", t: "the-amazing-spider-man-2", note: `Dying of his father's illness, he becomes the Green Goblin. Gwen dies in his fight with Peter.` },
        { w: "yfn-spider-man", by: "Zeno Robinson", note: `An influencer, and Spider-Man's helper.` },
      ],
    },
    {
      name: "Norman Osborn", aka: "the Green Goblin",
      who: [
        "no-way-home-villains-green-goblin-doc-ock-electro-sandman-lizard#Green Goblin",
        { w: "webb", by: "Chris Cooper", t: "the-amazing-spider-man-2", note: `Dies of the illness he passed on to Harry.` },
        { as: "Green Goblin", w: "spider-verse:1610", by: "Jorma Taccone", t: "into-the-spider-verse", note: `A huge winged monster who works for the Kingpin.` },
        { w: "yfn-spider-man", by: "Colman Domingo", note: `Peter's mentor, where Tony Stark would have been.` },
      ],
    },
    {
      name: "Otto Octavius", aka: "Doctor Octopus",
      who: [
        "no-way-home-villains-green-goblin-doc-ock-electro-sandman-lizard#Doctor Octopus",
        { as: "Dr. Olivia Octavius", w: "spider-verse:1610", by: "Kathryn Hahn", t: "into-the-spider-verse", note: `Runs Alchemax, and the Kingpin's collider.` },
        { w: "yfn-spider-man", by: "Hugh Dancy", note: `Sells his inventions to criminals.` },
      ],
    },
    {
      name: "Flint Marko", aka: "Sandman",
      who: [
        "no-way-home-villains-green-goblin-doc-ock-electro-sandman-lizard#Sandman",
        { w: "spider-noir", by: "Jack Huston", note: `A First World War veteran, and a nightclub singer's bodyguard.` },
      ],
    },
    {
      name: "Curt Connors", aka: "the Lizard",
      who: [
        "no-way-home-villains-green-goblin-doc-ock-electro-sandman-lizard#Lizard",
        { w: "raimi", by: "Dylan Baker", t: "spider-man-2", note: `Peter's professor. The films ended before he could become the Lizard.` },
        { as: "Dr. Carla Connors", w: "yfn-spider-man", by: "Zehra Fazal", note: `A scientist at Oscorp, where Peter is an intern.` },
      ],
    },
    {
      name: "Eddie Brock", aka: "Venom",
      who: [
        "eddie-brock-venom",
        { w: "raimi", by: "Topher Grace", t: "spider-man-3", note: `A rival photographer who hates Peter, and gets the suit Peter threw off.` },
        { w: "yfn-spider-man", by: "Josh Keaton", note: `A reporter at the Daily Bugle.` },
      ],
    },
    {
      name: "Mac Gargan", aka: "Scorpion",
      who: [
        "mac-gargan-scorpion",
        { as: "Scorpion", w: "spider-verse:1610", by: "Joaquín Cosío", t: "into-the-spider-verse", note: `One of the Kingpin's enforcers.` },
        { w: "yfn-spider-man", by: "Jonathan Medina", note: `Leads a gang called the Scorpions, and fights with a mechanical tail.` },
      ],
    },
    {
      name: "Lonnie Lincoln", aka: "Tombstone",
      who: [
        { w: "earth-616", by: "Marvin Jones III", t: "spider-man-brand-new-day", note: `A crime boss. Spider-Man catches him in the opening minutes.` },
        { w: "spider-verse:1610", by: "Marvin Jones III", t: "into-the-spider-verse", note: `The Kingpin's bodyguard.` },
        { w: "yfn-spider-man", by: "Eugene Byrd", note: `The captain of a school football team. He joins a gang to get his little brother out of it, and ends up its leader.` },
        { w: "spider-noir", by: "Abraham Popoola", note: `A First World War veteran whose captors gave him a hide like a crocodile's.` },
      ],
    },
    {
      name: "Flash Thompson",
      who: [
        { w: "earth-616", by: "Tony Revolori", t: "spider-man-homecoming", note: `A rich classmate who makes fun of Peter, and is a big fan of Spider-Man.` },
        { w: "raimi", by: "Joe Manganiello", t: "spider-man-2002", note: `The school bully, and Mary Jane's boyfriend at first.` },
        { w: "webb", by: "Chris Zylka", t: "the-amazing-spider-man", note: `Bullies Peter until Uncle Ben dies, then feels for him.` },
        { w: "x-men-97", note: `Watching the news with Peter and Mary Jane, without a line.` },
      ],
    },
    {
      name: "Betty Brant",
      who: [
        { w: "earth-616", by: "Angourie Rice", t: "spider-man-homecoming", note: `Reads the school news, and goes out with Ned on the class trip to Europe.` },
        { w: "raimi", by: "Elizabeth Banks", t: "spider-man-2002", note: `Jameson's secretary at the Daily Bugle.` },
        { w: "spider-verse:65", by: "Antonina Lentini", t: "across-the-spider-verse", note: `Plays in Gwen's band.` },
      ],
    },
    {
      name: "Adrian Toomes", aka: "the Vulture",
      who: [
        "adrian-toomes-vulture",
        { as: "Adriano Tumino", w: "spider-verse:others", by: "Jorma Taccone", t: "across-the-spider-verse", note: `From a world like the Italian Renaissance, drawn like one of Leonardo da Vinci's sketches.` },
      ],
    },
    {
      name: "Quentin Beck", aka: "Mysterio",
      who: [
        "quentin-beck-mysterio",
        { w: "what-if:emergence", by: "Alejandro Saab", note: `Takes over Stark Industries, and rules the pieces of Earth with drones and illusions.` },
      ],
    },
    {
      name: "J. Jonah Jameson",
      who: [
        "j-jonah-jameson#The MCU's Jameson",
        "j-jonah-jameson#The Raimi films' Jameson",
        { as: "The Spider-Verse's Jamesons", w: "spider-verse", by: "J. K. Simmons", t: "across-the-spider-verse", note: `The same voice on Earth-1610, Earth-65 and Earth-42.` },
      ],
    },
    {
      name: "Wilson Fisk", aka: "the Kingpin",
      who: [
        "wilson-fisk-kingpin",
        { w: "elektra", by: "Michael Clarke Duncan", t: "daredevil-2003", note: `The Kingpin. Years ago, he killed Matt's father on another gangster's orders.` },
        { w: "spider-verse:1610", by: "Liev Schreiber", t: "into-the-spider-verse", note: `Tears holes in reality to find another wife and son.` },
      ],
    },
    {
      name: "Vanessa Fisk",
      who: [
        "vanessa-fisk",
        { w: "spider-verse:1610", by: "Lake Bell", t: "into-the-spider-verse", note: `Dead before the film starts. Everything the Kingpin does is to get her back.` },
      ],
    },
    {
      name: "Matt Murdock", aka: "Daredevil",
      who: [
        "matt-murdock-daredevil",
        { w: "elektra", by: "Ben Affleck", t: "daredevil-2003", note: `Pruned to the Void with Elektra. Cassandra Nova killed him there.` },
        { w: "yfn-spider-man", by: "Charlie Cox", note: `The MCU's own Daredevil does the voice.` },
        { w: "x-men-97", note: `Out in the streets when the power fails, in the last episode of season 1.` },
      ],
    },
    {
      name: "Elektra Natchios",
      who: [
        "elektra-natchios",
        "void-survivors-elektra-blade-x-23#Elektra",
      ],
    },
    {
      name: "Foggy Nelson",
      who: [
        "foggy-nelson",
        { w: "elektra", by: "Jon Favreau", t: "daredevil-2003", note: `Five years before he played [[happy-hogan|Happy Hogan]].` },
      ],
    },
    {
      name: "Karen Page",
      who: [
        "karen-page",
        { w: "elektra", by: "Ellen Pompeo", t: "daredevil-2003", note: `The secretary at Matt and Foggy's law firm.` },
      ],
    },
    {
      name: "Bullseye",
      who: [
        "benjamin-poindexter-bullseye",
        { w: "elektra", by: "Colin Farrell", t: "daredevil-2003", note: `Kills Elektra with her own sai.` },
        { w: "unnamed:void", by: "Curtis Small", t: "deadpool-and-wolverine", note: `One of Cassandra Nova's gang.` },
      ],
    },
    {
      name: "Stick",
      who: [
        "stick",
        { w: "elektra", by: "Terence Stamp", t: "elektra", note: `Brings Elektra back from the dead, and trains her.` },
      ],
    },
    {
      name: "Frank Castle", aka: "the Punisher",
      who: [
        "frank-castle-punisher",
        { w: "older-films:punisher-2004", by: "Thomas Jane", note: `A crime boss has his whole family killed at a reunion in Puerto Rico.` },
        { w: "older-films:war-zone", by: "Ray Stevenson", note: `Stevenson is also Volstagg in the Thor films.` },
        { as: "The Punisher in the Void", w: "unnamed:void", t: "deadpool-and-wolverine", note: `Only mentioned. Cassandra Nova has already killed him.` },
      ],
    },
    {
      name: "Billy Russo", aka: "Jigsaw",
      who: [
        "billy-russo-jigsaw",
        { as: "Billy Russoti", w: "older-films:war-zone", by: "Dominic West", note: `A vain gangster, until Frank throws him in a glass crusher.` },
      ],
    },

    /* ---------- X-Men ---------- */
    {
      name: "Logan", aka: "Wolverine",
      who: [
        "logan-wolverine",
        { as: "The X-Men films' Logan", w: "earth-10005", by: "Hugh Jackman", t: "x-men", note: `The one we followed from 2000. He dies in {{logan|Logan}}, and Wade digs him up.` },
        { as: "The Cavillrine", w: "unnamed:wolverines", by: "Henry Cavill", note: `That's Wade's name for him.` },
        { as: "Patch, Old Man Logan and others", w: "unnamed:wolverines", by: "Hugh Jackman", note: `One is as short as in the comics, one is nailed to a giant X, and one is busy fighting a Hulk.` },
        { w: "x-men-97", by: "Cal Dodd", note: `Stabs Magneto, who rips the adamantium out of his skeleton for it.` },
      ],
    },
    {
      name: "Wade Wilson", aka: "Deadpool",
      who: [
        "wade-wilson-deadpool",
        { as: "Weapon XI", w: "earth-10005", by: "Ryan Reynolds and Scott Adkins", t: "x-men-origins-wolverine", note: `The same world's Wade, before time was changed: his mouth is sewn shut. In {{deadpool-2|Deadpool 2}}'s credits, Wade goes back and shoots him.` },
        { as: "Nicepool", w: "unnamed:deadpools", by: "Ryan Reynolds", note: `No scars, and no healing factor. The Deadpool Corps kills him.` },
        { as: "Dogpool", w: "unnamed:deadpools", to: "earth-10005", note: `Nicepool's dog, Mary Puppins, played by Peggy. She goes home with Wade.` },
        { as: "Ladypool", w: "unnamed:deadpools", by: "Blake Lively (voice)", note: `Reynolds' wife does the voice. Stuntwoman Christiaan Bettridge wore the suit.` },
        { as: "Cowboypool", w: "unnamed:deadpools", by: "Matthew McConaughey (voice)" },
        { as: "Headpool", w: "unnamed:deadpools", by: "Nathan Fillion (voice)", note: `Just a head, and it flies.` },
        { as: "The rest of the Deadpool Corps", w: "unnamed:deadpools", note: `Kidpool, Babypool, Welshpool and many more.` },
      ],
    },
    {
      name: "Charles Xavier", aka: "Professor X",
      who: [
        "professor-charles-xavier",
        "earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x#Professor X",
        { w: "x-men-97", by: "Ross Marquand", note: `Off in space with the Shi'ar when it starts.` },
      ],
    },
    {
      name: "Erik Lehnsherr", aka: "Magneto",
      who: [
        "erik-lehnsherr-magneto",
        { w: "x-men-97", by: "Matthew Waterson", note: `Xavier leaves him the X-Men. Apocalypse kills him in season 2.` },
        { as: "The Magneto in the Void", w: "unnamed:void", t: "deadpool-and-wolverine", note: `Only mentioned. Cassandra Nova has already killed him.` },
      ],
    },
    {
      name: "Scott Summers", aka: "Cyclops",
      who: [
        "scott-summers-cyclops",
        { w: "x-men-97", by: "Ray Chase", note: `Ends the first season in the year 3960 with Jean, where they meet his son Nathan as a boy.` },
      ],
    },
    {
      name: "Jean Grey",
      who: [
        "jean-grey-mcu",
        "other-fox-x-men-jean-grey-storm-rogue-etc#Jean Grey",
        { w: "x-men-97", by: "Jennifer Hale", note: `Hale is also Madelyne Pryor, her clone.` },
      ],
    },
    {
      name: "Ororo Munroe", aka: "Storm",
      who: [
        "other-fox-x-men-jean-grey-storm-rogue-etc#Storm",
        { as: "Storm, Goddess of Thunder", w: "what-if:goddess-of-thunder", by: "Alison Sealy-Smith", note: `She carries Mjolnir. At the end she joins the Watcher in watching over the multiverse.` },
        { w: "x-men-97", by: "Alison Sealy-Smith", note: `She has been the cartoon's Storm since the 1990s.` },
      ],
    },
    {
      name: "Rogue",
      who: [
        "other-fox-x-men-jean-grey-storm-rogue-etc#Rogue",
        { w: "x-men-97", by: "Lenore Zann", note: `Loses Gambit on Genosha, and joins Magneto for a while.` },
      ],
    },
    {
      name: "Hank McCoy", aka: "Beast",
      who: [
        "hank-mccoy-beast",
        { w: "binary", by: "Kelsey Grammer", t: "the-marvels", note: `He may be the same man as the X-Men films' Beast. The films haven't said.` },
        { w: "x-men-97", by: "George Buza", note: `Builds a collar with Forge that can cut Bastion off from his Sentinels.` },
      ],
    },
    {
      name: "Kurt Wagner", aka: "Nightcrawler",
      who: [
        "kurt-wagner-nightcrawler",
        { w: "x-men-97", by: "Adrian Hough", note: `Gives his life for Rogue and Gambit.` },
      ],
    },
    {
      name: "Nathan Summers", aka: "Cable",
      who: [
        "cable",
        { w: "x-men-97", by: "Chris Potter", note: `Cyclops' son with Madelyne Pryor, sent to the future as a baby.` },
      ],
    },
    {
      name: "Remy LeBeau", aka: "Gambit",
      who: [
        "remy-lebeau-gambit",
        { w: "earth-10005", by: "Taylor Kitsch", t: "x-men-origins-wolverine", note: `The one in the X-Men films' own past. He takes Logan to Stryker's island.` },
        { w: "x-men-97", by: "A. J. LoCascio", note: `Dies on Genosha, and is brought back as one of Apocalypse's Horsemen.` },
      ],
    },
    {
      name: "Pietro Maximoff", aka: "Quicksilver",
      note: `Evan Peters' "Pietro" in {{wandavision|WandaVision}} isn't a variant. He's an actor called Ralph Bohner, and Agatha was making him do it.`,
      who: [
        "pietro-maximoff-quicksilver",
        { as: "Peter Maximoff", w: "earth-10005", by: "Evan Peters", t: "x-men-days-of-future-past", note: `Breaks Magneto out of the Pentagon.` },
        { w: "x-men-97", by: "Paul Haddad", t: "x-men-the-animated-series", note: `Magneto's son.` },
        { as: "The Quicksilver in the Void", w: "unnamed:void", t: "deadpool-and-wolverine", note: `Only mentioned. Cassandra Nova has already killed him.` },
      ],
    },
    {
      name: "Raven Darkhölme", aka: "Mystique",
      who: [
        "raven-darkholme-mystique",
        { w: "x-men-97", by: "Randall Carpenter", note: `Nightcrawler's mother, and Rogue's foster mother.` },
      ],
    },
    {
      name: "Piotr Rasputin", aka: "Colossus",
      who: [
        "colossus",
        { w: "x-men-97", by: "Robert Cait", note: `Living in the Savage Land with Magneto's followers, the Acolytes.` },
      ],
    },

    /* ---------- Fantastic Four ---------- */
    {
      name: "Reed Richards", aka: "Mister Fantastic",
      who: [
        "reed-richards-mister-fantastic",
        "earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x#Reed Richards",
        { w: "fox-ff", by: "Ioan Gruffudd", t: "fantastic-four-2005", note: `Talks Victor into letting him use the space station where it all goes wrong. He marries Sue in the second film.` },
        { w: "older-films:ff-2015", by: "Miles Teller", note: `Builds a teleporter with Ben as a boy, and blames himself for where it leads.` },
        { w: "older-films:ff-1994", by: "Alex Hyde-White", note: `Marries Sue at the end of a film that never officially came out.` },
      ],
    },
    {
      name: "Sue Storm", aka: "the Invisible Woman",
      who: [
        "sue-storm-invisible-woman",
        { w: "fox-ff", by: "Jessica Alba", t: "fantastic-four-2005", note: `Runs Victor's genetics research, and used to go out with Reed. They marry in the second film.` },
        { w: "older-films:ff-2015", by: "Kate Mara", note: `Stays behind on the first trip, and gets her powers bringing the others home.` },
        { w: "older-films:ff-1994", by: "Rebecca Staab" },
      ],
    },
    {
      name: "Johnny Storm", aka: "the Human Torch",
      who: [
        "johnny-storm-human-torch",
        "johnny-storm-human-torch-fox-version",
        { w: "older-films:ff-2015", by: "Michael B. Jordan", note: `Three years before he played [[erik-killmonger|Killmonger]].` },
        { w: "older-films:ff-1994", by: "Jay Underwood", note: `Chases Doom's laser and knocks it away from New York, into space.` },
      ],
    },
    {
      name: "Ben Grimm", aka: "the Thing",
      who: [
        "ben-grimm-the-thing",
        { w: "fox-ff", by: "Michael Chiklis", t: "fantastic-four-2005", note: `Gets to be human again, and turns himself back into the Thing to save his friends.` },
        { w: "older-films:ff-2015", by: "Jamie Bell", note: `Reed's childhood friend. The military uses him as a weapon, and sends him after Reed.` },
        { w: "older-films:ff-1994", by: "Michael Bailey Smith and Carl Ciarfalio", note: `One was Ben, and the other was the Thing.` },
      ],
    },
    {
      name: "Victor von Doom", aka: "Doctor Doom", note: `He has [[tony-stark-iron-man-main-mcu|Tony Stark]]'s face, but Marvel's Kevin Feige says he isn't one of Tony's variants.`,
      who: [
        "victor-von-doom-doctor-doom",
        { w: "fox-ff", by: "Julian McMahon", t: "fantastic-four-2005", note: `Owns the space station, and is caught in the same storm. It turns him to metal.` },
        { w: "older-films:ff-2015", by: "Toby Kebbell", note: `Left for dead on another world. He wants to destroy Earth to keep that world safe.` },
        { w: "older-films:ff-1994", by: "Joseph Culp", note: `Culp has a cameo in {{avengers-doomsday|Doomsday}}, as a congressional aide.` },
        { w: "x-men-97", by: "Ross Marquand", note: `One of the villains behind Operation: Zero Tolerance, the plot against mutants.` },
      ],
    },
    {
      name: "The Silver Surfer", note: `Two people with the same job.`,
      who: [
        "shalla-bal-silver-surfer",
        { w: "fox-ff", by: "Doug Jones, with Laurence Fishburne's voice", t: "fantastic-four-rise-of-the-silver-surfer", note: `He serves Galactus to protect his own world, and turns on him for Sue's sake.` },
      ],
    },
    {
      name: "Galactus",
      who: [
        "galactus",
        { w: "fox-ff", t: "fantastic-four-rise-of-the-silver-surfer", note: `A vast cosmic cloud, with no face.` },
      ],
    },

    /* ---------- magic, and Earth-838 ---------- */
    {
      name: "Stephen Strange", aka: "Doctor Strange",
      who: [
        "stephen-strange-doctor-strange",
        "doctor-strange-variants-defender-sinister-earth-838-s-supreme#Defender Strange",
        "doctor-strange-variants-defender-sinister-earth-838-s-supreme#Supreme Strange",
        "doctor-strange-variants-defender-sinister-earth-838-s-supreme#Sinister Strange",
        "doctor-strange-variants-defender-sinister-earth-838-s-supreme#Strange Supreme",
        { w: "what-if:zombies", t: "what-if", note: `One of the first zombies Bruce meets.` },
        { w: "yfn-spider-man", by: "Robin Atkin Downes", note: `Fights an alien through time, and that's how the spider comes to bite Peter.` },
        { as: "The Strange in the Void", w: "unnamed:void", t: "deadpool-and-wolverine", note: `We never see him. Cassandra Nova killed him and kept his sling ring.` },
        { w: "x-men-97", note: `Uses magic to operate on a patient in a blackout.` },
      ],
    },
    {
      name: "Wanda Maximoff", aka: "the Scarlet Witch",
      who: [
        "wanda-maximoff-scarlet-witch",
        { w: "earth-838", by: "Elizabeth Olsen", t: "doctor-strange-in-the-multiverse-of-madness", note: `A mother of two with an ordinary house. Our Wanda takes over her body.` },
        { as: "The Queen of the Dead", w: "what-if:zombies", by: "Elizabeth Olsen", t: "marvel-zombies", note: `A zombie who gets her mind back, and wants the power to remake the world.` },
        { as: "Wanda Merlin", w: "what-if:1602", by: "Elizabeth Olsen", note: `Pulls [[captain-carter-earth-838-peggy|Captain Carter]] into her world to save it.` },
        { w: "x-men-97", by: "Carolyn Scott", t: "x-men-the-animated-series", note: `Magneto's daughter.` },
      ],
    },
    {
      name: "Billy Maximoff", aka: "Wiccan",
      who: [
        "billy-maximoff-wiccan",
        { w: "earth-838", t: "doctor-strange-in-the-multiverse-of-madness", note: `Never lost his mother. He's what our Wanda came for.` },
      ],
    },
    {
      name: "Tommy Maximoff", aka: "Speed",
      who: [
        "tommy-maximoff-speed",
        { w: "earth-838", t: "doctor-strange-in-the-multiverse-of-madness", note: `Never lost his mother. He's what our Wanda came for.` },
      ],
    },
    {
      name: "Black Bolt",
      who: [
        "earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x#Black Bolt",
        { w: "earth-616", by: "Anson Mount", t: "inhumans", note: `The king in the 2017 series, five years earlier.` },
      ],
    },
    {
      name: "Maria Rambeau",
      who: [
        "maria-rambeau",
        "earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x#Maria Rambeau",
        { as: "Binary", w: "binary", by: "Lashana Lynch", t: "the-marvels", note: `She doesn't know who [[monica-rambeau-photon|Monica]] is.` },
      ],
    },
    {
      name: "Karl Mordo",
      who: [
        "karl-mordo",
        { w: "earth-838", by: "Chiwetel Ejiofor", t: "doctor-strange-in-the-multiverse-of-madness", note: `Sorcerer Supreme, and the only one of the Illuminati who lives.` },
      ],
    },
    {
      name: "Christine Palmer",
      who: [
        "christine-palmer",
        { w: "earth-838", by: "Rachel McAdams", t: "doctor-strange-in-the-multiverse-of-madness", note: `Studies the multiverse for the Baxter Foundation, and gave Earth-616 its number.` },
        { w: "what-if:strange-supreme", by: "Rachel McAdams", note: `Dies in the crash that should have cost Strange his hands, however often he turns back time. In the end he brings her back, in a world he can't live in.` },
      ],
    },
    {
      name: "The Ancient One",
      who: [
        "the-ancient-one",
        { w: "branches:2012", by: "Tilda Swinton", note: `Gives Bruce the Time Stone, on the promise that he'll bring it back.` },
        { w: "what-if:strange-supreme", by: "Tilda Swinton", note: `Splits Strange in two to try to stop him.` },
      ],
    },
    {
      name: "Wong",
      who: [
        "wong",
        { w: "what-if:strange-supreme", by: "Benedict Wong", note: `Warns Strange that turning back time could destroy everything.` },
        { w: "what-if:zombies", t: "what-if", note: `A zombie.` },
        { w: "what-if:emergence", by: "David Chen", note: `Part of the resistance against Mysterio.` },
      ],
    },
    {
      name: "Kaecilius",
      who: [
        "kaecilius",
        { w: "what-if:party-thor", by: "Jared Butler", note: `Wants Howard the Duck's unhatched child as a body for Dormammu.` },
      ],
    },
    {
      name: "Eric Brooks", aka: "Blade",
      who: [
        "eric-brooks-blade-mcu",
        "void-survivors-elektra-blade-x-23#Blade",
        { as: "Blade Knight", w: "what-if:zombies", by: "Todd Williams", t: "marvel-zombies", note: `He took over as [[khonshu|Khonshu]]'s Moon Knight after Marc Spector died.` },
      ],
    },
    {
      name: "Mephisto",
      who: [
        "mephisto",
        { as: "Mephistopheles", w: "older-films:ghost-rider", by: "Peter Fonda, then Ciarán Hinds", note: `Tricks Johnny Blaze into becoming the Ghost Rider. In {{ghost-rider-spirit-of-vengeance|Spirit of Vengeance}} he calls himself Roarke.` },
      ],
    },
    {
      name: "Khonshu",
      who: [
        "khonshu",
        { w: "what-if:zombies", by: "F. Murray Abraham and Piotr Michael", t: "marvel-zombies", note: `Works through Blade.` },
      ],
    },
    {
      name: "Marc Spector", aka: "Moon Knight",
      who: [
        "marc-spector-moon-knight",
        { w: "what-if:mech-avengers", by: "Oscar Isaac" },
        { w: "what-if:zombies", t: "marvel-zombies", note: `Dead by the time we get there. Blade has his job.` },
      ],
    },
    {
      name: "Agatha Harkness",
      who: [
        "agatha-harkness",
        { w: "what-if:hollywood", by: "Kathryn Hahn", note: `A film star with a plan to steal a Celestial's power.` },
      ],
    },

    /* ---------- the Avengers ---------- */
    {
      name: "Tony Stark", aka: "Iron Man", note: `[[victor-von-doom-doctor-doom|Doom]] has the same face, but Marvel's Kevin Feige says he isn't one of Tony's variants.`,
      who: [
        "tony-stark-iron-man-main-mcu",
        "tony-stark-variant-stark-solutions",
        { w: "branches:2012", by: "Robert Downey Jr.", note: `The time travelers stop his heart for a moment, to get at the Tesseract.` },
        { w: "what-if:murdered-avengers", by: "Mick Wingert", note: `The first to die.` },
        { w: "what-if:killmonger", by: "Mick Wingert", note: `Never becomes Iron Man. Killmonger saves his life, and later takes it.` },
        { w: "what-if:ultron-won", by: "Mick Wingert", note: `Killed, like every Avenger but Natasha and Clint.` },
        { w: "what-if:sakaar", by: "Mick Wingert", note: `Frees Sakaar, and goes after Thanos with Gamora.` },
        { w: "what-if:happy-christmas", by: "Mick Wingert" },
        { w: "what-if:1602", by: "Mick Wingert", note: `Builds the device that finds out what's breaking the world.` },
        { w: "what-if:zombies", t: "what-if", note: `One of the first zombies Bruce meets.` },
        { w: "yfn-spider-man", by: "Mick Wingert", note: `Norman Osborn got to Peter first.` },
        { w: "x-men-97", note: `The Iron Man of the 1994 cartoon _Iron Man_, at the president's side in a crisis.` },
      ],
    },
    {
      name: "Steve Rogers", aka: "Captain America",
      who: [
        "steve-rogers",
        { w: "branches:2012", by: "Chris Evans", note: `Fights our Steve in Stark Tower, and loses when he hears that Bucky's alive.` },
        { as: "The Hydra Stomper", w: "what-if:captain-carter", by: "Josh Keaton", note: `Never gets the serum. He fights in Howard Stark's armor, and years later the Red Room turns him against Peggy.` },
        { w: "what-if:murdered-avengers", note: `Fury finds him in the ice, once everyone else is dead.` },
        { w: "what-if:zombies", by: "Josh Keaton", t: "what-if", note: `A zombie. Red Guardian finishes him off in {{marvel-zombies|Marvel Zombies}}.` },
        { w: "what-if:ultron-won", note: `Killed, like every Avenger but Natasha and Clint.` },
        { as: "President Rogers", w: "what-if:president", by: "Josh Keaton", note: `Sworn in while Ultron and the Watcher are fighting in front of the screen.` },
        { w: "what-if:happy-christmas", by: "Josh Keaton" },
        { as: "Rogers Hood", w: "unnamed:time", by: "Josh Keaton", note: `A fight with Thanos threw him back to 1602, and that's what was breaking it. Captain Carter sends him home.` },
        { w: "x-men-97", by: "Josh Keaton", note: `Rogue goes to him for information. Later he and Black Widow bring Wolverine a file on Weapon X.` },
      ],
    },
    {
      name: "Peggy Carter", aka: "Captain Carter",
      who: [
        "peggy-carter",
        "captain-carter-earth-838-peggy#The Illuminati's Captain Carter",
        "captain-carter-earth-838-peggy#The Watcher's Captain Carter",
        { w: "what-if:avengers-1988", by: "Hayley Atwell", note: `Puts the team together with Howard Stark.` },
      ],
    },
    {
      name: "Thor",
      who: [
        "thor-odinson",
        { w: "branches:2012", by: "Chris Hemsworth", note: `Starts the 2012 Tony's heart again with his hammer.` },
        { as: "Party Thor", w: "what-if:party-thor", by: "Chris Hemsworth", note: `Grew up without a brother, and it shows. He joins the Guardians of the Multiverse.` },
        { w: "what-if:murdered-avengers", note: `Shot by Hawkeye as he reaches for his hammer. It looks like an accident.` },
        { w: "what-if:avengers-1988", by: "Chris Hemsworth", note: `Helps to stop Ego.` },
        { w: "what-if:happy-christmas", by: "Chris Hemsworth" },
        { as: "King Thor", w: "what-if:1602", by: "Chris Hemsworth", note: `King once Hela is gone, with the Time Stone in his scepter.` },
        { w: "what-if:zombies", by: "Greg Furman", t: "marvel-zombies", note: `Fights Wanda to let the others get away, and comes back as one of hers.` },
        { as: "Throg", w: "unnamed:void", by: "Chris Hemsworth (voice)", t: "loki", note: `A frog in a jar, buried in the Void, trying to reach his hammer.` },
      ],
    },
    {
      name: "Loki", note: `The Loki who moves Steve and Peggy to Earth-828 is generally taken to be the 2012 one.`,
      who: [
        "loki-original",
        "loki-2012-variant-god-of-stories",
        "sylvie",
        "other-loki-variants-classic-kid-boastful-alligator#Classic Loki",
        "other-loki-variants-classic-kid-boastful-alligator#Kid Loki",
        "other-loki-variants-classic-kid-boastful-alligator#Boastful Loki",
        "other-loki-variants-classic-kid-boastful-alligator#Alligator Loki",
        "other-loki-variants-classic-kid-boastful-alligator#President Loki",
        { w: "what-if:murdered-avengers", by: "Tom Hiddleston", note: `Comes to avenge Thor, and stays to rule Earth.` },
        { w: "what-if:party-thor", by: "Tom Hiddleston", note: `Odin gave him back to the Frost Giants. He's huge, blue, and a friend of Thor's.` },
        { as: "Prince Loki", w: "what-if:1602", by: "Tom Hiddleston", note: `Captain Carter pulls him back from a tear in the sky.` },
      ],
    },
    {
      name: "Bruce Banner", aka: "the Hulk", note: `Edward Norton and Mark Ruffalo play the same Bruce, so that's a new actor and not a variant.`,
      who: [
        "bruce-banner-hulk",
        { w: "branches:2012", by: "Mark Ruffalo", note: `Has to take the stairs, and bursts through the door into our Tony. That's how Loki gets the Tesseract.` },
        { w: "older-films:hulk-2003", by: "Eric Bana", note: `His father experimented on himself, and passed the results on. Radiation brings them out.` },
        { w: "what-if:murdered-avengers", by: "Mark Ruffalo", note: `Shot, turns into the Hulk, and blows up. Pym was behind that too.` },
        { as: "The Infinity Hulk", w: "what-if:zombies", by: "Mark Ruffalo", t: "what-if", note: `Brings the warning about Thanos, and stays behind to hold off Wanda. In {{marvel-zombies|Marvel Zombies}} he has soaked up the Infinity Stones' power.` },
        { w: "what-if:happy-christmas", by: "Mark Ruffalo", note: `It's a sample of his blood that everybody's after.` },
        { w: "what-if:1602", by: "Mark Ruffalo", note: `Masked and locked up, until Captain Carter frees him.` },
        { as: "The Mega-Hulk", w: "what-if:mech-avengers", by: "Mark Ruffalo", note: `Makes himself as big as the monster he made.` },
        { as: "A Hulk fighting Wolverine", w: "unnamed:wolverines", note: `Wade walks in on them, and walks out again.` },
      ],
    },
    {
      name: "Natasha Romanoff", aka: "Black Widow",
      who: [
        "natasha-romanoff-black-widow",
        { w: "branches:2012", by: "Scarlett Johansson" },
        { w: "what-if:murdered-avengers", by: "Lake Bell", note: `Works out half of it, and dies telling Fury.` },
        { w: "what-if:ultron-won", to: "what-if:murdered-avengers", by: "Lake Bell", note: `Shoots the arrow that beats Ultron. With nobody left at home, she moves to the world that lost its Natasha.` },
        { w: "what-if:captain-carter", by: "Lake Bell", note: `Captain Carter's partner.` },
        { w: "what-if:happy-christmas", by: "Lake Bell" },
        { w: "what-if:1602", by: "Lake Bell" },
        { w: "what-if:zombies", t: "what-if", note: `A zombie.` },
        { as: "Natasha Romanova", w: "x-men-97", by: "Lake Bell", note: `Brings Wolverine a file on Weapon X, with Captain America.` },
      ],
    },
    {
      name: "Clint Barton", aka: "Hawkeye",
      who: [
        "clint-barton-hawkeye",
        { w: "branches:2012", by: "Jeremy Renner" },
        { w: "what-if:murdered-avengers", by: "Jeremy Renner", note: `Blamed for killing Thor, and dies in his cell.` },
        { w: "what-if:ultron-won", by: "Jeremy Renner", note: `Has lost everyone but Natasha, and gives his life so that she can get away.` },
        { w: "what-if:captain-carter", by: "Jeremy Renner", note: `There when Captain Carter steps out of the portal.` },
        { w: "what-if:happy-christmas", by: "Jeremy Renner" },
        { w: "what-if:zombies", t: "what-if", note: `A zombie, in the pack that attacks Hope's group.` },
      ],
    },
    {
      name: "Nick Fury",
      who: [
        "nick-fury",
        { w: "what-if:captain-carter", by: "Samuel L. Jackson", note: `Meets Captain Carter as she arrives, seventy years late.` },
        { w: "what-if:murdered-avengers", by: "Samuel L. Jackson", note: `Loses every Avenger in a week, and starts again.` },
        { w: "what-if:party-thor", by: "Samuel L. Jackson", note: `Knocked out by [[korg|Korg]], by accident.` },
        { as: "Sir Nicholas Fury", w: "what-if:1602", by: "Samuel L. Jackson", note: `Works with Wanda Merlin to save their world.` },
      ],
    },
    {
      name: "Phil Coulson",
      who: [
        "phil-coulson",
        { w: "what-if:murdered-avengers", by: "Clark Gregg", note: `At Fury's side while the Avengers die.` },
        { w: "what-if:party-thor", by: "Clark Gregg" },
      ],
    },
    {
      name: "Maria Hill",
      who: [
        "maria-hill",
        { w: "what-if:party-thor", by: "Cobie Smulders", note: `Running S.H.I.E.L.D. with Fury out cold, and ready to drop a bomb on Thor.` },
        { w: "what-if:happy-christmas", by: "Cobie Smulders" },
      ],
    },
    {
      name: "Happy Hogan",
      who: [
        "happy-hogan",
        { w: "what-if:zombies", by: "Jon Favreau", t: "what-if", note: `Infected on the way to Camp Lehigh.` },
        { w: "what-if:killmonger", by: "Jon Favreau" },
        { as: "The Freak", w: "what-if:happy-christmas", by: "Jon Favreau", note: `Gets a shot of Bruce's blood by accident, turns into something like a Hulk, and keeps his own mind.` },
        { as: "Sir Harold \"the Happy\" Hogan", w: "what-if:1602", by: "Jon Favreau", note: `The king's man, who hunts Captain Carter.` },
      ],
    },
    {
      name: "Pepper Potts",
      who: [
        "pepper-potts-rescue",
        { w: "what-if:killmonger", by: "Beth Hoyt", note: `Never trusted Killmonger. Shuri comes to her for help.` },
      ],
    },
    {
      name: "James Rhodes", aka: "War Machine", note: `Terrence Howard and Don Cheadle play the same man, so that's a new actor and not a variant.`,
      who: [
        "james-rhodey-rhodes-war-machine",
        { w: "what-if:killmonger", by: "Don Cheadle", note: `Killed with T'Challa, and made to look as if they'd killed each other.` },
      ],
    },
    {
      name: "J.A.R.V.I.S.",
      who: [
        "j-a-r-v-i-s",
        { w: "what-if:killmonger", by: "Paul Bettany" },
      ],
    },
    {
      name: "F.R.I.D.A.Y.",
      who: [
        "f-r-i-d-a-y",
        { w: "what-if:zombies", by: "Kerry Condon", t: "marvel-zombies", note: `Looks after Kamala, Kate and Riri.` },
      ],
    },
    {
      name: "Vision", note: `White Vision and the Vision Wanda made in Westview are from the same world, so they share [[vision|his page]].`,
      who: [
        "vision",
        { w: "what-if:zombies", by: "Paul Bettany", t: "what-if", note: `Has the cure in his forehead, and has been feeding people to Wanda.` },
        { w: "what-if:ultron-won", note: `Never born. Ultron took the body.` },
        { w: "what-if:emergence", note: `Mysterio's second-in-command. Riri uses his parts to rebuild herself.` },
      ],
    },
    {
      name: "Ultron",
      who: [
        "ultron",
        { as: "Infinity Ultron", w: "what-if:ultron-won", by: "Ross Marquand", note: `Has every Infinity Stone, hears the Watcher, and comes after the other universes.` },
        { as: "The Ultron who was sorry", w: "what-if:sorry-ultron", by: "Ross Marquand", note: `Helps to rescue the Watcher, and doesn't come back from it.` },
        { as: "The Ultron sentries", w: "earth-838", by: "Ross Marquand", t: "doctor-strange-in-the-multiverse-of-madness", note: `Here Tony's program worked, and its robots guard the Illuminati.` },
      ],
    },
    {
      name: "Scott Lang", aka: "Ant-Man",
      who: [
        "scott-lang-ant-man",
        { as: "Every Scott he might have been", w: "quantum-realm", by: "Paul Rudd", t: "ant-man-and-the-wasp-quantumania", note: `A probability storm splits him into copies, one for every choice he could make.` },
        { w: "what-if:zombies", by: "Paul Rudd", t: "what-if", note: `Cured, but only his head is left. It lives in a jar and tells jokes.` },
        { w: "what-if:1602", by: "Paul Rudd", note: `One of Rogers Hood's merry men.` },
        { as: "A giant Ant-Man", w: "unnamed:void", t: "deadpool-and-wolverine", note: `Died in the Void at full size. Cassandra Nova lives in his skeleton.` },
      ],
    },
    {
      name: "Hope van Dyne", aka: "the Wasp",
      who: [
        "hope-van-dyne-wasp",
        { w: "what-if:murdered-avengers", note: `Killed as a S.H.I.E.L.D. agent before it starts. She's the reason for all of it.` },
        { w: "what-if:zombies", by: "Evangeline Lilly", t: "what-if", note: `Leads the survivors. Once she's infected, she spends the time she has left getting them to the camp.` },
        { w: "what-if:avengers-1988", note: `Still a girl. She lets Peter Quill out.` },
      ],
    },
    {
      name: "Hank Pym",
      who: [
        "hank-pym",
        { w: "what-if:murdered-avengers", by: "Michael Douglas", note: `The killer, too small to see. He blames Fury for Hope's death.` },
        { w: "what-if:zombies", t: "what-if", note: `Goes to fetch Janet, and brings the virus home.` },
        { w: "what-if:avengers-1988", by: "Michael Douglas", note: `Talks Quill into turning on his father.` },
      ],
    },
    {
      name: "Janet van Dyne",
      who: [
        "janet-van-dyne",
        { w: "what-if:zombies", t: "what-if", note: `The first to catch it, down in the Quantum Realm.` },
      ],
    },
    {
      name: "Carol Danvers", aka: "Captain Marvel",
      who: [
        "carol-danvers-captain-marvel",
        { w: "what-if:murdered-avengers", by: "Alexandra Daniels", note: `Comes when Fury calls for her.` },
        { w: "what-if:party-thor", by: "Alexandra Daniels", note: `Sent to end the party, and fights Thor across half the planet.` },
        { w: "what-if:ultron-won", by: "Alexandra Daniels", note: `Fights him, and loses.` },
        { w: "what-if:zombies", t: "marvel-zombies", note: `A zombie, locked in a fight with Ikaris. She kills Kate Bishop.` },
        { as: "Ms. Marvel", w: "x-men-97", by: "Roscoe Handford", t: "x-men-the-animated-series", note: `Rogue took her powers for good, and left her in a coma.` },
      ],
    },
    {
      name: "Monica Rambeau",
      who: [
        "monica-rambeau-photon",
        { w: "what-if:mech-avengers", by: "Teyonah Parris" },
      ],
    },
    {
      name: "Sam Wilson", aka: "Captain America",
      who: [
        "sam-wilson-captain-america",
        { w: "what-if:mech-avengers", by: "Anthony Mackie", note: `Leads the team, and talks Bruce into helping.` },
        { w: "what-if:zombies", t: "what-if", note: `A zombie.` },
      ],
    },
    {
      name: "Bucky Barnes", aka: "the Winter Soldier",
      who: [
        "bucky-barnes-winter-soldier",
        { w: "what-if:captain-carter", by: "Sebastian Stan", note: `Never falls from the train. By 2014 he's Secretary of State.` },
        { w: "what-if:zombies", by: "Sebastian Stan", t: "what-if", note: `Has to fight what's left of Steve.` },
        { w: "what-if:avengers-1988", by: "Sebastian Stan", note: `Under Howard Stark's orders, until Stark says Steve's name.` },
        { w: "what-if:1602", by: "Sebastian Stan", note: `One of Rogers Hood's merry men.` },
        { w: "what-if:mech-avengers", by: "Sebastian Stan" },
        { w: "what-if:red-guardian", by: "Sebastian Stan", note: `Lets Alexei go, and tells his masters he's dead.` },
      ],
    },
    {
      name: "Sharon Carter",
      who: [
        "sharon-carter-power-broker",
        { w: "what-if:zombies", by: "Emily VanCamp", t: "what-if", note: `Infected on the way to Camp Lehigh.` },
        { w: "what-if:emergence", by: "Emily VanCamp" },
      ],
    },
    {
      name: "Betty Ross",
      who: [
        "betty-ross",
        { w: "older-films:hulk-2003", by: "Jennifer Connelly", note: `Works with Bruce, and brings him back from being the Hulk.` },
        { w: "what-if:murdered-avengers", by: "Stephanie Panisello", note: `Hides Bruce, and sees him die.` },
      ],
    },
    {
      name: "Thaddeus Ross", aka: "Red Hulk", note: `William Hurt and Harrison Ford play the same man, so that's a new actor and not a variant.`,
      who: [
        "thaddeus-thunderbolt-ross-red-hulk",
        { w: "older-films:hulk-2003", by: "Sam Elliott", note: `Shut down Bruce's father's experiments in the 1960s, and hunts the son.` },
        { w: "what-if:murdered-avengers", by: "Mike McGill" },
        { w: "what-if:killmonger", by: "Mike McGill", note: `Sends an army of drones against Wakanda.` },
        { w: "yfn-spider-man", by: "Travis Willingham", note: `Secretary of State, out to enforce the Sokovia Accords.` },
        { w: "x-men-97", by: "Michael Patrick McGill", note: `A general. Rogue gets information out of him.` },
      ],
    },
    {
      name: "Emil Blonsky", aka: "the Abomination",
      who: [
        "emil-blonsky-abomination",
        { w: "what-if:zombies", t: "marvel-zombies", note: `A zombie.` },
      ],
    },
    {
      name: "Howard Stark",
      who: [
        "howard-stark",
        { w: "what-if:captain-carter", by: "Dominic Cooper", note: `Builds Peggy's shield and Steve's armor.` },
        { w: "what-if:avengers-1988", by: "John Slattery", note: `Runs the team with Peggy, and has the Winter Soldier working for him.` },
        { w: "what-if:hollywood", by: "Dominic Cooper", note: `Directs Agatha's film.` },
        { w: "what-if:red-guardian", note: `Lives, because Alexei stops Bucky from killing him.` },
      ],
    },
    {
      name: "Edwin Jarvis",
      who: [
        "edwin-jarvis",
        { w: "what-if:hollywood", by: "James D'Arcy", note: `Helps Howard and Agatha when a Celestial comes to destroy Earth.` },
      ],
    },
    {
      name: "Abraham Erskine",
      who: [
        "abraham-erskine",
        { w: "what-if:captain-carter", by: "Stanley Tucci" },
      ],
    },
    {
      name: "Johann Schmidt", aka: "the Red Skull",
      who: [
        "red-skull",
        { w: "branches:2014", by: "Ross Marquand", note: `Meets Natasha and Clint on Vormir.` },
        { w: "what-if:captain-carter", by: "Ross Marquand", note: `Killed by the monster he lets in.` },
        { w: "x-men-97", by: "Cedric Smith", t: "x-men-the-animated-series", note: `Fights Captain America and Wolverine in World War II.` },
      ],
    },
    {
      name: "Arnim Zola",
      who: [
        "arnim-zola",
        { w: "what-if:captain-carter", by: "Toby Jones" },
        { w: "what-if:ultron-won", by: "Toby Jones", note: `His copied mind, fired into Ultron on an arrow, destroys him from the inside.` },
      ],
    },
    {
      name: "Alexander Pierce",
      who: [
        "alexander-pierce",
        { w: "branches:2012", by: "Robert Redford", note: `Comes for the Tesseract. In the confusion, Loki gets it.` },
      ],
    },
    {
      name: "Brock Rumlow", aka: "Crossbones",
      who: [
        "brock-rumlow-crossbones",
        { w: "branches:2012", by: "Frank Grillo", note: `Hands Loki's scepter to our Steve, who whispers "Hail Hydra."` },
        { w: "what-if:captain-carter", by: "Frank Grillo", note: `Helps Captain Carter protect Bucky.` },
        { w: "what-if:murdered-avengers", by: "Frank Grillo" },
        { w: "what-if:party-thor", by: "Frank Grillo" },
      ],
    },
    {
      name: "Obadiah Stane", aka: "Iron Monger",
      who: [
        "obadiah-stane-iron-monger",
        { w: "what-if:killmonger", by: "Kiff VandenHeuvel", note: `Exposed on live TV by Killmonger.` },
        { as: "The Rook", w: "what-if:red-guardian", by: "Kiff VandenHeuvel", note: `The spy who told the Russians about the serum, to be rid of Howard.` },
      ],
    },
    {
      name: "Justin Hammer",
      who: [
        "justin-hammer",
        { w: "what-if:happy-christmas", by: "Sam Rockwell", note: `Breaks out of prison to rob Avengers Tower.` },
      ],
    },
    {
      name: "Darcy Lewis",
      who: [
        "darcy-lewis",
        { w: "what-if:party-thor", by: "Kat Dennings", note: `Marries Howard the Duck. Their daughter hatches.` },
        { w: "what-if:happy-christmas", by: "Kat Dennings", note: `Tries to get the tower's systems running again for Happy.` },
      ],
    },
    {
      name: "Erik Selvig",
      who: [
        "erik-selvig",
        { w: "what-if:zombies", t: "marvel-zombies", note: `A zombie, with the signal device everyone needs.` },
      ],
    },
    {
      name: "Bill Foster",
      who: [
        "bill-foster",
        { as: "Goliath", w: "what-if:avengers-1988", by: "Laurence Fishburne", note: `One of the team.` },
        { as: "Goliath", w: "what-if:red-guardian", by: "Laurence Fishburne", note: `Chases Alexei and Bucky, then offers Alexei a new job.` },
      ],
    },
    {
      name: "Jimmy Woo",
      who: [
        "jimmy-woo",
        { w: "what-if:zombies", by: "Randall Park", t: "marvel-zombies", note: `Travels with Shang-Chi and Katy.` },
      ],
    },

    /* ---------- Asgard, gods and other worlds in space ---------- */
    {
      name: "Odin",
      who: [
        "odin",
        { w: "what-if:party-thor", note: `Gives the baby Loki back to his father, then sleeps through everything that follows.` },
        { w: "what-if:kahhori", by: "Jeff Bergman", note: `Asgard burns, and the Tesseract falls to Earth.` },
        { w: "what-if:ten-rings", by: "Jeff Bergman", note: `Banishes Hela without her powers, and in the end gives her his throne.` },
      ],
    },
    {
      name: "Frigga",
      who: [
        "frigga",
        { w: "what-if:party-thor", by: "Josette Eales", note: `The only one Thor is afraid of.` },
      ],
    },
    {
      name: "Hela",
      who: [
        "hela",
        { w: "what-if:ten-rings", by: "Cate Blanchett", note: `Loses her powers, learns another way to fight, and frees people instead of conquering them.` },
        { as: "Queen Hela", w: "what-if:1602", by: "Cate Blanchett", note: `Pulled into a tear in the sky before Captain Carter can save her.` },
      ],
    },
    {
      name: "Heimdall",
      who: [
        "heimdall",
        { w: "what-if:party-thor", note: `Helps Jane get to Frigga.` },
        { w: "what-if:ten-rings", by: "Idris Elba", note: `Can't find Hela, and has to tell Odin.` },
      ],
    },
    {
      name: "Jane Foster",
      who: [
        "jane-foster-mighty-thor",
        { w: "what-if:party-thor", by: "Natalie Portman", note: `Sees Thor coming, joins the party, and tells his mother.` },
      ],
    },
    {
      name: "Sif",
      who: [
        "sif",
        { w: "what-if:murdered-avengers", by: "Jaimie Alexander" },
        { w: "what-if:party-thor", by: "Jaimie Alexander" },
      ],
    },
    {
      name: "Fandral, Volstagg and Hogun", aka: "the Warriors Three",
      who: [
        "warriors-three-fandral-volstagg-hogun",
        { w: "what-if:party-thor", by: "Max Mittelman, Fred Tatasciore and David Chen", note: `They come down with Thor for the party.` },
      ],
    },
    {
      name: "Skurge",
      who: [
        "skurge",
        { w: "what-if:party-thor", note: `A guest who never says a word.` },
      ],
    },
    {
      name: "Valkyrie",
      who: [
        "valkyrie",
        { w: "what-if:sakaar", by: "Tessa Thompson", note: `Becomes king of Sakaar.` },
        { w: "what-if:emergence", by: "Tessa Thompson", note: `Part of the resistance against Mysterio.` },
        { w: "what-if:zombies", by: "Tessa Thompson", t: "marvel-zombies", note: `Keeps New Asgard shut to outsiders, until Khonshu talks her round.` },
        { w: "what-if:party-thor", note: `A guest at the party.` },
      ],
    },
    {
      name: "Korg",
      who: [
        "korg",
        { w: "what-if:party-thor", by: "Taika Waititi", note: `Knocks Fury out by accident.` },
        { w: "what-if:nova-nebula", by: "Taika Waititi", note: `Works for Howard the Duck, and helps Nebula.` },
        { w: "what-if:sakaar", by: "Taika Waititi", note: `Tony saves him in the middle of a race.` },
      ],
    },
    {
      name: "The Grandmaster",
      who: [
        "the-grandmaster",
        { w: "what-if:party-thor", by: "Jeff Goldblum, then Matt Friend", note: `Takes Howard the Duck's egg, and tries to cook it for breakfast.` },
        { w: "what-if:sakaar", by: "Jeff Goldblum", note: `Loses his planet in a race, and ends up as a puddle.` },
      ],
    },
    {
      name: "Surtur",
      who: [
        "surtur",
        { w: "what-if:party-thor", by: "Clancy Brown", note: `A guest at the party.` },
        { w: "what-if:kahhori", by: "Clancy Brown", note: `Destroys Asgard centuries early.` },
      ],
    },
    {
      name: "Malekith",
      who: [
        "malekith",
        { w: "what-if:party-thor", by: "Steven French", note: `One of many after Howard the Duck's child.` },
      ],
    },
    {
      name: "Zeus",
      who: [
        "zeus",
        { w: "what-if:party-thor", by: "Darin De Paul", note: `One of many after Howard the Duck's child.` },
      ],
    },
    {
      name: "Peter Quill", aka: "Star-Lord",
      who: [
        "peter-quill-star-lord",
        { w: "branches:2014", by: "Chris Pratt", note: `Rhodey knocks him out on Morag, and takes his lockpick.` },
        { w: "what-if:star-lord", by: "Brian T. Delaney", note: `Sweeps the floor of a Dairy Queen, until his father comes in.` },
        { w: "what-if:avengers-1988", note: `Still a boy, and powerful enough to wreck planets for Ego.` },
      ],
    },
    {
      name: "Gamora",
      who: [
        "gamora-original",
        "gamora-2014-variant",
        { w: "what-if:sakaar", by: "Cynthia McWilliams", note: `Sent to kill Tony. She kills Thanos instead, and the Watcher takes notice.` },
        { w: "what-if:nova-nebula", note: `Killed with Thanos when Ronan turns on them.` },
      ],
    },
    {
      name: "Nebula",
      who: [
        "nebula",
        { w: "branches:2014", by: "Karen Gillan", note: `Takes our Nebula's place to bring Thanos through, and our Nebula has to shoot her.` },
        { w: "what-if:star-lord", by: "Karen Gillan", note: `Has long blonde hair, and a plan to rob the Collector.` },
        { w: "what-if:party-thor", by: "Karen Gillan", note: `A guest at the party.` },
        { w: "what-if:nova-nebula", by: "Karen Gillan", note: `An officer on Xandar, which has sealed itself off from Ronan.` },
      ],
    },
    {
      name: "Rocket",
      who: [
        "rocket",
        { w: "what-if:party-thor", note: `A guest at the party.` },
        { w: "what-if:zombies", t: "marvel-zombies", note: `Dies fighting Thanos in Wakanda.` },
      ],
    },
    {
      name: "Groot",
      who: [
        "groot",
        { w: "what-if:nova-nebula", by: "Fred Tatasciore", note: `Works for Howard the Duck, and helps Nebula.` },
        { w: "what-if:1602" },
        { w: "what-if:zombies", t: "marvel-zombies", note: `Dies fighting Thanos in Wakanda.` },
      ],
    },
    {
      name: "Drax",
      who: [
        "drax",
        { w: "what-if:star-lord", by: "Fred Tatasciore", note: `Tends a bar, and can't believe he's serving Star-Lord.` },
        { w: "what-if:party-thor", by: "Fred Tatasciore", note: `A guest at the party.` },
      ],
    },
    {
      name: "Mantis",
      who: [
        "mantis",
        { w: "what-if:party-thor", note: `A guest at the party.` },
      ],
    },
    {
      name: "Cosmo",
      who: [
        "cosmo-the-spacedog",
        { w: "what-if:star-lord", note: `One of the Collector's exhibits.` },
      ],
    },
    {
      name: "Yondu Udonta",
      who: [
        "yondu-udonta",
        { w: "what-if:star-lord", by: "Michael Rooker", note: `Raises T'Challa, and lies to him about Wakanda.` },
        { w: "what-if:nova-nebula", by: "Michael Rooker", note: `Nebula finds his body, and that starts everything.` },
        { w: "what-if:party-thor", by: "Michael Rooker", note: `Steals Howard the Duck's child to sell. Kaecilius kills him.` },
      ],
    },
    {
      name: "Kraglin",
      who: [
        "kraglin",
        { w: "what-if:star-lord", by: "Sean Gunn" },
      ],
    },
    {
      name: "Ego",
      who: [
        "ego",
        { w: "what-if:star-lord", by: "Kurt Russell", note: `Finds his son at last, sweeping floors.` },
        { w: "what-if:avengers-1988", by: "Kurt Russell", note: `Gets his son when he wanted him, and uses him as a weapon.` },
      ],
    },
    {
      name: "The Collector", aka: "Taneleer Tivan",
      who: [
        "the-collector-taneleer-tivan",
        { w: "what-if:star-lord", by: "Benicio del Toro", note: `With Thanos gone straight, he's the galaxy's worst villain.` },
      ],
    },
    {
      name: "Ronan",
      who: [
        "ronan-the-accuser",
        { w: "what-if:nova-nebula", note: `Overthrows Thanos, and dies when Nebula shuts Xandar's shield on his ship.` },
        { w: "x-men-97", by: "Todd Haberkorn" },
      ],
    },
    {
      name: "Yon-Rogg",
      who: [
        "yon-rogg",
        { w: "what-if:nova-nebula", by: "Jude Law", note: `Nebula asks him for help, and he sells her out.` },
      ],
    },
    {
      name: "Mar-Vell",
      who: [
        "mar-vell",
        { w: "what-if:avengers-1988", by: "Keri Tombazian", note: `One of the team.` },
      ],
    },
    {
      name: "Thanos",
      who: [
        "thanos",
        { w: "branches:2014", by: "Josh Brolin", note: `The one the Avengers fight in {{avengers-endgame|Endgame}}. Tony turns him to dust.` },
        { w: "what-if:star-lord", by: "Josh Brolin", note: `T'Challa talked him out of it. He still thinks the plan had its points.` },
        { w: "what-if:ultron-won", note: `Comes for the last Stone, and Ultron cuts him in half.` },
        { w: "what-if:zombies", t: "what-if", note: `A zombie, one Stone short of a full gauntlet.` },
        { w: "what-if:nova-nebula", note: `Killed by Ronan.` },
        { w: "what-if:sakaar", by: "Josh Brolin", note: `Killed by Gamora.` },
        { w: "what-if:ten-rings", note: `Attacks Gamora's people, and finds Hela in his way.` },
        { w: "what-if:party-thor", by: "Josh Brolin", note: `One of many after Howard the Duck's child.` },
      ],
    },
    {
      name: "The Black Order",
      who: [
        "black-order-ebony-maw-proxima-midnight-corvus-glaive-cull-obsidian",
        { w: "branches:2014", note: `They come to 2023 with Thanos, and die there.` },
        { w: "what-if:star-lord", by: "Tom Vaughan-Lawlor, Carrie Coon and Fred Tatasciore", note: `They work for the Collector.` },
        { w: "what-if:zombies", by: "Tom Vaughan-Lawlor", t: "what-if", note: `Ebony Maw and Cull Obsidian come to Earth, and are turned into zombies.` },
        { w: "what-if:party-thor", by: "Tom Vaughan-Lawlor", note: `After Howard the Duck's child, with Thanos.` },
      ],
    },
    {
      name: "Howard the Duck",
      who: [
        { w: "earth-616", by: "Seth Green (voice)", t: "guardians-of-the-galaxy", note: `A living exhibit in the Collector's museum, until an explosion sets him free.` },
        { w: "older-films:howard-1986", by: "Ed Gale, with Chip Zien's voice", note: `Dragged from a planet of ducks to Cleveland.` },
        { w: "what-if:star-lord", by: "Seth Green" },
        { w: "what-if:party-thor", by: "Seth Green", note: `Marries Darcy at Thor's party. Their daughter hatches from an egg half the universe is after.` },
        { w: "what-if:nova-nebula", by: "Seth Green", note: `Owns a casino on Xandar, and helps Nebula save the planet.` },
      ],
    },
    {
      name: "Goose",
      who: [
        "goose",
        { w: "what-if:avengers-1988", note: `Mar-Vell gives the cat to Peter and Hope at the end.` },
      ],
    },
    {
      name: "Kingo",
      who: [
        "kingo",
        { w: "what-if:hollywood", by: "Kumail Nanjiani", note: `Knows what Agatha is up to, and helps her anyway.` },
      ],
    },
    {
      name: "Ikaris",
      who: [
        "ikaris",
        { w: "what-if:zombies", t: "marvel-zombies", note: `Locked in a fight with a zombie Captain Marvel.` },
        { w: "what-if:hollywood", note: `Agatha has already drained his powers when the story starts, and frees him at the end.` },
      ],
    },
    {
      name: "Sersi",
      who: [
        "sersi",
        { w: "what-if:hollywood", note: `Agatha has already drained her powers when the story starts, and frees her at the end.` },
      ],
    },
    {
      name: "Ajak",
      who: [
        "ajak",
        { w: "what-if:hollywood", note: `Agatha has already drained her powers when the story starts, and frees her at the end.` },
      ],
    },
    {
      name: "Thena",
      who: [
        "thena",
        { w: "what-if:hollywood", note: `Agatha has already drained her powers when the story starts, and frees her at the end.` },
      ],
    },
    {
      name: "Gilgamesh",
      who: [
        "gilgamesh",
        { w: "what-if:hollywood", note: `Agatha has already drained his powers when the story starts, and frees him at the end.` },
      ],
    },
    {
      name: "Phastos",
      who: [
        "phastos",
        { w: "what-if:hollywood", note: `Agatha has already drained his powers when the story starts, and frees him at the end.` },
      ],
    },
    {
      name: "Sprite",
      who: [
        "sprite",
        { w: "what-if:hollywood", note: `Agatha has already drained her powers when the story starts, and frees her at the end.` },
      ],
    },
    {
      name: "Druig",
      who: [
        "druig",
        { w: "what-if:hollywood", note: `Agatha has already drained his powers when the story starts, and frees him at the end.` },
      ],
    },
    {
      name: "Makkari",
      who: [
        "makkari",
        { w: "what-if:hollywood", note: `Agatha has already drained her powers when the story starts, and frees her at the end.` },
      ],
    },
    {
      name: "Kang",
      who: [
        "kang-he-who-remains-variants#He Who Remains",
        "kang-he-who-remains-variants#Kang the Conqueror",
        "kang-he-who-remains-variants#Victor Timely",
        "kang-he-who-remains-variants#Immortus, Rama-Tut and Centurion",
        { as: "Rama-Tut", w: "x-men-97", by: "John de Lancie", note: `A pharaoh with technology from the future, and Apocalypse's rival. He turns out to be Kang the Conqueror.` },
      ],
    },
    {
      name: "The High Evolutionary",
      who: [
        "high-evolutionary",
        { w: "x-men-97", by: "Robert Bockstael", t: "x-men-the-animated-series", note: `Captures Magneto and his children to experiment on them.` },
      ],
    },

    /* ---------- the TVA ---------- */
    {
      name: "Mobius",
      who: [
        "mobius-m-mobius",
        { as: "Don", w: "branches:tva", by: "Owen Wilson", note: `Sells jet skis in Cleveland, Ohio, in 2022, and brings up his sons alone. At the end of {{loki|Loki}}, Mobius watches them from afar.` },
      ],
    },
    {
      name: "Hunter B-15",
      who: [
        "hunter-b-15-verity-willis",
        { as: "Dr. Verity Willis", w: "branches:tva", by: "Wunmi Mosaku", note: `A children's doctor in New York in 2012.` },
      ],
    },
    {
      name: "Ouroboros", aka: "O.B.",
      who: [
        "ouroboros-o-b",
        { as: "Dr. A.D. Doug", w: "branches:tva", by: "Ke Huy Quan", note: `Teaches physics at Caltech in 1994, and writes science fiction that doesn't sell. He helps Loki get control of his time slipping.` },
      ],
    },
    {
      name: "Ravonna Renslayer",
      who: [
        "ravonna-renslayer",
        { as: "Rebecca Tourminet", w: "branches:tva", by: "Gugu Mbatha-Raw", note: `Vice principal of a school in Fremont, Ohio, in 2018.` },
      ],
    },
    {
      name: "Casey",
      who: [
        { w: "branches:tva", to: "tva", by: "Eugene Cordero", note: `The receptionist at the TVA. He's been behind a desk so long that he doesn't know what a fish is.` },
        { as: "Frank Morris", w: "branches:tva", by: "Eugene Cordero", note: `A bank robber who escapes from Alcatraz.` },
      ],
    },

    /* ---------- Wakanda and Talokan ---------- */
    {
      name: "T'Challa", aka: "Black Panther",
      who: [
        "t-challa-black-panther",
        { as: "Star-Lord T'Challa", w: "what-if:star-lord", by: "Chadwick Boseman", note: `The Ravagers' best, famous across the galaxy, and he thinks Wakanda is gone.` },
        { w: "what-if:zombies", by: "Chadwick Boseman", t: "what-if", note: `Vision was feeding him to Wanda. He gives his life to stop Thanos in {{marvel-zombies|Marvel Zombies}}.` },
        { w: "what-if:killmonger", by: "Chadwick Boseman", note: `Killed by Killmonger, whom he warns from the ancestral plane.` },
      ],
    },
    {
      name: "T'Chaka",
      who: [
        "t-chaka",
        { w: "what-if:star-lord", by: "John Kani", note: `Gets his son back after twenty years.` },
        { w: "what-if:killmonger", by: "John Kani", note: `Makes Killmonger the new Black Panther.` },
        { w: "what-if:avengers-1988", by: "Atandwa Kani", note: `The Black Panther on the team.` },
        { w: "x-men-97", by: "Isaac Robinson-Smith", note: `Black Panther here. The head writer felt it was too soon after Chadwick Boseman's death to use T'Challa.` },
      ],
    },
    {
      name: "Shuri", aka: "Black Panther",
      who: [
        "shuri-black-panther",
        { w: "what-if:killmonger", by: "Ozioma Akagha", note: `Sees through Killmonger, and goes to Pepper Potts.` },
        { w: "what-if:star-lord", note: `Gets a brother she never knew.` },
      ],
    },
    {
      name: "Erik Killmonger",
      who: [
        "erik-killmonger",
        { as: "Black Panther Killmonger", w: "what-if:killmonger", by: "Michael B. Jordan", note: `Gets everything he wanted, joins the Guardians of the Multiverse, and tries to take the Stones for himself.` },
      ],
    },
    {
      name: "Ramonda",
      who: [
        "ramonda",
        { w: "what-if:killmonger", by: "Angela Bassett" },
        { w: "what-if:star-lord", note: `Gets her son back after twenty years.` },
      ],
    },
    {
      name: "Okoye",
      who: [
        "okoye",
        { w: "what-if:star-lord", by: "Danai Gurira" },
        { w: "what-if:zombies", by: "Danai Gurira, then Kenna Ramsey", note: `Survives until Wanda gets loose, then leads Wanda's army.` },
        { w: "what-if:killmonger", by: "Danai Gurira" },
        { w: "what-if:emergence", by: "Kenna Ramsey", note: `Part of the resistance against Mysterio.` },
      ],
    },
    {
      name: "Nakia",
      who: [
        "nakia",
        { w: "what-if:mech-avengers", by: "Brittany Adebumola" },
      ],
    },
    {
      name: "Ulysses Klaue",
      who: [
        "ulysses-klaue",
        { w: "what-if:killmonger", by: "Andy Serkis", note: `Killmonger uses him as bait, then as proof of loyalty.` },
      ],
    },
    {
      name: "Namor",
      who: [
        "namor",
        { w: "what-if:zombies", t: "marvel-zombies", note: `A zombie, with a zombie army. Kamala kills him.` },
      ],
    },

    /* ---------- the newer heroes, and the Red Room ---------- */
    {
      name: "Daisy Johnson", aka: "Quake",
      who: [
        "daisy-johnson-quake",
        { w: "spider-verse:1610", t: "across-the-spider-verse", note: `Only a photo of Chloe Bennet, in a newspaper cutting on Miles' wall.` },
      ],
    },
    {
      name: "Shang-Chi",
      who: [
        "shang-chi",
        { w: "what-if:mech-avengers", by: "Simu Liu" },
        { w: "what-if:1872", by: "Simu Liu", note: `Rides with Kate Bishop, looking for his sister.` },
        { w: "what-if:zombies", by: "Simu Liu", t: "marvel-zombies", note: `Bitten, with the Ten Rings holding it back.` },
      ],
    },
    {
      name: "Katy",
      who: [
        "katy",
        { w: "what-if:zombies", by: "Awkwafina", t: "marvel-zombies", note: `With Shang-Chi to the end.` },
      ],
    },
    {
      name: "Xu Xialing",
      who: [
        "xu-xialing",
        { as: "The Hood", w: "what-if:1872", by: "Meng'er Zhang", note: `Fell into the Hood's hands, killed him, and took his place.` },
      ],
    },
    {
      name: "Xu Wenwu", aka: "the Mandarin",
      who: [
        "xu-wenwu-the-mandarin",
        { w: "what-if:ten-rings", by: "Feodor Chin", note: `Finds Hela in medieval China, and ends up on her side.` },
        { w: "what-if:zombies", by: "Feodor Chin", t: "marvel-zombies", note: `Gives Shang-Chi the Rings to save him, and stays behind.` },
      ],
    },
    {
      name: "Parker Robbins", aka: "the Hood",
      who: [
        "parker-robbins-the-hood",
        { w: "what-if:1872", note: `Dead by the time we get there. Xialing has his hood and his gang.` },
      ],
    },
    {
      name: "Kamala Khan", aka: "Ms. Marvel",
      who: [
        "kamala-khan-ms-marvel",
        { w: "what-if:zombies", by: "Iman Vellani", t: "marvel-zombies", note: `The heart of the series. In the end she gives Wanda what she wants.` },
      ],
    },
    {
      name: "Kate Bishop", aka: "Hawkeye",
      who: [
        "kate-bishop-hawkeye",
        { w: "what-if:1872", by: "Hailee Steinfeld", note: `After the gang that killed her parents.` },
        { w: "what-if:zombies", by: "Hailee Steinfeld", t: "marvel-zombies", note: `Killed early on by a zombie Captain Marvel.` },
      ],
    },
    {
      name: "Riri Williams", aka: "Ironheart",
      who: [
        "riri-williams-ironheart",
        { w: "what-if:emergence", by: "Dominique Thorne", note: `Beats Mysterio, with some help from the Watcher.` },
        { w: "what-if:zombies", by: "Dominique Thorne", t: "marvel-zombies", note: `Dies getting Kamala away. She turns up again at the end, to say that none of it's real.` },
      ],
    },
    {
      name: "Yelena Belova",
      who: [
        "yelena-belova",
        { w: "what-if:zombies", by: "Florence Pugh", t: "marvel-zombies", note: `Stays on the sinking Raft so that the others can go.` },
      ],
    },
    {
      name: "Alexei Shostakov", aka: "Red Guardian",
      who: [
        "alexei-shostakov-red-guardian",
        { w: "what-if:red-guardian", by: "David Harbour", note: `Saves the Starks, and ends up beside the Avengers in New York.` },
        { w: "what-if:mech-avengers", by: "David Harbour" },
        { w: "what-if:zombies", by: "David Harbour", t: "marvel-zombies", note: `Gets the fight with Captain America he always wanted.` },
      ],
    },
    {
      name: "Melina Vostokoff",
      who: [
        "melina-vostokoff",
        { w: "what-if:captain-carter", by: "Rachel Weisz", note: `Runs the Red Room, and Steve.` },
        { w: "what-if:mech-avengers", by: "Kari Wahlgren" },
        { w: "what-if:zombies", by: "Kari Wahlgren", t: "marvel-zombies", note: `Has zombies she can steer.` },
      ],
    },
    {
      name: "Dreykov",
      who: [
        "general-dreykov",
        { w: "what-if:red-guardian", by: "Piotr Michael", note: `Wants Alexei dead.` },
      ],
    },
    {
      name: "Ava Starr", aka: "Ghost",
      who: [
        "ava-starr-ghost",
        { w: "what-if:zombies", t: "marvel-zombies", note: `A zombie.` },
      ],
    },
    {
      name: "John Walker", aka: "U.S. Agent",
      who: [
        "john-walker-u-s-agent",
        { w: "what-if:1872", by: "Wyatt Russell" },
        { w: "what-if:zombies", by: "Wyatt Russell", t: "marvel-zombies", note: `Holed up at sea with Zemo.` },
      ],
    },
    {
      name: "Helmut Zemo",
      who: [
        "helmut-zemo",
        { w: "what-if:zombies", by: "Rama Vallury", t: "marvel-zombies", note: `Runs a refuge on the Raft, the old prison, and trades people for safe passage.` },
        { w: "x-men-97", by: "Rama Vallury", note: `One of the villains behind Operation: Zero Tolerance.` },
      ],
    },
  ],
};
