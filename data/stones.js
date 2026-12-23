/* The Infinity Stones (stones.html): where each one was, film by film, and who had it.

   list   the six Stones: { id, name, color, does, inside, slot, first, end, comic }
   rows   the map's rows in story order: { t: title id, y: when it's set, sum?: one-line summary, note?: for films
          with no Stone in them }. "before" is everything that happened before the first film.
   path   what happened to each Stone, in story order. "all" holds events that hit all six at once.
            t     which row it belongs to          when  the date inside the story
            k     "moves" (changes hands), "used" (on screen, same owner) or "back" (borrowed from the past)
            now   where it is afterwards            who   character ids of whoever has it
            s     how sure anyone is of it from here on: "held", "hidden" or "gone"
            n     the order Thanos collects them in     took  one of the time heist's catches
   uses / changed / elsewhere / left / comics fill the sections under the map.

   Text uses the same markup as the rest of the guide: _Title_, [[character-id|text]], {{title-id|text}}. */
window.MCU_STONES = {
  list: [
    {
      id: "space", name: "Space", color: "#3d9bf5",
      does: `Opens a door from any place to any other, across a room or across a galaxy.`,
      inside: "The Tesseract, a glowing blue cube",
      slot: "Middle finger",
      first: "thor",
      end: `The original was destroyed in 2018. The Avengers borrowed the 1970 one and Steve took it back. The 2012 one ended up with the TVA.`,
      comic: { color: "#a86cf5", name: "purple" },
    },
    {
      id: "mind", name: "Mind", color: "#f0b400",
      does: `Reaches into minds. It can take one over, sharpen one, or wake up a new one.`,
      inside: "Loki's scepter, then Vision's forehead",
      slot: "Back of the hand",
      first: "the-avengers",
      end: `The original was destroyed in 2018. A piece of it lives on in Wanda.`,
      comic: { color: "#3d9bf5", name: "blue" },
    },
    {
      id: "reality", name: "Reality", color: "#ee4d55",
      does: `Changes what is real: a gun fires bubbles, and a burned-out ruin looks like the place it used to be.`,
      inside: "The Aether, a dark red liquid",
      slot: "Ring finger",
      first: "thor-the-dark-world",
      end: `The original was destroyed in 2018. The Avengers borrowed the 2013 one and Steve took it back.`,
      comic: { color: "#f0b400", name: "yellow" },
    },
    {
      id: "power", name: "Power", color: "#a86cf5",
      does: `Raw force. It can scour a planet clean, and it burns up nearly anyone who touches it.`,
      inside: "The Orb, a metal ball",
      slot: "Index finger",
      first: "guardians-of-the-galaxy",
      end: `The original was destroyed in 2018. The Avengers borrowed the 2014 one and Steve took it back.`,
      comic: { color: "#ee4d55", name: "red" },
    },
    {
      id: "time", name: "Time", color: "#17a864",
      does: `Winds time back or forward, traps it in a loop, and lets its user look at futures that haven't happened.`,
      inside: "The Eye of Agamotto, a necklace",
      slot: "Thumb",
      first: "doctor-strange",
      end: `The original was destroyed in 2018. The Avengers borrowed the 2012 one and Steve took it back.`,
      comic: { color: "#ec7a16", name: "orange" },
    },
    {
      id: "soul", name: "Soul", color: "#ec7a16",
      does: `Works on the soul, and has a world of its own inside. It's the one Stone that names a price.`,
      inside: "Nothing. It waits on the planet Vormir",
      slot: "Little finger",
      first: "avengers-infinity-war",
      end: `The original was destroyed in 2018. The Avengers paid for the 2014 one with Natasha's life, and Steve took it back.`,
      comic: { color: "#17a864", name: "green" },
    },
  ],

  rows: [
    { t: "before", y: "Before the films", sum: "Where the six were when the story starts" },
    { t: "captain-america-the-first-avenger", y: "1942–45" },
    { t: "captain-marvel", y: "1989 and 1995" },
    { t: "iron-man", y: "2010" },
    { t: "iron-man-2", y: "2011" },
    { t: "the-incredible-hulk", y: "2011" },
    { t: "thor", y: "2011" },
    { t: "the-avengers", y: "2012" },
    { t: "thor-the-dark-world", y: "2013" },
    { t: "iron-man-3", y: "2013" },
    { t: "captain-america-the-winter-soldier", y: "2014" },
    { t: "guardians-of-the-galaxy", y: "2014" },
    { t: "guardians-vol-2", y: "2014", note: "No Stone on screen, but one matters: Ego knows Quill is his son because he heard about a man who held an Infinity Stone and lived." },
    { t: "avengers-age-of-ultron", y: "2015" },
    { t: "ant-man", y: "2015" },
    { t: "captain-america-civil-war", y: "2016" },
    { t: "black-panther", y: "2016" },
    { t: "spider-man-homecoming", y: "2016" },
    { t: "doctor-strange", y: "2016–17" },
    { t: "thor-ragnarok", y: "2017" },
    { t: "ant-man-and-the-wasp", y: "2018", note: "No Stone on screen, but the mid-credits scene shows the Snap happening from Scott's side." },
    { t: "avengers-infinity-war", y: "2018", sum: "Thanos takes all six and uses them" },
    { t: "avengers-endgame", y: "2018 and 2023", sum: "All six are destroyed, then borrowed from the past, used and given back" },
    { t: "loki", y: "Outside time" },
    { t: "wandavision", y: "2023" },
    { t: "spider-man-far-from-home", y: "2024", note: "The last film of the Infinity Saga. No Stone on screen: there are none left." },
  ],

  path: {
    all: [
      {
        t: "before", when: "Before everything", now: "", who: [], s: "hidden",
        text: `The [[the-collector-taneleer-tivan|Collector]] tells it in {{guardians-of-the-galaxy|Guardians of the Galaxy}}: before the universe there were six singularities. When the universe began, cosmic beings forged what was left of them into six Stones and scattered them.`,
      },
      {
        t: "avengers-infinity-war", when: "The Snap, 2018", k: "moves", now: "Thanos, in the Infinity Gauntlet", who: ["thanos"], s: "held",
        text: `With all six in place, Thanos snaps his fingers, and half of everything alive turns to dust.`,
      },
      {
        t: "avengers-endgame", when: "About three weeks after the Snap", k: "moves", now: "Destroyed", who: [], s: "gone", first: true,
        text: `The Avengers track [[thanos|Thanos]] to the empty planet he has retired to. He has already used the Stones to destroy the Stones, so that nobody can undo what he did. Five years later the only way to get them is to borrow all six from the past.`,
      },
      {
        t: "avengers-endgame", when: "Back in 2023", k: "back", now: "Returned to the past", who: ["steve-rogers"], s: "gone",
        text: `The borrowed six go into a new gauntlet built by Tony, Bruce and Rocket. Bruce snaps everyone back. The Thanos of 2014 comes to take the gauntlet, and [[tony-stark-iron-man-main-mcu|Tony]] takes the Stones off it and ends him. After the funeral, [[steve-rogers|Steve]] carries all six back to the moments they came from. The film doesn't show how he managed it.`,
      },
    ],

    space: [
      {
        t: "before", when: "Long ago", now: "Hidden in Tønsberg, Norway", who: ["odin"], s: "hidden",
        text: `The cube once sat in [[odin|Odin]]'s treasure room. He hid it on Earth, in Tønsberg, Norway, with people who worshipped the gods of Asgard.`,
      },
      {
        t: "captain-america-the-first-avenger", when: "March 1942", k: "moves", now: "Red Skull", who: ["red-skull"], s: "held",
        text: `[[red-skull|Johann Schmidt]] takes it from a church in Tønsberg. [[arnim-zola|Arnim Zola]] draws on its energy to build Hydra's weapons.`,
      },
      {
        t: "captain-america-the-first-avenger", when: "1945", k: "moves", now: "The bottom of the ocean", who: [], s: "hidden",
        text: `Fighting [[steve-rogers|Steve Rogers]] aboard his bomber, Schmidt picks the cube up in his hand. It opens a hole in space and pulls him through. Then it burns down through the plane and falls into the sea.`,
      },
      {
        t: "captain-america-the-first-avenger", when: "After the war", k: "moves", now: "Howard Stark, then S.H.I.E.L.D.", who: ["howard-stark"], s: "held",
        text: `[[howard-stark|Howard Stark]] finds it on the ocean floor while he's looking for Steve. S.H.I.E.L.D. ends up with it.`,
      },
      {
        t: "captain-marvel", when: "1989", k: "moves", now: "Mar-Vell's laboratory, in orbit", who: ["mar-vell"], s: "held",
        text: `[[mar-vell|Mar-Vell]], a Kree scientist living on Earth as Dr. Wendy Lawson, uses it to power a light-speed engine that could carry the Skrulls to a new home. [[carol-danvers-captain-marvel|Carol Danvers]] blows up the engine to keep it from the Kree, and takes in its energy. That's where her powers come from.`,
      },
      {
        t: "captain-marvel", when: "1995", k: "moves", now: "Nick Fury, S.H.I.E.L.D.", who: ["goose", "nick-fury"], s: "held",
        text: `The cube is still in the hidden lab above Earth. [[goose|Goose]] the Flerken swallows it during the fight and, in the post-credits scene, coughs it up on [[nick-fury|Nick Fury]]'s desk.`,
      },
      {
        t: "thor", when: "2011", k: "used", now: "S.H.I.E.L.D.", who: ["nick-fury", "erik-selvig"], s: "held",
        text: `The first time any Stone turned up in a film was this post-credits scene: Fury opens a case and asks [[erik-selvig|Erik Selvig]] to study the cube. [[loki-original|Loki]], unseen, nudges him to say yes.`,
      },
      {
        t: "the-avengers", when: "2012", k: "moves", now: "Loki", who: ["loki-original"], s: "held",
        text: `The cube opens by itself and lets [[loki-original|Loki]] through. He steals it from S.H.I.E.L.D. and uses it to hold a portal open over New York for the Chitauri army.`,
      },
      {
        t: "the-avengers", when: "After the battle", k: "moves", now: "Asgard, in Odin's vault", who: ["thor-odinson"], s: "held",
        text: `[[thor-odinson|Thor]] uses it to take Loki home to Asgard, where it goes into the vault.`,
      },
      {
        t: "thor-ragnarok", when: "2017", k: "moves", now: "Loki", who: ["loki-original"], s: "held",
        text: `Sent down to the vault to set off Ragnarok, Loki passes the cube and stops. We don't see him take it. {{avengers-infinity-war|Infinity War}} shows that he did.`,
      },
      {
        t: "avengers-infinity-war", when: "2018, the 2nd Stone he gets", n: 2, k: "moves", now: "Thanos", who: ["thanos"], s: "held",
        text: `[[thanos|Thanos]] stops the Asgardians' ship on its way to Earth and tortures Thor in front of his brother until Loki hands the cube over. Thanos crushes it in his fist and sets the Stone in the Gauntlet. From here on he can step from world to world.`,
      },
      {
        t: "avengers-endgame", when: "The heist: New York, 2012", k: "back", now: "Lost with the Loki of 2012", who: ["loki-2012-variant-god-of-stories"], s: "gone",
        text: `[[tony-stark-iron-man-main-mcu|Tony]] and [[scott-lang-ant-man|Scott]] nearly get the cube out of Stark Tower. Then the Hulk of 2012 knocks Tony down, and that year's Loki picks the cube up and vanishes. His story carries on in {{loki|Loki}}.`,
      },
      {
        t: "avengers-endgame", when: "The heist: Camp Lehigh, 1970", k: "back", took: true, now: "Tony Stark", who: ["tony-stark-iron-man-main-mcu"], s: "gone",
        text: `Tony and Steve go further back, to the New Jersey army camp where S.H.I.E.L.D. kept the cube in 1970. Tony walks it out in a briefcase, after a talk with his own father.`,
      },
      {
        t: "loki", when: "After the escape", k: "back", now: "The Time Variance Authority", who: ["loki-2012-variant-god-of-stories"], s: "gone",
        text: `The TVA arrests the escaped Loki and takes the cube off him. Stones don't work there. He finds a drawer full of them, taken from other timelines, and is told some of the staff use them as paperweights.`,
      },
    ],

    mind: [
      {
        t: "before", when: "Unknown", now: "Thanos", who: ["thanos"], s: "held",
        text: `The films never say how [[thanos|Thanos]] came by it. It's the one Stone he already has when the story starts.`,
      },
      {
        t: "the-avengers", when: "2012", k: "moves", now: "Loki", who: ["loki-original"], s: "held",
        text: `Thanos lends it to [[loki-original|Loki]], set in a scepter, so that he can win the Tesseract: one Stone risked to gain another. Loki uses it to take over [[clint-barton-hawkeye|Clint Barton]] and Erik Selvig.`,
      },
      {
        t: "the-avengers", when: "After the battle", k: "moves", now: "S.H.I.E.L.D., with Hydra hidden inside it", who: [], s: "held",
        text: `[[natasha-romanoff-black-widow|Natasha Romanoff]] uses the scepter to shut the portal, and S.H.I.E.L.D. takes it away. Nobody knows yet that some of its agents are Hydra.`,
      },
      {
        t: "captain-america-the-winter-soldier", when: "2014", k: "moves", now: "Baron Strucker, Hydra", who: ["wolfgang-von-strucker"], s: "held",
        text: `The mid-credits scene shows where it went. [[wolfgang-von-strucker|Baron Strucker]] is using it on volunteers in a Hydra lab, and two have lived: [[wanda-maximoff-scarlet-witch|Wanda]] and [[pietro-maximoff-quicksilver|Pietro Maximoff]].`,
      },
      {
        t: "avengers-age-of-ultron", when: "2015", k: "moves", now: "The Avengers", who: ["tony-stark-iron-man-main-mcu", "bruce-banner-hulk"], s: "held",
        text: `The Avengers raid Strucker's base in Sokovia and get the scepter back. [[tony-stark-iron-man-main-mcu|Tony]] and [[bruce-banner-hulk|Bruce]] find an intelligence inside the gem, and use it to finish Tony's peacekeeping program, Ultron.`,
      },
      {
        t: "avengers-age-of-ultron", when: "Days later", k: "moves", now: "Ultron", who: ["ultron"], s: "held",
        text: `[[ultron|Ultron]] wakes up, turns on his makers and escapes with the scepter. He takes the Stone out of it and puts it in the forehead of a new body he means to live in.`,
      },
      {
        t: "avengers-age-of-ultron", when: "Before the battle of Sokovia", k: "moves", now: "Vision's forehead", who: ["vision"], s: "held",
        text: `The Avengers steal the body before Ultron can finish moving in. Tony and Bruce load [[j-a-r-v-i-s|J.A.R.V.I.S.]] into it, Thor wakes it with lightning, and [[vision|Vision]] opens his eyes with the Stone in his head. Thor explains what it is: one of the six.`,
      },
      {
        t: "captain-america-civil-war", when: "2016", k: "used", now: "Vision's forehead", who: ["vision"], s: "held",
        text: `Vision tells Wanda he doesn't know what the Stone in his head really is. In the airport fight, a beam from it goes wide and brings down [[james-rhodey-rhodes-war-machine|James Rhodes]], who is left partly paralyzed.`,
      },
      {
        t: "avengers-infinity-war", when: "2018, the 6th and last", n: 6, k: "moves", now: "Thanos", who: ["thanos"], s: "held",
        text: `Thanos's lieutenants attack Vision in Edinburgh. In Wakanda, [[shuri-black-panther|Shuri]] runs out of time trying to remove the Stone without killing him, so [[wanda-maximoff-scarlet-witch|Wanda]] destroys it, and him with it. Thanos winds time back, takes the Stone out of Vision's head himself, and has them all.`,
      },
      {
        t: "avengers-endgame", when: "The heist: New York, 2012", k: "back", took: true, now: "Steve Rogers", who: ["steve-rogers"], s: "gone",
        text: `Hydra's agents inside S.H.I.E.L.D. are carrying the scepter out of Stark Tower. [[steve-rogers|Steve]] gets it from them by pretending to be one of them, then has to fight his own past self to keep it.`,
      },
      {
        t: "wandavision", when: "2023", k: "used", now: "A piece of it, inside Wanda", who: ["wanda-maximoff-scarlet-witch", "vision"], s: "gone",
        text: `The Stone is gone, but a piece of it lives in Wanda. The Vision she creates in Westview is made from it. The series also shows the day it changed her: the Stone didn't give her magic, it woke up what was already there and made it stronger.`,
      },
    ],

    reality: [
      {
        t: "before", when: "Thousands of years ago", now: "Hidden by Bor", who: [], s: "hidden",
        text: `[[malekith|Malekith]] and his Dark Elves tried to use it to put the Nine Realms back into darkness. Odin's father, Bor, took it from them and hid it where he believed nobody could reach it.`,
      },
      {
        t: "thor-the-dark-world", when: "2013", k: "moves", now: "Jane Foster", who: ["jane-foster-mighty-thor"], s: "held",
        text: `[[jane-foster-mighty-thor|Jane Foster]] slips through a gap between worlds into the place it was hidden, and it gets into her body. It protects her, and it's killing her.`,
      },
      {
        t: "thor-the-dark-world", when: "On Svartalfheim, then in Greenwich", k: "moves", now: "Malekith", who: ["malekith"], s: "held",
        text: `Malekith draws it out of her and takes it into himself. Thor and Jane's team stop him in Greenwich before it can spread through all Nine Realms.`,
      },
      {
        t: "thor-the-dark-world", when: "Mid-credits scene", k: "moves", now: "The Collector, on Knowhere", who: ["the-collector-taneleer-tivan"], s: "held",
        text: `[[sif|Sif]] and [[warriors-three-fandral-volstagg-hogun|Volstagg]] leave it with the Collector. Asgard already has the Tesseract, and they don't think two Stones should be kept together. Once they've gone, he says he wants the other five.`,
      },
      {
        t: "avengers-infinity-war", when: "2018, the 3rd Stone he gets", n: 3, k: "moves", now: "Thanos", who: ["thanos"], s: "held",
        text: `When [[peter-quill-star-lord|Quill]]'s team reaches Knowhere, Thanos already has it. The scene they walk in on, with the Collector still holding out, is something the Stone is making them see.`,
      },
      {
        t: "avengers-endgame", when: "The heist: Asgard, 2013", k: "back", took: true, now: "Rocket and Thor", who: ["rocket", "thor-odinson"], s: "gone",
        text: `[[rocket|Rocket]] draws it out of the Jane of 2013, while Thor gets one more talk with his mother on the day she dies.`,
      },
    ],

    power: [
      {
        t: "before", when: "Long ago", now: "A temple on Morag", who: [], s: "hidden",
        text: `Sealed inside the Orb, in a temple on the abandoned planet Morag.`,
      },
      {
        t: "guardians-of-the-galaxy", when: "2014", k: "moves", now: "Peter Quill", who: ["peter-quill-star-lord"], s: "held",
        text: `[[peter-quill-star-lord|Peter Quill]] steals the Orb to sell it, with no idea what's inside, just ahead of the men [[ronan-the-accuser|Ronan]] has sent for it on Thanos's behalf.`,
      },
      {
        t: "guardians-of-the-galaxy", when: "On Knowhere", k: "moves", now: "Ronan", who: ["ronan-the-accuser"], s: "held",
        text: `The Collector opens the Orb and explains what the Stones are. His servant Carina grabs the Stone, and the blast wrecks his collection. Ronan's fighters capture it, and Ronan sets it in his hammer and keeps it, telling Thanos he'll come for him next.`,
      },
      {
        t: "guardians-of-the-galaxy", when: "The battle of Xandar", k: "moves", now: "The Nova Corps, on Xandar", who: [], s: "held",
        text: `The hammer breaks and Quill catches the Stone. With [[gamora-original|Gamora]], [[drax|Drax]] and Rocket sharing the load, he holds on long enough to destroy Ronan. The Guardians leave it with the Nova Corps and give [[yondu-udonta|Yondu]] a container that doesn't have it inside.`,
      },
      {
        t: "avengers-infinity-war", when: "2018, the 1st Stone he goes after", n: 1, k: "moves", now: "Thanos", who: ["thanos"], s: "held",
        text: `He has it before the film begins. Thor tells the Guardians that Thanos decimated Xandar to get it.`,
      },
      {
        t: "avengers-endgame", when: "The heist: Morag, 2014", k: "back", took: true, now: "James Rhodes and Nebula", who: ["james-rhodey-rhodes-war-machine", "nebula"], s: "gone",
        text: `[[james-rhodey-rhodes-war-machine|Rhodes]] and [[nebula|Nebula]] knock Quill out and take the Orb before he can. But Nebula's mind links up with her younger self's, and that's how the Thanos of 2014 learns the whole plan.`,
      },
    ],

    time: [
      {
        t: "before", when: "Long ago", now: "The sorcerers of Kamar-Taj", who: ["the-ancient-one"], s: "held",
        text: `Agamotto, the first Sorcerer Supreme, built the Eye to hold it. The order he founded still has it when [[the-ancient-one|the Ancient One]] is Sorcerer Supreme.`,
      },
      {
        t: "doctor-strange", when: "2016–17", k: "moves", now: "Stephen Strange, for Kamar-Taj", who: ["stephen-strange-doctor-strange"], s: "held",
        text: `[[stephen-strange-doctor-strange|Stephen Strange]] teaches himself to use it. He rewinds the wreck of Hong Kong, then traps [[dormammu|Dormammu]] in a loop of time until he agrees to leave Earth alone. Only afterward, putting it back, does he learn it holds an Infinity Stone.`,
      },
      {
        t: "thor-ragnarok", when: "2017", k: "used", now: "Stephen Strange", who: ["stephen-strange-doctor-strange"], s: "held",
        text: `Strange is wearing the Eye again when Thor and Loki come to New York looking for Odin.`,
      },
      {
        t: "avengers-infinity-war", when: "2018, the 5th Stone he gets", n: 5, k: "moves", now: "Thanos", who: ["thanos"], s: "held",
        text: `[[black-order-ebony-maw-proxima-midnight-corvus-glaive-cull-obsidian|Ebony Maw]] can't get past Strange's spell on it, so he takes Strange as well. On Titan, Strange uses it to look at 14,000,605 futures and finds one where they win. Then he trades it to Thanos for Tony's life.`,
      },
      {
        t: "avengers-endgame", when: "The heist: New York, 2012", k: "back", took: true, now: "Bruce Banner", who: ["bruce-banner-hulk"], s: "gone",
        text: `[[bruce-banner-hulk|Bruce]] asks the Ancient One for it while the battle of New York goes on around them. She refuses until he tells her that Strange gave it up by choice, and makes him promise to bring it back.`,
      },
    ],

    soul: [
      {
        t: "before", when: "Unknown", now: "Vormir", who: [], s: "hidden",
        text: `It waits on the planet Vormir. To take it, you have to give up someone you love.`,
      },
      {
        t: "captain-america-the-first-avenger", when: "1945, though we don't learn it until Infinity War", k: "used", now: "Vormir, watched over by the Red Skull", who: ["red-skull"], s: "hidden",
        text: `When the Tesseract carries [[red-skull|the Red Skull]] away, this is where it leaves him. He's stuck guiding others to a Stone he can't have himself.`,
      },
      {
        t: "avengers-infinity-war", when: "2018, the 4th Stone he gets", n: 4, k: "moves", now: "Thanos", who: ["thanos"], s: "held",
        text: `Thanos once sent [[gamora-original|Gamora]] to find it. She found a map, burned it, and told only [[nebula|Nebula]]. He tortures Nebula until Gamora takes him to Vormir. There he throws Gamora off the cliff, because she is the one he loves.`,
      },
      {
        t: "avengers-endgame", when: "The heist: Vormir, 2014", k: "back", took: true, now: "Clint Barton", who: ["clint-barton-hawkeye", "natasha-romanoff-black-widow"], s: "gone",
        text: `[[clint-barton-hawkeye|Clint]] and [[natasha-romanoff-black-widow|Natasha]] each try to be the one who dies. She gets there first, and he wakes up with the Stone in his hand.`,
      },
    ],
  },

  /* Every time all six were used together in the main story. */
  uses: [
    {
      who: "thanos", title: "The Snap", where: "Wakanda, 2018", t: "avengers-infinity-war",
      did: `Half of all living things, chosen at random, turn to dust.`,
      cost: `The Gauntlet is scorched and stuck to his arm.`,
    },
    {
      who: "thanos", title: "Destroying the Stones", where: "The planet he retires to, 2018", t: "avengers-endgame",
      did: `He uses the Stones to destroy the Stones, so the Snap can't be undone.`,
      cost: `By his own account, it nearly kills him.`,
    },
    {
      who: "bruce-banner-hulk", title: "Bringing them back", where: "Avengers Compound, 2023", t: "avengers-endgame",
      did: `Everyone the Snap took comes back, five years later. He tries to bring Natasha back too, and can't.`,
      cost: `His right arm is ruined, even though he's the Avenger best able to take the radiation.`,
    },
    {
      who: "tony-stark-iron-man-main-mcu", title: "The last snap", where: "The wreck of the Compound, 2023", t: "avengers-endgame",
      did: `The Thanos of 2014 and his whole army turn to dust.`,
      cost: `It kills him.`,
    },
  ],
  gauntlets: [
    { t: "thor", title: "The one in Odin's vault", text: `A golden right-hand glove with six stones in it sits in the vault in 2011. It's a fake. [[hela|Hela]] knocks it off its stand in {{thor-ragnarok|Ragnarok}} and says so.` },
    { t: "avengers-infinity-war", title: "The Infinity Gauntlet", text: `A left-hand glove, made for Thanos by the dwarf king Eitri on Nidavellir. Thanos threatened to kill the dwarves unless he got it, then killed all of them but Eitri anyway, and took Eitri's hands. He first puts it on in the mid-credits scene of {{avengers-age-of-ultron|Age of Ultron}}.` },
    { t: "avengers-endgame", title: "The nano gauntlet", text: `A right-hand glove built from nanotechnology by Tony, Bruce and Rocket to hold the six borrowed Stones. At the end Tony doesn't wear it. He pulls the Stones onto his own armor.` },
  ],
  usesNote: `One more snap doesn't count. The Thanos of 2014 gets the new gauntlet on and snaps his fingers, but Tony has already taken the Stones off it.`,

  /* People a Stone changed for good. */
  changed: [
    { who: "carol-danvers-captain-marvel", stone: "space", text: `Took in the Tesseract's energy when Mar-Vell's engine blew up in 1989. It's the source of all her powers.` },
    { who: "red-skull", stone: "space", text: `Picked the cube up and was thrown across the galaxy to Vormir, where he became the Soul Stone's keeper.` },
    { who: "kahhori", stone: "space", text: `In her universe, the cube fell into a lake in North America after Ragnarok. The water gave her its power.` },
    { who: "wanda-maximoff-scarlet-witch", stone: "mind", text: `Born with magic. Hydra's experiments with the scepter woke it up and made it far stronger.` },
    { who: "pietro-maximoff-quicksilver", stone: "mind", text: `Came out of the same experiments with super speed.` },
    { who: "ultron", stone: "mind", text: `Grew out of the intelligence Tony and Bruce found inside the scepter.` },
    { who: "vision", stone: "mind", text: `The Stone in his forehead is part of what brought him to life. S.W.O.R.D. later gets his body running again without it.` },
    { who: "jane-foster-mighty-thor", stone: "reality", text: `Carried it in her body in 2013. It lashed out at anyone who threatened her, and it was killing her until Malekith took it back.` },
    { who: "bruce-banner-hulk", stone: "all", text: `The snap that brought everyone back ruined his right arm. He wore a sling until {{she-hulk|She-Hulk}}, when his cousin [[jennifer-walters-she-hulk|Jen]]'s blood gave him a way to heal it.` },
  ],

  /* Stones in other universes. */
  elsewhere: [
    { t: "loki", title: "The TVA's drawer", text: `Outside time, the Stones do nothing. The [[loki-2012-variant-god-of-stories|Loki]] of 2012 finds a whole drawer of them, and it's the moment he understands how much bigger than Thanos the TVA is.` },
    { t: "what-if", title: "Ultron with all six", text: `In season 1, an [[ultron|Ultron]] who got Vision's body kills Thanos in seconds, takes his Stones, ends all life in his own universe and breaks into others. The Watcher's team beats him, and the Stones are locked away with Killmonger and Arnim Zola fighting over them.` },
    { t: "what-if", title: "Captain Carter with all six", text: `In season 2, [[captain-carter-earth-838-peggy|Peggy Carter]] takes a set of Stones off Killmonger and uses them against Strange Supreme, with [[kahhori|Kahhori]] beside her.` },
    { t: "what-if", title: "The Ultron who was sorry", text: `In season 3, a different Ultron with all six has killed everyone in his universe and come to regret it. He gives his life helping Peggy and [[uatu-the-watcher|the Watcher]] get away.` },
    { t: "doctor-strange-in-the-multiverse-of-madness", title: "Earth-838", text: `Here [[earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x|the Illuminati]] killed Thanos on Titan before he could finish the set.` },
    { t: "marvel-zombies", title: "The zombie Thanos", text: `A zombie Thanos gets the sixth Stone and is about to snap when T'Challa pushes him into Wakanda's vibranium core. The Stones are destroyed, Bruce Banner soaks up their energy, and that universe's Wanda takes it from him.` },
  ],

  /* Are any left? */
  left: [
    `In the main universe, no. Thanos destroyed the six originals in 2018, and the six the Avengers borrowed went back to their own times in 2023. They play no part in the story of {{avengers-doomsday|Avengers: Doomsday}}.`,
    `What's left is in people. A piece of the Mind Stone lives in [[wanda-maximoff-scarlet-witch|Wanda]], and the Space Stone's energy is what runs [[carol-danvers-captain-marvel|Carol]]. Both of them are frozen in [[victor-von-doom-doctor-doom|Doom]]'s vault, where he has been taking his captives' powers. The film doesn't point this out, but it's worth remembering.`,
    `The 2015 _Secret Wars_ comic has one more idea. Doctor Strange keeps an Infinity Gauntlet hidden that only works in Doom's capital, and [[t-challa-black-panther|Black Panther]] wears it to fight Doom. Nobody has said the film will do the same.`,
  ],

  /* How the comics differ. */
  comics: [
    ["Gems, not Stones", `The first one was called the Soul Gem, in _Marvel Premiere_ #1 (1972), and for years they were all "Soul Gems". Thanos calls them the Infinity Gems in _The Thanos Quest_ (1990). The name Infinity Stones came to the comics after _Secret Wars_ (2015).`],
    ["The colors were swapped", `In the comics, each gem had a different color. They were changed to match the films in 2017's _Marvel Legacy_.`],
    ["The cube was something else", `The Tesseract comes from the Cosmic Cube, which has nothing to do with the gems in the comics. Neither does the Eye of Agamotto.`],
    ["Thanos did it for love", `In _The Infinity Gauntlet_ (1991) he wipes out half the universe to impress Death, who is a person he's in love with. The films gave him the overpopulation argument instead.`],
    ["They made it up as they went", `Marvel Studios hadn't planned to build the saga around the Stones until after James Gunn's first draft of _Guardians of the Galaxy_. He says he wrote the Collector's speech about where they come from in an hour and a half. The Power Stone was going to be red, until the Aether became the Reality Stone and took that color.`],
    ["The THANOS theory", `Fans noticed that the things holding the Stones seemed to spell his name: Tesseract, Aether, Necklace, Orb, Scepter. They expected the missing H, the Soul Stone, to have something to do with Heimdall. It didn't.`],
  ],
};
