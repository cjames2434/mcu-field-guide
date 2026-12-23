/* The Doomsday page's written sections. The plot points come from the
   "What happens to them in Doomsday", "Deaths" and "Comeback loophole" columns
   of marvel-characters.json, checked in December 2026 against published plot
   summaries (Wikipedia's plot section and post-release recaps).
   Markup: _Title_ = italics, [[character-id|text]] = link to that character's page.
   "cast" is whose pictures go above a chapter, seven at most. */
window.MCU_DOOMSDAY = {
  released: "2026-12-18",
  nextFilm: "Avengers: Secret Wars (December 2027)",

  plot: [
    {
      id: "setup",
      title: "Before the story starts",
      cast: ["victor-von-doom-doctor-doom", "valeria-malachi-von-doom", "steve-rogers", "peggy-carter", "james-rogers", "thor-odinson", "loki-2012-variant-god-of-stories"],
      paras: [
        `On Earth-828, the Fantastic Four's world, [[victor-von-doom-doctor-doom|Victor von Doom]] lost his wife and son, [[valeria-malachi-von-doom|Valeria and Malachi]]. They died when [[steve-rogers|Steve Rogers]] and [[peggy-carter|Peggy Carter]]'s arrival on Earth-828 blew up an experiment Doom was running, and Doom blames Steve for their deaths. The film shows it in flashback.`,
        `Steve, who stayed in the past with Peggy at the end of _Avengers: Endgame_ (2019), has been living on Earth-828 with her and their young son, [[james-rogers|James]]. A variant of Loki had brought Steve and Peggy there from Earth-616 to hide them from the TVA.`,
        `Doom has already been at work. When [[thor-odinson|Thor]] and Steve go looking for [[loki-2012-variant-god-of-stories|Loki]], they find him dead at the end of time: Doom killed him and tore the World Heart, the heart of the tree that holds the multiverse together, out through his chest. Most of the TVA, [[mobius-m-mobius|Mobius]] among them, has been killed off-screen, and the "Mobius" they meet turns out to be one of [[doom-s-witches|Doom's witches]] in disguise; Thor kills her. Doom has also been collecting heroes from many Earths.`,
      ],
    },
    {
      id: "opening",
      title: "The opening battle",
      cast: ["peter-parker-spider-man-tobey-maguire", "scott-summers-cyclops", "wade-wilson-deadpool", "logan-wolverine", "erik-lehnsherr-magneto"],
      paras: [
        `In the film's opening battle, two worlds are colliding: [[peter-parker-spider-man-tobey-maguire|Tobey Maguire's Spider-Man]]'s Earth (Earth-1127) and the X-Men's. [[scott-summers-cyclops|Cyclops]] sends [[wade-wilson-deadpool|Deadpool]] and [[logan-wolverine|Wolverine]] to destroy the other world with an anti-matter bomb. Peter stops them, but [[erik-lehnsherr-magneto|Magneto]] sets the bomb off. It destroys Peter's Earth, and Magneto causes Peter's fatal fall: the film's first major death. Deadpool and Wolverine seem to die in the battle too.`,
        `With Peter's world gone, only three universes are left: the Avengers' world (Earth-616), the X-Men's world (Earth-10005) and the Fantastic Four's world (Earth-828).`,
      ],
    },
    {
      id: "cannons",
      title: "The cannons",
      cast: ["sam-wilson-captain-america", "yelena-belova", "reed-richards-mister-fantastic", "scott-lang-ant-man", "cassie-lang", "sue-storm-invisible-woman", "namor"],
      paras: [
        `[[sam-wilson-captain-america|Sam Wilson]], now Captain America, leads the Avengers, and [[yelena-belova|Yelena Belova]] leads the New Avengers. [[reed-richards-mister-fantastic|Reed Richards]] asks Doom to help build giant cannons, one on each of the last three Earths, to stop the collision. Doom takes control of the Earth-616 and Earth-828 cannons and aims them at the X-Men's world.`,
        `On the Fantastic Four's world, [[scott-lang-ant-man|Scott Lang]] works the cannon with [[johnny-storm-human-torch|Johnny Storm]] and [[alexei-shostakov-red-guardian|Red Guardian]]. He shrinks down inside it to destroy it, calls his daughter [[cassie-lang|Cassie]] to finally give her the family sponge-cake recipe, and dies when the cannon blows. On Earth-616, [[sue-storm-invisible-woman|Sue Storm]] and [[namor|Namor]] destroy that world's cannon.`,
      ],
    },
    {
      id: "xmen",
      title: "The X-Men's last stand",
      cast: ["scott-summers-cyclops", "kurt-wagner-nightcrawler", "raven-darkholme-mystique", "hank-mccoy-beast", "shang-chi", "yelena-belova"],
      paras: [
        `On the X-Men's world, [[shang-chi|Shang-Chi]], [[thor-odinson|Thor]], [[yelena-belova|Yelena Belova]], Reed and the mutants fight Doom's Sentinels, which kill several X-Men. Doom turns the X-Men's own cannon on their world and destroys it. [[scott-summers-cyclops|Cyclops]] stays behind with one last optic blast so the others can escape. [[kurt-wagner-nightcrawler|Nightcrawler]] is stabbed but saves his teammates, then dies of his wounds on the X-Jet; he couldn't find [[raven-darkholme-mystique|Mystique]] in the rubble, and her body is never found. Doom snaps [[hank-mccoy-beast|Beast]]'s neck with magic.`,
      ],
    },
    {
      id: "latveria",
      title: "The attack on Latveria",
      cast: ["sam-wilson-captain-america", "bucky-barnes-winter-soldier", "joaquin-torres-falcon", "shuri-black-panther", "ben-grimm-the-thing", "sue-storm-invisible-woman", "wanda-maximoff-scarlet-witch"],
      paras: [
        `Doom abducts Peggy and James. The heroes split up: some stay on Earth-616 to hold off the final collision, while Sam leads a frontal attack on Doom's tower in Latveria with [[joaquin-torres-falcon|Joaquin Torres]], [[bucky-barnes-winter-soldier|Bucky Barnes]], Shuri and [[ben-grimm-the-thing|Ben Grimm]]. Doom sends the whole team away through portals.`,
        `[[sue-storm-invisible-woman|Sue Storm]] finds Doom's vault of frozen heroes, with [[wanda-maximoff-scarlet-witch|Wanda Maximoff]] at its center; Doom says no one gave him more trouble. He has been taking the frozen heroes' powers. Sue nearly kills him, but his witches freeze her.`,
      ],
    },
    {
      id: "hold",
      title: "Holding the worlds apart",
      cast: ["bob-reynolds-sentry-the-void", "yelena-belova", "remy-lebeau-gambit", "professor-charles-xavier", "erik-lehnsherr-magneto"],
      paras: [
        `On Earth-616 the heroes hold the worlds apart for a while, but Doom's witches overpower them. [[bob-reynolds-sentry-the-void|Bob Reynolds]], Yelena and [[remy-lebeau-gambit|Gambit]] start out at Bob's mother's house before joining the fight. [[professor-charles-xavier|Professor X]] helps Bob join in, but one of [[doom-s-witches|Doom's witches]] attacks Xavier and uses his mental link with Bob to shut Bob down, so Bob can't stop the collision. The witches stab Yelena and Gambit, and both of their fates are left open. Magneto takes on Doom one-on-one and tries to unmask him, but fails.`,
      ],
    },
    {
      id: "mask",
      title: "Thor unmasks Doom",
      cast: ["thor-odinson", "victor-von-doom-doctor-doom", "tony-stark-iron-man-main-mcu"],
      paras: [
        `Thor unleashes the Odinforce, nearly defeats Doom and rips his mask open. Underneath is [[tony-stark-iron-man-main-mcu|Tony Stark]]'s face. Thor says "Stark" and hesitates, and Doom blasts him through the chest and tells him he has buried "thousands of Starks." Thor's body is sent to Valhalla.`,
        `Is Doom a Tony variant, then? The film never says. Some recaps take the line as a confession. Others take it as a taunt: every universe he destroyed had a Tony in it. Marvel's Kevin Feige said before release that Doom isn't a Tony variant.`,
      ],
    },
    {
      id: "wins",
      title: "Doom wins",
      cast: ["victor-von-doom-doctor-doom", "james-rogers", "steve-rogers", "peggy-carter"],
      paras: [
        `Doom doesn't kill Steve. Instead he sacrifices Steve and Peggy's son, James, the pure-hearted sacrifice his spell needs, and the World Heart absorbs the boy. With that sacrifice and the collision of Earth-616 and Earth-828, Doom ends the multiverse and builds a single world in its place: Battleworld. In the final act Steve faces Doom but can't lift Mjolnir, and he's captured.`,
        `Cassie is last seen as the final catastrophe hits Earth-616, and Shang-Chi as the last worlds collide. Namor, Bob, Xavier and Magneto are presumed dead, but none of their deaths is confirmed.`,
      ],
    },
    {
      id: "ending",
      title: "The last scenes",
      cast: ["reed-richards-mister-fantastic", "sue-storm-invisible-woman", "johnny-storm-human-torch", "ben-grimm-the-thing", "steve-rogers", "carol-danvers-captain-marvel", "tony-stark-variant-stark-solutions"],
      paras: [
        `On Battleworld, Reed, dressed in white, serves as Doom's herald and announces that Doom built this world for his "chosen children." Sue stands in Doom's court dressed in black, Johnny's flames now burn sideways, and Ben is made of black stone and molten lava. None of them remembers the old reality: like everyone Doom captured, they've been given new lives and memories. Doom made Steve fight in Battleworld's pits as the gladiator "Nomad"; recaps say he still remembers the old reality, though at least one calls it uncertain.`,
        `Doom keeps the heroes he captured frozen in his vault, among them [[carol-danvers-captain-marvel|Carol Danvers]], [[bruce-banner-hulk|Bruce Banner]], [[stephen-strange-doctor-strange|Doctor Strange]], [[peter-parker-spider-man-tom-holland|Tom Holland's Spider-Man]], Peggy, Sam, [[joaquin-torres-falcon|Joaquin]], Shuri, [[m-baku|M'Baku]], Bucky, [[john-walker-u-s-agent|John Walker]], [[ava-starr-ghost|Ghost]] and Red Guardian, and Deadpool and Wolverine, who turn out to have survived the opening battle.`,
        `In the final scene before the credits, an escape pod marked "Stark Solutions" crash-lands on Battleworld, and a [[tony-stark-variant-stark-solutions|long-haired Tony Stark variant]] inside opens his eyes. He's a Tony from another universe, Earth-1438, who escaped an incursion.`,
        `A post-credits scene, at first shown only in Infinity Vision theaters, finds an [[red-hulk-army|army of Red Hulks]] riding dinosaurs across Battleworld, led by one with a mohawk riding a dinosaur widely identified as [[devil-dinosaur|Devil Dinosaur]]. Marvel hasn't said who they are.`,
      ],
    },
  ],

  battleworld: [
    `Battleworld is the one world Doom builds after ending the multiverse. The collision of Earth-616 and Earth-828 gives him the ground, and the World Heart he tore out of Loki, which absorbed James Rogers, powers it.`,
    `Doom rules it as God Emperor, with the Fantastic Four as his servants. The survivors of both Earths are given new lives and memories, so almost no one on Battleworld knows anything was ever different. The exceptions set up _Avengers: Secret Wars_: [[steve-rogers|Steve Rogers]], who by most accounts still remembers, and the newly arrived [[tony-stark-variant-stark-solutions|Stark Solutions Tony]], who came from outside Doom's new world.`,
  ],

  /* The worlds diagram. For the count and its link: "universe" is one of the home page's Universe filters, or "place" is
     a world in data/multiverse.js that shares its filter with others. */
  worlds: [
    {
      name: "Earth-616",
      sub: "The Avengers' world",
      fate: "fused",
      note: "Collides with Earth-828 to become Battleworld.",
      universe: "Earth-616 (main MCU)",
    },
    {
      name: "Earth-828",
      sub: "The Fantastic Four's world",
      fate: "fused",
      note: "Doom's home world. Collides with Earth-616 to become Battleworld.",
      universe: "Earth-828 (Fantastic Four)",
    },
    {
      name: "Earth-10005",
      sub: "The X-Men's world",
      fate: "destroyed",
      note: "Destroyed when Doom turns its own cannon on it.",
      universe: "Earth-10005 (X-Men, Deadpool)",
    },
    {
      name: "Tobey Maguire's Earth",
      sub: "Sam Raimi's Spider-Man world",
      fate: "destroyed",
      note: "Destroyed by Magneto's anti-matter bomb in the opening battle.",
      place: "raimi",
    },
    {
      name: "Every other universe",
      sub: "Andrew Garfield's world, the Void survivors' worlds and more",
      fate: "gone",
      note: "Already gone by the time the main story starts.",
    },
  ],

  threads: [
    `Steve seems to remember the old reality, and the Stark Solutions Tony arrived from outside it.`,
    `[[franklin-richards|Franklin Richards]] is frozen in Doom's vault. In the comics' _Secret Wars_, Franklin is the one who rebuilds the multiverse.`,
    `Everyone in Doom's vault is alive, so they can be freed.`,
    `[[james-rogers|James Rogers]]'s soul is powering the World Heart, and it's unclear whether he's truly gone or can still be saved.`,
    `[[thor-odinson|Thor]] is in Valhalla, the afterlife where [[jane-foster-mighty-thor|Jane Foster]] and [[heimdall|Heimdall]] already are.`,
    `[[loki-2012-variant-god-of-stories|Loki]]'s heart, the World Heart, still exists inside Doom's new world.`,
  ],
};
