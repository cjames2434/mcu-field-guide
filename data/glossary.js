/* Glossary (glossary.html). One entry per term:
     id     anchor on glossary.html (glossary.html#id)
     term   the headword; aka: other names
     cat    one of the keys in MCU_GLOSSARY_CATS
     def    paragraphs. Markup: _Title_, [[character-id|text]], {{title-id|text}}
     dd     optional: what the term means for Avengers: Doomsday (plot facts from the guide's data only)
     comics optional: how the comics use it
     first  optional title id where it first shows up; seen: other key title ids
     chars  related character ids; see: related glossary ids
     link   exact phrases (case-sensitive) that get auto-linked to this entry elsewhere on the site.
            Leave out phrases that mean something else in other places (e.g. "the Void").
     pages  optional: other pages of the guide that cover it, [[address, label], ...] */
window.MCU_GLOSSARY_CATS = {
  multiverse: "Multiverse & time",
  doomsday: "Doomsday & Battleworld",
  objects: "Objects & gear",
  powers: "Powers & beings",
  places: "Places",
  groups: "Teams & groups",
  real: "Real world & comics",
};

window.MCU_GLOSSARY = [
  /* ---------- Multiverse & time ---------- */
  {
    id: "multiverse", term: "Multiverse", cat: "multiverse",
    def: [
      `Every possible reality existing side by side. The Ancient One first shows Stephen Strange that his universe is only one of many in {{doctor-strange|Doctor Strange}} (2016).`,
      `For most of the MCU the multiverse was kept in check: the TVA pruned every branch of time back to one Sacred Timeline. When Sylvie kills He Who Remains at the end of {{loki|Loki}} season 1, the branches grow freely again, and {{spider-man-no-way-home|No Way Home}}, {{doctor-strange-in-the-multiverse-of-madness|Multiverse of Madness}} and {{deadpool-and-wolverine|Deadpool & Wolverine}} all cross between them.`,
    ],
    dd: `Doom ends the multiverse and builds a single world in its place: Battleworld.`,
    first: "doctor-strange", seen: ["loki", "spider-man-no-way-home", "doctor-strange-in-the-multiverse-of-madness", "avengers-doomsday"],
    see: ["sacred-timeline", "variant", "incursion", "battleworld"],
    link: ["multiverse", "Multiverse"],
    pages: [["multiverse.html#tree", "The map of every world"]],
  },
  {
    id: "earth-616", term: "Earth-616", aka: ["the main MCU"], cat: "multiverse",
    def: [
      `The main MCU reality, home of the Avengers. The number comes from the comics, where it names Marvel's main universe. Mysterio uses it first in {{spider-man-far-from-home|Far From Home}} (2019), as part of his lie about coming from another Earth; {{doctor-strange-in-the-multiverse-of-madness|Multiverse of Madness}} (2022) makes it official.`,
    ],
    dd: `One of the last three universes. It collides with Earth-828, and the collision gives Doom the ground for Battleworld.`,
    first: "spider-man-far-from-home", seen: ["doctor-strange-in-the-multiverse-of-madness", "deadpool-and-wolverine"],
    see: ["earth-828", "battleworld", "multiverse"],
    link: ["Earth-616"],
    pages: [["multiverse.html?place=earth-616#mv-panel", "Who's from it, who left and who came"]],
  },
  {
    id: "earth-828", term: "Earth-828", aka: ["the Fantastic Four's world"], cat: "multiverse",
    def: [
      `The Fantastic Four's world: a retro-futurist Earth styled after the 1960s, seen in {{the-fantastic-four-first-steps|The Fantastic Four: First Steps}} (2025). The number nods to the birthday of Fantastic Four co-creator Jack Kirby, August 28.`,
    ],
    dd: `Doom's home world, where he lost his wife and son. It collides with Earth-616 to become Battleworld.`,
    first: "the-fantastic-four-first-steps", seen: ["avengers-doomsday"],
    chars: ["reed-richards-mister-fantastic", "sue-storm-invisible-woman", "johnny-storm-human-torch", "ben-grimm-the-thing", "franklin-richards", "victor-von-doom-doctor-doom"],
    see: ["fantastic-four", "earth-616", "battleworld"],
    link: ["Earth-828"],
    pages: [["multiverse.html?place=earth-828#mv-panel", "Who's from it"]],
  },
  {
    id: "earth-838", term: "Earth-838", cat: "multiverse",
    def: [
      `The reality Strange and America Chavez land in during {{doctor-strange-in-the-multiverse-of-madness|Multiverse of Madness}}. Its own Strange misused the Darkhold and caused an incursion that destroyed another universe, so its Illuminati executed him. Wanda kills most of the Illuminati while hunting America.`,
    ],
    dd: `One of the many worlds already gone before Doomsday starts.`,
    first: "doctor-strange-in-the-multiverse-of-madness",
    chars: ["captain-carter-earth-838-peggy", "earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x", "america-chavez"],
    see: ["illuminati", "incursion", "darkhold"],
    link: ["Earth-838"],
    pages: [["multiverse.html?place=earth-838#mv-panel", "Who's from it"]],
  },
  {
    id: "earth-10005", term: "Earth-10005", aka: ["the Fox X-Men's world"], cat: "multiverse",
    def: [
      `The world of Fox's X-Men films, as the TVA numbers it in {{deadpool-and-wolverine|Deadpool & Wolverine}} (2024). Its anchor being, Logan, died in {{logan|Logan}} (2017), so the whole universe has started to fade.`,
    ],
    dd: `One of the last three universes. Doom turns its own cannon on it and destroys it; Cyclops stays behind so the others can escape.`,
    first: "deadpool-and-wolverine", seen: ["avengers-doomsday"],
    chars: ["wade-wilson-deadpool", "logan-wolverine", "professor-charles-xavier", "erik-lehnsherr-magneto", "scott-summers-cyclops"],
    see: ["anchor-being", "x-men", "sentinels"],
    link: ["Earth-10005"],
    pages: [["multiverse.html?place=earth-10005#mv-panel", "Who's from it"]],
  },
  {
    id: "variant", term: "Variant", cat: "multiverse",
    def: [
      `Another version of a person from a different timeline or universe: the many Lokis, the three Spider-Men of {{spider-man-no-way-home|No Way Home}}, the Kangs. The TVA coined the word for people who strayed from the Sacred Timeline.`,
    ],
    dd: `Thor unmasks Doom and finds Tony Stark's face. Doom says he has buried "thousands of Starks," but the film never says whether he's a Tony variant himself, and Marvel's Kevin Feige has said he isn't. The Tony who crash-lands on Battleworld at the end is one.`,
    first: "loki",
    chars: ["loki-2012-variant-god-of-stories", "sylvie", "kang-he-who-remains-variants", "tony-stark-variant-stark-solutions"],
    see: ["tva", "sacred-timeline", "multiverse"],
    link: ["variants", "variant", "Variants"],
    pages: [["multiverse.html#versions", "Every variant, and the world they're from"]],
  },
  {
    id: "sacred-timeline", term: "Sacred Timeline", cat: "multiverse",
    def: [
      `The single, "proper" flow of history the TVA protected. Any branch that split from it was pruned. He Who Remains set it up to stop his own variants from ever starting another war between universes.`,
    ],
    first: "loki",
    chars: ["kang-he-who-remains-variants"],
    see: ["tva", "nexus-event", "branch", "he-who-remains"],
    pages: [["timeline.html", "Everything on it, in order"]],
    link: ["Sacred Timeline"],
  },
  {
    id: "nexus-event", term: "Nexus event", cat: "multiverse",
    def: [
      `An act that breaks from the Sacred Timeline and starts a new branch. The 2012 Loki causes one when he escapes with the Tesseract during {{avengers-endgame|Endgame}}'s time heist, which is how the TVA finds him.`,
    ],
    first: "loki",
    see: ["sacred-timeline", "branch", "tva"],
    link: ["Nexus event", "nexus event"],
  },
  {
    id: "branch", term: "Branch timeline", aka: ["branched reality"], cat: "multiverse",
    def: [
      `A new timeline that splits off when the past changes. {{avengers-endgame|Endgame}} sets the rule: going back and changing the past doesn't rewrite your own future, it creates a new reality. That's why the Avengers return each Infinity Stone after the time heist. Whether Steve's life with Peggy split off a branch of its own is something the _Endgame_ filmmakers disagreed about; Doomsday has a Loki variant move Steve and Peggy from Earth-616 to Earth-828 to hide them from the TVA.`,
    ],
    first: "avengers-endgame", seen: ["loki"],
    chars: ["steve-rogers", "peggy-carter"],
    see: ["time-heist", "nexus-event", "sacred-timeline"],
    link: ["branched reality", "branch timeline"],
  },
  {
    id: "tva", term: "TVA", aka: ["Time Variance Authority"], cat: "multiverse",
    def: [
      `The Time Variance Authority: a bureaucracy outside time that kept history on the Sacred Timeline, arresting variants and "pruning" branches. Its agents were variants themselves, taken from their timelines and made to forget. He Who Remains founded it.`,
      `After {{loki|Loki}} season 2, the TVA's job changes from cutting branches to watching over them. In {{deadpool-and-wolverine|Deadpool & Wolverine}}, one of its agents, Mr. Paradox, tries to speed up a universe's end.`,
    ],
    dd: `Before the film starts, most of the TVA, Mobius among them, has been killed off-screen. The "Mobius" Thor and Steve meet there is one of Doom's witches in disguise.`,
    first: "loki", seen: ["deadpool-and-wolverine", "avengers-doomsday"],
    chars: ["mobius-m-mobius", "hunter-b-15-verity-willis", "ouroboros-o-b", "loki-2012-variant-god-of-stories"],
    see: ["sacred-timeline", "variant", "the-void", "time-ripper"],
    link: ["TVA", "Time Variance Authority"],
  },
  {
    id: "the-void", term: "The Void", aka: ["the TVA's dumping ground"], cat: "multiverse",
    def: [
      `The wasteland at the end of time where the TVA dumps everything it prunes, from Loki variants to a Thanos helicopter. The cloud monster Alioth roams it. In {{deadpool-and-wolverine|Deadpool & Wolverine}}, Cassandra Nova rules it, and forgotten heroes like Elektra, Blade and X-23 are stranded there.`,
      `Not to be confused with the Void that is Bob Reynolds' dark side in {{thunderbolts|Thunderbolts*}}.`,
    ],
    first: "loki", seen: ["deadpool-and-wolverine"],
    chars: ["cassandra-nova", "void-survivors-elektra-blade-x-23", "remy-lebeau-gambit", "johnny-storm-human-torch-fox-version"],
    see: ["alioth", "tva", "sentry"],
    link: [],
  },
  {
    id: "alioth", term: "Alioth", cat: "multiverse",
    def: [
      `A living storm cloud in the Void that devours anything in its path. In {{loki|Loki}}, Sylvie enchants it, with Loki's help, to reach the man behind it all: He Who Remains.`,
    ],
    first: "loki",
    see: ["the-void", "he-who-remains"],
    link: ["Alioth"],
  },
  {
    id: "end-of-time", term: "The end of time", aka: ["the Citadel at the End of Time"], cat: "multiverse",
    def: [
      `The place beyond every timeline, past the Void, where He Who Remains lived in his Citadel and ran the TVA. At the end of {{loki|Loki}} season 2, Loki takes a throne there and holds every branch of time together himself.`,
    ],
    dd: `Doom kills Loki there and tears out the World Heart.`,
    first: "loki", seen: ["avengers-doomsday"],
    chars: ["loki-2012-variant-god-of-stories", "kang-he-who-remains-variants"],
    see: ["tree-of-time", "he-who-remains", "world-heart"],
    link: ["end of time", "Citadel at the End of Time"],
  },
  {
    id: "temporal-loom", term: "Temporal Loom", cat: "multiverse",
    def: [
      `The TVA's machine that wove the raw flow of time into the Sacred Timeline. It couldn't handle a branching multiverse and began to overload; at the end of {{loki|Loki}} season 2, Loki lets it go and holds the timelines himself.`,
    ],
    first: "loki",
    see: ["tree-of-time", "tva"],
    link: ["Temporal Loom"],
  },
  {
    id: "tree-of-time", term: "The tree of time", aka: ["Yggdrasil", "the God of Stories"], cat: "multiverse",
    def: [
      `At the end of {{loki|Loki}} season 2, Loki pulls the dying branches of time together and holds them, and they form a great tree around his throne. It echoes Yggdrasil, the World Tree of Norse myth that Thor's films use to link the Nine Realms.`,
      `The guide, like many fans, calls this Loki the God of Stories, a title he takes in the comics.`,
    ],
    dd: `The World Heart is the heart of this tree. Doom tears it out through Loki's chest, which kills him.`,
    first: "loki", seen: ["avengers-doomsday"],
    chars: ["loki-2012-variant-god-of-stories"],
    see: ["world-heart", "end-of-time", "temporal-loom"],
    link: ["God of Stories", "Yggdrasil"],
  },
  {
    id: "he-who-remains", term: "He Who Remains", cat: "multiverse",
    def: [
      `The man at the end of time who secretly founded the TVA. A variant of Kang, he ended a war between his own variants by cutting every other timeline away, leaving one Sacred Timeline. Sylvie kills him in {{loki|Loki}}'s season 1 finale, and the multiverse branches out again.`,
    ],
    first: "loki",
    chars: ["kang-he-who-remains-variants", "sylvie"],
    see: ["kang", "sacred-timeline", "tva"],
    link: ["He Who Remains"],
  },
  {
    id: "kang", term: "Kang", aka: ["Kang the Conqueror", "the Council of Kangs"], cat: "multiverse",
    def: [
      `A conqueror who rules across time, and the family of variants that He Who Remains belongs to. Scott Lang fights one, exiled in the Quantum Realm, in {{ant-man-and-the-wasp-quantumania|Quantumania}} (2023); its mid-credits scene shows the Council of Kangs, thousands of variants gathered together.`,
      `Kang was meant to be the Multiverse Saga's main villain, until Marvel changed course and made the next Avengers film about Doom.`,
    ],
    first: "loki", seen: ["ant-man-and-the-wasp-quantumania"],
    chars: ["kang-he-who-remains-variants"],
    see: ["he-who-remains", "kang-dynasty", "quantum-realm"],
    link: ["Kang the Conqueror", "Council of Kangs"],
    pages: [["multiverse.html?q=Kang#versions", "Every Kang so far"], ["history.html#kang", "How Marvel's next Thanos fell through"]],
  },
  {
    id: "incursion", term: "Incursion", cat: "multiverse",
    def: [
      `When two universes collide and destroy each other. At the end of {{doctor-strange-in-the-multiverse-of-madness|Multiverse of Madness}}, Clea tells Strange he caused one and has to help fix it.`,
    ],
    dd: `Doomsday's whole story is a chain of collisions: Tobey Maguire's Earth and the X-Men's in the opening battle, then the last worlds. The collision of Earth-616 and Earth-828 gives Doom the ground for Battleworld.`,
    comics: `Jonathan Hickman's _Avengers_ and _New Avengers_ (2012 to 2015) were built around incursions destroying universe after universe, leading straight into _Secret Wars_ (2015).`,
    first: "doctor-strange-in-the-multiverse-of-madness", seen: ["avengers-doomsday"],
    chars: ["clea", "stephen-strange-doctor-strange"],
    see: ["battleworld", "secret-wars-comics", "earth-838"],
    link: ["incursion", "incursions", "Incursion"],
    pages: [["multiverse.html#ending", "How the last worlds collided"]],
  },
  {
    id: "anchor-being", term: "Anchor being", cat: "multiverse",
    def: [
      `A person whose life holds their universe together. When an anchor being dies, their universe slowly fades away. In {{deadpool-and-wolverine|Deadpool & Wolverine}} it's Logan, and his death in {{logan|Logan}} has doomed Earth-10005.`,
    ],
    first: "deadpool-and-wolverine",
    chars: ["logan-wolverine", "wade-wilson-deadpool"],
    see: ["earth-10005", "time-ripper"],
    link: ["anchor being", "Anchor being"],
  },
  {
    id: "time-ripper", term: "Time Ripper", cat: "multiverse",
    def: [
      `The device Mr. Paradox of the TVA plans to use in {{deadpool-and-wolverine|Deadpool & Wolverine}} to wipe out Earth-10005 at once rather than let it fade slowly. Deadpool and Wolverine stop it.`,
    ],
    first: "deadpool-and-wolverine",
    see: ["anchor-being", "tva", "earth-10005"],
    link: ["Time Ripper"],
  },
  {
    id: "time-heist", term: "Time heist", cat: "multiverse",
    def: [
      `The Avengers' plan in {{avengers-endgame|Endgame}}: travel through the Quantum Realm into the past and take the Infinity Stones from 2012, 2013 and 2014, before Thanos ever got them, since he destroyed them after the Snap. A detour to 1970 gets the Tesseract and more Pym Particles.`,
    ],
    first: "avengers-endgame",
    chars: ["tony-stark-iron-man-main-mcu", "steve-rogers", "bruce-banner-hulk", "scott-lang-ant-man"],
    see: ["infinity-stones", "quantum-realm", "branch", "pym-particles"],
    link: ["time heist", "Time Heist"],
    pages: [["stones.html#avengers-endgame", "Where each Stone came from"], ["teams.html#avengers-time-heist", "Who went where"]],
  },
  {
    id: "the-snap", term: "The Snap", cat: "multiverse",
    def: [
      `At the end of {{avengers-infinity-war|Infinity War}} (2018), Thanos snaps his fingers wearing the Infinity Gauntlet and wipes out half of all living things.`,
      `Two more snaps follow in {{avengers-endgame|Endgame}}: Bruce's brings everyone back, and Tony's turns Thanos and his army to dust, at the cost of Tony's life.`,
    ],
    first: "avengers-infinity-war", seen: ["avengers-endgame"],
    chars: ["thanos", "bruce-banner-hulk", "tony-stark-iron-man-main-mcu"],
    see: ["the-blip", "infinity-gauntlet", "infinity-stones"],
    link: ["the Snap", "the snap"],
    pages: [["stones.html#uses", "Everyone who has used all six Stones"]],
  },
  {
    id: "the-blip", term: "The Blip", cat: "multiverse",
    def: [
      `The five years, 2018 to 2023, when half of all life was gone, and the sudden return of everyone at the end. People came back exactly as they were, five years behind everyone else. The name comes from {{spider-man-far-from-home|Far From Home}} (2019).`,
      `The Blip shapes much of Phase 4: Wong became Sorcerer Supreme while Strange was gone, Monica Rambeau's mother died while she was, and in {{the-falcon-and-the-winter-soldier|The Falcon and the Winter Soldier}} the world is still struggling with millions of displaced people.`,
    ],
    first: "avengers-endgame", seen: ["spider-man-far-from-home", "wandavision", "the-falcon-and-the-winter-soldier"],
    see: ["the-snap", "sorcerer-supreme"],
    link: ["the Blip", "Blip"],
  },
  {
    id: "quantum-realm", term: "Quantum Realm", cat: "multiverse",
    def: [
      `A world below the subatomic, where time and space work differently. Janet van Dyne was lost there for about 30 years. It's how the Avengers travel through time in {{avengers-endgame|Endgame}}, and {{ant-man-and-the-wasp-quantumania|Quantumania}} reveals a whole civilization living there, and the prison of Kang the Conqueror.`,
    ],
    first: "ant-man", seen: ["ant-man-and-the-wasp", "avengers-endgame", "ant-man-and-the-wasp-quantumania"],
    chars: ["janet-van-dyne", "hank-pym", "scott-lang-ant-man", "cassie-lang"],
    see: ["pym-particles", "time-heist", "kang"],
    link: ["Quantum Realm"],
  },
  {
    id: "watcher", term: "The Watcher", aka: ["Uatu"], cat: "multiverse",
    def: [
      `A cosmic being who watches over the multiverse and narrates {{what-if|What If...?}} (2021 to 2024). He is sworn never to interfere, and the show is partly about him breaking that oath.`,
    ],
    first: "what-if",
    chars: ["captain-carter-earth-838-peggy"],
    see: ["multiverse", "variant"],
    link: ["the Watcher", "The Watcher"],
  },

  /* ---------- Doomsday & Battleworld ---------- */
  {
    id: "battleworld", term: "Battleworld", cat: "doomsday",
    def: [
      `The one world Doom builds after ending the multiverse. The collision of Earth-616 and Earth-828 gives him the ground, and the World Heart, with James Rogers inside it, powers it.`,
      `Its people were given new memories, so almost no one knows anything was ever different. Steve Rogers seems to remember the old reality, and the newly arrived Stark Solutions Tony comes from outside it.`,
    ],
    comics: `Battleworld comes from the comics. In _Secret Wars_ (1984), it's a planet the godlike Beyonder builds as a battleground for heroes and villains. In _Secret Wars_ (2015), it's Doom's patchwork world, stitched from the fragments of dead universes and ruled by him as God Emperor.`,
    first: "avengers-doomsday",
    chars: ["victor-von-doom-doctor-doom", "steve-rogers", "tony-stark-variant-stark-solutions", "james-rogers"],
    see: ["world-heart", "god-emperor-doom", "doom-vault", "secret-wars-comics"],
    link: ["Battleworld"],
    pages: [["multiverse.html#battleworld", "The map of Battleworld"], ["doomsday.html#battleworld", "Who's where on it"]],
  },
  {
    id: "world-heart", term: "World Heart", cat: "doomsday",
    def: [
      `The heart of the tree that holds the multiverse together. Doom tears it out through Loki's chest at the end of time.`,
    ],
    dd: `Doom sacrifices James Rogers, Steve and Peggy's son, the pure-hearted sacrifice his spell needs, and the World Heart absorbs the boy. James' soul now powers Battleworld. Whether he's truly gone or can still be saved is unclear.`,
    first: "avengers-doomsday",
    chars: ["loki-2012-variant-god-of-stories", "james-rogers", "victor-von-doom-doctor-doom"],
    see: ["tree-of-time", "battleworld", "end-of-time"],
    link: ["World Heart"],
  },
  {
    id: "god-emperor-doom", term: "God Emperor Doom", cat: "doomsday",
    def: [
      `Doom's title as ruler of Battleworld, in the film and in the comics' _Secret Wars_ (2015).`,
    ],
    dd: `Reed Richards, dressed in white, serves as his herald and announces that Doom built the world for his "chosen children." Sue stands in his court dressed in black.`,
    comics: `In _Secret Wars_ (2015), Doom rules Battleworld as a god, with Sue as his wife and Franklin and Valeria raised as his children, and Doctor Strange as his sheriff. In the end Reed defeats him, and Reed, Franklin and Valeria rebuild the multiverse.`,
    first: "avengers-doomsday",
    chars: ["victor-von-doom-doctor-doom", "reed-richards-mister-fantastic", "sue-storm-invisible-woman"],
    see: ["battleworld", "herald", "latveria", "secret-wars-comics"],
    link: ["God Emperor"],
  },
  {
    id: "doom-vault", term: "Doom's vault", cat: "doomsday",
    def: [
      `Where Doom keeps the heroes he captured, frozen, with Wanda Maximoff at its center; he says no one gave him more trouble. He has been taking the frozen heroes' powers. Sue Storm finds it during the attack on Latveria.`,
      `Everyone in the vault is alive, so they can be freed. Among them: Carol Danvers, Bruce Banner, Doctor Strange, Tom Holland's Spider-Man, Peggy Carter, Sam Wilson, Shuri, Bucky Barnes, most of the New Avengers, and Deadpool and Wolverine.`,
    ],
    first: "avengers-doomsday",
    chars: ["wanda-maximoff-scarlet-witch", "franklin-richards", "carol-danvers-captain-marvel", "peter-parker-spider-man-tom-holland"],
    see: ["battleworld", "doom-witches"],
    link: ["Doom's vault"],
  },
  {
    id: "doom-witches", term: "Doom's witches", cat: "doomsday",
    def: [
      `Doom's followers in Doomsday: three masked women called Emerald, Amethyst and Heliodor, together the Haazareth. One attacks Professor X and uses his mental link with Bob Reynolds to shut Bob down; they stab Yelena Belova and Gambit, and freeze Sue Storm when she nearly kills Doom. Amethyst, disguised as Mobius, is waiting for Thor and Steve at the TVA, and Thor kills her. Yelena kills Heliodor. On Earth-616 the witches overpower the heroes holding the worlds apart.`,
    ],
    first: "avengers-doomsday",
    chars: ["doom-s-witches", "victor-von-doom-doctor-doom"],
    see: ["doom-vault"],
    link: ["Doom's witches"],
    pages: [["teams.html#dooms-witches", "Who's in the coven"]],
  },
  {
    id: "cannons", term: "The cannons", cat: "doomsday",
    def: [
      `Giant cannons, one on each of the last three Earths, that Reed Richards builds with Doom's help to stop the collision. Doom takes control of the Earth-616 and Earth-828 cannons and aims them at the X-Men's world. Scott Lang dies destroying the Earth-828 cannon, Sue Storm and Namor destroy the Earth-616 one, and Doom turns the X-Men's own cannon on their world.`,
    ],
    first: "avengers-doomsday",
    chars: ["reed-richards-mister-fantastic", "scott-lang-ant-man", "sue-storm-invisible-woman", "namor"],
    see: ["incursion", "battleworld"],
    link: [],
  },
  {
    id: "nomad", term: "Nomad", cat: "doomsday",
    def: [
      `The name Steve Rogers fights under as a gladiator in Battleworld's pits. Doom left him alive, and recaps say he still remembers the old reality.`,
    ],
    comics: `Steve first took the name Nomad, "the man without a country," in _Captain America_ #180 (1974), when he gave up being Captain America after losing faith in his government.`,
    first: "avengers-doomsday",
    chars: ["steve-rogers"],
    see: ["battleworld"],
    link: ["Nomad"],
  },
  {
    id: "stark-solutions", term: "Stark Solutions", cat: "doomsday",
    def: [
      `The name on the escape pod that crash-lands on Battleworld in Doomsday's last scene before the credits. Inside is a long-haired Tony Stark variant, who opens his eyes. He's a Tony from Earth-1438 who escaped an incursion, so he comes from outside Doom's new world.`,
    ],
    first: "avengers-doomsday",
    chars: ["tony-stark-variant-stark-solutions"],
    see: ["variant", "battleworld"],
    link: ["Stark Solutions"],
  },
  {
    id: "latveria", term: "Latveria", cat: "doomsday",
    def: [
      `Doom's country. In the comics it's a small Eastern European nation he rules as its monarch.`,
    ],
    dd: `Sam Wilson leads a frontal attack on Doom's tower in Latveria with Joaquin Torres, Bucky Barnes, Shuri and Ben Grimm. Doom sends the whole team away through portals.`,
    seen: ["fantastic-four-2005", "avengers-doomsday"],
    chars: ["victor-von-doom-doctor-doom", "sam-wilson-captain-america"],
    see: ["god-emperor-doom", "doom-vault"],
    link: ["Latveria"],
  },
  {
    id: "sentinels", term: "Sentinels", cat: "doomsday",
    def: [
      `Giant robots built to hunt mutants. In {{x-men-days-of-future-past|Days of Future Past}} (2014) they wipe out most mutants in a dark future.`,
    ],
    dd: `On the X-Men's world, Shang-Chi, Thor, Yelena, Reed and the mutants fight Doom's Sentinels, which kill several X-Men, before Doom turns the X-Men's own cannon on their world.`,
    seen: ["x-men-days-of-future-past", "avengers-doomsday"],
    see: ["mutant", "x-men", "earth-10005"],
    link: ["Sentinels"],
  },

  /* ---------- Objects & gear ---------- */
  {
    id: "infinity-stones", term: "Infinity Stones", cat: "objects",
    def: [
      `Six stones, each with power over one part of existence. The Space Stone sits inside the Tesseract; the Mind Stone in Loki's scepter, and later Vision's forehead; the Reality Stone is the Aether; the Power Stone is inside the Orb; the Time Stone in the Eye of Agamotto; and the Soul Stone waits on Vormir, where it costs the life of someone you love.`,
      `Thanos gathers all six in {{avengers-infinity-war|Infinity War}}, and the Avengers' time heist brings them back in {{avengers-endgame|Endgame}}.`,
    ],
    seen: ["captain-america-the-first-avenger", "the-avengers", "guardians-of-the-galaxy", "avengers-infinity-war", "avengers-endgame"],
    chars: ["thanos", "vision", "natasha-romanoff-black-widow", "gamora-original"],
    see: ["infinity-gauntlet", "the-snap", "time-heist"],
    link: ["Infinity Stones", "Infinity Stone", "Tesseract", "Mind Stone", "Time Stone", "Soul Stone", "Space Stone", "Power Stone", "Reality Stone"],
    pages: [["stones.html", "Follow each Stone, film by film"]],
  },
  {
    id: "infinity-gauntlet", term: "Infinity Gauntlet", cat: "objects",
    def: [
      `The glove that can hold all six Infinity Stones at once. Thanos has his forged by the dwarf Eitri on Nidavellir. In {{avengers-endgame|Endgame}}, Tony Stark builds a nano gauntlet to bring everyone back.`,
      `A gauntlet sits in Odin's vault in {{thor|Thor}} (2011); in {{thor-ragnarok|Ragnarok}}, Hela knocks it over and calls it a fake.`,
    ],
    seen: ["avengers-age-of-ultron", "avengers-infinity-war", "avengers-endgame"],
    chars: ["thanos", "tony-stark-iron-man-main-mcu"],
    see: ["infinity-stones", "the-snap"],
    link: ["Infinity Gauntlet", "nano gauntlet"],
    pages: [["stones.html#gauntlets", "Every gauntlet, real and fake"]],
  },
  {
    id: "mjolnir", term: "Mjolnir", cat: "objects",
    def: [
      `Thor's hammer, enchanted by Odin so that only the worthy can lift it. Vision lifts it in {{avengers-age-of-ultron|Age of Ultron}}, Steve Rogers in {{avengers-endgame|Endgame}}. Hela shatters it in {{thor-ragnarok|Ragnarok}}, and Jane Foster wields the remade hammer as the Mighty Thor in {{thor-love-and-thunder|Love and Thunder}}.`,
    ],
    dd: `In Doomsday's final act, Steve can't lift it.`,
    first: "iron-man-2", seen: ["thor", "avengers-endgame", "thor-love-and-thunder", "avengers-doomsday"],
    chars: ["thor-odinson", "steve-rogers", "jane-foster-mighty-thor", "vision"],
    see: ["stormbreaker", "odinforce"],
    link: ["Mjolnir"],
  },
  {
    id: "stormbreaker", term: "Stormbreaker", cat: "objects",
    def: [
      `Thor's axe, forged on Nidavellir in {{avengers-infinity-war|Infinity War}}, with Groot growing its handle from his own arm. Thor nearly kills Thanos with it, but aims for the chest instead of the head. It can summon the Bifrost.`,
    ],
    first: "avengers-infinity-war",
    chars: ["thor-odinson", "groot"],
    see: ["mjolnir"],
    link: ["Stormbreaker"],
  },
  {
    id: "cap-shield", term: "Captain America's shield", cat: "objects",
    def: [
      `The round vibranium shield Howard Stark made for Steve Rogers in World War II. Steve hands it to Sam Wilson at the end of {{avengers-endgame|Endgame}}; John Walker carries it for a while in {{the-falcon-and-the-winter-soldier|The Falcon and the Winter Soldier}} before Sam takes it up as the new Captain America.`,
      `An unfinished one props up Tony's particle accelerator in {{iron-man-2|Iron Man 2}}.`,
    ],
    first: "captain-america-the-first-avenger", seen: ["avengers-endgame", "the-falcon-and-the-winter-soldier", "captain-america-brave-new-world"],
    chars: ["steve-rogers", "sam-wilson-captain-america", "john-walker-u-s-agent", "howard-stark"],
    see: ["vibranium", "legacy-hero"],
    link: [],
  },
  {
    id: "vibranium", term: "Vibranium", cat: "objects",
    def: [
      `A near-unbreakable metal that absorbs force. Wakanda was built on a meteorite of it, and Namor's Talokan has its own. Cap's shield, Black Panther's suit and Vision's body are all vibranium.`,
    ],
    first: "captain-america-the-first-avenger", seen: ["black-panther", "black-panther-wakanda-forever"],
    chars: ["shuri-black-panther", "t-challa-black-panther", "namor", "ulysses-klaue"],
    see: ["wakanda", "talokan", "cap-shield"],
    link: ["vibranium", "Vibranium"],
  },
  {
    id: "adamantium", term: "Adamantium", cat: "objects",
    def: [
      `A near-indestructible metal. In Fox's X-Men films it's bonded to Wolverine's skeleton and claws. In the main MCU, {{captain-america-brave-new-world|Brave New World}} (2025) finds it on Celestial Island, the body of the Celestial Tiamut, and nations fight over it.`,
    ],
    first: "x-men", seen: ["deadpool-and-wolverine", "captain-america-brave-new-world"],
    chars: ["logan-wolverine", "thaddeus-thunderbolt-ross-red-hulk"],
    see: ["celestials", "vibranium"],
    link: ["adamantium", "Adamantium"],
  },
  {
    id: "arc-reactor", term: "Arc reactor", cat: "objects",
    def: [
      `Tony Stark's palm-sized power source. He builds the first in a cave in {{iron-man|Iron Man}} (2008) to keep shrapnel from reaching his heart, and it powers all his armor.`,
    ],
    first: "iron-man", seen: ["iron-man-2", "iron-man-3"],
    chars: ["tony-stark-iron-man-main-mcu", "obadiah-stane-iron-monger", "ivan-vanko-whiplash"],
    see: ["avengers"],
    link: ["arc reactor", "Arc reactor"],
  },
  {
    id: "pym-particles", term: "Pym Particles", cat: "objects",
    def: [
      `Hank Pym's formula that changes an object's size by changing the distance between its atoms. It powers the Ant-Man, Wasp and Giant-Man suits, and the Quantum Realm trips of {{avengers-endgame|Endgame}}'s time heist.`,
    ],
    first: "ant-man", seen: ["avengers-endgame", "ant-man-and-the-wasp-quantumania"],
    chars: ["hank-pym", "scott-lang-ant-man", "hope-van-dyne-wasp"],
    see: ["quantum-realm", "time-heist"],
    link: ["Pym Particles", "Pym particles"],
  },
  {
    id: "super-soldier-serum", term: "Super-soldier serum", cat: "objects",
    def: [
      `Dr. Abraham Erskine's formula that turned Steve Rogers into Captain America in World War II. Many have chased it since: Emil Blonsky in {{the-incredible-hulk|The Incredible Hulk}}, HYDRA's Winter Soldiers, Isaiah Bradley, the Soviets' Red Guardian, and John Walker and the Flag Smashers in {{the-falcon-and-the-winter-soldier|The Falcon and the Winter Soldier}}.`,
    ],
    first: "the-incredible-hulk", seen: ["captain-america-the-first-avenger", "the-falcon-and-the-winter-soldier"],
    chars: ["steve-rogers", "bucky-barnes-winter-soldier", "isaiah-bradley", "john-walker-u-s-agent", "karli-morgenthau", "alexei-shostakov-red-guardian"],
    see: ["winter-soldier-program", "hydra"],
    link: ["super-soldier serum", "Super-soldier serum", "super-soldier program"],
  },
  {
    id: "darkhold", term: "Darkhold", aka: ["the Book of the Damned"], cat: "objects",
    def: [
      `An ancient book of dark magic that corrupts whoever reads it. Wanda finds it at the end of {{wandavision|WandaVision}} and uses it to dreamwalk in {{doctor-strange-in-the-multiverse-of-madness|Multiverse of Madness}}; at the end of that film she brings down Mount Wundagore, destroying every copy across the multiverse.`,
      `An earlier version appears in _Agents of S.H.I.E.L.D._`,
    ],
    seen: ["wandavision", "doctor-strange-in-the-multiverse-of-madness"],
    chars: ["wanda-maximoff-scarlet-witch", "agatha-harkness", "stephen-strange-doctor-strange"],
    see: ["dreamwalking", "chaos-magic", "earth-838"],
    link: ["Darkhold"],
  },
  {
    id: "ten-rings", term: "Ten Rings", cat: "objects",
    def: [
      `Ten ancient rings that gave Xu Wenwu a thousand years of life and power, and the name of his secret army. The army holds Tony Stark captive in {{iron-man|Iron Man}} (2008); the rings themselves appear in {{shang-chi|Shang-Chi}} (2021), where they pass to his son.`,
    ],
    first: "iron-man", seen: ["iron-man-3", "shang-chi"],
    chars: ["xu-wenwu-the-mandarin", "shang-chi", "xu-xialing", "trevor-slattery"],
    see: ["ta-lo"],
    link: ["Ten Rings"],
  },

  /* ---------- Powers & beings ---------- */
  {
    id: "chaos-magic", term: "Chaos magic", aka: ["the Scarlet Witch"], cat: "powers",
    def: [
      `Wanda Maximoff's power: a rare magic that can rewrite reality, the mark of the legendary Scarlet Witch. Agatha Harkness names it in {{wandavision|WandaVision}}, which also reveals the Mind Stone woke it in Wanda.`,
    ],
    dd: `Wanda is at the center of Doom's vault; Doom says no one gave him more trouble.`,
    first: "wandavision", seen: ["doctor-strange-in-the-multiverse-of-madness", "agatha-all-along"],
    chars: ["wanda-maximoff-scarlet-witch", "agatha-harkness"],
    see: ["darkhold", "westview", "doom-vault"],
    link: ["chaos magic", "Chaos magic", "Scarlet Witch"],
  },
  {
    id: "dreamwalking", term: "Dreamwalking", cat: "powers",
    def: [
      `A Darkhold spell that lets a sorcerer take over their own variant in another universe. Wanda uses it in {{doctor-strange-in-the-multiverse-of-madness|Multiverse of Madness}} to chase America Chavez, and Strange dreamwalks into the body of a dead Strange to fight back.`,
    ],
    first: "doctor-strange-in-the-multiverse-of-madness",
    chars: ["wanda-maximoff-scarlet-witch", "stephen-strange-doctor-strange", "doctor-strange-variants-defender-sinister-earth-838-s-supreme"],
    see: ["darkhold", "variant"],
    link: ["dreamwalk", "dreamwalking", "Dreamwalking"],
  },
  {
    id: "odinforce", term: "Odinforce", cat: "powers",
    def: [
      `The power of Asgard's king. In the comics, Thor inherits it from his father Odin.`,
    ],
    dd: `Thor unleashes it, nearly defeats Doom and tears off his mask, then hesitates at Tony Stark's face underneath, and Doom kills him.`,
    seen: ["avengers-doomsday"],
    chars: ["thor-odinson", "odin"],
    see: ["mjolnir", "valhalla"],
    link: ["Odinforce"],
  },
  {
    id: "gamma", term: "Gamma radiation", cat: "powers",
    def: [
      `The radiation behind the Hulks. It turned Bruce Banner into the Hulk; his blood made Jennifer Walters She-Hulk; it changed Samuel Sterns into the Leader, whose gamma-laced pills later turned Thaddeus Ross into the Red Hulk.`,
    ],
    first: "the-incredible-hulk", seen: ["she-hulk", "captain-america-brave-new-world"],
    chars: ["bruce-banner-hulk", "jennifer-walters-she-hulk", "samuel-sterns-the-leader", "thaddeus-thunderbolt-ross-red-hulk", "emil-blonsky-abomination", "skaar"],
    see: ["red-hulk"],
    link: ["gamma radiation", "Gamma radiation", "gamma"],
  },
  {
    id: "red-hulk", term: "Red Hulk", cat: "powers",
    def: [
      `Thaddeus Ross's Hulk form, revealed in {{captain-america-brave-new-world|Brave New World}} (2025).`,
    ],
    dd: `A post-credits scene, at first shown only in Infinity Vision theaters, finds an army of Red Hulks riding dinosaurs across Battleworld, led by one with a mohawk riding a dinosaur widely identified as Devil Dinosaur. Marvel hasn't said who they are.`,
    comics: `In _Planet Hulk_ (2015), a _Secret Wars_ tie-in, Doom sends a gladiator Steve Rogers, with Devil Dinosaur, into Greenland, a Battleworld domain full of Hulks, to rescue Bucky from the Red King.`,
    first: "captain-america-brave-new-world", seen: ["avengers-doomsday"],
    chars: ["thaddeus-thunderbolt-ross-red-hulk", "red-hulk-army", "devil-dinosaur"],
    see: ["gamma", "battleworld", "sakaar"],
    link: ["Red Hulks", "Red Hulk"],
  },
  {
    id: "mutant", term: "Mutant", cat: "powers",
    def: [
      `Someone born with powers from a genetic mutation (in the comics, the X-gene). For decades mutants belonged to Fox's X-Men films. In the main MCU, Kamala Khan learns her genes carry a "mutation" in the finale of {{ms-marvel|Ms. Marvel}} (2022).`,
    ],
    first: "x-men", seen: ["ms-marvel", "deadpool-and-wolverine"],
    chars: ["kamala-khan-ms-marvel", "professor-charles-xavier", "erik-lehnsherr-magneto", "jean-grey-mcu"],
    see: ["x-men", "sentinels"],
    link: ["mutants", "mutant", "Mutants"],
    pages: [["next.html#x-men", "Marvel's own X-Men film"]],
  },
  {
    id: "celestials", term: "Celestials", cat: "powers",
    def: [
      `Planet-sized cosmic beings who seed life to create more of their kind. Knowhere is carved from a dead Celestial's head; Ego, Peter Quill's father, is one; {{eternals|Eternals}} shows Arishem, who made the Eternals, and Tiamut, who nearly hatches out of Earth.`,
    ],
    first: "guardians-of-the-galaxy", seen: ["guardians-vol-2", "eternals", "captain-america-brave-new-world"],
    chars: ["ego", "sersi", "ajak"],
    see: ["eternals", "knowhere", "adamantium"],
    link: ["Celestials", "Celestial"],
  },
  {
    id: "eternals", term: "Eternals", cat: "powers",
    def: [
      `Immortal beings the Celestial Arishem sent to Earth 7,000 years ago, supposedly to protect humanity from the Deviants. The truth, revealed in {{eternals|Eternals}} (2021): they were there to help Earth grow enough life for a Celestial to be born from it.`,
    ],
    first: "eternals",
    chars: ["sersi", "ikaris", "ajak", "thena", "kingo", "phastos", "sprite", "druig", "makkari", "gilgamesh", "eros-starfox"],
    see: ["celestials"],
    link: ["Eternals"],
    pages: [["teams.html#eternals-ten", "All ten, and who's left"]],
  },
  {
    id: "herald", term: "Herald", cat: "powers",
    def: [
      `A servant given cosmic power to find worlds for Galactus to devour. Shalla-Bal, the Silver Surfer, is his herald in {{the-fantastic-four-first-steps|The Fantastic Four: First Steps}}.`,
    ],
    dd: `On Battleworld, Reed Richards, dressed in white, serves as Doom's herald.`,
    first: "the-fantastic-four-first-steps", seen: ["fantastic-four-rise-of-the-silver-surfer", "avengers-doomsday"],
    chars: ["shalla-bal-silver-surfer", "galactus", "reed-richards-mister-fantastic"],
    see: ["god-emperor-doom", "fantastic-four"],
    link: ["herald"],
  },
  {
    id: "sentry", term: "Sentry", aka: ["the Sentry Project", "the Void (Bob's dark side)"], cat: "powers",
    def: [
      `Bob Reynolds, the one success of Valentina's Sentry Project, given godlike power by an experiment in {{thunderbolts|Thunderbolts*}} (2025). His dark side, the Void, swallows New York in shadow and traps people in their worst memories until Yelena and the team reach him.`,
    ],
    dd: `In Doomsday, a witch uses Professor X's mental link with Bob to shut him down, so Bob can't stop the collision. He's presumed dead, but his death isn't confirmed.`,
    first: "thunderbolts", seen: ["avengers-doomsday"],
    chars: ["bob-reynolds-sentry-the-void", "valentina-allegra-de-fontaine", "yelena-belova"],
    see: ["new-avengers", "the-void"],
    link: ["Sentry Project"],
  },
  {
    id: "skrulls", term: "Skrulls", cat: "powers",
    def: [
      `Shape-shifting aliens. {{captain-marvel|Captain Marvel}} (2019) reveals them as refugees fleeing the Kree, not invaders. In {{secret-invasion|Secret Invasion}} (2023), radical Skrulls led by Gravik turn on Earth after their promised new home never comes.`,
    ],
    first: "captain-marvel", seen: ["spider-man-far-from-home", "secret-invasion", "the-marvels"],
    chars: ["talos", "g-iah", "gravik", "nick-fury"],
    see: ["kree"],
    link: ["Skrulls", "Skrull"],
  },
  {
    id: "kree", term: "Kree", cat: "powers",
    def: [
      `A blue-skinned alien empire. Ronan the Accuser is Kree; Carol Danvers served in the Kree's Starforce before learning her past in {{captain-marvel|Captain Marvel}}; Dar-Benn leads them against her in {{the-marvels|The Marvels}}.`,
    ],
    first: "guardians-of-the-galaxy", seen: ["captain-marvel", "the-marvels"],
    chars: ["ronan-the-accuser", "yon-rogg", "dar-benn", "carol-danvers-captain-marvel", "mar-vell"],
    see: ["skrulls"],
    link: ["Kree"],
  },
  {
    id: "sorcerer-supreme", term: "Sorcerer Supreme", cat: "powers",
    def: [
      `The head of the Masters of the Mystic Arts and Earth's first defender against magical threats. The Ancient One held the title until her death; Wong took it while Strange was gone in the Blip, and keeps it.`,
    ],
    first: "doctor-strange", seen: ["spider-man-no-way-home", "doctor-strange-in-the-multiverse-of-madness"],
    chars: ["the-ancient-one", "wong", "stephen-strange-doctor-strange"],
    see: ["kamar-taj", "sanctum"],
    link: ["Sorcerer Supreme"],
    pages: [["teams.html#sorcerers", "The Masters of the Mystic Arts"]],
  },

  /* ---------- Places ---------- */
  {
    id: "wakanda", term: "Wakanda", cat: "places",
    def: [
      `A hidden African nation, far ahead of the world thanks to its vibranium, ruled by the Black Panther. T'Challa opens it to the world at the end of {{black-panther|Black Panther}} (2018); after his death, Shuri takes up the mantle in {{black-panther-wakanda-forever|Wakanda Forever}}.`,
    ],
    first: "avengers-age-of-ultron", seen: ["captain-america-civil-war", "black-panther", "avengers-infinity-war", "black-panther-wakanda-forever"],
    chars: ["shuri-black-panther", "t-challa-black-panther", "m-baku", "okoye", "ramonda", "nakia"],
    see: ["vibranium", "dora-milaje", "talokan"],
    link: ["Wakanda"],
  },
  {
    id: "talokan", term: "Talokan", cat: "places",
    def: [
      `Namor's hidden underwater kingdom, founded by Maya people who took a vibranium-laced herb centuries ago and adapted to life under the sea. It clashes with Wakanda in {{black-panther-wakanda-forever|Wakanda Forever}}.`,
    ],
    first: "black-panther-wakanda-forever",
    chars: ["namor", "namora"],
    see: ["wakanda", "vibranium"],
    link: ["Talokan"],
  },
  {
    id: "asgard", term: "Asgard", aka: ["New Asgard"], cat: "places",
    def: [
      `The realm of the Norse gods, ruled by Odin, linked to the other Nine Realms by the Bifrost. It's destroyed in {{thor-ragnarok|Ragnarok}}. The survivors settle in New Asgard, a fishing town in Norway, ruled by Valkyrie.`,
    ],
    first: "thor", seen: ["thor-the-dark-world", "thor-ragnarok", "avengers-endgame", "thor-love-and-thunder"],
    chars: ["thor-odinson", "odin", "frigga", "heimdall", "valkyrie", "hela"],
    see: ["valhalla", "mjolnir"],
    link: ["New Asgard", "Asgard"],
  },
  {
    id: "valhalla", term: "Valhalla", cat: "places",
    def: [
      `The Asgardian afterlife for warriors. Jane Foster arrives there after her death in {{thor-love-and-thunder|Love and Thunder}}, and Heimdall welcomes her.`,
    ],
    dd: `After Doom kills Thor, Thor's body is sent to Valhalla, where Jane and Heimdall already are.`,
    first: "thor-love-and-thunder", seen: ["avengers-doomsday"],
    chars: ["thor-odinson", "jane-foster-mighty-thor", "heimdall"],
    see: ["asgard", "odinforce"],
    link: ["Valhalla"],
  },
  {
    id: "kamar-taj", term: "Kamar-Taj", aka: ["the Masters of the Mystic Arts"], cat: "places",
    def: [
      `The hidden compound in Kathmandu where the Ancient One trains the Masters of the Mystic Arts, the sorcerers who guard Earth against magical threats. Stephen Strange learns magic there in {{doctor-strange|Doctor Strange}}.`,
    ],
    first: "doctor-strange", seen: ["doctor-strange-in-the-multiverse-of-madness"],
    chars: ["the-ancient-one", "wong", "karl-mordo", "stephen-strange-doctor-strange"],
    see: ["sorcerer-supreme", "sanctum", "mirror-dimension"],
    link: ["Kamar-Taj", "Masters of the Mystic Arts"],
  },
  {
    id: "sanctum", term: "Sanctum Sanctorum", cat: "places",
    def: [
      `Strange's house at 177A Bleecker Street in New York, one of three Sanctums (with London and Hong Kong) that shield Earth from threats from other dimensions.`,
    ],
    first: "doctor-strange", seen: ["thor-ragnarok", "spider-man-no-way-home"],
    chars: ["stephen-strange-doctor-strange", "wong"],
    see: ["kamar-taj"],
    link: ["Sanctum Sanctorum", "Sanctum"],
  },
  {
    id: "mirror-dimension", term: "Mirror Dimension", cat: "places",
    def: [
      `A reflection of the real world where sorcerers can fight unseen; nothing that happens there touches reality. Strange pulls Peter Parker into it in {{spider-man-no-way-home|No Way Home}}, and Peter traps him there instead.`,
    ],
    first: "doctor-strange", seen: ["spider-man-no-way-home"],
    chars: ["stephen-strange-doctor-strange", "peter-parker-spider-man-tom-holland"],
    see: ["kamar-taj"],
    link: ["Mirror Dimension"],
  },
  {
    id: "westview", term: "Westview", aka: ["the Hex"], cat: "places",
    def: [
      `The New Jersey town Wanda traps inside a sitcom reality of her own making, the Hex, after Vision's death, in {{wandavision|WandaVision}} (2021). Her twin sons, Billy and Tommy, are born there.`,
    ],
    first: "wandavision", seen: ["agatha-all-along"],
    chars: ["wanda-maximoff-scarlet-witch", "vision", "agatha-harkness", "billy-maximoff-wiccan", "tommy-maximoff-speed", "monica-rambeau-photon"],
    see: ["chaos-magic", "sword"],
    link: ["Westview", "the Hex"],
  },
  {
    id: "knowhere", term: "Knowhere", cat: "places",
    def: [
      `A mining colony built inside the severed head of a dead Celestial. It's the Collector's home in {{guardians-of-the-galaxy|Guardians of the Galaxy}} and later the Guardians' own base.`,
    ],
    first: "guardians-of-the-galaxy", seen: ["avengers-infinity-war", "guardians-holiday-special", "guardians-vol-3"],
    chars: ["the-collector-taneleer-tivan", "cosmo-the-spacedog", "peter-quill-star-lord"],
    see: ["celestials"],
    link: ["Knowhere"],
  },
  {
    id: "sokovia", term: "Sokovia", cat: "places",
    def: [
      `The small Eastern European country the Maximoff twins came from. In {{avengers-age-of-ultron|Age of Ultron}}, Ultron lifts one of its cities into the sky to crash it into the Earth. The death toll leads to the Sokovia Accords.`,
    ],
    first: "avengers-age-of-ultron", seen: ["captain-america-civil-war"],
    chars: ["wanda-maximoff-scarlet-witch", "pietro-maximoff-quicksilver", "ultron", "helmut-zemo"],
    see: ["sokovia-accords"],
    link: ["Sokovia"],
  },
  {
    id: "ta-lo", term: "Ta Lo", cat: "places",
    def: [
      `A hidden village in another dimension, full of mythical creatures, that guards the prison of the Dweller-in-Darkness. Shang-Chi's mother came from there.`,
    ],
    first: "shang-chi",
    chars: ["shang-chi", "xu-xialing", "katy", "xu-wenwu-the-mandarin"],
    see: ["ten-rings"],
    link: ["Ta Lo"],
  },
  {
    id: "sakaar", term: "Sakaar", cat: "places",
    def: [
      `A garbage planet ruled by the Grandmaster, where Hulk fights as a champion gladiator in {{thor-ragnarok|Ragnarok}} (2017). It's taken from the comics' _Planet Hulk_ (2006 to 2007), in which Hulk is exiled to Sakaar and rises to rule it.`,
    ],
    first: "thor-ragnarok", seen: ["she-hulk"],
    chars: ["the-grandmaster", "bruce-banner-hulk", "korg", "valkyrie", "skaar"],
    see: ["gamma", "red-hulk"],
    link: ["Sakaar"],
  },

  /* ---------- Teams & groups ---------- */
  {
    id: "avengers", term: "The Avengers", cat: "groups",
    def: [
      `Earth's mightiest heroes. Nick Fury first mentions the "Avengers Initiative" in the post-credits scene of {{iron-man|Iron Man}} (2008); the team forms in {{the-avengers|The Avengers}} (2012), splits in {{captain-america-civil-war|Civil War}} and comes back together for {{avengers-endgame|Endgame}}.`,
    ],
    dd: `Sam Wilson, now Captain America, leads the Avengers into the fight against Doom.`,
    first: "iron-man", seen: ["the-avengers", "avengers-endgame", "avengers-doomsday"],
    chars: ["sam-wilson-captain-america", "tony-stark-iron-man-main-mcu", "steve-rogers", "thor-odinson", "natasha-romanoff-black-widow", "clint-barton-hawkeye"],
    see: ["new-avengers", "sokovia-accords", "shield"],
    link: ["the Avengers", "Avengers Initiative"],
    pages: [["teams.html#avengers-first-six", "Every lineup, film by film"]],
  },
  {
    id: "new-avengers", term: "The New Avengers", aka: ["the Thunderbolts"], cat: "groups",
    def: [
      `In {{thunderbolts|Thunderbolts*}} (2025), a team of misfit agents Valentina tried to dispose of, led by Yelena Belova, saves New York from the Void. Valentina then presents them to the public as "the New Avengers."`,
    ],
    dd: `Yelena leads the New Avengers in Doomsday, and most of them end up frozen in Doom's vault.`,
    first: "thunderbolts", seen: ["avengers-doomsday"],
    chars: ["yelena-belova", "bob-reynolds-sentry-the-void", "john-walker-u-s-agent", "alexei-shostakov-red-guardian", "ava-starr-ghost", "bucky-barnes-winter-soldier", "valentina-allegra-de-fontaine"],
    see: ["sentry", "avengers", "red-room"],
    link: ["New Avengers", "Thunderbolts"],
    pages: [["teams.html#new-avengers-thunderbolts", "Every lineup, film by film"]],
  },
  {
    id: "shield", term: "S.H.I.E.L.D.", cat: "groups",
    def: [
      `Strategic Homeland Intervention, Enforcement and Logistics Division: the spy agency Peggy Carter and Howard Stark helped found after World War II, later run by Nick Fury. {{captain-america-the-winter-soldier|The Winter Soldier}} reveals HYDRA had grown inside it for decades, and it falls.`,
    ],
    first: "iron-man", seen: ["the-avengers", "captain-america-the-winter-soldier", "agents-of-shield"],
    chars: ["nick-fury", "maria-hill", "phil-coulson", "peggy-carter", "natasha-romanoff-black-widow"],
    see: ["hydra", "sword", "avengers"],
    link: ["S.H.I.E.L.D."],
    pages: [["teams.html#shield-team", "Coulson's team"]],
  },
  {
    id: "hydra", term: "HYDRA", cat: "groups",
    def: [
      `Red Skull's science division in World War II, which broke from the Nazis to pursue its own world domination. It survived the war hidden inside S.H.I.E.L.D. until {{captain-america-the-winter-soldier|The Winter Soldier}} exposed it.`,
    ],
    first: "captain-america-the-first-avenger", seen: ["captain-america-the-winter-soldier"],
    chars: ["red-skull", "arnim-zola", "alexander-pierce", "bucky-barnes-winter-soldier"],
    see: ["shield", "winter-soldier-program"],
    link: ["HYDRA", "Hydra"],
  },
  {
    id: "sword", term: "S.W.O.R.D.", cat: "groups",
    def: [
      `Sentient Weapon Observation and Response Division, the agency Maria Rambeau founded to deal with alien and cosmic threats. In {{wandavision|WandaVision}}, its acting director tries to rebuild Vision as a weapon.`,
    ],
    first: "wandavision", seen: ["the-marvels"],
    chars: ["monica-rambeau-photon", "maria-rambeau", "vision"],
    see: ["shield", "westview"],
    link: ["S.W.O.R.D."],
  },
  {
    id: "illuminati", term: "Illuminati", cat: "groups",
    def: [
      `Earth-838's ruling council of heroes in {{doctor-strange-in-the-multiverse-of-madness|Multiverse of Madness}}: Mordo, Captain Carter, Black Bolt, Maria Rambeau as Captain Marvel, Reed Richards and Professor X. They executed their own Strange, and Wanda kills nearly all of them.`,
    ],
    comics: `In the comics, the Illuminati are a secret group of main-universe heroes, among them Reed Richards, Doctor Strange, Iron Man, Professor X, Namor and Black Bolt, whose fight against the incursions leads to _Secret Wars_ (2015).`,
    first: "doctor-strange-in-the-multiverse-of-madness",
    chars: ["earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x", "captain-carter-earth-838-peggy", "karl-mordo"],
    see: ["earth-838", "incursion"],
    link: ["Illuminati"],
    pages: [["teams.html#illuminati-six", "Who was on it, and how each one ended up"]],
  },
  {
    id: "x-men", term: "X-Men", cat: "groups",
    def: [
      `Professor Charles Xavier's team of mutants, fighting for a world that fears them. Fox made their films from 2000 to 2020. In the main MCU, new mutants are starting to appear, from Kamala Khan to Jean Grey.`,
    ],
    dd: `The Fox X-Men fight Doom's Sentinels on their own Earth before Doom destroys it with its own cannon. Cyclops, Nightcrawler and Beast die there; Xavier, Magneto, Mystique and Gambit's fates are left open.`,
    first: "x-men", seen: ["x-men-days-of-future-past", "deadpool-and-wolverine", "avengers-doomsday"],
    chars: ["professor-charles-xavier", "erik-lehnsherr-magneto", "scott-summers-cyclops", "hank-mccoy-beast", "kurt-wagner-nightcrawler", "raven-darkholme-mystique", "remy-lebeau-gambit", "logan-wolverine"],
    see: ["mutant", "sentinels", "earth-10005", "fox-deal"],
    link: ["X-Men"],
    pages: [["teams.html#x-men-first-class", "Every lineup, film by film"]],
  },
  {
    id: "fantastic-four", term: "Fantastic Four", aka: ["Marvel's First Family"], cat: "groups",
    def: [
      `Reed Richards, Sue Storm, Johnny Storm and Ben Grimm, astronauts changed by cosmic rays. Stan Lee and Jack Kirby created them in 1961, starting Marvel's age of superheroes. Fox made films about them in 2005, 2007 and 2015; the MCU's own version, from Earth-828, arrives in {{the-fantastic-four-first-steps|First Steps}} (2025).`,
    ],
    dd: `On Battleworld, none of them remembers the old reality: Reed is Doom's herald, Sue stands in his court dressed in black, Johnny's flames burn sideways, and Ben is made of black stone and molten lava.`,
    first: "fantastic-four-2005", seen: ["the-fantastic-four-first-steps", "avengers-doomsday"],
    chars: ["reed-richards-mister-fantastic", "sue-storm-invisible-woman", "johnny-storm-human-torch", "ben-grimm-the-thing", "franklin-richards"],
    see: ["earth-828", "herald", "god-emperor-doom"],
    link: ["Fantastic Four"],
    pages: [["teams.html#fantastic-four-first-steps", "The team so far"], ["history.html#rights-fantastic-four", "Who had their film rights"]],
  },
  {
    id: "red-room", term: "Red Room", cat: "groups",
    def: [
      `The Soviet program that took girls and trained them as assassins called Widows, run by General Dreykov. Natasha Romanoff and Yelena Belova both came out of it; they bring it down in {{black-widow|Black Widow}} (2021).`,
    ],
    first: "avengers-age-of-ultron", seen: ["black-widow"],
    chars: ["natasha-romanoff-black-widow", "yelena-belova", "melina-vostokoff", "general-dreykov", "antonia-dreykov-taskmaster"],
    see: ["new-avengers"],
    link: ["Red Room"],
  },
  {
    id: "dora-milaje", term: "Dora Milaje", cat: "groups",
    def: [
      `Wakanda's royal guard, an army of women warriors led by Okoye.`,
    ],
    first: "captain-america-civil-war", seen: ["black-panther", "the-falcon-and-the-winter-soldier", "black-panther-wakanda-forever"],
    chars: ["okoye"],
    see: ["wakanda"],
    link: ["Dora Milaje"],
    pages: [["teams.html#dora-milaje", "Who's in it"]],
  },
  {
    id: "sokovia-accords", term: "Sokovia Accords", cat: "groups",
    def: [
      `A United Nations agreement putting superpowered people under government control, written after the damage in Sokovia and elsewhere. Tony signs and Steve refuses, and the Avengers split apart in {{captain-america-civil-war|Civil War}} (2016).`,
    ],
    first: "captain-america-civil-war",
    chars: ["tony-stark-iron-man-main-mcu", "steve-rogers", "thaddeus-thunderbolt-ross-red-hulk", "helmut-zemo"],
    see: ["sokovia", "avengers"],
    link: ["Sokovia Accords"],
  },
  {
    id: "winter-soldier-program", term: "Winter Soldier program", cat: "groups",
    def: [
      `HYDRA's project to make brainwashed super-soldiers. Bucky Barnes was its first, frozen between missions for decades and controlled by a string of Russian trigger words. Shuri frees him of them in Wakanda.`,
    ],
    first: "captain-america-the-winter-soldier", seen: ["captain-america-civil-war", "the-falcon-and-the-winter-soldier"],
    chars: ["bucky-barnes-winter-soldier", "helmut-zemo"],
    see: ["hydra", "super-soldier-serum"],
    link: ["trigger words", "Winter Soldier program"],
  },

  /* ---------- Real world & comics ---------- */
  {
    id: "phase", term: "Phases and Sagas", aka: ["the Infinity Saga", "the Multiverse Saga"], cat: "real",
    def: [
      `Marvel Studios groups its releases into Phases, each a few years long and usually ending in a big crossover. Phases 1 to 3, from {{iron-man|Iron Man}} (2008) to {{spider-man-far-from-home|Far From Home}} (2019), make up the Infinity Saga. Phases 4 to 6 are the Multiverse Saga, which ends with {{avengers-doomsday|Doomsday}} and _Avengers: Secret Wars_.`,
    ],
    see: ["post-credits", "fox-deal"],
    link: ["Infinity Saga", "Multiverse Saga"],
    pages: [["history.html#timeline", "The studio's story, year by year"], ["next.html#after", "What comes after Secret Wars"]],
  },
  {
    id: "post-credits", term: "Post-credits scene", aka: ["mid-credits scene"], cat: "real",
    def: [
      `A short scene during or after a film's end credits, usually teasing what comes next. Marvel's habit started with Nick Fury visiting Tony Stark at the end of {{iron-man|Iron Man}} (2008).`,
    ],
    dd: `Doomsday's post-credits scene, at first shown only in Infinity Vision theaters, reveals the army of Red Hulks on Battleworld.`,
    first: "iron-man",
    see: ["phase", "red-hulk"],
    link: ["post-credits scene", "mid-credits scene"],
    pages: [["credits.html", "Every credits scene, and whether it paid off"]],
  },
  {
    id: "fox-deal", term: "The Fox deal", cat: "real",
    def: [
      `Before Marvel made its own films, it licensed many of its characters to other studios, and 20th Century Fox ended up with the X-Men and the Fantastic Four. Disney bought most of 21st Century Fox in March 2019, which brought those characters, Deadpool included, back to Marvel Studios. {{deadpool-and-wolverine|Deadpool & Wolverine}} (2024) was the first big crossover with Fox's cast.`,
    ],
    seen: ["fox-x-men-films", "deadpool-and-wolverine", "the-fantastic-four-first-steps"],
    see: ["x-men", "fantastic-four", "sony-deal"],
    link: [],
    pages: [["history.html#fox-deal", "What Marvel got back"], ["history.html#rights", "Who had the film rights to whom"]],
  },
  {
    id: "sony-deal", term: "The Sony deal", cat: "real",
    def: [
      `Sony owns Spider-Man's film rights. Since 2015 it has shared him with Marvel Studios, starting with Tom Holland's debut in {{captain-america-civil-war|Civil War}} (2016). Sony's earlier Spider-Men, Tobey Maguire and Andrew Garfield, crossed into the MCU in {{spider-man-no-way-home|No Way Home}} (2021).`,
    ],
    seen: ["spider-man-homecoming", "spider-man-no-way-home", "spider-man-brand-new-day"],
    chars: ["peter-parker-spider-man-tom-holland", "peter-parker-spider-man-tobey-maguire", "peter-parker-spider-man-andrew-garfield"],
    see: ["fox-deal", "variant"],
    link: [],
    pages: [["history.html#sony-deal", "How the deal came about"], ["history.html#rights-spider-man", "Who owns what"]],
  },
  {
    id: "defenders-saga", term: "The Defenders Saga", cat: "real",
    def: [
      `Marvel's Netflix shows of 2015 to 2019 (_Daredevil_, _Jessica Jones_, _Luke Cage_, _Iron Fist_, _The Defenders_ and _The Punisher_) moved to Disney+ in 2022, where Marvel groups them as the Defenders Saga. {{daredevil-born-again|Daredevil: Born Again}} (2025) picks up Matt Murdock's story with much of the same cast.`,
    ],
    seen: ["daredevil-born-again", "the-punisher-one-last-kill"],
    chars: ["matt-murdock-daredevil", "wilson-fisk-kingpin", "frank-castle-punisher", "jessica-jones"],
    link: ["Defenders Saga"],
    pages: [["teams.html#defenders-the-hand", "The team's lineups"], ["history.html#netflix-order", "How the shows came about"]],
  },
  {
    id: "legacy-hero", term: "Legacy hero", cat: "real",
    def: [
      `A new character who takes over an older hero's name. The Multiverse Saga is full of them: Sam Wilson as Captain America, Joaquin Torres as the new Falcon, Kate Bishop as Hawkeye, Shuri as Black Panther, Riri Williams as Ironheart and Jane Foster as the Mighty Thor.`,
    ],
    chars: ["sam-wilson-captain-america", "joaquin-torres-falcon", "kate-bishop-hawkeye", "shuri-black-panther", "riri-williams-ironheart", "jane-foster-mighty-thor"],
    see: ["cap-shield", "avengers"],
    link: [],
  },
  {
    id: "kang-dynasty", term: "The Kang Dynasty", cat: "real",
    def: [
      `The planned fifth Avengers film, _Avengers: The Kang Dynasty_, announced in 2022 with Kang as the villain. After Jonathan Majors, who played Kang, was fired in December 2023, Marvel rebuilt it as {{avengers-doomsday|Avengers: Doomsday}}, announced at San Diego Comic-Con in July 2024 with Robert Downey Jr. as Doctor Doom.`,
    ],
    seen: ["ant-man-and-the-wasp-quantumania", "avengers-doomsday"],
    chars: ["kang-he-who-remains-variants", "victor-von-doom-doctor-doom"],
    see: ["kang", "phase"],
    link: ["Kang Dynasty"],
    pages: [["history.html#kang", "How Kang became Doom"]],
  },
  {
    id: "secret-wars-comics", term: "Secret Wars (the comics)", cat: "real",
    def: [
      `Two Marvel comics events share the name. In _Secret Wars_ (1984 to 1985), by Jim Shooter and Mike Zeck, the godlike Beyonder pulls heroes and villains to a planet called Battleworld to fight; Spider-Man comes home with his black suit.`,
      `In _Secret Wars_ (2015), by Jonathan Hickman and Esad Ribić, incursions destroy the multiverse. Doom takes the power of the godlike Beyonders and builds Battleworld from the fragments, ruling as God Emperor, with Sue as his wife, Strange as his sheriff and the Thing as the Shield, the great wall that guards his realm. Reed finally beats him, and the multiverse is rebuilt.`,
    ],
    dd: `_Avengers: Secret Wars_ (December 2027) takes its name and its Battleworld from these stories.`,
    seen: ["avengers-doomsday"],
    chars: ["victor-von-doom-doctor-doom", "reed-richards-mister-fantastic", "ben-grimm-the-thing", "franklin-richards"],
    see: ["battleworld", "god-emperor-doom", "incursion", "nomad"],
    link: [],
    pages: [["comics.html#read", "What to read, and in what order"]],
  },
];
