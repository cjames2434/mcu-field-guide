/* The worlds of the multiverse, the places outside them, and Battleworld (multiverse.html).
   Character pages, the home page's Universe filter and the search page use the same worlds.
   Who is from each world is worked out from data/variants.js, so it isn't written here.
   Facts about Doomsday come only from the guide's own data (characters.js and doomsday-plot.js).

   Each world in `realities`:
     id, name, sub   what it's called, and a line about it
     full            how it reads as someone's home world. Leave out if that's just the name
     short           how it reads after "then", for people who ended up there. Leave out if that's just the name
     map             its label on the tree, if the name is too long
     x, y            where it sits on the tree, out of 1200 across and 740 down. Worlds without them aren't on it
     phone           where it sits on the narrow tree: percent across, and pixels down out of 1090
     face            whose picture stands for it. Without one it gets the initials of its name, or `initials`
     filter          where it goes in the home page's Universe filter (one of `filters`)
     fate            fused | destroyed | gone | unclear | apart
     animated        true if its people are voices, so pages say "voiced by". A part can have it too
     titles, note    title ids, and what to know about it
     t               the title its people are usually seen in, if `titles` lists more than one
     parts           for an entry that covers several worlds: id, name, full, t (title id), ep (episode), note.
                     data/variants.js points at one as "what-if:zombies". Without `full` it reads as
                     the entry's `lead` and the part's name: What If…? (The zombie world).
                     `one` is how it reads next to a single person, if `full` is about several
   Markup: _Title_ = italics, [[character-id|text]], {{title-id|text}}. */
