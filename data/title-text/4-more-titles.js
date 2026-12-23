/* Movies & Shows, batch 4: titles added in December 2026. The animated MCU shows of 2025,
   Marvel's Netflix shows, Agent Carter, X-Men '97, Sony's Venom films and the rest of Fox's X-Men films.
   Plots were checked against Wikipedia's articles in December 2026.
   Markup: _Title_ = italics, [[character-id|text]] = character link, {{title-id|text}} = title link. */
window.MCU_TITLE_TEXT = Object.assign(window.MCU_TITLE_TEXT || {}, {

  /* ---------- Animated MCU shows ---------- */

  "your-friendly-neighborhood-spider-man": {
    summary: [
      `A separate universe's version of Spider-Man's beginnings. Fifteen-year-old Peter Parker is a freshman at Rockford T. Bales High School in Queens. He gets his powers through a time-travel paradox: Doctor Strange, fighting an alien symbiote, travels in time, and the spider that bites Peter turns out to have been injected with Peter's own blood.`,
      `Here it's Norman Osborn, not Tony Stark, who takes Peter under his wing, with an internship at Oscorp. Peter's best friend is his classmate Nico Minoru, who secretly practices witchcraft. His friend Lonnie Lincoln joins a gang to protect his brother and is exposed to a chemical that gives him nearly unbreakable skin and great strength: in the comics he's the villain Tombstone. Daredevil crosses Spider-Man's path, and at the end of the season Harry Osborn starts his own company to support young geniuses without exploiting them.`,
    ],
    matters: `It isn't part of the main MCU, so it has no bearing on Doomsday. Marvel first planned it for the main timeline, then gave it a universe of its own.`,
    trivia: [
      `Its look borrows from the early Spider-Man comics drawn by Steve Ditko.`,
      `Season 2 is set for January 13, 2027.`,
    ],
  },

  "eyes-of-wakanda": {
    summary: [
      `An anthology about the Hatut Zaraze, Wakanda's secret agents, who travel the world recovering vibranium that has been stolen from the hidden kingdom.`,
      `In 1260 BC Noni, a disgraced former warrior, lets herself be captured in a raid on Minoan Crete, frees the captives and fights her way into the deep-sea lair of Nkati, "the Lion", a former Wakandan general turned pirate. She beats him in a duel and joins the Hatut Zaraze. In 1200 BC the agent B'Kai, living as the warrior Memnon, is caught up in the Trojan War and ends up wounding Achilles in the heel and killing him. In 1400 AD an agent hunting vibranium in K'un-Lun runs into Jorani, the Iron Fist of her day. In 1896 the young Wakandan prince Tafari, on his first mission with his mentor Kuda, retrieves a vibranium axe during the Battle of Adwa, and the two meet a Black Panther who has come back from a future Wakanda ruined by an enemy called the Horde.`,
    ],
    matters: `It's set in the main MCU timeline, so it fills in Wakanda's history and confirms that the Iron Fist has existed for centuries. It doesn't touch Doomsday.`,
    trivia: [
      `Ryan Coogler, director of _Black Panther_, developed the show.`,
      `All four episodes came out on the same day.`,
    ],
  },

  "marvel-zombies": {
    summary: [
      `Set in the universe of _What If...?_'s "What If... Zombies?!" episode, five years after a zombie virus overran Earth. Kamala Khan, Kate Bishop and Riri Williams, with Tony Stark's AI F.R.I.D.A.Y., are surviving together in New York. A zombified Captain Marvel kills Kate early on, and Riri gives her life so Kamala can get away.`,
      `Kamala joins other survivors on a desperate journey while a zombie horde led by a zombified Wanda Maximoff, the Queen of the Dead, closes in. Bruce Banner absorbs the Infinity Stones' power and becomes the "Infinity Hulk", then Wanda takes it from him and asks Kamala to help her remake the world. The last scene seems to reunite Kamala with Kate and Riri, then flickers, and Riri tells her that what she sees isn't real.`,
    ],
    matters: `It's an alternate universe, so it has no bearing on Doomsday.`,
    trivia: [
      `Rated TV-MA, it's far bloodier than Marvel's other animated shows.`,
      `Marvel plans three two-part specials in this universe from 2027 to 2029, starting with _The Winter Soldier_.`,
    ],
  },

  /* ---------- Marvel's Netflix shows ---------- */

  "marvels-daredevil": {
    summary: [
      `Season 1: [[matt-murdock-daredevil|Matt Murdock]], blinded as a boy by a chemical spill that sharpened his other senses, opens a law firm in Hell's Kitchen with his best friend [[foggy-nelson|Foggy Nelson]] and their first client, [[karen-page|Karen Page]]. At night he fights crime in a black mask. His enemy is [[wilson-fisk-kingpin|Wilson Fisk]], who is quietly taking over the neighborhood while falling for [[vanessa-fisk|Vanessa]]. Fisk kills the reporter Ben Urich, and Matt, now in a red suit, brings him down.`,
      `Season 2 brings [[frank-castle-punisher|Frank Castle]], the Punisher, and Matt's old love Elektra, who dies fighting the ninja clan called the Hand. Karen learns Matt's secret. Season 3, after _The Defenders_, has Fisk cutting a deal with the FBI to get out of prison while FBI agent Ben Poindexter, a future [[benjamin-poindexter-bullseye|Bullseye]], commits crimes dressed as Daredevil. Matt, Foggy and Karen reunite, and Fisk goes back to prison to protect Vanessa.`,
    ],
    matters: `Daredevil: Born Again continues this story with the same actors. Matt, Foggy, Karen, Fisk, Vanessa, Bullseye and Frank all carry their Netflix history into it.`,
    trivia: [
      `The hallway fight in season 1's second episode and the prison fight in season 3's fourth are each filmed to look like one continuous shot.`,
      `Netflix cancelled the show in 2018. Charlie Cox came back as Matt in _Spider-Man: No Way Home_ (2021), and Vincent D'Onofrio as Fisk in _Hawkeye_ the same year.`,
    ],
  },

  "marvels-jessica-jones": {
    summary: [
      `Season 1: [[jessica-jones|Jessica Jones]], a hard-drinking private investigator with super strength, is still haunted by Kilgrave, a man who can make anyone obey him and who once controlled her. When he comes back for her, she fights him with help from her adoptive sister Trish Walker and from [[luke-cage|Luke Cage]], a bar owner with unbreakable skin. She ends it by snapping Kilgrave's neck.`,
      `Season 2 digs into the experiments that gave Jessica her powers and brings back her mother, alive and dangerous, until Trish kills her. In season 3 Trish becomes a vigilante herself and a killer, and Jessica has to turn her in.`,
    ],
    matters: `Krysten Ritter brought Jessica into the MCU proper in Daredevil: Born Again season 2, where she reunites with Luke Cage in the finale.`,
    trivia: [
      `David Tennant played Kilgrave.`,
      `Luke Cage was introduced here before getting his own show.`,
    ],
  },

  "marvels-luke-cage": {
    summary: [
      `Season 1: [[luke-cage|Luke Cage]] was given unbreakable skin in a prison experiment and is hiding out in Harlem, sweeping floors at a barbershop. When a gunman working for the club owner Cornell "Cottonmouth" Stokes kills the shop's owner, Pop, Luke steps up. Cottonmouth's cousin, the politician Mariah Dillard, kills him and takes over, and Luke's half-brother Diamondback arrives with bullets that can pierce his skin. Detective Misty Knight and the nurse Claire Temple stand with Luke, who is taken back to prison at the end of the season for his old escape.`,
      `Season 2: Luke is famous now, and a Jamaican crime boss, Bushmaster, comes for Mariah. Mariah is poisoned by her own daughter, and Luke ends the season running her nightclub, trying to protect Harlem from the inside.`,
    ],
    matters: `Luke turns up in the finale of Daredevil: Born Again season 2, working for the CIA overseas and reuniting with Jessica Jones.`,
    trivia: [
      `Season 1's episodes are named after Gang Starr songs, season 2's after Pete Rock & CL Smooth songs.`,
    ],
  },

  "marvels-iron-fist": {
    summary: [
      `Season 1: Danny Rand, believed to have died in a plane crash as a boy, walks back into New York fifteen years later. He was raised in K'un-Lun, a city in another dimension, and earned the power of the Iron Fist by defeating its dragon. He tries to reclaim his family's company from the Meachum family and finds it tangled up with the Hand. The martial artist Colleen Wing becomes his partner.`,
      `Season 2: Danny's K'un-Lun brother Davos steals the Iron Fist's power. Colleen takes it back and keeps it, and the season ends with Danny abroad, learning more about the Iron Fists before him.`,
    ],
    matters: `Danny hasn't returned since 2018, but _Eyes of Wakanda_ (2025) shows an earlier Iron Fist, Jorani, in K'un-Lun in the 1400s, so the Iron Fist is part of MCU history.`,
    trivia: [
      `Finn Jones played Danny.`,
    ],
  },

  "marvels-the-defenders": {
    summary: [
      `The Hand, a secret order of immortal ninja, is after something buried deep under New York, and its leader, Alexandra, has brought Elektra back from the dead as the weapon Black Sky. [[matt-murdock-daredevil|Daredevil]], [[jessica-jones|Jessica Jones]], [[luke-cage|Luke Cage]] and Iron Fist are each drawn into the case and end up fighting side by side.`,
      `Elektra turns on Alexandra and kills her. The four trap the Hand's leaders inside their skyscraper and blow it up. Matt stays behind to reach Elektra, and the building comes down on them both. His friends believe he's dead, but the last scene finds him alive, in the care of nuns.`,
    ],
    matters: `Matt's survival leads into Daredevil season 3, and the team-up is the history behind Matt and Jessica's reunion in Born Again season 2.`,
    trivia: [
      `Sigourney Weaver played Alexandra.`,
      `At eight episodes it's shorter than the solo shows, most of whose seasons had thirteen.`,
    ],
  },

  "marvels-the-punisher": {
    summary: [
      `Season 1: [[frank-castle-punisher|Frank Castle]], believed dead, is working construction under another name when a hacker, Micro, tells him his family's murder went deeper than he knew. It leads to Operation Cerberus, a secret program from Frank's war days, run by a CIA officer and backed by Frank's old friend Billy Russo. Frank kills the officer and leaves Billy's face scarred.`,
      `Season 2: Billy escapes, scarred and losing his memory, while a religious killer hunts a teenage girl Frank has taken under his protection. Frank kills Billy and ends the season openly as the Punisher.`,
    ],
    matters: `Jon Bernthal's Frank carried this history into Daredevil: Born Again season 1, _The Punisher: One Last Kill_ and _Spider-Man: Brand New Day_.`,
    trivia: [
      `Bernthal first played Frank in Daredevil season 2 (2016).`,
    ],
  },

  /* ---------- Other TV ---------- */

  "marvels-agent-carter": {
    summary: [
      `Season 1, New York, 1946: [[peggy-carter|Peggy Carter]] works at the Strategic Scientific Reserve, where her male colleagues treat her as a secretary. When [[howard-stark|Howard Stark]] is accused of selling weapons to America's enemies, she secretly works to clear him, helped by his butler, Edwin Jarvis. The trail leads to a Soviet group called Leviathan, a mind-controlling doctor and a deadly agent trained in the Red Room. In the last scene Peggy pours the last sample of Steve Rogers' blood into the river.`,
      `Season 2 moves to Los Angeles in 1947, where Peggy faces Whitney Frost, an actress empowered by a strange dark matter, and grows closer to her colleague Daniel Sousa.`,
    ],
    matters: `It fills in Peggy's life after the war and before she helped found S.H.I.E.L.D. In Doomsday, Peggy is living on Earth-828 with Steve and their son.`,
    trivia: [
      `Howard's butler Edwin Jarvis is the namesake of Tony Stark's AI, JARVIS.`,
      `Its creators, Christopher Markus and Stephen McFeely, went on to write _Infinity War_ and _Endgame_.`,
    ],
  },

  "x-men-97": {
    summary: [
      `A revival of {{x-men-the-animated-series|X-Men: The Animated Series}} (1992–1997), picking up a year after it ended. Professor Xavier, nearly killed in an assassination attempt, has been taken into space to be healed by the alien Shi'ar, and his will hands the X-Men to Magneto. The team faces Bastion and a new Sentinel program built to wipe out mutants. An attack on the mutant island nation of Genosha kills Gambit and many others. By the end of season 1 Xavier is back and the X-Men are scattered across time.`,
      `Season 2 (July–August 2026) finds them split between ancient Egypt and the year 3960. In Egypt, Magneto tries to steer the young En Sabah Nur away from becoming Apocalypse. He fails, and Apocalypse kills him. In the future, Cyclops and Jean see their son Nathan set on the path to becoming Cable. Back in the 1990s, Cable leads a new team, X-Force, and the government fields its own mutants as X-Factor.`,
      `Apocalypse brings Gambit back from the dead as one of his Horsemen and then takes over his body. Rogue borrows a Celestial's power to free him, and Nightcrawler gives his own life so she and Gambit can be together. The season ends with the anti-mutant politician Graydon Creed elected president, and Mystique secretly taking the place of his mutant team's boss.`,
    ],
    matters: `It isn't part of the MCU, so it has no bearing on Doomsday. It's here because so many fans now know the X-Men through it.`,
    trivia: [
      `Several voice actors from the 1990s series returned.`,
    ],
  },

  /* ---------- Sony's Spider-Man Universe ---------- */

  "venom": {
    summary: [
      `A Life Foundation probe brings alien symbiotes back to Earth. Reporter [[eddie-brock-venom|Eddie Brock]] loses his job after confronting the company's founder, Carlton Drake, about his human experiments. When Eddie breaks into the lab to help a test subject, a symbiote jumps into him and becomes Venom, a voice in his head with a taste for human heads. Drake bonds with a stronger symbiote, Riot. Eddie and Venom stop his rocket launch, and stay together to eat only bad guys. In the mid-credits scene Eddie interviews the jailed serial killer Cletus Kasady.`,
    ],
    matters: `It's Sony's own universe, not the MCU, but this Eddie and Venom later visit the MCU briefly.`,
    trivia: [
      `Tom Hardy plays Eddie and voices Venom. Topher Grace played a different Eddie in _Spider-Man 3_ (2007).`,
    ],
  },

  "venom-let-there-be-carnage": {
    summary: [
      `[[eddie-brock-venom|Eddie]] interviews the serial killer Cletus Kasady before his execution. Kasady bites Eddie, swallows a piece of the symbiote and becomes Carnage. He breaks out, frees his lover Frances Barrison, who has a sonic scream, and goes after Eddie and Venom, who have fallen out. They make up, and in a cathedral the overpowered Venom provokes Frances into using her scream to tear Carnage away from Kasady, then devours them both. The collapsing cathedral crushes Frances.`,
      `In the mid-credits scene a flash of light pulls Eddie and Venom into another room, where the TV shows [[j-jonah-jameson|J. Jonah Jameson]] revealing that Spider-Man is [[peter-parker-spider-man-tom-holland|Peter Parker]]: they have landed in the MCU.`,
    ],
    matters: `That mid-credits scene is the spell from _Spider-Man: No Way Home_ reaching Eddie's universe.`,
    trivia: [
      `Andy Serkis, who played Klaue in the MCU, directed it.`,
    ],
  },

  "morbius": {
    summary: [
      `Dr. Michael Morbius has a rare blood disease, as does his childhood friend Milo. He cures himself with vampire-bat DNA, but it turns him into a living vampire who needs blood. Milo steals the cure, revels in the power and starts killing. Michael makes an antidote and kills Milo with it, then flies off with a colony of bats.`,
      `In two mid-credits scenes [[adrian-toomes-vulture|Adrian Toomes]], the MCU's Vulture, finds himself in Morbius's universe after the spell in _No Way Home_. Suspecting Spider-Man is behind it, he builds a new suit and proposes a team-up to Morbius.`,
    ],
    matters: `Toomes's jump is one of the few times the MCU's characters cross into Sony's own universe. It was never followed up.`,
    trivia: [
      `Jared Leto plays Morbius.`,
    ],
  },

  "venom-the-last-dance": {
    summary: [
      `Picking up right after their brief trip to the MCU, [[eddie-brock-venom|Eddie]] and Venom are on the run. They are wanted for a murder, chased by a military unit that captures symbiotes, and hunted by creatures sent by Knull, the god who made the symbiotes. Venom explains that the two of them carry the key Knull needs to escape his prison, and it can only be destroyed if one of them dies.`,
      `The chase ends at the military's base near Area 51, where freed symbiotes fight Knull's creatures. Venom merges with Knull's creatures, leads them into tanks of acid and says goodbye to Eddie, destroying the key along with himself. In the mid-credits scene Knull declares that, with Venom fallen, the universe is no longer safe from him. After the credits a bartender Eddie befriended escapes the burned-out base, and a black cockroach crawls out beside a broken vial that held a sample of Venom.`,
    ],
    matters: `It ends this Eddie and Venom's story. Their universe isn't one of the last three left in Doomsday.`,
    trivia: [
      `Kelly Marcel, who co-wrote all three Venom films, directed this one.`,
    ],
  },

  /* ---------- More of Fox's X-Men films ---------- */

  "x-men-origins-wolverine": {
    summary: [
      `[[logan-wolverine|Logan]] and his brother Victor, both nearly unkillable, fight through America's wars before joining William Stryker's black-ops Team X, with [[wade-wilson-deadpool|Wade Wilson]] among its members. Logan quits. Years later, after his partner Kayla appears to be killed by Victor, he lets Stryker bond adamantium to his skeleton, becoming Weapon X, and learns he was set up. He also meets Gambit (Taylor Kitsch, not the Gambit of _Deadpool & Wolverine_) and frees mutant prisoners, a young Scott Summers among them.`,
      `Stryker's Weapon XI is Wade, turned into a mutant with many powers and his mouth sealed shut. Logan and Victor destroy him, and Stryker shoots Logan with an adamantium bullet that wipes his memory. In the mid-credits scene Wade's severed head wakes up.`,
    ],
    matters: `This version of Deadpool became a running joke: _Deadpool_, _Deadpool 2_ and _Deadpool & Wolverine_ all mock it.`,
    trivia: [
      `In _Deadpool 2_'s end-credits scene Wade travels back in time and shoots this version of himself.`,
    ],
  },

  "x-men-first-class": {
    summary: [
      `In 1962 young [[professor-charles-xavier|Charles Xavier]] (James McAvoy), a confident telepath, meets [[erik-lehnsherr-magneto|Erik Lehnsherr]] (Michael Fassbender), a Holocaust survivor hunting Sebastian Shaw, the Nazi scientist who killed his mother. With the CIA's help they recruit young mutants, among them [[hank-mccoy-beast|Hank McCoy]] and Charles's adopted sister [[raven-darkholme-mystique|Raven]], to stop Shaw from starting a nuclear war during the Cuban Missile Crisis.`,
      `Erik kills Shaw and turns the missiles on the ships that fired at the mutants. Charles stops him, and a bullet Erik deflects leaves Charles paralyzed. Erik leaves with Raven and takes Shaw's helmet, becoming Magneto.`,
    ],
    matters: `It's the start of the friendship and rivalry the original X-Men films only talk about. Its younger cast meets the older one in _Days of Future Past_.`,
    trivia: [
      `Hugh Jackman makes a one-line cameo as Logan.`,
    ],
  },

  "the-wolverine": {
    summary: [
      `[[logan-wolverine|Logan]], living rough and haunted by killing Jean Grey, is brought to Japan by the dying industrialist Yashida, whose life he saved at Nagasaki in 1945. Yashida offers to take away his healing power so he can live a normal life. Logan refuses, but his healing is sabotaged anyway, and he finds himself protecting Yashida's granddaughter Mariko from the yakuza.`,
      `The truth is that Yashida faked his death and wants Logan's power for himself, inside a giant adamantium Silver Samurai suit. Logan and Mariko kill him, though Logan's adamantium claws are cut off and only his bone claws remain. In the mid-credits scene, two years later, Magneto and a living Charles Xavier find Logan at an airport to warn him of a threat to mutants.`,
    ],
    matters: `The mid-credits scene leads straight into _Days of Future Past_.`,
    trivia: [
      `James Mangold went on to direct _Logan_.`,
    ],
  },

  "x-men-apocalypse": {
    summary: [
      `In 1983 the first mutant, En Sabah Nur, wakes in Egypt after thousands of years and gathers four followers: Storm, Psylocke, Angel and [[erik-lehnsherr-magneto|Magneto]], whose new family has just been killed. He plans to wipe out the world and rebuild it.`,
      `[[raven-darkholme-mystique|Raven]] and [[hank-mccoy-beast|Hank]] lead a new generation of X-Men, among them young [[scott-summers-cyclops|Scott Summers]], [[kurt-wagner-nightcrawler|Kurt Wagner]] and Jean Grey. Apocalypse captures [[professor-charles-xavier|Charles]] to take his body, and in the final battle Jean unleashes a fiery power, the Phoenix, and destroys him. After the credits, men from the Essex Corporation collect a sample of Weapon X's blood.`,
    ],
    matters: `Jean's power here leads into _Dark Phoenix_.`,
    trivia: [
      `Hugh Jackman cameos as Weapon X, the feral Logan of the Weapon X program.`,
    ],
  },

  "dark-phoenix": {
    summary: [
      `In 1992 the X-Men rescue astronauts in space, and a cosmic force enters Jean Grey. It frees her anger and her memories of a childhood Charles hid from her. She accidentally kills [[raven-darkholme-mystique|Raven]] and flees. Shape-shifting aliens led by Vuk want the force for themselves.`,
      `[[hank-mccoy-beast|Hank]] and [[erik-lehnsherr-magneto|Erik]] go after Jean for revenge, while [[professor-charles-xavier|Charles]] tries to reach her. In the end Jean destroys the aliens and herself with them. Charles retires and the school is renamed in Jean's honor, and in the last scene Charles and Erik play chess in Paris as a fiery bird flies overhead.`,
    ],
    matters: `It was the last film of Fox's younger X-Men cast before Disney bought Fox. Doomsday brings back the original cast instead.`,
    trivia: [
      `It retells the comics' Dark Phoenix Saga, which _X-Men: The Last Stand_ had already tried.`,
    ],
  },
});
