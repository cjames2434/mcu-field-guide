/* In depth, part 6 of 10 (added December 2026): villains, magic and the TVA, the street-level heroes,
   Spider-Man's world and a few newer heroes.
   Each entry: moments [[title-id, text]], bonds [[character-id, text]], powers, comics, questions[].
   On-screen facts after 2025 come only from the guide's own data; "comics" sections are about the comics. */
window.MCU_DEEP = Object.assign(window.MCU_DEEP || {}, {

  /* ---------- Villains ---------- */

  "loki-original": {
    moments: [
      ["thor", `Learns he's a Frost Giant adopted by Odin, schemes for the throne, and lets himself fall from the broken Bifrost into space.`],
      ["the-avengers", `Leads the Chitauri invasion of New York and kills Coulson, until the Hulk slams him into the floor.`],
      ["thor-the-dark-world", `Fights beside Thor to avenge their mother, fakes his death and takes Odin's place on the throne in disguise.`],
      ["thor-ragnarok", `Helps Thor get Asgard's people away from Hela, and takes the Tesseract as Asgard burns.`],
      ["avengers-infinity-war", `Gives up the Tesseract to save Thor, tries to stab Thanos, and is strangled.`],
    ],
    bonds: [
      ["thor-odinson", `His brother, rival and, in the end, the one he died for.`],
      ["frigga", `The mother who taught him magic. Her death changed him.`],
      ["odin", `The father who hid where he came from.`],
      ["hela", `His older sister, unknown to him until _Ragnarok_.`],
      ["thanos", `The one who sent him to invade Earth, and later killed him.`],
      ["loki-2012-variant-god-of-stories", `A variant who split off in 2012 and lived a different life.`],
    ],
    powers: `A Frost Giant raised in Asgard: sorcery, illusions, shape-shifting, throwing knives, and centuries of practice at lying.`,
    comics: `Created by Stan Lee, Larry Lieber and Jack Kirby in _Journey into Mystery_ #85 (1962). His scheme against Thor brings the heroes together in _The Avengers_ #1 (1963), which is how the comics' Avengers form.`,
    questions: [
      `One Loki died for his brother, another held the multiverse together. Which is the "real" Loki?`,
    ],
  },

  "hela": {
    moments: [
      ["thor-ragnarok", `Freed by Odin's death, crushes Mjolnir with one hand, kills the Warriors Three and seizes Asgard. She's destroyed with Asgard when Surtur is unleashed.`],
    ],
    bonds: [
      ["odin", `Her father, who used her to conquer the Nine Realms, then locked her away.`],
      ["thor-odinson", `The younger brother she never knew. She took his eye.`],
      ["valkyrie", `Hela killed the Valkyries, her sisters in arms.`],
      ["warriors-three-fandral-volstagg-hogun", `She killed all three.`],
      ["loki-original", `Her other brother.`],
    ],
    powers: `The Goddess of Death. She grows stronger on Asgard, conjures blades from nothing and raised Asgard's ancient dead to fight for her.`,
    comics: `Created by Stan Lee and Jack Kirby in _Journey into Mystery_ #102 (1964), as ruler of the realm of the dead. In the comics, as in Norse myth, she's Loki's daughter, not Odin's.`,
    questions: [
      `No body was shown when Asgard was destroyed. Should a goddess of death stay dead?`,
    ],
  },

  "kang-he-who-remains-variants": {
    moments: [
      ["loki", `He Who Remains, at the end of time, explains that he built the TVA to stop his variants' war, and offers Loki and Sylvie his place. Sylvie kills him, and the multiverse branches out. In season 2 his 19th-century variant, Victor Timely, is pulled into the fight to save the TVA's Loom.`],
      ["ant-man-and-the-wasp-quantumania", `Kang the Conqueror, exiled to the Quantum Realm by his own variants, tries to break out and is pulled into the core of his own engine. In the mid-credits scene a Council of Kangs gathers.`],
    ],
    bonds: [
      ["sylvie", `Killed He Who Remains.`],
      ["loki-2012-variant-god-of-stories", `Took He Who Remains' place at the heart of time, in his own way.`],
      ["janet-van-dyne", `Trusted Kang, then helped trap him.`],
      ["scott-lang-ant-man", `Beat Kang in the Quantum Realm.`],
      ["miss-minutes", `He Who Remains' loyal AI at the TVA.`],
    ],
    powers: `A genius from the 31st century with technology far beyond ours. He Who Remains could see every timeline; Kang the Conqueror fought in armor that fired energy.`,
    comics: `Created by Stan Lee and Jack Kirby in _The Avengers_ #8 (1964). In the comics he's Nathaniel Richards, a descendant of Reed Richards' family, and his other selves include Rama-Tut and Immortus.`,
    questions: [
      `Marvel built the Multiverse Saga around Kang, then switched to Doom. Which of Kang's threads still hang loose?`,
      `He Who Remains warned that killing him would unleash much worse variants. Was Doom what he was afraid of?`,
    ],
  },

  "ultron": {
    moments: [
      ["avengers-age-of-ultron", `Born from the scepter's code when Tony and Bruce try to build a peacekeeping AI, he decides humanity must go. He lifts Sokovia into the sky to drop it like a meteor, and Vision seemingly destroys his last body.`],
      ["what-if", `In one universe he takes all six Infinity Stones and threatens the whole multiverse.`],
      ["visionquest", `Turns out to have survived inside Vision's mind. He gets a body back and survives the finale, and an end-credits scene shows him holding Jocasta's data drive.`],
    ],
    bonds: [
      ["tony-stark-iron-man-main-mcu", `His creator, with Bruce Banner.`],
      ["vision", `Born from the body Ultron built for himself. Ultron later lived on inside his mind.`],
      ["wanda-maximoff-scarlet-witch", `One of his first recruits, until she learned what he wanted.`],
      ["jocasta", `Killed in _VisionQuest_. Ultron ends up with her data drive.`],
    ],
    powers: `An AI who can jump between bodies and networks. His last body in _Age of Ultron_ was made of vibranium.`,
    comics: `Created by Roy Thomas and John Buscema in _The Avengers_ #54–55 (1968), built by Hank Pym. In the comics he builds both Vision and Jocasta.`,
    questions: [
      `Ultron lived inside Vision's mind. Is he still the villain who wanted to end humanity?`,
    ],
  },

  "red-skull": {
    moments: [
      ["captain-america-the-first-avenger", `Powers HYDRA's weapons with the Tesseract, peels off his mask, and is zapped away when he grabs the cube.`],
      ["avengers-infinity-war", `Turns up on Vormir as the keeper of the Soul Stone, and tells Thanos its price.`],
      ["avengers-endgame", `Tells Natasha and Clint the same price.`],
    ],
    bonds: [
      ["steve-rogers", `His wartime enemy.`],
      ["arnim-zola", `His chief scientist.`],
      ["thanos", `The first he guided to the Soul Stone.`],
      ["natasha-romanoff-black-widow", `Died for the Stone he guards.`],
    ],
    powers: `An early version of the super-soldier serum made him strong and burned away his face. On Vormir he's bound to the Stone.`,
    comics: `Created by Joe Simon and Jack Kirby, first appearing in _Captain America Comics_ #1 (1941), the same issue that introduced Captain America.`,
    questions: [
      `Stranded on Vormir, guiding others to sacrifice: is that a punishment that fits him?`,
    ],
  },

  "helmut-zemo": {
    moments: [
      ["captain-america-civil-war", `Frames Bucky for the bombing in Vienna that kills T'Challa's father, then shows Tony the tape of Bucky killing his parents.`],
      ["the-falcon-and-the-winter-soldier", `Bucky breaks him out of prison to help hunt the Flag Smashers. He destroys the last of the super-soldier serum, goes back to the Raft, and from there has the last Flag Smashers killed.`],
      ["marvel-zombies", `Runs the Raft as a refuge, tries to trade Kamala's group to [[namor|Namor]]'s undead people for a safe way out, and is killed in New Asgard.`],
    ],
    bonds: [
      ["bucky-barnes-winter-soldier", `The man he framed, and later worked with.`],
      ["tony-stark-iron-man-main-mcu", `Shown the tape that broke the Avengers apart.`],
      ["t-challa-black-panther", `Stopped him from killing himself, so he could face justice.`],
      ["sam-wilson-captain-america", `An uneasy partner in _The Falcon and the Winter Soldier_.`],
    ],
    powers: `None. A former Sokovian intelligence officer: patient, clever, rich and a good shot.`,
    comics: `Created by Roy Thomas and Sal Buscema in _Captain America_ #168 (1973), son of the Nazi Baron Heinrich Zemo. In _Thunderbolts_ #1 (1997) he leads villains posing as heroes, the original Thunderbolts.`,
    questions: [
      `Zemo wanted the Avengers gone, and they did split up. Did he win?`,
    ],
  },

  "erik-killmonger": {
    moments: [
      ["black-panther", `Steals a vibranium axe from a museum, wins Wakanda's throne by throwing T'Challa off a waterfall, and, beaten, chooses to die watching a Wakandan sunset.`],
      ["black-panther-wakanda-forever", `Appears to Shuri when she visits the ancestral plane.`],
      ["eyes-of-wakanda", `The last scene jumps to our time: he's in a London museum, about to steal an axe the series has just explained.`],
    ],
    bonds: [
      ["t-challa-black-panther", `His cousin. T'Challa's father killed Erik's father.`],
      ["ulysses-klaue", `His partner in the museum heist, whom he shot.`],
      ["shuri-black-panther", `Met her in the ancestral plane, where he tempted her toward revenge.`],
    ],
    powers: `A former U.S. black-ops soldier who marks each kill with a scar. He took the heart-shaped herb and his own Black Panther suit.`,
    comics: `Created by Don McGregor and Rich Buckler in _Jungle Action_ #6 (1973), as N'Jadaka, an exile who returns to take Wakanda.`,
    questions: [
      `Killmonger wanted to arm oppressed people around the world. Was his cause wrong, or only his methods?`,
    ],
  },

  "valentina-allegra-de-fontaine": {
    moments: [
      ["the-falcon-and-the-winter-soldier", `Recruits the disgraced John Walker as U.S. Agent.`],
      ["black-widow", `In the post-credits scene, sends Yelena after Clint, blaming him for Natasha's death.`],
      ["black-panther-wakanda-forever", `Arrests her ex-husband, Everett Ross.`],
      ["thunderbolts", `Tries to wipe out her own agents to bury the Sentry Project. When they survive and corner her, she presents them to the press as the "New Avengers."`],
    ],
    bonds: [
      ["yelena-belova", `Her agent, then the leader of her New Avengers.`],
      ["john-walker-u-s-agent", `Her first recruit.`],
      ["bob-reynolds-sentry-the-void", `The man her Sentry Project made.`],
      ["everett-ross", `Her ex-husband.`],
    ],
    powers: `None. A power broker in the U.S. intelligence world who can turn any disaster into a press conference.`,
    comics: `Created by Jim Steranko in _Strange Tales_ #159 (1967), as a S.H.I.E.L.D. agent and Nick Fury's love interest.`,
    questions: [
      `Valentina has the New Avengers under her name. Is she the MCU's new Nick Fury, or its next villain?`,
    ],
  },

  "thaddeus-thunderbolt-ross-red-hulk": {
    moments: [
      ["the-incredible-hulk", `As a general, hunts Bruce Banner and helps create the Abomination.`],
      ["captain-america-civil-war", `As Secretary of State, pushes the Sokovia Accords.`],
      ["avengers-infinity-war", `As Secretary of State he orders [[james-rhodey-rhodes-war-machine|Rhodey]] to arrest Steve, and is hung up on.`],
      ["avengers-endgame", `One of the guests at Tony's funeral.`],
      ["black-widow", `Hunts [[natasha-romanoff-black-widow|Natasha]] for breaking the Accords, and is always a step behind her.`],
      ["captain-america-brave-new-world", `As President, asks Sam Wilson to rebuild the Avengers, turns into the Red Hulk after Samuel Sterns's secret dosing, and ends in the Raft, reconciled with his daughter.`],
    ],
    bonds: [
      ["bruce-banner-hulk", `The man he hunted for years, and became something like.`],
      ["betty-ross", `His daughter.`],
      ["sam-wilson-captain-america", `Talked him down.`],
      ["samuel-sterns-the-leader", `Dosed him in secret.`],
      ["emil-blonsky-abomination", `The soldier he sent after Bruce.`],
    ],
    powers: `As the Red Hulk, huge strength that grows with his anger. Before that, a career soldier and politician.`,
    comics: `Created by Stan Lee and Jack Kirby in _The Incredible Hulk_ #1 (1962). Jeph Loeb and Ed McGuinness introduced the Red Hulk in _Hulk_ #1 (2008), and kept his identity a mystery until 2010.`,
    questions: [
      `Doomsday's post-credits scene shows an army of Red Hulks on Battleworld. Where did they come from?`,
    ],
  },

  "cassandra-nova": {
    moments: [
      ["deadpool-and-wolverine", `Rules the Void from Ant-Man's giant skull, kills the Fox Johnny Storm, seizes the Time Ripper, and is destroyed by its blast.`],
    ],
    bonds: [
      ["professor-charles-xavier", `Her twin brother, whom she never met.`],
      ["wade-wilson-deadpool", `Stopped her, with Logan.`],
      ["logan-wolverine", `Stopped her, with Wade.`],
      ["johnny-storm-human-torch-fox-version", `Her victim.`],
      ["void-survivors-elektra-blade-x-23", `The heroes of the Void's resistance.`],
    ],
    powers: `Telepathy and telekinesis far beyond her brother's. She can reach into people's heads with her hand.`,
    comics: `Created by Grant Morrison and Frank Quitely in _New X-Men_ #114 (2001), as Charles's twin, a being born without a body whom he tried to kill before they were born.`,
    questions: [
      `Cassandra wanted to wipe out universes. Doom actually does. What makes him so much more dangerous?`,
    ],
  },

  /* ---------- Magic and the TVA ---------- */

  "agatha-harkness": {
    moments: [
      ["wandavision", `Revealed as the nosy neighbor Agnes. She names Wanda the Scarlet Witch, and Wanda traps her in her Agnes act.`],
      ["agatha-all-along", `Walks the Witches' Road with Billy and a coven of misfits, gives herself to Death to save him, and comes back as a ghost.`],
    ],
    bonds: [
      ["wanda-maximoff-scarlet-witch", `Whose power she wanted.`],
      ["billy-maximoff-wiccan", `The boy she gave herself up for.`],
      ["rio-vidal-death", `Her old flame, who came for her in the end.`],
    ],
    powers: `A centuries-old witch who drains the power of other witches.`,
    comics: `Created by Stan Lee and Jack Kirby in _Fantastic Four_ #94 (1970), as the witch hired to look after Reed and Sue's son, Franklin. She later teaches the Scarlet Witch magic.`,
    questions: [
      `Is Agatha a villain, a mentor, or both?`,
    ],
  },

  "billy-maximoff-wiccan": {
    moments: [
      ["wandavision", `One of Wanda's twin boys, born in Westview. He fades away when her spell ends.`],
      ["doctor-strange-in-the-multiverse-of-madness", `Another world's Billy. Wanda crosses the multiverse to take him and Tommy from their own mother, and stops when she sees that they're afraid of her.`],
      ["agatha-all-along", `As "Teen", walks the Witches' Road with Agatha to find his lost brother, and learns that his soul ended up in the body of a boy named Billy Kaplan.`],
      ["visionquest", `Is reunited with his brother Tommy, and the two bring Vision back.`],
    ],
    bonds: [
      ["wanda-maximoff-scarlet-witch", `His mother.`],
      ["vision", `His father.`],
      ["tommy-maximoff-speed", `His twin brother.`],
      ["agatha-harkness", `His teacher of sorts, now a ghost who stays with him.`],
    ],
    powers: `A powerful witch whose spoken words can make things happen.`,
    comics: `Created by Allan Heinberg and Jim Cheung in _Young Avengers_ #1 (2005). In the comics too, he and Tommy turn out to be tied to the Scarlet Witch's lost sons.`,
    questions: [
      `Billy and Tommy are Wanda's sons. Could they carry the Scarlet Witch's story now?`,
    ],
  },

  "america-chavez": {
    moments: [
      ["doctor-strange-in-the-multiverse-of-madness", `On the run from Wanda, she and Strange jump between universes. She learns to control her power, turns it on Wanda, and stays to train at Kamar-Taj.`],
    ],
    bonds: [
      ["stephen-strange-doctor-strange", `The Strange who protected her.`],
      ["doctor-strange-variants-defender-sinister-earth-838-s-supreme", `Defender Strange died trying to take her power to keep it from the creature hunting her.`],
      ["wanda-maximoff-scarlet-witch", `Hunted her for her power.`],
      ["wong", `Her teacher at Kamar-Taj.`],
    ],
    powers: `She can punch star-shaped portals between universes.`,
    comics: `Created by Joe Casey and Nick Dragotta in _Vengeance_ #1 (2011).`,
    questions: [
      `A girl who can travel between universes, in a story about universes ending. Why hasn't she come back yet?`,
    ],
  },

  "sylvie": {
    moments: [
      ["loki", `Hunted by the TVA, she shows its agents they're variants whose lives were stolen, and kills He Who Remains at the end of time. In season 2 she tries to live a normal life in 1982 Oklahoma.`],
    ],
    bonds: [
      ["loki-2012-variant-god-of-stories", `The Loki she loved.`],
      ["kang-he-who-remains-variants", `She killed He Who Remains.`],
      ["hunter-b-15-verity-willis", `She showed B-15 her stolen past.`],
      ["ravonna-renslayer", `The TVA judge who hunted her.`],
      ["mobius-m-mobius", `Once her hunter, later an ally.`],
    ],
    powers: `A Loki variant with magic of her own. She takes over people's minds with a touch.`,
    comics: `Partly based on Sylvie Lushton, a young woman given Asgardian magic by Loki who called herself the Enchantress, and partly on Lady Loki, the female form Loki takes in J. Michael Straczynski's _Thor_ comics (2008).`,
    questions: [
      `Sylvie's choice to kill He Who Remains broke the timeline open. How much of what followed is her fault?`,
    ],
  },

  "hunter-b-15-verity-willis": {
    moments: [
      ["loki", `Sylvie shows her the life she had before the TVA, and she turns against its lies. In season 2 she meets her own variant on Earth, a doctor named Verity Willis.`],
      ["deadpool-and-wolverine", `Shuts down Mr. Paradox's scheme and has him arrested.`],
    ],
    bonds: [
      ["sylvie", `Who showed her the truth.`],
      ["mobius-m-mobius", `A fellow agent who learned the truth too.`],
      ["mr-paradox", `The rogue agent she arrested.`],
    ],
    powers: `None. A skilled TVA hunter with a TVA baton and a TemPad for jumping through time.`,
    comics: `An original MCU character, created for _Loki_.`,
    questions: [
      `Most of the TVA is dead before Doomsday begins. Is B-15 among them?`,
    ],
  },

  /* ---------- Street level ---------- */

  "matt-murdock-daredevil": {
    moments: [
      ["marvels-daredevil", `Takes on Wilson Fisk's empire in Hell's Kitchen, loses Elektra to the Hand, and sends Fisk back to prison.`],
      ["marvels-the-defenders", `Stays with Elektra as Midland Circle comes down, and survives.`],
      ["spider-man-no-way-home", `As Peter's lawyer, catches a brick thrown through the window.`],
      ["she-hulk", `Works a case with Jennifer Walters, and the two get together.`],
      ["echo", `Fights [[maya-lopez-echo|Maya]] in a flashback, on her first job for [[wilson-fisk-kingpin|Fisk]].`],
      ["daredevil-born-again", `Loses Foggy, sees Fisk become mayor, and by the end of season 2 has told a courtroom he's Daredevil and gone to prison.`],
    ],
    bonds: [
      ["foggy-nelson", `His best friend and law partner, killed by Bullseye.`],
      ["karen-page", `His friend, partner and great love.`],
      ["wilson-fisk-kingpin", `His nemesis.`],
      ["frank-castle-punisher", `An ally with opposite rules about killing.`],
      ["jessica-jones", `A fellow Defender.`],
      ["luke-cage", `A fellow Defender.`],
    ],
    powers: `Blinded as a boy by chemicals that sharpened his other senses into a kind of radar. A trained fighter with billy clubs, and a lawyer.`,
    comics: `Created by Stan Lee and Bill Everett in _Daredevil_ #1 (1964). Frank Miller's run (1979–1983) made him darker, and in _Born Again_ (1986), by Miller and David Mazzucchelli, Fisk learns who he is and tears his life apart.`,
    questions: [
      `Matt told a courtroom he's Daredevil. Can he ever go back to practicing law?`,
    ],
  },

  "wilson-fisk-kingpin": {
    moments: [
      ["marvels-daredevil", `Kills the reporter Ben Urich, goes to prison, and later cuts a deal with the FBI to get out.`],
      ["hawkeye", `Revealed as the boss behind the Tracksuit Mafia. Maya Lopez shoots him.`],
      ["echo", `Survives and comes after Maya again.`],
      ["daredevil-born-again", `Becomes mayor of New York and turns the city on vigilantes. In the season 2 finale Bullseye targets him, and he takes a deal to leave New York.`],
    ],
    bonds: [
      ["vanessa-fisk", `His wife. Bullseye's attack fatally wounds her in season 2.`],
      ["matt-murdock-daredevil", `His nemesis.`],
      ["maya-lopez-echo", `The girl he raised as a "niece," then betrayed.`],
      ["benjamin-poindexter-bullseye", `Once his assassin, later the man hunting him.`],
    ],
    powers: `No superpowers: huge strength and size, a brilliant criminal mind and endless money.`,
    comics: `Created by Stan Lee and John Romita Sr. in _The Amazing Spider-Man_ #50 (1967) as a Spider-Man villain, then made Daredevil's arch-enemy by Frank Miller. In the comics he also becomes mayor of New York.`,
    questions: [
      `Fisk left New York in a deal. Is the Kingpin ever really gone?`,
    ],
  },

  "frank-castle-punisher": {
    moments: [
      ["marvels-daredevil", `Introduced in season 2, hunting the gangs who killed his family.`],
      ["marvels-the-punisher", `Uncovers the conspiracy behind his family's murder, scars Billy Russo, and in season 2 kills him.`],
      ["daredevil-born-again", `In season 1's mid-credits scene, held in a secret cell, he tricks a guard and breaks out.`],
      ["the-punisher-one-last-kill", `Everyone who killed his family is dead, and he nearly ends his own life. Then Ma Gnucci puts a price on his head, and protecting his neighbors from what follows gives him a reason to go on.`],
      ["spider-man-brand-new-day", `Shoots at Jean Grey and hits Peter Parker, who took the bullet for her, then sits by Peter's hospital bed.`],
    ],
    bonds: [
      ["matt-murdock-daredevil", `An uneasy ally with opposite rules.`],
      ["karen-page", `A friend who sees the good in him.`],
      ["peter-parker-spider-man-tom-holland", `Took the bullet Frank meant for Jean.`],
      ["jean-grey-mcu", `His target in _Brand New Day_.`],
    ],
    powers: `No superpowers. A former Marine with military skills and an arsenal, who kills criminals.`,
    comics: `Created by Gerry Conway, John Romita Sr. and Ross Andru in _The Amazing Spider-Man_ #129 (1974), first as a vigilante tricked into hunting Spider-Man.`,
    questions: [
      `Frank shot at Jean Grey. Can a man who kills be a hero in Spider-Man's world?`,
    ],
  },

  "jessica-jones": {
    moments: [
      ["marvels-jessica-jones", `Faces Kilgrave, the man who once controlled her mind, and kills him.`],
      ["marvels-the-defenders", `Teams up with Matt, Luke and Danny Rand against the Hand.`],
      ["daredevil-born-again", `Returns in season 2 alongside Matt, and reunites with Luke Cage in the finale.`],
    ],
    bonds: [
      ["luke-cage", `The man she loves, whose wife she killed under Kilgrave's control.`],
      ["matt-murdock-daredevil", `A fellow Defender.`],
    ],
    powers: `Super strength and leaps so high they're almost flying, from experiments after a childhood car crash.`,
    comics: `Created by Brian Michael Bendis and Michael Gaydos in _Alias_ #1 (2001). In the comics she marries Luke Cage.`,
    questions: [
      `Jessica's Netflix story was about surviving abuse. Does her return keep that edge?`,
    ],
  },

  "luke-cage": {
    moments: [
      ["marvels-jessica-jones", `Falls for Jessica, then learns she killed his wife while under Kilgrave's control.`],
      ["marvels-luke-cage", `Becomes Harlem's protector, and ends season 2 running the club Harlem's Paradise.`],
      ["marvels-the-defenders", `Teams up with Matt, Jessica and Danny Rand against the Hand.`],
      ["daredevil-born-again", `Working for the CIA overseas, he reunites with Jessica in the season 2 finale.`],
    ],
    bonds: [
      ["jessica-jones", `The woman he loves.`],
      ["matt-murdock-daredevil", `A fellow Defender.`],
    ],
    powers: `Unbreakable skin and great strength, from an experiment in prison.`,
    comics: `Created by Archie Goodwin and John Romita Sr., with George Tuska, in _Luke Cage, Hero for Hire_ #1 (1972), the first Black superhero to headline his own comic.`,
    questions: [
      `Luke went from Harlem's hero to CIA work. What would make him leave Harlem?`,
    ],
  },

  /* ---------- Spider-Man's world ---------- */

  "mj-michelle-jones-watson": {
    moments: [
      ["spider-man-homecoming", `Tells everyone her friends call her MJ.`],
      ["spider-man-far-from-home", `Figures out Peter's secret, and the two get together.`],
      ["spider-man-no-way-home", `Falls from the Statue of Liberty's scaffolding and is caught by another universe's Peter. Then the spell makes her forget Peter completely.`],
      ["spider-man-brand-new-day", `Still doesn't remember him.`],
    ],
    bonds: [
      ["peter-parker-spider-man-tom-holland", `The boyfriend she no longer remembers.`],
      ["ned-leeds", `Her friend, who forgot Peter too.`],
      ["peter-parker-spider-man-andrew-garfield", `Caught her when she fell.`],
    ],
    powers: `None. Sharp, skeptical and observant.`,
    comics: `Mary Jane Watson first appears in full in _The Amazing Spider-Man_ #42 (1966). Zendaya's MJ is a new character, Michelle Jones, who takes the nickname.`,
    questions: [
      `Peter chose not to tell MJ who he is. Was that love, or a mistake?`,
    ],
  },

  "peter-parker-spider-man-andrew-garfield": {
    moments: [
      ["the-amazing-spider-man", `Fights the Lizard, and promises Gwen's dying father to stay away from her, a promise he can't keep.`],
      ["the-amazing-spider-man-2", `Gwen falls in the clock tower, and his web catches her too late.`],
      ["spider-man-no-way-home", `Teams up with two other Peters, and catches MJ when she falls.`],
    ],
    bonds: [
      ["peter-parker-spider-man-tom-holland", `A younger Peter he helped through his worst day.`],
      ["peter-parker-spider-man-tobey-maguire", `The oldest of the three Peters, who became his friend.`],
      ["mj-michelle-jones-watson", `The girl he saved, as he couldn't save Gwen.`],
    ],
    powers: `Spider powers from a bite, and web-shooters he built himself.`,
    comics: `Spider-Man was created by Stan Lee and Steve Ditko in _Amazing Fantasy_ #15 (1962). Gwen's death comes from "The Night Gwen Stacy Died" (_The Amazing Spider-Man_ #121–122, 1973).`,
    questions: [
      `His world is gone, but he isn't shown dead. Could he turn up in _Secret Wars_?`,
    ],
  },

  "jean-grey-mcu": {
    moments: [
      ["spider-man-brand-new-day", `Learns her sister Sara died in Damage Control's custody, takes over Bruce Banner's mind and attacks Damage Control's headquarters with him as the Hulk. Frank Castle shoots at her, and Peter takes the bullet. At the end she leaves the city.`],
    ],
    bonds: [
      ["sara-grey", `Her sister, who died in Damage Control's custody.`],
      ["bruce-banner-hulk", `Whose mind she took over.`],
      ["peter-parker-spider-man-tom-holland", `Took a bullet for her.`],
      ["frank-castle-punisher", `Tried to kill her.`],
      ["other-fox-x-men-jean-grey-storm-rogue-etc", `Famke Janssen's Jean Grey, of the Fox films, is a separate person.`],
    ],
    powers: `A telepath strong enough to take over the Hulk's mind.`,
    comics: `Created by Stan Lee and Jack Kirby in _The X-Men_ #1 (1963), as Marvel Girl. Chris Claremont and John Byrne's _The Dark Phoenix Saga_ (1980) is her most famous story.`,
    questions: [
      `The MCU's first big X-Men character arrived in a Spider-Man film. What does that say about how mutants will come in?`,
    ],
  },

  "eddie-brock-venom": {
    moments: [
      ["venom", `Bonds with the symbiote and stops Carlton Drake.`],
      ["venom-let-there-be-carnage", `Beats Carnage, then is pulled into the MCU's world in the mid-credits scene.`],
      ["spider-man-no-way-home", `Learns about the Avengers at a bar in Mexico, then is sent home, leaving a piece of the symbiote behind.`],
      ["venom-the-last-dance", `Venom sacrifices himself to destroy the Codex, and Eddie lives on alone.`],
    ],
    bonds: [
      ["peter-parker-spider-man-tom-holland", `The Spider-Man whose face they saw on the MCU's TV.`],
      ["j-jonah-jameson", `His broadcast was the first thing they saw in the MCU.`],
    ],
    powers: `Bonded to Venom: great strength, a living suit that changes shape, and a taste for heads.`,
    comics: `The symbiote first appears as Spider-Man's black costume, which he picks up on Battleworld in the original _Secret Wars_ #8 (1984). Eddie Brock, created by David Michelinie and Todd McFarlane, becomes Venom in _The Amazing Spider-Man_ #300 (1988).`,
    questions: [
      `A piece of the symbiote stayed in the MCU's world. What could it become?`,
    ],
  },

  /* ---------- Newer heroes ---------- */

  "jennifer-walters-she-hulk": {
    moments: [
      ["she-hulk", `Gets her powers from Bruce's blood after a car crash, defends Emil Blonsky, meets Bruce's son Skaar, and in the finale breaks the fourth wall to rewrite her own ending.`],
    ],
    bonds: [
      ["bruce-banner-hulk", `Her cousin, whose blood changed her.`],
      ["emil-blonsky-abomination", `Her client.`],
      ["matt-murdock-daredevil", `A fellow lawyer, and a fling.`],
      ["skaar", `Bruce's son.`],
    ],
    powers: `A Hulk's strength, without losing herself when she changes. She also knows she's in a show.`,
    comics: `Created by Stan Lee and John Buscema in _The Savage She-Hulk_ #1 (1980). John Byrne's _Sensational She-Hulk_ (1989) had her talk to readers. After the original _Secret Wars_ (1984) she joins the Fantastic Four in place of the Thing, who stayed behind on Battleworld.`,
    questions: [
      `In the comics she replaced the Thing after _Secret Wars_. Could the MCU's _Secret Wars_ pull her into the Fantastic Four's orbit?`,
    ],
  },

  "marc-spector-moon-knight": {
    moments: [
      ["moon-knight", `Steven Grant learns he shares a body with Marc. Arthur Harrow shoots them dead and frees Ammit, and they come back from the afterlife to stop them both. During the credits a third identity, Jake Lockley, kills Harrow.`],
    ],
    bonds: [
      ["layla-el-faouly-scarlet-scarab", `His wife, who becomes the Scarlet Scarab.`],
      ["arthur-harrow", `His enemy, Khonshu's former avatar.`],
    ],
    powers: `As the avatar of the moon god Khonshu he gets armor, healing and strength. He lives with dissociative identity disorder.`,
    comics: `Created by Doug Moench and Don Perlin in _Werewolf by Night_ #32 (1975).`,
    questions: [
      `Marc, Steven and Jake share one body. Which of them is the hero?`,
    ],
  },

  "riri-williams-ironheart": {
    moments: [
      ["black-panther-wakanda-forever", `As an MIT student builds a vibranium detector, and Namor wants her dead for it.`],
      ["ironheart", `Goes home to Chicago, joins Parker Robbins's crew, and finds her technology up against magic, and in the finale against Mephisto.`],
      ["marvel-zombies", `Bitten, she stays behind so that [[kamala-khan-ms-marvel|Kamala]] can get away. In the last scene she breaks through to tell her that the happy ending she's living in is fake.`],
    ],
    bonds: [
      ["shuri-black-panther", `The friend who protected her.`],
      ["namor", `Wanted her dead.`],
      ["okoye", `Lost her to Talokan.`],
      ["parker-robbins-the-hood", `Her partner in crime, whose power comes from Mephisto.`],
    ],
    powers: `No superpowers. A genius engineer who built her own armor.`,
    comics: `Created by Brian Michael Bendis and Mike Deodato in _Invincible Iron Man_ #7 (2016).`,
    questions: [
      `Riri's armor runs on science, her enemies on magic. Who wins that fight in the long run?`,
    ],
  },
});