window.MCU_MULTIVERSE = {
  fates: {
    fused: { label: "Fused into Battleworld", short: "Fused" },
    destroyed: { label: "Destroyed", short: "Destroyed" },
    gone: { label: "Gone before Doomsday starts", short: "Gone" },
    unclear: { label: "Not shown", short: "Not shown" },
    apart: { label: "Never met the MCU", short: "Separate" },
    outside: { label: "Outside the universes", short: "Outside" },
  },

  /* The home page's Universe filter, in order. */
  filters: [
    "Earth-616 (main MCU)",
    "Earth-828 (Fantastic Four)",
    "Earth-10005 (X-Men, Deadpool)",
    "Other Fox and New Line worlds",
    "Sony Spider-Man worlds",
    "Earth-838",
    "What If…? worlds",
    "Other alternate worlds",
    "Branched timelines",
    "The TVA",
    "The Void",
    "Battleworld",
    "Outside the universes",
    "World never named",
  ],

  realities: [
    /* ---------- the last four ---------- */
    {
      id: "earth-616", name: "Earth-616", sub: "The Avengers' world", full: "Earth-616 (main MCU)", short: "Earth-616", fate: "fused",
      x: 505, y: 262, phone: [28, 222], face: "sam-wilson-captain-america",
      filter: "Earth-616 (main MCU)",
      titles: ["iron-man", "avengers-endgame", "spider-man-brand-new-day", "avengers-doomsday"],
      note: `Where almost every MCU film and show takes place. In Doomsday it's one of the last three universes, and its collision with Earth-828 gives Doom the ground for Battleworld. Its survivors were given new memories.`,
    },
    {
      id: "earth-828", name: "Earth-828", sub: "The Fantastic Four's world", full: "Earth-828 (Fantastic Four's world)", short: "Earth-828", fate: "fused",
      x: 695, y: 262, phone: [72, 222], face: "reed-richards-mister-fantastic",
      filter: "Earth-828 (Fantastic Four)",
      titles: ["the-fantastic-four-first-steps", "thunderbolts", "avengers-doomsday"],
      note: `A retro-futuristic 1960s, home of the Fantastic Four and of Doom, whose wife and son died here when Steve and Peggy's arrival blew up his experiment. A Loki variant had brought Steve and Peggy here from Earth-616 to hide them from the TVA, and they were raising their son James here when Doom took Peggy and James. It collides with Earth-616 to become Battleworld.`,
    },
    {
      id: "earth-10005", name: "Earth-10005", sub: "The X-Men's world, and Deadpool's", full: "Earth-10005 (Fox X-Men world)", short: "Earth-10005", fate: "destroyed",
      x: 825, y: 160, phone: [63, 378], face: "scott-summers-cyclops",
      filter: "Earth-10005 (X-Men, Deadpool)",
      titles: ["x-men", "x-men-days-of-future-past", "deadpool", "logan", "deadpool-and-wolverine", "avengers-doomsday"],
      note: `The world of Fox's X-Men films and of Deadpool. In {{deadpool-and-wolverine|Deadpool & Wolverine}} the TVA said it was dying because its Wolverine was dead. Wade saved it, with [[logan-wolverine|another Logan]]. In Doomsday, Doom's Sentinels attack it and Doom turns its own cannon on it, destroying it: Cyclops stays behind, Nightcrawler and Beast die, and Mystique is never found.`,
    },
    {
      id: "raimi", name: "Tobey Maguire's Earth", sub: "Earth-1127, Sam Raimi's Spider-Man world", full: "Earth-1127 (Tobey Maguire's Spider-Man world)", short: "Earth-1127", fate: "destroyed",
      x: 375, y: 160, phone: [12, 378], face: "peter-parker-spider-man-tobey-maguire",
      filter: "Sony Spider-Man worlds",
      titles: ["spider-man-2002", "spider-man-2", "spider-man-3", "spider-man-no-way-home", "avengers-doomsday"],
      note: `In Doomsday's opening battle it's colliding with the X-Men's Earth. Magneto sets off an anti-matter bomb that destroys it, and Peter dies in a fall Magneto causes. The Green Goblin, Doctor Octopus and the Sandman of {{spider-man-no-way-home|No Way Home}} came from here.`,
    },

    /* ---------- Sony's ---------- */
    {
      id: "webb", name: "Andrew Garfield's Earth", sub: "The Amazing Spider-Man world", full: "Andrew Garfield's Spider-Man world", fate: "gone",
      x: 225, y: 212, phone: [37, 378], face: "peter-parker-spider-man-andrew-garfield",
      filter: "Sony Spider-Man worlds",
      titles: ["the-amazing-spider-man", "the-amazing-spider-man-2", "spider-man-no-way-home"],
      note: `Already gone by the time Doomsday starts. But Doom collected heroes from many Earths, and this Peter isn't shown dead. Electro and the Lizard of {{spider-man-no-way-home|No Way Home}} came from here.`,
    },
    {
      id: "earth-688", name: "Venom's world", sub: "Earth-688, Sony's films about Spider-Man's villains", full: "Earth-688 (Venom's world)", short: "Earth-688", fate: "gone",
      x: 90, y: 318, phone: [12, 528], face: "eddie-brock-venom",
      filter: "Sony Spider-Man worlds",
      titles: ["venom", "venom-let-there-be-carnage", "morbius", "madame-web", "venom-the-last-dance", "kraven-the-hunter"],
      note: `Venom, Morbius, Madame Web and Kraven share this world, though their films barely mention each other. Its number comes from {{across-the-spider-verse|Across the Spider-Verse}}. Strange's spell in {{spider-man-no-way-home|No Way Home}} pulled [[eddie-brock-venom|Eddie]] to Earth-616 for a while, and dropped [[adrian-toomes-vulture|the Vulture]] here. By the time Doomsday starts only four universes are left, so this one is gone.`,
    },
    {
      id: "spider-verse", name: "The Spider-Verse worlds", sub: "Sony's animated Spider-People", map: "The Spider-Verse", fate: "unclear", animated: true,
      x: 70, y: 470, phone: [12, 678], face: "miles-morales",
      filter: "Sony Spider-Man worlds",
      titles: ["into-the-spider-verse", "across-the-spider-verse"],
      note: `Every Spider-Person in Sony's animated films has a home of their own, most of them numbered. They include Jess Drew's (Earth-332), Hobie Brown's (Earth-138) and Pavitr Prabhakar's (Earth-50101). The story goes on in _Beyond the Spider-Verse_, due in June 2027, so nobody knows yet what Doomsday means for these worlds.`,
      parts: [
        { id: "1610", name: "Earth-1610", full: "Earth-1610 (the animated Spider-Verse)", note: `Miles Morales' Brooklyn.` },
        { id: "65", name: "Earth-65", full: "Earth-65 (the animated Spider-Verse)", note: `Where the spider bit Gwen and not Peter.` },
        { id: "928", name: "Earth-928", full: "Earth-928 (the animated Spider-Verse)", note: `Miguel O'Hara's world, in the year 2099.` },
        { id: "42", name: "Earth-42", full: "Earth-42 (the animated Spider-Verse)", note: `Its spider bit Miles on another world, so it never got a Spider-Man.` },
        { id: "616b", name: "Earth-616B", full: "Earth-616B (the animated Spider-Verse)", note: `Home of the Peter who trains Miles.` },
        { id: "others", name: "Other Spider-Verse worlds", full: "Another Spider-Verse world", note: `From Noir's black-and-white 1933 to a Vulture's Renaissance.` },
      ],
    },

    /* ---------- Fox's and New Line's ---------- */
    {
      id: "worst-wolverine", name: "The \"worst\" Wolverine's world", sub: "Where the X-Men died", map: "\"Worst\" Wolverine's", fate: "gone",
      x: 975, y: 212, phone: [88, 378], face: "logan-wolverine",
      filter: "Other Fox and New Line worlds",
      titles: ["deadpool-and-wolverine"],
      note: `This [[logan-wolverine|Logan]] was out drinking when people who hated mutants came and killed his X-Men. The TVA's [[mr-paradox|Mr. Paradox]] calls him the worst Wolverine there is. [[wade-wilson-deadpool|Wade]] takes him along to save Earth-10005, whose own Logan is dead, and he stays there.`,
    },
    {
      id: "fox-ff", name: "The 2005 Fantastic Four's world", sub: "Chris Evans' Johnny Storm", map: "2005 Fantastic Four's", fate: "gone",
      x: 1110, y: 318, phone: [88, 528], face: "johnny-storm-human-torch-fox-version",
      filter: "Other Fox and New Line worlds",
      titles: ["fantastic-four-2005", "fantastic-four-rise-of-the-silver-surfer", "deadpool-and-wolverine"],
      note: `The world of the 2005 and 2007 films. Its [[johnny-storm-human-torch-fox-version|Johnny Storm]] ended up in the Void, where Cassandra Nova killed him.`,
    },
    {
      id: "elektra", name: "Elektra's world", sub: "The 2003 Daredevil film's", full: "The 2003 Daredevil film's world", fate: "gone",
      x: 1130, y: 470, phone: [88, 678], face: "void-survivors-elektra-blade-x-23",
      filter: "Other Fox and New Line worlds",
      titles: ["daredevil-2003", "elektra", "deadpool-and-wolverine"],
      note: `Home of Jennifer Garner's Elektra and Ben Affleck's Daredevil. The TVA pruned them both to the Void, and Cassandra Nova had killed him before Wade and Logan got there.`,
    },
    {
      id: "blade", name: "Blade's world", sub: "The Wesley Snipes films'", full: "The Blade trilogy's world", fate: "gone",
      x: 995, y: 545, phone: [88, 828],
      filter: "Other Fox and New Line worlds",
      titles: ["blade-trilogy", "deadpool-and-wolverine"],
      note: `The world of New Line's three films (1998 to 2004), where vampires live hidden among people. The TVA pruned this Blade to the Void. The MCU has [[eric-brooks-blade-mcu|a Blade of its own]].`,
    },

    /* ---------- Marvel Studios' own ---------- */
    {
      id: "earth-838", name: "Earth-838", sub: "The Illuminati's world", full: "Earth-838 (the Illuminati's world)", short: "Earth-838", fate: "gone",
      x: 368, y: 330, phone: [37, 528], face: "captain-carter-earth-838-peggy",
      filter: "Earth-838",
      titles: ["doctor-strange-in-the-multiverse-of-madness"],
      note: `Its own Doctor Strange used the Darkhold and caused an incursion that destroyed another universe, so the Illuminati executed him. Later Wanda killed all of them but Mordo. Like every universe but four, it's gone by the time Doomsday starts.`,
    },
    {
      id: "earth-617", name: "Earth-617", sub: "Defender Strange's world", full: "Earth-617 (Defender Strange's world)", short: "Earth-617", fate: "gone",
      x: 240, y: 385, phone: [37, 678], face: "doctor-strange-variants-defender-sinister-earth-838-s-supreme",
      filter: "Other alternate worlds",
      titles: ["doctor-strange-in-the-multiverse-of-madness"],
      note: `Home of the Strange who opens the film, on the run with [[america-chavez|America Chavez]], and is killed in the space between universes. The film never says the number. Director Sam Raimi gave it in the commentary.`,
    },
    {
      id: "incursion", name: "Sinister Strange's world", sub: "Lost to an incursion", map: "Sinister Strange's", fate: "destroyed",
      x: 205, y: 545, phone: [12, 828],
      filter: "Other alternate worlds",
      titles: ["doctor-strange-in-the-multiverse-of-madness"],
      note: `Already destroyed in {{doctor-strange-in-the-multiverse-of-madness|Multiverse of Madness}}, where Strange finds what's left: a third-eyed variant of himself living alone in the ruins. It showed what an incursion does.`,
    },
    {
      id: "utopian-parallel", name: "The Utopian Parallel", sub: "America Chavez's home", map: "Utopian Parallel", fate: "gone",
      x: 395, y: 500, phone: [37, 828], face: "america-chavez",
      filter: "Other alternate worlds",
      titles: ["doctor-strange-in-the-multiverse-of-madness"],
      note: `Where [[america-chavez|America]] grew up with her two mothers, until she opened a portal by accident and sent them away. She has been crossing universes ever since.`,
    },
    {
      id: "earth-1438", name: "Earth-1438", sub: "The Stark Solutions Tony's world", full: "Earth-1438 (Stark Solutions)", short: "Earth-1438", fate: "destroyed",
      x: 832, y: 330, phone: [63, 528], face: "tony-stark-variant-stark-solutions",
      filter: "Other alternate worlds",
      titles: ["avengers-doomsday"],
      note: `Home of a [[tony-stark-variant-stark-solutions|long-haired Tony Stark]], who got away in an escape pod marked "Stark Solutions" as an incursion wiped it out. He crash-lands on Battleworld in Doomsday's last scene before the credits.`,
    },
    {
      id: "binary", name: "Binary's world", sub: "Where Monica is stranded", fate: "unclear",
      x: 960, y: 385, phone: [63, 678], face: "maria-rambeau",
      filter: "Other alternate worlds",
      titles: ["the-marvels"],
      note: `In the mid-credits scene of {{the-marvels|The Marvels}}, [[monica-rambeau-photon|Monica]] wakes up in a universe where her mother is the hero Binary and Kelsey Grammer's Beast lives. That Beast is on the X-Men's Earth in Doomsday, so this may be the same world, but the films haven't said. Monica ends up in Doom's vault.`,
    },
    {
      id: "branches", name: "Branches of the Sacred Timeline", sub: "2012, 2014, the Lokis' and the TVA staff's", map: "Timeline branches", fate: "gone",
      x: 805, y: 500, phone: [63, 828], face: "sylvie",
      filter: "Branched timelines",
      titles: ["avengers-endgame", "loki", "ant-man-and-the-wasp-quantumania"],
      note: `A branch splits off when something goes differently from the Sacred Timeline. The TVA pruned every one it found, until [[sylvie|Sylvie]] killed He Who Remains and they grew freely. [[loki-2012-variant-god-of-stories|Loki]] held them all together until Doom killed him.`,
      parts: [
        { id: "2012", name: "The 2012 branch", full: "A branch of the Sacred Timeline (2012)", t: "avengers-endgame", note: `The time heist goes wrong in New York, and Loki gets away with the Tesseract. The TVA erased what was left.` },
        { id: "2014", name: "The 2014 branch", full: "A branch of the Sacred Timeline (2014)", t: "avengers-endgame", note: `Its Thanos found out what was coming and brought his army to 2023. None of them went home.` },
        { id: "sylvie", name: "Sylvie's Asgard", full: "Her own branch of the Sacred Timeline", one: "A branch of the Sacred Timeline", t: "loki", note: `The TVA took her from it when she was a girl.` },
        { id: "lokis", name: "The other Lokis' timelines", full: "Their own branches of the Sacred Timeline", one: "A branch of the Sacred Timeline", t: "loki", note: `Each of them was pruned for not living the life a Loki was supposed to live.` },
        { id: "tva", name: "The TVA staff's first lives", full: "A branch of the Sacred Timeline", t: "loki", note: `Everyone at the TVA was taken from a life of their own and made to forget it. Season 2 finds other versions of some of them, still living those lives.` },
        { id: "timely", name: "Victor Timely's Chicago", full: "A branch of the Sacred Timeline (1893)", t: "loki", note: `Renslayer and Miss Minutes left a TVA guidebook for him when he was a boy.` },
        { id: "kangs", name: "The Kangs' own timelines", one: "One of the Kangs' timelines", t: "ant-man-and-the-wasp-quantumania", note: `One man from the far future, in endless versions.` },
      ],
    },
    {
      id: "what-if", name: "The What If…? worlds", sub: "One change each, in animation", lead: "What If…?", map: "What If…? worlds", fate: "gone", animated: true,
      x: 330, y: 640, phone: [27, 978], face: "kahhori",
      filter: "What If…? worlds",
      titles: ["what-if", "marvel-zombies"], t: "what-if",
      note: `The worlds [[uatu-the-watcher|the Watcher]] looks in on, where one thing went differently. {{marvel-zombies|Marvel Zombies}} carries on the story of one of them. Doomsday says every universe outside the last four is gone, though it doesn't mention these.`,
      parts: [
        { id: "captain-carter", name: "Captain Carter's world", ep: "Season 1, episode 1; season 2, episode 5", note: `Peggy takes the serum, and Steve fights beside her in a suit of armor.` },
        { id: "star-lord", name: "T'Challa becomes Star-Lord", ep: "Season 1, episode 2", note: `The Ravagers pick up T'Challa by mistake, and leave Peter Quill on Earth.` },
        { id: "murdered-avengers", name: "The Avengers are murdered", ep: "Season 1, episode 3", note: `Someone kills Fury's recruits one by one, before there's a team.` },
        { id: "strange-supreme", name: "Strange Supreme's world", ep: "Season 1, episode 4; season 2, episode 9", note: `Strange breaks his whole universe trying to save Christine. Later he gives himself up to bring it back.` },
        { id: "zombies", name: "The zombie world", ep: "Season 1, episode 5; Marvel Zombies", note: `A virus from the Quantum Realm turns most of Earth.` },
        { id: "killmonger", name: "Killmonger saves Tony", ep: "Season 1, episode 6", note: `He stops the ambush in Afghanistan, then sets America and Wakanda against each other.` },
        { id: "party-thor", name: "Party Thor's world", ep: "Season 1, episode 7; season 3, episode 4", note: `Thor grows up an only child, and throws a party big enough to break Earth.` },
        { id: "ultron-won", name: "The world Ultron won", ep: "Season 1, episodes 8 and 9", note: `Ultron gets the body meant for Vision, takes all six Infinity Stones and kills nearly everyone.` },
        { id: "president", name: "Steve is president", ep: "Season 1, episode 8", note: `Ultron and the Watcher crash through it in the middle of their fight.` },
        { id: "nova-nebula", name: "Nebula joins the Nova Corps", ep: "Season 2, episode 1", note: `Ronan overthrows Thanos, and Nebula goes over to the law.` },
        { id: "avengers-1988", name: "The Avengers of 1988", ep: "Season 2, episode 2", note: `Ego gets his son as planned, and Earth needs heroes decades early.` },
        { id: "happy-christmas", name: "Happy Hogan saves Christmas", ep: "Season 2, episode 3", note: `Justin Hammer raids Avengers Tower on Christmas Eve.` },
        { id: "sakaar", name: "Tony on Sakaar", ep: "Season 2, episode 4", note: `The wormhole over New York closes with Tony on the wrong side of it.` },
        { id: "kahhori", name: "Kahhori's world", ep: "Season 2, episode 6", note: `Surtur destroys Asgard centuries early, and the Tesseract falls into a lake in Mohawk country.` },
        { id: "ten-rings", name: "Hela and the Ten Rings", ep: "Season 2, episode 7", note: `Odin banishes Hela to Earth, where she runs into Wenwu.` },
        { id: "1602", name: "1602", ep: "Season 2, episode 8", note: `The Avengers in an Elizabethan age, in a world that's coming apart.` },
        { id: "mech-avengers", name: "The mech Avengers", ep: "Season 3, episode 1", note: `An experiment of Bruce's makes a monster, and Sam Wilson's team fights it in giant robots.` },
        { id: "hollywood", name: "Agatha in Hollywood", ep: "Season 3, episode 2", note: `In the golden age of film, Agatha needs one more Eternal for a spell.` },
        { id: "red-guardian", name: "The Red Guardian and the Winter Soldier", ep: "Season 3, episode 3", note: `In 1991 Alexei keeps Bucky from killing Howard and Maria Stark.` },
        { id: "emergence", name: "The Emergence destroys Earth", ep: "Season 3, episode 5", note: `The Celestial inside the planet is born, and Mysterio rules what's left.` },
        { id: "1872", name: "1872", ep: "Season 3, episode 6", note: `A Western, with a gang that kidnaps Chinese immigrants.` },
        { id: "goddess-of-thunder", name: "The Goddess of Thunder's world", ep: "Season 3, episodes 7 and 8", note: `Its Storm carries Mjolnir.` },
        { id: "sorry-ultron", name: "Another world Ultron won", ep: "Season 3, episodes 7 and 8", note: `This Ultron never heard the Watcher, and had ages alone to think about what he did. He helps to rescue the Watcher, and gives himself up doing it.` },
      ],
    },
    {
      id: "yfn-spider-man", name: "Your Friendly Neighborhood Spider-Man's world", sub: "The animated series", map: "Friendly Neighborhood Spider-Man", fate: "unclear", animated: true,
      x: 870, y: 640, phone: [73, 978], initials: "SM",
      filter: "Other alternate worlds",
      titles: ["your-friendly-neighborhood-spider-man"],
      note: `It goes its own way around the time of {{captain-america-civil-war|Civil War}}. A time paradox gives Peter his powers, and Norman Osborn takes him under his wing where Tony Stark would have. Season 2 starts on January 13, 2027. Doomsday doesn't mention it.`,
    },

    /* ---------- not on the tree: these have never met the MCU ---------- */
    {
      id: "x-men-97", name: "X-Men '97's world", sub: "The animated X-Men", fate: "apart", animated: true,
      filter: "Other alternate worlds",
      titles: ["x-men-the-animated-series", "x-men-97"], t: "x-men-97",
      note: `One story that started in 1992 and picked up again in 2024. It isn't part of the MCU, so Doomsday has nothing to do with it.`,
    },
    {
      id: "spider-noir", name: "Spider-Noir's New York", sub: "The 2026 series", fate: "apart",
      filter: "Sony Spider-Man worlds",
      titles: ["spider-noir"],
      note: `New York in 1933, where Ben Reilly used to be the only superhero. It isn't the same world as the animated Spider-Man Noir's, though Nicolas Cage plays them both.`,
    },
    {
      id: "older-films", name: "Films that never crossed over", sub: "Howard, the Hulk, Ghost Rider, two Fantastic Fours and two Punishers", fate: "apart",
      filter: "Other alternate worlds",
      titles: ["howard-the-duck", "fantastic-four-1994", "hulk-2003", "the-punisher-2004", "ghost-rider", "ghost-rider-spirit-of-vengeance", "punisher-war-zone", "fantastic-four-2015"],
      note: `Films made before the MCU had its own versions of these characters. Each has a world of its own, except that the two Ghost Rider films share one. None of them has crossed over with the MCU.`,
      parts: [
        { id: "howard-1986", name: "Howard the Duck (1986)", full: "The 1986 Howard the Duck film's world", t: "howard-the-duck" },
        { id: "ff-1994", name: "The Fantastic Four (1994)", full: "The 1994 Fantastic Four's world", t: "fantastic-four-1994" },
        { id: "hulk-2003", name: "Hulk (2003)", full: "The 2003 Hulk film's world", t: "hulk-2003" },
        { id: "punisher-2004", name: "The Punisher (2004)", full: "The 2004 Punisher film's world", t: "the-punisher-2004" },
        { id: "ghost-rider", name: "The Ghost Rider films (2007 and 2012)", full: "The Ghost Rider films' world", t: "ghost-rider" },
        { id: "war-zone", name: "Punisher: War Zone (2008)", full: "The world of Punisher: War Zone", t: "punisher-war-zone" },
        { id: "ff-2015", name: "Fantastic Four (2015)", full: "The 2015 Fantastic Four's world", t: "fantastic-four-2015" },
      ],
    },
    {
      id: "unnamed", name: "Worlds nobody names", sub: "Other Deadpools, other Wolverines and more", fate: "unclear",
      filter: "World never named",
      titles: ["deadpool-and-wolverine", "loki", "what-if"],
      note: `People whose home the films never give. Most of them turn up in the Void, or while Wade is looking for a new Wolverine.`,
      parts: [
        { id: "void", name: "Lost in the Void", full: "A world the films never name", t: "deadpool-and-wolverine" },
        { id: "deadpools", name: "The other Deadpools", full: "A world the film never names", t: "deadpool-and-wolverine" },
        { id: "wolverines", name: "The other Wolverines", full: "A world the film never names", t: "deadpool-and-wolverine", note: `Wade meets one after another while he looks for a new one.` },
        { id: "time", name: "Thrown out of his own time", full: "A world the show never names", animated: true, t: "what-if" },
      ],
    },
  ],

  /* Places outside the universes, in a row under the tree. face: whose picture stands for it.
     who: people who have been there, chosen by hand. Anyone data/variants.js puts there is added. */
  outside: [
    {
      id: "end-of-time", name: "The end of time", sub: "Where Loki held the branches", short: "the end of time", face: "kang-he-who-remains-variants",
      filter: "Outside the universes",
      who: ["loki-2012-variant-god-of-stories", "kang-he-who-remains-variants", "sylvie"],
      titles: ["loki", "avengers-doomsday"],
      note: `He Who Remains ruled from his Citadel here until Sylvie killed him. In _Loki_ season 2, Loki sat here holding every branch of time together, the heart of the tree of the multiverse. Doomsday begins with him found dead here: Doom tore the World Heart out of his chest.`,
    },
    {
      id: "tva", name: "The TVA", sub: "Time Variance Authority", short: "the TVA", face: "mobius-m-mobius",
      filter: "The TVA",
      who: ["mobius-m-mobius", "hunter-b-15-verity-willis", "ouroboros-o-b", "loki-2012-variant-god-of-stories", "ravonna-renslayer"],
      titles: ["loki", "deadpool-and-wolverine", "avengers-doomsday"],
      note: `The agency that once pruned every timeline but one, and after _Loki_ watched over the branches. By Doomsday most of it has been killed, Mobius among them.`,
    },
    {
      id: "void", name: "The Void", sub: "The TVA's dump", short: "the Void", face: "wade-wilson-deadpool",
      filter: "The Void",
      who: ["cassandra-nova", "void-survivors-elektra-blade-x-23", "remy-lebeau-gambit", "johnny-storm-human-torch-fox-version", "other-loki-variants-classic-kid-boastful-alligator", "ravonna-renslayer", "wade-wilson-deadpool", "logan-wolverine"],
      titles: ["loki", "deadpool-and-wolverine"],
      note: `Where the TVA sent what it pruned. Lokis and a cloud-monster called Alioth roam it in _Loki_; Cassandra Nova ruled it in _Deadpool & Wolverine_.`,
    },
    {
      id: "watchers", name: "The Watchers' plane", sub: "Uatu's lookout", full: "The Watchers' plane, outside the multiverse", face: "uatu-the-watcher",
      filter: "Outside the universes",
      who: ["uatu-the-watcher", "captain-carter-earth-838-peggy", "kahhori"],
      titles: ["what-if"],
      note: `The Watchers call it the Observational Plane. From here they look in on every universe, and swear not to interfere. When Uatu does, the others put him on trial, and Captain Carter comes to get him back.`,
    },
    {
      id: "dark-dimension", name: "The Dark Dimension", sub: "Dormammu's realm", short: "the Dark Dimension", face: "dormammu",
      filter: "Outside the universes",
      who: ["dormammu", "stephen-strange-doctor-strange", "kaecilius", "clea"],
      titles: ["doctor-strange", "doctor-strange-in-the-multiverse-of-madness"],
      note: `A place without time, where Dormammu swallows other worlds. Strange traps him in a loop here until he agrees to leave Earth alone and take Kaecilius with him. At the end of _Multiverse of Madness_, Clea cuts a way in and Strange goes with her.`,
    },
    {
      id: "quantum-realm", name: "The Quantum Realm", sub: "Below the subatomic", short: "the Quantum Realm", face: "janet-van-dyne",
      filter: "Outside the universes",
      who: ["janet-van-dyne", "kang-he-who-remains-variants", "scott-lang-ant-man", "cassie-lang"],
      titles: ["ant-man", "ant-man-and-the-wasp", "avengers-endgame", "ant-man-and-the-wasp-quantumania"],
      note: `Where Janet was lost for thirty years and Kang was exiled. Scott's five years trapped there gave the Avengers the idea for the time heist.`,
    },
    {
      id: "valhalla", name: "Valhalla", sub: "Asgard's afterlife", face: "heimdall",
      filter: "Outside the universes",
      who: ["thor-odinson", "jane-foster-mighty-thor", "heimdall", "odin"],
      titles: ["thor-love-and-thunder", "avengers-doomsday"],
      note: `Jane Foster arrives here at the end of _Love and Thunder_, greeted by Heimdall. Thor's body is sent here after Doom kills him.`,
    },
  ],

  /* Battleworld, as a schematic. The film shows no map, so places are arranged for clarity only.
     x, y: percent across and down. face: whose picture stands for it. */
  battleworld: [
    {
      id: "court", name: "Doom's castle and court", x: 50, y: 14, face: "victor-von-doom-doctor-doom",
      who: ["victor-von-doom-doctor-doom", "reed-richards-mister-fantastic", "sue-storm-invisible-woman", "johnny-storm-human-torch", "ben-grimm-the-thing", "doom-s-witches"],
      note: `Doom rules as God Emperor. Reed, dressed in white, is his herald, announcing that Doom built this world for his "chosen children." Sue stands in his court dressed in black, Johnny's flames burn sideways, and Ben is black stone and molten lava. None of them remembers the old reality.`,
    },
    {
      id: "vault", name: "The vault", x: 60, y: 44, face: "wanda-maximoff-scarlet-witch",
      rule: "vault",
      note: `Doom keeps the heroes he captured frozen here, with Wanda at its center; he says no one gave him more trouble. He has been taking their powers. Everyone in it is alive, so they can be freed.`,
    },
    {
      id: "heart", name: "The World Heart", x: 42, y: 77, face: "loki-2012-variant-god-of-stories",
      who: ["james-rogers", "loki-2012-variant-god-of-stories"],
      note: `The heart of the tree that held the multiverse together, torn out of Loki. It absorbed James Rogers, the pure-hearted sacrifice Doom's spell needed, and now powers Battleworld. Whether James can still be saved is unclear.`,
    },
    {
      id: "pits", name: "The pits", x: 21, y: 31, face: "steve-rogers",
      who: ["steve-rogers"],
      note: `Doom left Steve alive, fighting in Battleworld's pits as the gladiator "Nomad." Recaps say he still remembers the old reality.`,
    },
    {
      id: "crash", name: "The crash site", x: 17, y: 69, face: "tony-stark-variant-stark-solutions",
      who: ["tony-stark-variant-stark-solutions"],
      note: `In the final scene before the credits, an escape pod marked "Stark Solutions" crash-lands, and a long-haired Tony Stark opens his eyes. He's a Tony from Earth-1438 who escaped an incursion, so he comes from outside Doom's new world.`,
    },
    {
      id: "red-hulks", name: "The Red Hulks' land", x: 83, y: 63, face: "red-hulk-army", postCredits: true,
      who: ["red-hulk-army", "devil-dinosaur"],
      note: `The post-credits scene, at first shown only in Infinity Vision theaters: an army of Red Hulks riding dinosaurs across Battleworld, led by one with a mohawk riding a dinosaur widely identified as Devil Dinosaur. Marvel hasn't said who they are.`,
    },
  ],

  /* How the last worlds ended, in the order Avengers: Doomsday shows. */
  ending: [
    { text: `Before the film: Doom kills Loki at the end of time and tears out the World Heart. Most of the TVA, Mobius among them, is killed.` },
    { text: `Every universe but four is already gone, among them Andrew Garfield's and the Void survivors' worlds.` },
    { text: `Opening battle: Magneto's anti-matter bomb destroys Tobey Maguire's Earth, which was colliding with the X-Men's. Three universes are left.` },
    { text: `Doom takes over the cannons meant to stop the collision. Scott Lang dies destroying one, and Sue Storm and Namor destroy another.` },
    { text: `Doom turns Earth-10005's own cannon on it, destroying the X-Men's world.` },
    { text: `Doom sacrifices James Rogers to the World Heart. Earth-616 and Earth-828 collide, and Doom builds Battleworld from them.` },
  ],
};
