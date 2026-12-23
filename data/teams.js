/* The Teams page (teams.html): who was on each team, film by film.

   big[]   — teams with a story of their own.
     lineups[]:
       id     — used in links: teams.html#<team id>-<lineup id>
       t      — title id (data/titles.js) the lineup is from
       y      — when it happens in the story
       label  — a short name for that version of the team
       lead   — who leads
       on     — everyone on the team at that point (leaders included)
       sides  — [[name, [people]], …] when the team is split up
       with   — people who fight beside them without being on the team
       out    — [[person, kind, why], …] kind: died, dusted, left, captured, doom, unclear
       text   — what happened
       fresh  — true when it's a different world or timeline, so nobody counts as "new"
     A lineup with no "on" list is a gap: a stretch with no team.
     grid: true draws the who-was-on-it-when table.
   small[] — everyone else, one card each.

   A person is a character id, or ["Name", "character id or empty"] for somebody
   without a page of their own, or another universe's version of them. Add true as
   a third item when it's the same person at another age or under another name, or
   any text to keep two people with the same name apart.

   Checked in December 2026 against Wikipedia's articles on the Avengers and the
   MCU's teams, and the plot sections of the films.
   Markup: _Title_ = italics, [[character-id|text]], {{title-id|text}}. */
(function () {
  "use strict";

  const STEVE = "steve-rogers";
  const TONY = "tony-stark-iron-man-main-mcu";
  const THOR = "thor-odinson";
  const BRUCE = "bruce-banner-hulk";
  const NAT = "natasha-romanoff-black-widow";
  const CLINT = "clint-barton-hawkeye";
  const RHODEY = "james-rhodey-rhodes-war-machine";
  const SAM = "sam-wilson-captain-america";
  const WANDA = "wanda-maximoff-scarlet-witch";
  const VISION = "vision";
  const PETER = "peter-parker-spider-man-tom-holland";
  const CAROL = "carol-danvers-captain-marvel";
  const SCOTT = "scott-lang-ant-man";
  const JOAQUIN = "joaquin-torres-falcon";
  const SHANG = "shang-chi";
  const BUCKY = "bucky-barnes-winter-soldier";
  const TCHALLA = "t-challa-black-panther";

  const QUILL = "peter-quill-star-lord";
  const GAMORA = "gamora-original";
  const GAMORA14 = "gamora-2014-variant";

  const YELENA = "yelena-belova";
  const BOB = "bob-reynolds-sentry-the-void";
  const WALKER = "john-walker-u-s-agent";
  const ALEXEI = "alexei-shostakov-red-guardian";
  const AVA = "ava-starr-ghost";

  const XAVIER = "professor-charles-xavier";
  const ERIK = "erik-lehnsherr-magneto";
  const CYCLOPS = "scott-summers-cyclops";
  const BEAST = "hank-mccoy-beast";
  const KURT = "kurt-wagner-nightcrawler";
  const RAVEN = "raven-darkholme-mystique";
  const GAMBIT = "remy-lebeau-gambit";
  const LOGAN = "logan-wolverine";
  const WADE = "wade-wilson-deadpool";
  const FOXX = "other-fox-x-men-jean-grey-storm-rogue-etc";
  const JEAN = ["Jean Grey", FOXX];
  const STORM = ["Storm", FOXX];
  const ROGUE = ["Rogue", FOXX];

  const REED = "reed-richards-mister-fantastic";
  const SUE = "sue-storm-invisible-woman";
  const JOHNNY = "johnny-storm-human-torch";
  const BEN = "ben-grimm-the-thing";

  const ILL = "earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x";
  const ORDER = "black-order-ebony-maw-proxima-midnight-corvus-glaive-cull-obsidian";
  const COVEN = "agatha-s-coven-lilia-jennifer-alice";
  const VOID = "void-survivors-elektra-blade-x-23";

  window.MCU_TEAMS = {
    big: [
      /* ============================== Avengers ============================== */
      {
        id: "avengers",
        name: "The Avengers",
        short: "Avengers",
        faces: [STEVE, TONY, THOR],
        grid: true,
        what: "[[nick-fury|Nick Fury]]'s idea: a handful of extraordinary people who could take on what no army could. The team has had 17 members so far. It has been split in two, broken up and started again.",
        facts: [
          ["Started by", "[[nick-fury|Nick Fury]], who began planning it in 1995 and named it after [[carol-danvers-captain-marvel|Carol Danvers]]'s call sign, \"Avenger\""],
          ["Led by", "Steve Rogers; Tony Stark after the split (2016–2018); Natasha Romanoff (2018–2023); Steve again for the time heist; Sam Wilson since 2027"],
          ["Based at", "Avengers Tower in New York, then the Avengers Compound upstate, which Thanos destroys in 2023"],
          ["In the comics", "_The Avengers_ #1 (1963), by Stan Lee and Jack Kirby. The first lineup was Iron Man, Thor, the Hulk, Ant-Man and the Wasp. Captain America was found in the ice in issue #4."],
        ],
        lineups: [
          {
            id: "first-six",
            t: "the-avengers",
            y: "2012",
            label: "The first six",
            lead: [STEVE],
            on: [STEVE, TONY, THOR, BRUCE, NAT, CLINT],
            with: ["nick-fury", "phil-coulson", "maria-hill", "erik-selvig"],
            text: "Fury has to dust off a shelved plan when [[loki-original|Loki]] steals the Tesseract. The six he calls in can hardly be in a room together, and Clint spends half the film under Loki's control. Agent Coulson's death pulls them together. Steve gives the orders in the Battle of New York.",
          },
          {
            id: "tower",
            t: "avengers-age-of-ultron",
            y: "2015",
            label: "Hunting Hydra",
            lead: [STEVE],
            on: [STEVE, TONY, THOR, BRUCE, NAT, CLINT],
            with: ["maria-hill"],
            text: "The same six, now working out of Avengers Tower and raiding Hydra's last bases to get Loki's scepter back. They find it. Tony and Bruce then use it to build a peacekeeping program without telling the others, and it wakes up as [[ultron|Ultron]].",
          },
          {
            id: "new-team",
            t: "avengers-age-of-ultron",
            y: "2015",
            label: "The new team",
            lead: [STEVE],
            on: [STEVE, NAT, RHODEY, SAM, WANDA, VISION],
            with: ["pietro-maximoff-quicksilver"],
            out: [
              ["pietro-maximoff-quicksilver", "died", "shot saving Clint in Sokovia, the same day he switched sides"],
              [TONY, "left", "steps back from the team"],
              [CLINT, "left", "goes home to his family"],
              [BRUCE, "left", "flies off and disappears"],
              [THOR, "left", "goes to find out about the Infinity Stones"],
            ],
            text: "Wanda and Vision join in the middle of the battle for Sokovia, along with Wanda's twin, Pietro. When it's over, four of the original six leave. Steve and Natasha start again at a new base, the Avengers Compound, with four new members to train.",
          },
          {
            id: "civil-war",
            t: "captain-america-civil-war",
            y: "2016",
            label: "Civil War",
            lead: [STEVE],
            on: [STEVE, TONY, NAT, RHODEY, SAM, WANDA, VISION],
            sides: [
              ["With Steve at the airport", [STEVE, SAM, BUCKY, CLINT, WANDA, SCOTT]],
              ["With Tony at the airport", [TONY, RHODEY, NAT, VISION, TCHALLA, PETER]],
            ],
            text: "A mission in Lagos gets civilians killed, and the UN draws up the Sokovia Accords to put the team under government control. Tony, Rhodey, Vision and Natasha sign up to it. Steve and Sam refuse. Then [[bucky-barnes-winter-soldier|Bucky Barnes]] is framed for a bombing, Steve goes on the run to protect him, and the two sides fight at Leipzig/Halle Airport. Natasha changes her mind near the end and lets Steve and Bucky get away.",
          },
          {
            id: "after-the-split",
            t: "spider-man-homecoming",
            y: "2016–2018",
            label: "Three people left",
            lead: [TONY],
            on: [TONY, RHODEY, VISION],
            out: [
              [STEVE, "left", "on the run"],
              [SAM, "left", "on the run"],
              [NAT, "left", "on the run"],
              [WANDA, "left", "on the run"],
              [CLINT, "left", "under house arrest"],
            ],
            text: "On paper this is all that's left. Rhodey's legs were paralyzed at the airport by a stray shot from Vision. Steve breaks his friends out of the Raft, the prison for people with powers, and most of them go into hiding with him. Clint and Scott accept house arrest so they can see their children. At the end of _Homecoming_ Tony offers [[peter-parker-spider-man-tom-holland|Peter Parker]] a place on the team, and Peter turns it down.",
          },
          {
            id: "infinity-war",
            t: "avengers-infinity-war",
            y: "2018",
            label: "Infinity War",
            lead: [STEVE],
            on: [STEVE, TONY, THOR, BRUCE, NAT, RHODEY, SAM, WANDA, VISION, PETER],
            sides: [
              ["On Titan", [TONY, PETER, "stephen-strange-doctor-strange", QUILL, "drax", "mantis", "nebula"]],
              ["In Wakanda", [STEVE, NAT, SAM, RHODEY, BRUCE, WANDA, VISION, THOR, BUCKY, TCHALLA, "okoye", "shuri-black-panther", "m-baku", "rocket", "groot"]],
            ],
            out: [
              [VISION, "died", "Thanos tears the Mind Stone out of his head"],
              [SAM, "dusted", ""],
              [WANDA, "dusted", ""],
              [PETER, "dusted", ""],
            ],
            text: "Everyone who's still fighting comes back, but never to the same place. Tony makes Peter an Avenger aboard [[" + ORDER + "|Ebony Maw]]'s ship, and the two of them face Thanos on Titan with Doctor Strange and the Guardians. Steve's group defends Vision in Wakanda. Both lose.",
          },
          {
            id: "five-years",
            t: "avengers-endgame",
            y: "2018–2023",
            label: "The five years",
            lead: [NAT],
            on: [NAT, RHODEY, CAROL, "rocket", "nebula"],
            with: ["okoye"],
            out: [
              [STEVE, "left", "runs a support group"],
              [TONY, "left", "raises a daughter with Pepper"],
              [THOR, "left", "falls apart in New Asgard"],
              [BRUCE, "left", "learns to be Bruce and the Hulk at once"],
            ],
            text: "Three weeks after the snap, the survivors find Thanos and Thor cuts off his head, but the Stones are already destroyed. After that Natasha runs the team from the Compound. Carol, Rocket and Nebula join, and Okoye works with them from Wakanda. Clint isn't with them: he has lost his whole family and is killing criminals as Ronin.",
          },
          {
            id: "time-heist",
            t: "avengers-endgame",
            y: "2023",
            label: "The time heist",
            lead: [STEVE],
            on: [STEVE, TONY, THOR, BRUCE, NAT, CLINT, RHODEY, SCOTT, "rocket", "nebula"],
            sides: [
              ["New York, 2012", [STEVE, TONY, BRUCE, SCOTT]],
              ["Asgard, 2013", [THOR, "rocket"]],
              ["Morag, 2014", [RHODEY, "nebula"]],
              ["Vormir, 2014", [NAT, CLINT]],
            ],
            out: [[NAT, "died", "gives her life so Clint can have the Soul Stone"]],
            text: "Scott gets out of the Quantum Realm with the idea that makes it possible: go back and borrow the Stones from the past. Ten people go, in four teams. It's the only time all six founders are on the same mission after 2015, and Natasha doesn't come home from it.",
          },
          {
            id: "last-battle",
            t: "avengers-endgame",
            y: "2023",
            label: "The last battle",
            lead: [STEVE],
            on: [STEVE, TONY, THOR, BRUCE, CLINT, RHODEY, SAM, WANDA, PETER, CAROL, SCOTT, "rocket", "nebula"],
            with: ["stephen-strange-doctor-strange", "wong", TCHALLA, "okoye", "shuri-black-panther", "m-baku", BUCKY, "hope-van-dyne-wasp", "valkyrie", "korg", QUILL, "drax", "mantis", "groot", "pepper-potts-rescue"],
            out: [
              [TONY, "died", "uses the Stones to end the battle"],
              [STEVE, "left", "stays in the past with Peggy"],
              [THOR, "left", "leaves with the Guardians"],
            ],
            text: "Bruce's snap brings everyone back in time to face a Thanos from 2014. It's the biggest lineup the team ever has. Tony dies winning it, and after his funeral the Avengers break up.",
          },
          {
            id: "no-team",
            y: "2023–2027",
            label: "Nobody's Avengers",
            text: "For about four years there is no team. [[wong|Wong]], Bruce and Carol are the ones who look into [[shang-chi|Shang-Chi]]'s rings. Bruce trains his cousin [[jennifer-walters-she-hulk|Jennifer Walters]], and Clint trains [[kate-bishop-hawkeye|Kate Bishop]]. Fans hold the first AvengerCon at the camp where Steve did his basic training.",
          },
          {
            id: "sams-team",
            t: "captain-america-brave-new-world",
            y: "2027",
            label: "Sam starts again",
            lead: [SAM],
            on: [SAM, JOAQUIN],
            text: "President [[thaddeus-thunderbolt-ross-red-hulk|Ross]] asks Sam to put the Avengers back together. Sam hesitates: Ross was behind the Accords that broke up the last team. After Ross turns into the Red Hulk and goes to prison, Sam decides to do it on his own terms. His first pick is [[joaquin-torres-falcon|Joaquin Torres]], the new Falcon.",
          },
          {
            id: "doomsday",
            t: "avengers-doomsday",
            y: "2028",
            label: "Doomsday",
            lead: [SAM],
            on: [SAM, JOAQUIN, SHANG, SCOTT, THOR],
            with: [STEVE, YELENA, BUCKY, REED, SUE, JOHNNY, BEN, "namor", "shuri-black-panther", "m-baku"],
            out: [
              [SCOTT, "died", "destroys the Earth-828 cannon from inside"],
              [THOR, "died", "killed by Doom after seeing the face under the mask"],
              [SAM, "captured", "frozen in Doom's vault"],
              [JOAQUIN, "captured", "frozen in Doom's vault"],
              [SHANG, "unclear", "last seen as the worlds collide"],
            ],
            text: "Sam's Avengers are five people, and they're suing the New Avengers over the name. When Steve arrives with the Fantastic Four and Doom, the two teams put that aside and split up to guard Reed's cannons on three Earths. Steve fights beside them, but it's Sam's team now.",
          },
        ],
        others: [
          ["An earlier team, 1988", "what-if", "In season 2 of _What If…?_, Howard Stark and Peggy Carter put together [[hank-pym|Hank Pym]], [[bill-foster|Bill Foster]], [[t-chaka|T'Chaka]], [[mar-vell|Wendy Lawson]], the Winter Soldier and [[thor-odinson|Thor]] to stop a young Peter Quill. Most of them stay together afterward."],
          ["Captain Carter's Avengers", "what-if", "Another _What If…?_ universe has [[captain-carter-earth-838-peggy|Captain Carter]] in Steve's place in 2012, with the Wasp on the team and no Hulk."],
          ["The giant robots", "what-if", "In season 3 the original Avengers are dead, and Sam Wilson, Bucky, [[monica-rambeau-photon|Monica Rambeau]], [[marc-spector-moon-knight|Marc Spector]], [[alexei-shostakov-red-guardian|Alexei]], [[melina-vostokoff|Melina]], Shang-Chi and [[nakia|Nakia]] pilot mechs against an army of gamma monsters."],
          ["Earth-838", "doctor-strange-in-the-multiverse-of-madness", "On the Illuminati's world the first Avenger was Captain Carter."],
        ],
      },

      /* ============================== Guardians ============================== */
      {
        id: "guardians",
        name: "Guardians of the Galaxy",
        short: "Guardians",
        faces: [QUILL, "rocket", "groot"],
        grid: true,
        what: "A thief, an assassin, a prisoner out for revenge and two bounty hunters, who meet in a space prison and end up a family.",
        facts: [
          ["Started by", "Nobody meant to. Four of the five are thrown in the Kyln, a prison in space, where they meet Drax"],
          ["Led by", "Peter Quill until 2026, then Rocket"],
          ["Based at", "Quill's ship, then Knowhere, which they buy from [[the-collector-taneleer-tivan|the Collector]]"],
          ["In the comics", "The first Guardians (1969) were a team from the 31st century. Today's version started in 2008 under Dan Abnett and Andy Lanning, with Star-Lord, Rocket, Groot, Gamora, Drax, Adam Warlock and Phyla-Vell."],
        ],
        lineups: [
          {
            id: "vol-1",
            t: "guardians-of-the-galaxy",
            y: "2014",
            label: "The first five",
            lead: [QUILL],
            on: [QUILL, GAMORA, "rocket", "groot", "drax"],
            with: ["yondu-udonta", "kraglin"],
            out: [["groot", "died", "shields the others in the crash; a new Groot grows from his twig"]],
            text: "Everyone is after the same orb, and half of them are after each other. They break out of prison together, work out that the orb holds the Power Stone, and stop [[ronan-the-accuser|Ronan]] from using it on the planet Xandar.",
          },
          {
            id: "vol-2",
            t: "guardians-vol-2",
            y: "2014",
            label: "Mantis joins",
            lead: [QUILL],
            on: [QUILL, GAMORA, "rocket", "groot", "drax", "mantis"],
            with: ["nebula", "yondu-udonta", "kraglin"],
            out: [["yondu-udonta", "died", "gives Quill the only space suit"]],
            text: "A few months later Quill meets his father, [[ego|Ego]], who turns out to want to replace all life in the universe with himself. Mantis, who works for Ego, warns the team and leaves with them. [[nebula|Nebula]] fights beside them, then goes off alone to kill Thanos.",
          },
          {
            id: "infinity-war",
            t: "avengers-infinity-war",
            y: "2018",
            label: "Infinity War",
            lead: [QUILL],
            on: [QUILL, GAMORA, "rocket", "groot", "drax", "mantis"],
            with: [THOR, "nebula"],
            out: [
              [GAMORA, "died", "Thanos kills her for the Soul Stone"],
              [QUILL, "dusted", ""],
              ["groot", "dusted", ""],
              ["drax", "dusted", ""],
              ["mantis", "dusted", ""],
            ],
            text: "They pull Thor out of the wreck of his ship and split up. Rocket and Groot go with him to have a weapon made. The rest go after Thanos and end up on Titan, where Quill loses his temper at the worst moment. Rocket is the only one left at the end.",
          },
          {
            id: "endgame",
            t: "avengers-endgame",
            y: "2018–2023",
            label: "From two to seven",
            lead: [QUILL],
            on: ["rocket", "nebula", QUILL, "groot", "drax", "mantis", THOR],
            with: [GAMORA14],
            text: "For five years Rocket and Nebula are all there is, and they work with the Avengers. The others come back for the last battle. When it's over Thor leaves Earth with them and he and Quill argue about who's in charge. The [[gamora-2014-variant|Gamora]] who came from 2014 has never met any of them, and she slips away.",
          },
          {
            id: "love-and-thunder",
            t: "thor-love-and-thunder",
            y: "2025",
            label: "With Thor",
            lead: [QUILL],
            on: [QUILL, "rocket", "groot", "drax", "mantis", "nebula", "kraglin", THOR],
            with: ["korg"],
            out: [[THOR, "left", "answers a distress call from Sif"]],
            text: "Kraglin is on the crew by now, still learning to use Yondu's arrow. Thor leaves early in the film to find [[sif|Sif]], and Korg goes with him.",
          },
          {
            id: "holiday-special",
            t: "guardians-holiday-special",
            y: "2025",
            label: "Home on Knowhere",
            lead: [QUILL],
            on: [QUILL, "rocket", "groot", "drax", "mantis", "nebula", "kraglin", "cosmo-the-spacedog"],
            text: "They've bought Knowhere and are fixing it up, with help from [[cosmo-the-spacedog|Cosmo]], a dog who can move things with her mind. Drax and Mantis kidnap Kevin Bacon as a Christmas present for Quill, and Mantis tells Quill she's his half-sister.",
          },
          {
            id: "vol-3",
            t: "guardians-vol-3",
            y: "2026",
            label: "The last ride",
            lead: [QUILL],
            on: [QUILL, "rocket", "groot", "drax", "mantis", "nebula", "kraglin", "cosmo-the-spacedog"],
            with: [GAMORA14, "adam-warlock"],
            out: [
              [QUILL, "left", "goes home to Earth and his grandfather"],
              ["mantis", "left", "goes to find out who she is on her own"],
              ["nebula", "left", "settles on Knowhere to raise the rescued children"],
              ["drax", "left", "settles there too, as a father to them"],
            ],
            text: "[[adam-warlock|Adam Warlock]] nearly kills Rocket. To save him, the others go after the [[high-evolutionary|High Evolutionary]], the scientist who made him. They win and free everyone on the scientist's ship. Then the team breaks up on good terms, and Quill makes Rocket captain. Gamora goes back to the Ravagers.",
          },
          {
            id: "rockets-team",
            t: "guardians-vol-3",
            y: "2026",
            label: "Captain Rocket's team",
            lead: ["rocket"],
            on: ["rocket", "groot", "kraglin", "cosmo-the-spacedog", "adam-warlock", ["Phyla", ""]],
            text: "The mid-credits scene shows the new lineup on its first job. Groot is enormous, Phyla is one of the children they rescued, and Adam's pet, Blurp, has come along. This is the team as it stands: none of them is in _Doomsday_.",
          },
        ],
        others: [
          ["Yondu's old crew", "guardians-vol-2", "A credits scene in _Vol. 2_ reunites [[stakar-ogord|Stakar]] with Aleta, Charlie-27, Martinex, Krugarr and Mainframe. They're the MCU's version of the comics' first Guardians, and [[yondu-udonta|Yondu]] used to be one of them."],
          ["Guardians of the Multiverse", "what-if", "Not the same team at all. The [[uatu-the-watcher|Watcher]] picks seven people from seven universes to stop an Ultron who has all six Infinity Stones. They're in the list of smaller teams below."],
        ],
      },

      /* ============================== New Avengers ============================== */
      {
        id: "new-avengers",
        name: "The New Avengers",
        short: "New Avengers",
        faces: [YELENA, BUCKY, BOB],
        what: "Also known as the Thunderbolts. The CIA director's leftover operatives, sent to a vault to kill each other, who walk out together and get sold to the public as heroes.",
        facts: [
          ["Started by", "[[valentina-allegra-de-fontaine|Valentina Allegra de Fontaine]], who had just tried to have most of them killed"],
          ["Led by", "Yelena Belova, with Bucky Barnes"],
          ["Based at", "The Watchtower in New York, which used to be Avengers Tower"],
          ["In the comics", "The two names belong to two teams. The Thunderbolts (1997, Kurt Busiek and Mark Bagley) are mostly reformed villains. The New Avengers (2005, Brian Michael Bendis) began with Captain America, Iron Man, Spider-Man, Luke Cage and Spider-Woman, and Sentry joined later."],
        ],
        lineups: [
          {
            id: "thunderbolts",
            t: "thunderbolts",
            y: "2027",
            label: "The Thunderbolts",
            lead: [YELENA],
            on: [YELENA, WALKER, AVA, ALEXEI, BUCKY, BOB],
            out: [["antonia-dreykov-taskmaster", "died", "shot by Ava in the vault, before there was a team"]],
            text: "Val sends Yelena, John Walker, Ava Starr and Antonia Dreykov to the same vault, each with orders that will get the others killed. Three of them get out, along with Bob, a test subject nobody knew was alive. Alexei and Bucky find them. Walker names them after Yelena's childhood soccer team. They talk Bob back from the Void, and Val walks them out in front of the cameras as the New Avengers.",
          },
          {
            id: "watchtower",
            t: "thunderbolts",
            y: "2028",
            label: "Fourteen months later",
            lead: [YELENA],
            on: [YELENA, BUCKY, WALKER, ALEXEI, AVA, BOB],
            text: "The post-credits scene finds all six living in the Watchtower and arguing about Sam Wilson, who has his own Avengers and is suing them over the name. Then a ship with a big 4 on its side turns up in orbit.",
          },
          {
            id: "doomsday",
            t: "avengers-doomsday",
            y: "2028",
            label: "Doomsday",
            lead: [YELENA],
            on: [YELENA, BUCKY, WALKER, ALEXEI, AVA, BOB],
            with: [SAM, REED, SUE, JOHNNY, BEN, GAMBIT, XAVIER],
            out: [
              [YELENA, "unclear", "stabbed by one of Doom's witches"],
              [BOB, "unclear", "shut down by the witches as the worlds collide"],
              [BUCKY, "captured", "frozen in Doom's vault"],
              [WALKER, "captured", "frozen in Doom's vault"],
              [ALEXEI, "captured", "frozen in Doom's vault"],
              [AVA, "captured", "frozen in Doom's vault"],
            ],
            text: "They drop the feud and work with Sam's Avengers. Alexei goes to Earth-828 with Scott Lang and Johnny Storm. Yelena goes to the X-Men's world. Bucky joins Sam's attack on Doom's tower. Bob might be strong enough to keep the last two worlds apart, but one of Doom's witches gets to him through [[professor-charles-xavier|Professor X]]'s mind.",
          },
        ],
      },

      /* ============================== X-Men ============================== */
      {
        id: "x-men",
        name: "The X-Men",
        short: "X-Men",
        faces: [LOGAN, XAVIER, CYCLOPS],
        what: "[[professor-charles-xavier|Charles Xavier]]'s school for mutants, and the team that comes out of it. The Fox films tell their story from two ends. _Days of Future Past_ joins them up by rewriting history, so the later films and the earlier ones don't always match.",
        facts: [
          ["Started by", "Charles Xavier, with [[erik-lehnsherr-magneto|Erik Lehnsherr]]"],
          ["Led by", "Cyclops in the field, for most of the films; Mystique in _Dark Phoenix_; Storm after _The Last Stand_"],
          ["Based at", "Xavier's School for Gifted Youngsters, Westchester, New York"],
          ["In the comics", "_The X-Men_ #1 (1963), by Stan Lee and Jack Kirby. The first five were Cyclops, Jean Grey, Beast, Angel and Iceman."],
        ],
        lineups: [
          {
            id: "first-class",
            t: "x-men-first-class",
            y: "1962",
            label: "The first class",
            lead: [["Charles Xavier", XAVIER, true], ["Erik Lehnsherr", ERIK, true]],
            on: [["Charles Xavier", XAVIER, true], ["Erik Lehnsherr", ERIK, true], ["Raven / Mystique", RAVEN, true], ["Hank McCoy", BEAST, true], ["Havok", ""], ["Banshee", ""], ["Darwin", ""], ["Angel Salvadore", ""]],
            with: [["Moira MacTaggert", ""]],
            out: [
              [["Darwin", ""], "died", "killed by Sebastian Shaw"],
              [["Angel Salvadore", ""], "left", "joins Shaw"],
              [["Erik Lehnsherr", ERIK, true], "left", "becomes Magneto and leads Shaw's old group"],
              [["Raven / Mystique", RAVEN, true], "left", "goes with Erik"],
            ],
            text: "Charles and Erik find young mutants for the CIA. Together they stop Sebastian Shaw from turning the Cuban Missile Crisis into a third world war. On the beach afterward the two friends part ways, and Charles, who can no longer walk, opens a school.",
          },
          {
            id: "apocalypse",
            t: "x-men-apocalypse",
            y: "1983",
            label: "The new recruits",
            lead: [["Raven / Mystique", RAVEN, true]],
            on: [["Charles Xavier", XAVIER, true], ["Raven / Mystique", RAVEN, true], ["Hank McCoy", BEAST, true], ["Cyclops", CYCLOPS, true], ["Jean Grey", FOXX], ["Storm", FOXX], ["Nightcrawler", KURT, true], ["Quicksilver", ""]],
            with: [["Magneto", ERIK, true], ["Moira MacTaggert", ""]],
            out: [[["Havok", ""], "died", "killed when the mansion blows up"]],
            text: "Students who have barely met fly to Cairo to save Charles from Apocalypse. The film ends with Raven and Hank training them as the new X-Men: Cyclops, Jean, Storm, Nightcrawler and Quicksilver.",
          },
          {
            id: "dark-phoenix",
            t: "dark-phoenix",
            y: "1992",
            label: "National heroes",
            lead: [["Raven / Mystique", RAVEN, true]],
            on: [["Charles Xavier", XAVIER, true], ["Raven / Mystique", RAVEN, true], ["Hank McCoy", BEAST, true], ["Cyclops", CYCLOPS, true], ["Jean Grey", FOXX], ["Storm", FOXX], ["Nightcrawler", KURT, true], ["Quicksilver", ""]],
            out: [
              [["Raven / Mystique", RAVEN, true], "died", "killed by Jean, who had lost control"],
              [["Jean Grey", FOXX], "left", "turns into pure energy"],
              [["Charles Xavier", XAVIER, true], "left", "retires, and Hank takes over the school"],
            ],
            text: "The president calls on them to save the crew of a space shuttle. The force Jean absorbs up there is more than she can hold. The school is renamed after her at the end.",
          },
          {
            id: "x-men",
            fresh: true,
            t: "x-men",
            y: "The 2000s",
            label: "The team Logan joins",
            lead: [CYCLOPS],
            on: [XAVIER, CYCLOPS, JEAN, STORM, LOGAN],
            with: [ROGUE],
            text: "Cyclops and Storm save Logan and Rogue from one of Magneto's men and bring them to the school. Logan doesn't plan on staying, but he goes with the team to the Statue of Liberty to get Rogue back.",
          },
          {
            id: "x2",
            t: "x2",
            y: "The 2000s",
            label: "The school under attack",
            lead: [CYCLOPS],
            on: [XAVIER, CYCLOPS, JEAN, STORM, LOGAN, KURT, ROGUE, ["Iceman", FOXX]],
            with: [["Magneto", ERIK, true], ["Mystique", RAVEN, true]],
            out: [
              [JEAN, "died", "holds back a flood so the jet can take off"],
              [["Pyro", ""], "left", "a student who goes over to Magneto"],
            ],
            text: "Colonel Stryker raids the school to use Xavier as a weapon against every mutant alive, and the X-Men have to work with Magneto to stop him. By the end Nightcrawler, Rogue and Iceman are on the team too.",
          },
          {
            id: "last-stand",
            t: "x-men-the-last-stand",
            y: "The 2000s",
            label: "The Last Stand",
            lead: [STORM],
            on: [STORM, LOGAN, BEAST, ["Iceman", FOXX], "colossus", ["Kitty Pryde", ""]],
            out: [
              [CYCLOPS, "died", "killed by Jean, who has come back as the Phoenix"],
              [XAVIER, "died", "killed by Jean; the credits scene says he found a way back"],
              [JEAN, "died", "asks Logan to kill her, and he does"],
              [ROGUE, "left", "takes the cure for mutation"],
            ],
            text: "A cure for mutation goes on sale, Magneto raises an army against it, and Jean returns as something nobody can control. Storm takes over the school. _Days of Future Past_ later undoes all of it.",
          },
          {
            id: "future",
            fresh: true,
            t: "x-men-days-of-future-past",
            y: "2023",
            label: "The last ones alive",
            lead: [XAVIER],
            on: [XAVIER, ERIK, LOGAN, STORM, ["Iceman", FOXX], ["Kitty Pryde", ""], "colossus", ["Bishop", ""], ["Blink", ""], ["Sunspot", ""], ["Warpath", ""]],
            text: "In this future the Sentinels have almost wiped mutants out, and Xavier and Magneto are on the same side at last. Kitty sends Logan's mind back to 1973 to stop it all from starting. It works. He wakes up in a 2023 where the school is open and Jean and Scott are alive, and none of this ever happened.",
          },
          {
            id: "doomsday",
            fresh: true,
            t: "avengers-doomsday",
            y: "2028",
            label: "Doomsday",
            lead: [CYCLOPS],
            on: [CYCLOPS, XAVIER, ERIK, BEAST, KURT, RAVEN, GAMBIT, LOGAN, WADE],
            with: [SHANG, SAM, THOR, YELENA, REED],
            out: [
              [CYCLOPS, "died", "stays behind to hold off the end of their world"],
              [BEAST, "died", "Doom breaks his neck"],
              [KURT, "died", "stabbed while saving the others"],
              [RAVEN, "unclear", "lost with their Earth; no body is found"],
              [XAVIER, "unclear", "attacked by a witch while helping Bob"],
              [ERIK, "unclear", "fights Doom alone and loses"],
              [GAMBIT, "unclear", "stabbed by one of Doom's witches"],
              [LOGAN, "captured", "frozen in Doom's vault"],
              [WADE, "captured", "frozen in Doom's vault"],
            ],
            text: "The X-Men of Earth-10005 start the film at war. Their world is about to hit [[peter-parker-spider-man-tobey-maguire|Tobey Maguire's Spider-Man]]'s, talks have failed, and Cyclops sends Deadpool and Wolverine to blow the other one up. The survivors agree to help the Avengers, after a scuffle, and fight Doom's Sentinels beside them. Then Doom destroys their Earth.",
          },
        ],
        others: [
          ["The X-Men in 2029", "logan", "By the time of _Logan_ there is no team. Only Logan and a very ill Charles Xavier are left, and both die."],
          ["Deadpool's X-Men", "deadpool", "[[colossus|Colossus]] and Negasonic Teenage Warhead spend two films trying to recruit [[wade-wilson-deadpool|Deadpool]]. He lasts one mission as a trainee."],
          ["The cartoon team", "x-men-the-animated-series", "Cyclops, Jean Grey, Storm, Wolverine, Rogue, Gambit, Beast, Jubilee, Morph and Professor X. For a lot of people these are the X-Men."],
          ["X-Men '97", "x-men-97", "The same team a year later, led by Magneto, with Bishop and Nightcrawler among the newer members. Season 1 ends with them scattered through time."],
          ["Monica's new neighbors", "the-marvels", "At the end of _The Marvels_, [[monica-rambeau-photon|Monica Rambeau]] wakes up in a universe with a Beast and a hero called Binary, who is a version of her mother."],
        ],
      },

      /* ============================== Fantastic Four ============================== */
      {
        id: "fantastic-four",
        name: "The Fantastic Four",
        short: "Fantastic Four",
        faces: [REED, SUE, BEN],
        what: "Four astronauts changed by cosmic rays, and a family first. It's the one team whose lineup never changes: every film version has the same four people.",
        facts: [
          ["Started by", "A space flight in 1960 that went wrong"],
          ["Led by", "Reed Richards"],
          ["Based at", "The Baxter Building, New York, on Earth-828"],
          ["In the comics", "_Fantastic Four_ #1 (1961), by Stan Lee and Jack Kirby: the comic that started the Marvel Universe as we know it"],
        ],
        lineups: [
          {
            id: "first-steps",
            t: "the-fantastic-four-first-steps",
            y: "1964",
            label: "Earth-828's heroes",
            lead: [REED],
            on: [REED, SUE, JOHNNY, BEN],
            with: [["H.E.R.B.I.E.", ""], "shalla-bal-silver-surfer", "harvey-elder-mole-man"],
            text: "The whole planet loves them, until they refuse to hand Reed and Sue's son, [[franklin-richards|Franklin]], to [[galactus|Galactus]]. The [[shalla-bal-silver-surfer|Silver Surfer]] changes sides to help them. Sue dies pushing Galactus through a portal, and Franklin brings her back.",
          },
          {
            id: "doomsday",
            t: "avengers-doomsday",
            y: "2028",
            label: "Doomsday",
            lead: [REED],
            on: [REED, SUE, JOHNNY, BEN],
            with: [SAM, YELENA, STEVE, SCOTT, ALEXEI, "namor"],
            out: [
              [REED, "doom", "Doom's herald on Battleworld"],
              [SUE, "doom", "in Doom's court, dressed in black"],
              [JOHNNY, "doom", "his flames burn sideways"],
              [BEN, "doom", "made of black stone and lava"],
            ],
            text: "Reed brings his old friend Victor von Doom in to help stop the incursions, which is what lets Doom take control of the cannons. All four end up serving Doom on Battleworld with no memory of who they were. Franklin is frozen in the vault.",
          },
        ],
        others: [
          ["The film nobody released", "fantastic-four-1994", "Made in 1992 for about a million dollars and never put out. Alex Hyde-White is Reed, Rebecca Staab is Sue, Jay Underwood is Johnny and Michael Bailey Smith is Ben."],
          ["The 2005 four", "fantastic-four-2005", "Ioan Gruffudd, Jessica Alba, Chris Evans and Michael Chiklis, in two films. Evans came back as this [[johnny-storm-human-torch-fox-version|Johnny]] in _Deadpool & Wolverine_, and Cassandra Nova killed him."],
          ["The 2015 four", "fantastic-four-2015", "Miles Teller, Kate Mara, Michael B. Jordan and Jamie Bell, younger and with no sequel."],
          ["Earth-838's Reed", "doctor-strange-in-the-multiverse-of-madness", "John Krasinski plays a Reed who sits on the Illuminati. He mentions having children, and Wanda kills him a minute later."],
        ],
      },

      /* ============================== Illuminati ============================== */
      {
        id: "illuminati",
        name: "The Illuminati",
        short: "Illuminati",
        faces: [ILL, "captain-carter-earth-838-peggy", "karl-mordo"],
        what: "The secret council that guards Earth-838, made up of that world's most powerful people. Wanda kills five of the six in a few minutes.",
        facts: [
          ["Started by", "Earth-838's own Doctor Strange"],
          ["What they do", "Watch for threats to the multiverse, and stop them before they start"],
          ["In the comics", "_New Avengers_ #7 (2005), by Brian Michael Bendis and Steve McNiven. Iron Man, Doctor Strange, Professor X, Mister Fantastic, Namor and Black Bolt have been meeting in secret for years."],
        ],
        lineups: [
          {
            id: "stranges-council",
            t: "doctor-strange-in-the-multiverse-of-madness",
            y: "Before 2024",
            label: "Strange's council",
            on: [["Doctor Strange (Earth-838)", "doctor-strange-variants-defender-sinister-earth-838-s-supreme"], "captain-carter-earth-838-peggy", ["Black Bolt", ILL], ["Captain Marvel (Maria Rambeau)", ILL], ["Professor X", ILL], ["Reed Richards", ILL]],
            out: [[["Doctor Strange (Earth-838)", "doctor-strange-variants-defender-sinister-earth-838-s-supreme"], "died", "put to death by Black Bolt, with the others' agreement"]],
            text: "Their Strange used the Darkhold to look for a way to beat Thanos and destroyed another universe doing it. The council beat Thanos another way, then executed their founder. The public was told he died a hero.",
          },
          {
            id: "six",
            t: "doctor-strange-in-the-multiverse-of-madness",
            y: "2024",
            label: "The six we meet",
            on: [["Mordo (Earth-838)", "karl-mordo"], "captain-carter-earth-838-peggy", ["Black Bolt", ILL], ["Captain Marvel (Maria Rambeau)", ILL], ["Professor X", ILL], ["Reed Richards", ILL]],
            out: [
              [["Black Bolt", ILL], "died", "Wanda takes away his mouth, and his own voice kills him"],
              [["Reed Richards", ILL], "died", "pulled apart"],
              ["captain-carter-earth-838-peggy", "died", "cut in half by her own shield"],
              [["Captain Marvel (Maria Rambeau)", ILL], "died", "crushed under a statue"],
              [["Professor X", ILL], "died", "killed inside Wanda's mind"],
            ],
            text: "They arrest our [[stephen-strange-doctor-strange|Doctor Strange]] and are deciding what to do with him when [[wanda-maximoff-scarlet-witch|Wanda]] walks in, in another Wanda's body. Mordo is the only member who lives, because he's busy fighting Strange.",
          },
        ],
      },

      /* ============================== Eternals ============================== */
      {
        id: "eternals",
        name: "The Eternals",
        short: "Eternals",
        faces: ["sersi", "ikaris", "thena"],
        what: "Ten immortals sent to Earth in 5000 BC to protect people from monsters called Deviants. That's what they were told, anyway.",
        facts: [
          ["Made by", "Arishem, a Celestial"],
          ["Led by", "Ajak, then Sersi"],
          ["Based at", "Their ship, the _Domo_"],
          ["In the comics", "_The Eternals_ #1 (1976), by Jack Kirby"],
        ],
        lineups: [
          {
            id: "ten",
            t: "eternals",
            y: "5000 BC to 2024",
            label: "The ten",
            lead: ["ajak"],
            on: ["ajak", "sersi", "ikaris", "kingo", "sprite", "phastos", "makkari", "druig", "gilgamesh", "thena"],
            text: "They kill the last Deviants in 1521, fall out over whether to interfere in human wars, and spend five hundred years apart. Their real job, it turns out, was to keep humanity growing until there were enough people to hatch a Celestial under the Earth's crust.",
          },
          {
            id: "after",
            t: "eternals",
            y: "2024",
            label: "After the Emergence",
            lead: ["sersi"],
            on: ["sersi", "kingo", "phastos", "makkari", "druig", "thena", "sprite"],
            sides: [
              ["Taken away by Arishem", ["sersi", "kingo", "phastos"]],
              ["Out in space on the _Domo_", ["makkari", "druig", "thena"]],
              ["Human now, on Earth", ["sprite"]],
            ],
            with: ["eros-starfox"],
            out: [
              ["ajak", "died", "Ikaris let the Deviants kill her"],
              ["gilgamesh", "died", "killed by the Deviant Kro"],
              ["ikaris", "died", "flies into the Sun"],
            ],
            text: "Sersi turns the unborn Celestial to stone, and Ikaris, who had tried to stop her, can't live with it. Arishem takes three of them away and says he'll judge humanity by their memories. The other three meet Thanos's brother, [[eros-starfox|Eros]], who says he knows where to find their friends. None of it has been picked up since.",
          },
        ],
      },

      /* ============================== Defenders ============================== */
      {
        id: "defenders",
        name: "The Defenders",
        short: "Defenders",
        faces: ["matt-murdock-daredevil", "jessica-jones", "luke-cage"],
        what: "Four New Yorkers who don't do teams. Each has a Netflix series of their own, and they come together once, to fight the Hand.",
        facts: [
          ["Started by", "Nobody. They're all working on the same case"],
          ["Led by", "Nobody, though [[stick|Stick]] tries"],
          ["In the comics", "_Marvel Feature_ #1 (1971), by Roy Thomas and Ross Andru. That team was Doctor Strange, the Hulk and Namor, who didn't do teams either."],
        ],
        lineups: [
          {
            id: "the-hand",
            t: "marvels-the-defenders",
            y: "2016",
            label: "Against the Hand",
            on: ["matt-murdock-daredevil", "jessica-jones", "luke-cage", "danny-rand-iron-fist"],
            with: ["stick", "claire-temple", "colleen-wing", "misty-knight", "karen-page", "foggy-nelson"],
            out: [
              ["stick", "died", "killed by Elektra"],
              ["matt-murdock-daredevil", "left", "buried with Elektra, and believed dead until the last scene"],
            ],
            text: "The Hand has been hollowing out the ground under New York for years. The four of them trap its leaders in their own tower and bring it down. [[elektra-natchios|Elektra]], back from the dead and fighting for the other side, is the reason Matt stays behind.",
          },
          {
            id: "born-again",
            t: "daredevil-born-again",
            y: "2027",
            label: "Back together, slowly",
            on: ["matt-murdock-daredevil", "jessica-jones"],
            with: ["frank-castle-punisher", "karen-page", "luke-cage"],
            text: "[[jessica-jones|Jessica]] joins Matt's fight against Mayor Fisk in season 2, and Luke turns up in the finale. The actors who played all four are in the cast for season 3, due in March 2027.",
          },
        ],
      },

      /* ============================== The Marvels and the young heroes ============================== */
      {
        id: "young-heroes",
        name: "The Marvels and the next generation",
        short: "The Marvels",
        faces: [CAROL, "kamala-khan-ms-marvel", "monica-rambeau-photon"],
        what: "Three women whose powers get tangled together, and what [[kamala-khan-ms-marvel|Kamala Khan]] decides to do afterward. The young team has no name on screen yet.",
        facts: [
          ["Started by", "An accident. Whenever two of them use their powers at once, they swap places"],
          ["Named by", "Kamala"],
          ["In the comics", "Two teams to compare it with. The Young Avengers (2005, Allan Heinberg and Jim Cheung) had Kate Bishop, Cassie Lang, and Wanda's sons. The Champions (2016, Mark Waid and Humberto Ramos) started when Kamala, Miles Morales and Nova quit the Avengers."],
        ],
        lineups: [
          {
            id: "the-marvels",
            t: "the-marvels",
            y: "2026",
            label: "The Marvels",
            lead: [CAROL],
            on: [CAROL, "monica-rambeau-photon", "kamala-khan-ms-marvel"],
            with: ["nick-fury", "goose"],
            out: [["monica-rambeau-photon", "left", "stuck in another universe after closing the hole between them"]],
            text: "They learn to use the swapping in a fight and stop [[dar-benn|Dar-Benn]] from draining Earth's sun. The team ends when their powers come untangled.",
          },
          {
            id: "kamalas-recruits",
            t: "the-marvels",
            y: "2026",
            label: "Kamala's idea",
            lead: ["kamala-khan-ms-marvel"],
            on: ["kamala-khan-ms-marvel", "kate-bishop-hawkeye"],
            text: "In the last scene Kamala is waiting in [[kate-bishop-hawkeye|Kate Bishop]]'s apartment, doing her best Nick Fury. She says she's putting a team together, and that Ant-Man has a daughter.",
          },
          {
            id: "doomsday",
            t: "avengers-doomsday",
            y: "2028",
            label: "Three in one apartment",
            lead: ["kamala-khan-ms-marvel"],
            on: ["kamala-khan-ms-marvel", "kate-bishop-hawkeye", "cassie-lang"],
            out: [
              ["kamala-khan-ms-marvel", "unclear", "not shown"],
              ["kate-bishop-hawkeye", "unclear", "not shown"],
              ["cassie-lang", "unclear", "last seen as the final collision hits"],
            ],
            text: "_Doomsday_ shows Kate, Kamala and Cassie together in Kate's apartment, so the idea got at least that far. They don't join the fight.",
          },
        ],
        others: [
          ["Who else could join", "", "[[america-chavez|America Chavez]], [[billy-maximoff-wiccan|Billy]] and [[tommy-maximoff-speed|Tommy Maximoff]] and [[riri-williams-ironheart|Riri Williams]] are all around the right age, and have never been on a team together. In the comics America, Billy and Tommy were all Young Avengers."],
        ],
      },
    ],

    /* ============================== everyone else ============================== */
    small: [
      { id: "howling-commandos", name: "The Howling Commandos", t: "captain-america-the-first-avenger", y: "1943–1945",
        who: [STEVE, BUCKY, ["Dum Dum Dugan", ""], ["Gabe Jones", ""], ["Jim Morita", ""], ["James Falsworth", ""], ["Jacques Dernier", ""]],
        text: "Prisoners Steve frees from a Hydra factory, who become his unit. They carry on after he goes into the ice, and turn up again in _Agent Carter_." },
      { id: "warriors-three", name: "Sif and the Warriors Three", t: "thor", y: "2011",
        who: ["sif", "warriors-three-fandral-volstagg-hogun", THOR],
        text: "Thor's oldest friends. Fandral, Volstagg and Hogun are killed by Hela within minutes of her reaching Asgard in {{thor-ragnarok|_Ragnarok_}}. Sif wasn't there." },
      { id: "shield-team", name: "Coulson's team", t: "agents-of-shield", y: "2013–2020",
        who: ["phil-coulson", "melinda-may", "daisy-johnson-quake", ["Leo Fitz", ""], ["Jemma Simmons", ""], ["Grant Ward", ""], ["Mack", ""], ["Yo-Yo Rodriguez", ""], ["Bobbi Morse", ""], ["Lance Hunter", ""], ["Deke Shaw", ""]],
        text: "It starts with five agents and a hacker on a plane. Ward turns out to be Hydra. The rest go on through the fall of S.H.I.E.L.D., a virtual world, a ruined future and a lot of time travel." },
      { id: "revengers", name: "The Revengers", t: "thor-ragnarok", y: "2017",
        who: [THOR, BRUCE, "valkyrie", "loki-original", "korg", ["Miek", ""]],
        text: "Thor's name for the people who help him get off Sakaar and take Asgard back from [[hela|Hela]]. He came up with it on the spot." },
      { id: "black-order", name: "The Children of Thanos", t: "avengers-infinity-war", y: "2018",
        who: [["Ebony Maw", ORDER], ["Proxima Midnight", ORDER], ["Corvus Glaive", ORDER], ["Cull Obsidian", ORDER], GAMORA, "nebula"],
        text: "The six children Thanos took and trained to be killers. Gamora and Nebula turned on him. The other four die in 2018, and their 2014 selves die again in {{avengers-endgame|_Endgame_}}. The comics call them the Black Order." },
      { id: "starforce", name: "Starforce", t: "captain-marvel", y: "1995",
        who: ["yon-rogg", ["Vers (Carol Danvers)", CAROL, true], ["Korath", ""], ["Minn-Erva", ""], ["Att-Lass", ""], ["Bron-Char", ""]],
        text: "The Kree special forces unit Carol serves in before she remembers who she is. She ends up fighting all of them." },
      { id: "ravagers", name: "The Ravagers", t: "guardians-vol-2", y: "2014",
        who: ["yondu-udonta", "kraglin", "stakar-ogord", GAMORA14],
        text: "Space pirates with a code: no trading in children. Yondu broke it for Ego and was thrown out for it. The Gamora from 2014 joins them after _Endgame_ and calls them family." },
      { id: "sorcerers", name: "The Masters of the Mystic Arts", t: "doctor-strange", y: "2016",
        who: ["the-ancient-one", "stephen-strange-doctor-strange", "wong", "karl-mordo", "kaecilius"],
        text: "They guard Earth from other dimensions, from three Sanctums and a school in Nepal. Kaecilius left to serve [[dormammu|Dormammu]]. Mordo left because he couldn't forgive the rest for bending the rules." },
      { id: "dora-milaje", name: "The Dora Milaje and the Midnight Angels", t: "black-panther-wakanda-forever", y: "2025",
        who: ["okoye", ["Ayo", ""], ["Aneka", ""]],
        text: "Wakanda's all-women royal guard. Queen Ramonda strips Okoye of her rank in _Wakanda Forever_, and Shuri gives her and Aneka flying armor instead: the Midnight Angels." },
      { id: "x-force", name: "X-Force", t: "deadpool-2", y: "2018",
        who: [WADE, ["Domino", ""], ["Bedlam", ""], ["Shatterstar", ""], ["Zeitgeist", ""], ["Vanisher", ""], ["Peter", ""]],
        text: "Deadpool holds auditions, and everyone but him and Domino dies in the parachute jump. He later goes back in time to save Peter, who has no powers and just answered the ad. [[cable|Cable]] and Colossus make up the numbers for the real fight." },
      { id: "void-resistance", name: "The Void's resistance", t: "deadpool-and-wolverine", y: "2024",
        who: [["Elektra", VOID], ["Blade", VOID], ["X-23", VOID], GAMBIT],
        text: "Heroes the TVA threw away, hiding from [[cassandra-nova|Cassandra Nova]] at the end of time. They keep her army busy so Deadpool and Wolverine can get to her. Afterward Wade asks the TVA to bring them home." },
      { id: "three-spider-men", name: "The three Spider-Men", t: "spider-man-no-way-home", y: "2024",
        who: [PETER, "peter-parker-spider-man-tobey-maguire", "peter-parker-spider-man-andrew-garfield"],
        text: "One night only. They number themselves Peter One, Two and Three, cure five villains between them, and have never been in the same universe since." },
      { id: "coven", name: "Agatha's coven", t: "agatha-all-along", y: "2026",
        who: ["agatha-harkness", "billy-maximoff-wiccan", ["Lilia Calderu", COVEN], ["Jennifer Kale", COVEN], ["Alice Wu-Gulliver", COVEN], "rio-vidal-death", ["Sharon Davis", ""]],
        text: "Put together in a hurry to walk the Witches' Road. Jennifer is the only one of the recruited witches who gets off it alive. Agatha dies as well, and stays on as a ghost." },
      { id: "dooms-witches", name: "Doom's coven", t: "avengers-doomsday", y: "2028",
        who: ["doom-s-witches", "victor-von-doom-doctor-doom"],
        text: "Three masked Latverian witches called Emerald, Amethyst and Heliodor, together the Haazareth. They're the ones who break the heroes' last stand on Earth-616." },
      { id: "guardians-of-the-multiverse", name: "The Guardians of the Multiverse", t: "what-if", y: "Outside time",
        who: ["uatu-the-watcher", ["Captain Carter", "captain-carter-earth-838-peggy"], ["T'Challa, Star-Lord", TCHALLA], ["Party Thor", THOR], ["Killmonger", "erik-killmonger"], ["Gamora", GAMORA], ["Black Widow", NAT], ["Strange Supreme", "doctor-strange-variants-defender-sinister-earth-838-s-supreme"]],
        text: "Seven people from seven universes, picked by the Watcher to stop an Ultron with all six Stones. [[kahhori|Kahhori]], Storm and Byrdie the Duck join what's left of them in season 3." },
      { id: "spider-society", name: "The Spider-Society", t: "across-the-spider-verse", y: "Earth-928",
        who: ["miguel-o-hara-spider-man-2099", "gwen-stacy-spider-woman", ["Peter B. Parker", ""], ["Jessica Drew", ""], ["Hobie Brown", ""], ["Pavitr Prabhakar", ""]],
        text: "Hundreds of Spider-People from across the multiverse, led by Miguel. They want [[miles-morales|Miles Morales]] to let his father die, because that's how the story is supposed to go. Gwen leaves to start a band of her own to help him." },
      { id: "runaways", name: "The Runaways", t: "runaways", y: "2017–2019",
        who: [["Alex Wilder", ""], ["Nico Minoru", ""], ["Karolina Dean", ""], ["Gert Yorkes", ""], ["Chase Stein", ""], ["Molly Hernandez", ""]],
        text: "Six Los Angeles teenagers who catch their parents killing a girl. They go on the run, and take the dinosaur in the basement with them." },
      { id: "brotherhood", name: "The Brotherhood of Mutants", t: "x-men", y: "The 2000s",
        who: [ERIK, RAVEN, ["Sabretooth", ""], ["Toad", ""], ["Pyro", ""]],
        text: "Magneto's answer to the X-Men, for mutants who think a war with humans is coming. Pyro leaves Xavier's school to join in {{x2|_X2_}}, and by {{x-men-the-last-stand|_The Last Stand_}} it's an army." },
      { id: "royal-family", name: "The Inhuman Royal Family", t: "inhumans", y: "2017",
        who: [["Black Bolt", ILL, "616"], ["Medusa", ""], ["Karnak", ""], ["Gorgon", ""], ["Crystal", ""], ["Maximus", ""], ["Lockjaw", ""]],
        text: "Rulers of a hidden city on the Moon, until the king's brother throws them out. Their show was canceled after eight episodes." },
    ],
  };
})();
