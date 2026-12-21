/* The Multiverse & Battleworld map (multiverse.html).
   Facts about Doomsday come only from the guide's own data (characters.js and doomsday-plot.js).
   Each reality: id, name, sub, fate (fused | destroyed | gone | unclear), x/y on the tree diagram,
   who (character ids, chosen by hand), titles (title ids), note, and an optional home-page universe filter.
   Markup: _Title_ = italics, [[character-id|text]], {{title-id|text}}. */
window.MCU_MULTIVERSE = {
  fates: {
    fused: { label: "Fused into Battleworld", short: "Fused" },
    destroyed: { label: "Destroyed on screen", short: "Destroyed" },
    gone: { label: "Gone before Doomsday starts", short: "Gone" },
    unclear: { label: "Not shown", short: "Unclear" },
    outside: { label: "Outside the universes", short: "Outside" },
  },

  realities: [
    {
      id: "earth-616", name: "Earth-616", sub: "The Avengers' world", fate: "fused", x: 425, y: 300,
      universe: "Earth-616 (main MCU)",
      titles: ["iron-man", "avengers-endgame", "spider-man-brand-new-day", "avengers-doomsday"],
      note: `Where almost every MCU film and show takes place. In Doomsday it's one of the last three universes, and its collision with Earth-828 gives Doom the ground for Battleworld. Its survivors were given new memories.`,
    },
    {
      id: "earth-828", name: "Earth-828", sub: "The Fantastic Four's world", fate: "fused", x: 575, y: 300,
      universe: "Earth-828 (Fantastic Four)",
      who: ["victor-von-doom-doctor-doom", "reed-richards-mister-fantastic", "sue-storm-invisible-woman", "johnny-storm-human-torch", "ben-grimm-the-thing", "franklin-richards", "valeria-malachi-von-doom", "galactus", "shalla-bal-silver-surfer", "harvey-elder-mole-man"],
      titles: ["the-fantastic-four-first-steps", "thunderbolts", "avengers-doomsday"],
      note: `A retro-futuristic 1960s, home of the Fantastic Four and of Doom, whose wife and son died here when Steve and Peggy's arrival blew up his experiment. It collides with Earth-616 to become Battleworld.`,
    },
    {
      id: "earth-10005", name: "Earth-10005", sub: "The X-Men's world, and Deadpool's", fate: "destroyed", x: 391, y: 174,
      universe: "Fox universes & the Void",
      who: ["professor-charles-xavier", "erik-lehnsherr-magneto", "scott-summers-cyclops", "hank-mccoy-beast", "kurt-wagner-nightcrawler", "raven-darkholme-mystique", "other-fox-x-men-jean-grey-storm-rogue-etc", "wade-wilson-deadpool", "logan-wolverine"],
      titles: ["x-men", "x-men-days-of-future-past", "deadpool", "logan", "deadpool-and-wolverine", "avengers-doomsday"],
      note: `The world of Fox's X-Men films and of Deadpool. In {{deadpool-and-wolverine|Deadpool & Wolverine}} the TVA said it was dying because its Wolverine was dead, until Wade brought in [[logan-wolverine|another Logan]]. In Doomsday it collapses during the fight with Doom's Sentinels: Cyclops stays behind, Nightcrawler and Beast die, and Mystique is never found.`,
    },
    {
      id: "raimi", name: "Tobey Maguire's Earth", sub: "Sam Raimi's Spider-Man world", fate: "destroyed", x: 290, y: 214,
      universe: "Sony Spider-Man worlds",
      who: ["peter-parker-spider-man-tobey-maguire"],
      titles: ["spider-man-2002", "spider-man-2", "spider-man-3", "spider-man-no-way-home", "avengers-doomsday"],
      note: `In Doomsday's opening battle it's colliding with the X-Men's Earth. Magneto sends an anti-matter bomb that destroys it, and Peter dies in the fall. The Green Goblin, Doctor Octopus and the Sandman of {{spider-man-no-way-home|No Way Home}} came from here.`,
    },
    {
      id: "webb", name: "Andrew Garfield's Earth", sub: "The Amazing Spider-Man world", fate: "gone", x: 203, y: 277,
      universe: "Sony Spider-Man worlds",
      who: ["peter-parker-spider-man-andrew-garfield"],
      titles: ["the-amazing-spider-man", "the-amazing-spider-man-2", "spider-man-no-way-home"],
      note: `Already gone by the time Doomsday starts. But Doom collected heroes from many Earths, and this Peter isn't shown dead.`,
    },
    {
      id: "earth-838", name: "Earth-838", sub: "The Illuminati's world", fate: "gone", x: 136, y: 360,
      universe: "Earth-838",
      who: ["earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x", "captain-carter-earth-838-peggy", "doctor-strange-variants-defender-sinister-earth-838-s-supreme"],
      titles: ["doctor-strange-in-the-multiverse-of-madness"],
      note: `Its own Doctor Strange abused the Darkhold and caused an incursion here, and Wanda killed most of its Illuminati. Like every universe but three, it's gone by the time Doomsday starts.`,
    },
    {
      id: "what-if", name: "The What If…? worlds", sub: "Animated alternate universes", fate: "gone", x: 94, y: 456,
      titles: ["what-if"],
      note: `The Watcher's worlds: Captain Carter's, Strange Supreme's, the zombie Avengers'. Doomsday says every universe outside the last three is gone.`,
    },
    {
      id: "steve-peggy", name: "Steve and Peggy's reality", sub: "The branch where Steve stayed in the past", fate: "unclear", x: 609, y: 174,
      who: ["steve-rogers", "peggy-carter", "james-rogers"],
      titles: ["avengers-endgame", "avengers-doomsday"],
      note: `The life Steve chose at the end of {{avengers-endgame|Endgame}}, where he and Peggy raised their son James. Their arrival on Earth-828 blew up Doom's experiment. Doom took Peggy and James; what became of this reality itself isn't shown.`,
    },
    {
      id: "binary", name: "Binary's world", sub: "Where Monica is stranded", fate: "unclear", x: 710, y: 214,
      who: ["monica-rambeau-photon", "hank-mccoy-beast"],
      titles: ["the-marvels"],
      note: `In {{the-marvels|The Marvels}}' end-credits scene, Monica wakes up in a universe where her mother is the hero Binary and Kelsey Grammer's Beast lives. That Beast is on the X-Men's Earth in Doomsday, so this may be the same world, but the films haven't said. Monica ends up in Doom's vault.`,
    },
    {
      id: "fox-ff", name: "The Fox Fantastic Four's world", sub: "Chris Evans' Johnny Storm", fate: "gone", x: 797, y: 277,
      universe: "Fox universes & the Void",
      who: ["johnny-storm-human-torch-fox-version"],
      titles: ["fantastic-four-2005", "fantastic-four-rise-of-the-silver-surfer"],
      note: `The world of the 2005 and 2007 films. Its Johnny Storm ended up in the Void, where Cassandra Nova killed him.`,
    },
    {
      id: "void-worlds", name: "The Void survivors' worlds", sub: "Elektra's, Blade's and Laura's", fate: "gone", x: 864, y: 360,
      universe: "Fox universes & the Void",
      who: ["void-survivors-elektra-blade-x-23", "remy-lebeau-gambit"],
      titles: ["daredevil-2003", "elektra", "blade-trilogy", "logan", "deadpool-and-wolverine"],
      note: `The worlds of forgotten Fox and New Line heroes who ended up in the Void. Their worlds are gone by Doomsday, but none of them is shown dead, and Gambit fights in Doomsday itself.`,
    },
    {
      id: "incursion", name: "A world lost to an incursion", sub: "Sinister Strange's universe", fate: "destroyed", x: 906, y: 456,
      who: ["doctor-strange-variants-defender-sinister-earth-838-s-supreme"],
      titles: ["doctor-strange-in-the-multiverse-of-madness"],
      note: `Already destroyed in {{doctor-strange-in-the-multiverse-of-madness|Multiverse of Madness}}, where Strange finds what's left: a third-eyed variant of himself living alone in the ruins. It showed what an incursion does.`,
    },
  ],

  /* Places outside the universes, drawn as boxes along the bottom of the tree. */
  outside: [
    {
      id: "end-of-time", name: "The end of time", sub: "Where Loki held the branches", x: 500, y: 600,
      who: ["loki-2012-variant-god-of-stories", "kang-he-who-remains-variants", "sylvie"],
      titles: ["loki", "avengers-doomsday"],
      note: `He Who Remains ruled from his Citadel here until Sylvie killed him. In _Loki_ season 2, Loki sat here holding every branch of time together, the heart of the tree of the multiverse. Doomsday begins with him found dead here: Doom tore the World Heart out of his chest.`,
    },
    {
      id: "tva", name: "The TVA", sub: "Time Variance Authority", x: 730, y: 600,
      universe: "TVA",
      who: ["mobius-m-mobius", "hunter-b-15-verity-willis", "ouroboros-o-b"],
      titles: ["loki", "deadpool-and-wolverine", "avengers-doomsday"],
      note: `The agency that once pruned every timeline but one, and after _Loki_ watched over the branches. Doom had most of it killed, Mobius among them.`,
    },
    {
      id: "void", name: "The Void", sub: "The TVA's dumping ground", x: 910, y: 600,
      who: ["cassandra-nova", "void-survivors-elektra-blade-x-23", "remy-lebeau-gambit", "other-loki-variants-classic-kid-boastful-alligator"],
      titles: ["loki", "deadpool-and-wolverine"],
      note: `Where the TVA sent what it pruned. Lokis and a cloud-monster called Alioth roam it in _Loki_; Cassandra Nova ruled it in _Deadpool & Wolverine_.`,
    },
    {
      id: "quantum-realm", name: "The Quantum Realm", sub: "Below the subatomic", x: 270, y: 600,
      who: ["janet-van-dyne", "kang-he-who-remains-variants", "scott-lang-ant-man", "cassie-lang"],
      titles: ["ant-man", "ant-man-and-the-wasp", "avengers-endgame", "ant-man-and-the-wasp-quantumania"],
      note: `Where Janet was lost for thirty years and Kang was exiled. Scott's five years trapped there gave the Avengers the idea for the time heist.`,
    },
    {
      id: "valhalla", name: "Valhalla", sub: "Asgard's afterlife", x: 90, y: 600,
      who: ["thor-odinson", "jane-foster-mighty-thor", "heimdall", "odin"],
      titles: ["thor-love-and-thunder", "avengers-doomsday"],
      note: `Jane Foster arrives here at the end of _Love and Thunder_, greeted by Heimdall. Thor's body is sent here after Doom kills him.`,
    },
  ],

  /* Battleworld, as a schematic. The film shows no map, so places are arranged for clarity only. */
  battleworld: [
    {
      id: "court", name: "Doom's castle and court", x: 500, y: 150, icon: "castle",
      who: ["victor-von-doom-doctor-doom", "reed-richards-mister-fantastic", "sue-storm-invisible-woman", "johnny-storm-human-torch", "ben-grimm-the-thing", "doom-s-witches"],
      note: `Doom rules as God Emperor. Reed, dressed in white, is his herald, announcing that Doom built this world for his "chosen children." Sue stands in his court dressed in black, Johnny's flames burn sideways, and Ben is black stone and molten lava. None of them remembers the old reality.`,
    },
    {
      id: "vault", name: "The vault", x: 500, y: 300, icon: "vault",
      rule: "vault",
      note: `Doom keeps the heroes he captured frozen here, with Wanda at its center; he says no one gave him more trouble. He has been taking their powers. Everyone in it is alive, so they can be freed.`,
    },
    {
      id: "heart", name: "The World Heart", x: 500, y: 430, icon: "heart",
      who: ["james-rogers", "loki-2012-variant-god-of-stories"],
      note: `The heart of the tree that held the multiverse together, torn out of Loki. It absorbed James Rogers, the pure-hearted sacrifice Doom's spell needed, and now powers Battleworld. Whether James can still be saved is unclear.`,
    },
    {
      id: "pits", name: "The pits", x: 250, y: 250, icon: "pits",
      who: ["steve-rogers"],
      note: `Doom left Steve alive and remembering, fighting in Battleworld's pits as the gladiator "Nomad."`,
    },
    {
      id: "crash", name: "The crash site", x: 210, y: 430, icon: "crash",
      who: ["tony-stark-variant-stark-solutions"],
      note: `In the final scene before the credits, an escape pod marked "Stark Solutions" crash-lands, and a long-haired Tony Stark opens his eyes. He and Steve are the only two people on Battleworld who remember the old reality.`,
    },
    {
      id: "red-hulks", name: "The Red Hulks' land", x: 790, y: 330, icon: "hulk", postCredits: true,
      who: ["red-hulk-army", "devil-dinosaur"],
      note: `A post-credits scene shown only in Infinity Vision theaters: an army of Red Hulks riding dinosaurs across Battleworld, led by one with a mohawk riding Devil Dinosaur. Who they are isn't confirmed.`,
    },
  ],

  /* How the last worlds ended, in the order Avengers: Doomsday shows. */
  ending: [
    { text: `Before the film: Doom kills Loki at the end of time and tears out the World Heart. Most of the TVA, Mobius among them, is killed on his orders.` },
    { text: `Every universe but four is already gone, among them Andrew Garfield's and the Void survivors' worlds.` },
    { text: `Opening battle: Magneto's anti-matter bomb destroys Tobey Maguire's Earth, which was colliding with the X-Men's. Three universes are left.` },
    { text: `The cannons meant to hold the worlds apart fail; Doom sabotaged them. Scott Lang dies in one.` },
    { text: `Earth-10005, the X-Men's world, collapses during the fight with Doom's Sentinels.` },
    { text: `Doom sacrifices James Rogers to the World Heart. Earth-616 and Earth-828 collide, and Doom builds Battleworld from them.` },
  ],
};
