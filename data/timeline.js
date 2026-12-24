/* The whole story, in the order it happens to the characters (timeline.html).

   The years follow Wikipedia's timeline of the Marvel Cinematic Universe, the same one the
   Infinity Stones and Teams pages use. Everything that needs to know when a film or show is set
   reads it from here: this page, "In story order" on Movies & shows, and "Takes place" on title pages.

   eras:   the main story, first to last.
     tab:    the short name under the era's panel on the cover; face: whose picture is on it.
     stops:  a year (y) or, where nobody gives a year, a few words (label).
     items:  either a film or show, or a moment on its own.
       A film or show: { t: title id, part: which season, episode or short, out: the year that part came out, when,
                       events: [ … ] }
       A moment:       { id, h, text, from: [title ids it's shown in] }
       Both kinds of event can have "when" (a closer date) and "who": the people it's about whose names aren't links in
       the text. "Follow one person" shows a moment to whoever is linked in it or listed there, so don't leave anyone out.
       branch: time splits here; the words on the line that leaves the main one. to: where that line goes on, if it
       does (an id on this page). cut: the TVA erases it.
       joins, ends, merges: other Earths whose lines start beside the main one, stop, or run into it (Doomsday).
   worlds: films and shows on other Earths, each with a clock of its own. apart: they have nothing to do with each other.
   beside: shows made at the same time that the main story doesn't count.
   clashes: dates that don't add up.

   Text markup is the same as everywhere: [[character-id|words]], {{title-id|words}}, _italics_.
   tools/check-site.js checks the ids, the order, and that every title in the guide is in here once
   (or once per season). */
window.MCU_TIMELINE = {
  eras: [
    /* ==================== Before 1900 ==================== */
    {
      id: "before-1900", name: "Before 1900", years: "", tab: "Before 1900", face: "odin",
      line: "Gods, monsters and the first heroes. The films and shows tell nearly all of this in flashbacks.",
      stops: [
        { label: "The very start", items: [
          { id: "six-stones", h: "Six stones are made", from: ["guardians-of-the-galaxy"],
            text: "Before creation there are six singularities. When the universe bursts into being, what's left of them is forged into six stones: Space, Mind, Reality, Power, Time and Soul. That's how [[the-collector-taneleer-tivan|the Collector]] tells it." },
        ] },
        { label: "Millions of years ago", items: [
          { id: "ego-alone", h: "Ego builds himself a planet", from: ["guardians-vol-2"],
            text: "[[ego|Ego]], a Celestial, starts out as a mind alone in space. Over millions of years he builds a planet around himself, then a human-looking body, so that he can go and look for other life." },
          { id: "celestial-seed", h: "A Celestial is planted inside Earth", from: ["eternals"],
            text: "Arishem, another Celestial, plants seeds inside planets all over the universe. Once enough thinking people live on a planet, a new Celestial is born from the seed, and the planet is destroyed. The one inside Earth is called Tiamut." },
        ] },
        { label: "Long ago", note: "None of the films gives these a year.", items: [
          { id: "dark-elves", h: "The dark elves lose their war", from: ["thor-the-dark-world"],
            text: "[[malekith|Malekith]] wants to use a weapon called the Aether on the Nine Realms. Bor, the father of [[odin|Odin]], beats his dark elves and hides the Aether where nobody should find it. Malekith gets away and sleeps until somebody does. The Aether is the Reality Stone." },
          { id: "hela-locked-away", h: "Odin locks up his first child", from: ["thor-ragnarok"],
            text: "[[odin|Odin]] and his daughter [[hela|Hela]] conquer the Nine Realms together. When he wants to stop and she doesn't, he locks her away and leaves her out of Asgard's history. The Valkyries die fighting her, all but [[valkyrie|one]]." },
          { id: "first-black-panther", h: "Five tribes fight over a meteorite", from: ["black-panther"],
            text: "A meteorite made of vibranium lands in Africa, and five tribes go to war over it. A warrior eats a herb the metal has changed, becomes the first Black Panther and unites four of the tribes as Wakanda. The fifth, the Jabari, stays apart. Wakanda pretends to be poor and tells nobody what it has." },
          { id: "ta-lo", h: "A dragon saves Ta Lo", from: ["shang-chi"],
            text: "The Dweller-in-Darkness, a monster that eats souls, attacks Ta Lo, a village in a small world of its own. A dragon called the Great Protector helps the villagers seal it behind a gate, and they guard the gate from then on." },
        ] },
        { y: -5000, label: "5000 BC", items: [
          { id: "eternals-arrive", h: "Ten Eternals come to Earth", from: ["eternals"], who: ["kingo", "sprite", "phastos", "makkari", "druig", "gilgamesh", "thena"],
            text: "[[ajak|Ajak]], [[sersi|Sersi]], [[ikaris|Ikaris]] and seven others arrive in a ship called the _Domo_ to kill the Deviants, monsters that hunt people. They're ordered to stay out of people's own wars. Only Ajak knows what is growing inside the planet." },
        ] },
        { y: -1260, label: "1260 BC", items: [
          { t: "eyes-of-wakanda", part: "Episode 1", events: [
            { id: "the-lion", h: "Noni hunts the Lion",
              text: "Noni, who used to be one of the Dora Milaje, lets herself be kidnapped from Crete to get close to the Lion. He's a Wakandan agent who has run off with the country's technology and is building a kingdom out of kidnapped people. She beats him, and joins Wakanda's secret agents, the Hatut Zaraze." },
          ] },
        ] },
        { y: -1200, label: "1200 BC", items: [
          { t: "eyes-of-wakanda", part: "Episode 2", events: [
            { id: "trojan-horse", h: "There's a Wakandan in the Trojan Horse",
              text: "B'Kai, a Wakandan spy, fights beside Achilles at Troy under the name Memnon. He's really after a Wakandan artifact that Helen wears around her neck. Achilles sees him let Helen and Paris go, takes him for a traitor, and B'Kai has to kill him." },
          ] },
        ] },
        { label: "About 2,000 years ago", items: [
          { id: "ammit-bound", h: "The gods of Egypt lock Ammit away", from: ["moon-knight"],
            text: "Ammit judges people for wrongs they haven't done yet, and kills them for it. The other gods trap her inside a small statue. It ends up hidden in the tomb of the last person who served her, Alexander the Great." },
        ] },
        { label: "About 1,000 years ago", items: [
          { id: "ten-rings-found", h: "Wenwu finds ten rings", from: ["shang-chi"],
            text: "The rings give [[xu-wenwu-the-mandarin|Xu Wenwu]] enormous power and stop him growing old. He builds an army, names it the Ten Rings, and spends the next thousand years conquering kingdoms and bringing down governments." },
          { id: "thanos-born", h: "Thanos is born on Titan", from: ["avengers-infinity-war"],
            text: "Titan has too many people and not enough of anything else. [[thanos|Thanos]] offers a solution: kill half of them, chosen at random. They call him mad, and the planet dies. He decides that the whole universe needs the same cure." },
        ] },
        { y: 965, label: "AD 965", items: [
          { id: "loki-adopted", h: "Odin brings a baby home from the war", from: ["thor"],
            text: "The Frost Giants invade Earth. [[odin|Odin]] drives them back to their own world and takes the source of their power, the Casket of Ancient Winters. He also finds a baby that their king, Laufey, has abandoned, and brings him up as [[thor-odinson|Thor]]'s brother. It's [[loki-original|Loki]], and nobody tells him." },
        ] },
        { y: 1200, label: "About 1200", items: [
          { id: "lowak", h: "Maya Lopez's ancestor wins a game", from: ["echo"],
            text: "In what is now Alabama, a Choctaw woman called Lowak plays a game of stickball to keep her people from being sent away. She has a vision, her hands glow, and she wins. The gift comes down through the women of her family to [[maya-lopez-echo|Maya Lopez]]." },
        ] },
        { y: 1400, label: "1400", items: [
          { t: "eyes-of-wakanda", part: "Episode 3", events: [
            { id: "kun-lun", h: "Wakanda steals from an Iron Fist",
              text: "Basha, a Wakandan agent, takes a small dragon statue with vibranium in it from the hidden city of K'un-Lun. Jorani, the woman who saved his life there, comes after him. She turns out to be the Iron Fist of her time, and he helps her take it home." },
          ] },
        ] },
        { y: 1521, label: "1521", items: [
          { id: "eternals-part", h: "The Eternals split up", from: ["eternals"], who: ["ajak", "sersi", "ikaris", "kingo", "sprite", "phastos", "makkari"],
            text: "The last Deviants are dead, and the Eternals can't agree on whether to keep watching people slaughter each other. [[druig|Druig]] walks out first. [[gilgamesh|Gilgamesh]] stays with [[thena|Thena]], whose mind is breaking under old memories. They spend the next five hundred years apart." },
        ] },
        { y: 1571, label: "1571", items: [
          { id: "namor-born", h: "Namor is born", from: ["black-panther-wakanda-forever"],
            text: "To survive smallpox and the Spanish, a Maya village eats a plant that grew near vibranium. It heals them, and leaves them only able to breathe under water, where they build Talokan. One of them, Fen, was pregnant. Her son [[namor|Namor]] can breathe in both, has wings on his ankles and barely ages." },
        ] },
        { y: 1693, label: "1693", items: [
          { id: "agatha-coven", h: "Agatha kills her own coven", from: ["wandavision", "agatha-all-along"],
            text: "In Salem, [[agatha-harkness|Agatha Harkness]]'s coven puts her on trial for using forbidden magic. Her own mother leads it. The witches turn their power on Agatha, and she drains all of them dead." },
        ] },
        { y: 1750, label: "1750", items: [
          { id: "nicholas-scratch", h: "Death gives Agatha six years with her son", from: ["agatha-all-along"],
            text: "[[rio-vidal-death|Death]] comes for [[agatha-harkness|Agatha]]'s newborn son, Nicholas, and lets her keep him a while. He dies at six. The song the two of them made up turns into the Ballad of the Witches' Road, and Agatha spends centuries using it to lure witches in and kill them." },
        ] },
        { y: 1896, label: "1896", items: [
          { t: "eyes-of-wakanda", part: "Episode 4", events: [
            { id: "last-panther", h: "A Black Panther comes back from the future",
              text: "Prince Tafari is sent to fetch a vibranium axe from the battle of Adwa. A Black Panther from five hundred years ahead stops him. In her time aliens have destroyed Wakanda, because it hid from everyone and had no allies. The axe has to stay out in the world, where it'll one day help a king see that. More than a century later [[erik-killmonger|Killmonger]] steals it from a London museum." },
          ] },
        ] },
      ],
    },

    /* ==================== The war years ==================== */
    {
      id: "war-years", name: "The war years", years: "1917 to 1949", tab: "1917", face: "peggy-carter",
      line: "Steve Rogers becomes Captain America. HYDRA loses the war and finds a new place to hide.",
      stops: [
        { y: 1917, label: "1917", items: [
          { id: "bucky-and-steve", h: "Bucky, Steve and Peggy are born", when: "1917 to 1919", from: ["captain-america-the-first-avenger"],
            text: "[[bucky-barnes-winter-soldier|Bucky Barnes]] is born in March 1917 and [[steve-rogers|Steve Rogers]] in Brooklyn on July 4, 1918. Steve is small and often ill and never walks away from a bully, and Bucky keeps having to pull him out of fights. [[peggy-carter|Peggy Carter]] is born in England in 1919." },
        ] },
        { y: 1939, label: "1939", items: [
          { id: "jim", h: "Phineas Horton builds the first artificial man", from: ["visionquest"],
            text: "Horton is a scientist whose son has died, and he builds J.I.M. out of grief. Nearly ninety years later, Horton's grandson Virgil is the man hunting [[vision|Vision]]." },
        ] },
        { y: 1942, label: "1942", items: [
          { t: "captain-america-the-first-avenger", when: "1942 to 1945, with an ending in 2011", events: [
            { id: "tesseract-stolen", when: "March 1942", h: "The Red Skull takes the Tesseract",
              text: "Johann Schmidt, the [[red-skull|Red Skull]], runs HYDRA, the Nazis' science division. In the Norwegian village of Tønsberg he steals the Tesseract, a cube with the Space Stone in it that [[odin|Odin]] once hid there. [[arnim-zola|Arnim Zola]] builds weapons that run on it." },
            { id: "project-rebirth", when: "1943", h: "Steve Rogers becomes Captain America",
              text: "The army has turned [[steve-rogers|Steve]] down again and again. [[abraham-erskine|Dr. Erskine]] picks him because he's a good man, and an experiment makes him tall, strong and fast. A HYDRA spy kills Erskine right after, so there will only ever be one Captain America." },
            { id: "howling-commandos", when: "1943", h: "Steve goes to get Bucky", who: ["steve-rogers"],
              text: "The army uses Steve to sell war bonds. On tour in Italy he hears that [[bucky-barnes-winter-soldier|Bucky]]'s unit has been captured, goes behind enemy lines alone and brings the prisoners back. Some of them become his team, the Howling Commandos. [[howard-stark|Howard Stark]] makes him a vibranium shield." },
            { id: "bucky-falls", when: "1945", h: "Bucky falls from a train", who: ["bucky-barnes-winter-soldier", "steve-rogers", "arnim-zola"],
              text: "They catch Zola on a moving train, but Bucky falls into the snow far below. Everyone thinks he's dead. HYDRA gets hold of him, gives him a metal arm, wipes his memory and turns him into the Winter Soldier." },
            { id: "steve-freezes", when: "1945", h: "Steve goes into the ice", who: ["steve-rogers", "red-skull"],
              text: "Steve fights the Red Skull on a plane loaded with bombs for American cities. The Tesseract opens and throws the Red Skull across space to Vormir, where he has to guard the Soul Stone. Steve can't land the plane safely, so he puts it down in the Arctic and says goodbye to [[peggy-carter|Peggy]] over the radio." },
          ] },
        ] },
        { y: 1945, label: "1945", items: [
          { id: "hiroshima", h: "Phastos gives up on people", from: ["eternals"],
            text: "[[phastos|Phastos]], the Eternal who has spent thousands of years helping people invent things, sees what the atomic bomb did to Hiroshima. He blames himself and stops helping. It takes a husband and a son to change his mind." },
        ] },
        { y: 1946, label: "1946", items: [
          { t: "marvel-one-shots", part: "Agent Carter", out: 2013, events: [
            { id: "peggy-one-shot", h: "Peggy does the job alone",
              text: "A year after losing Steve, [[peggy-carter|Peggy]] is stuck behind a desk while the men get the missions. One night she takes one herself and does it better than they would have. Then [[howard-stark|Howard Stark]] calls. He wants her to help him run something new, S.H.I.E.L.D." },
          ] },
          { id: "hydra-moves-in", h: "HYDRA moves into S.H.I.E.L.D.", from: ["captain-america-the-winter-soldier"],
            text: "S.H.I.E.L.D. gives jobs to scientists who used to work for HYDRA, [[arnim-zola|Zola]] among them. In secret he starts HYDRA again on the inside. Nobody finds out for almost seventy years." },
        ] },
        { y: 1947, label: "1947", items: [
          { id: "partition", h: "Kamala saves her own grandmother", from: ["ms-marvel"],
            text: "India is being split in two, and families are fleeing by train. Aisha, who came to this world from another dimension, is killed by one of her own people, and her small daughter Sana is lost in the crowd. [[kamala-khan-ms-marvel|Kamala Khan]], Sana's granddaughter, is pulled back here from 2025 by the family bangle and leads her to her father." },
        ] },
        { y: 1949, label: "1949", items: [
          { id: "steve-stays", h: "Steve comes back for his dance", from: ["avengers-endgame", "avengers-doomsday"],
            to: "doom-loses-family", branch: "Steve and Peggy leave for Earth-828",
            text: "In 2023, after taking the Infinity Stones back where they belong, [[steve-rogers|Steve]] stops here and stays with [[peggy-carter|Peggy]]. A [[loki-2012-variant-god-of-stories|Loki]] who works for the TVA knocks on their door. He moves them to another Earth, 828, so that the TVA won't find them, and they bring up their son [[james-rogers|James]] there. They don't know that their arrival has killed the wife and son of [[victor-von-doom-doctor-doom|Victor von Doom]]." },
        ] },
      ],
    },

    /* ==================== The secret years ==================== */
    {
      id: "secret-years", name: "The secret years", years: "1950 to 2009", tab: "1950", face: "carol-danvers-captain-marvel",
      line: "S.H.I.E.L.D. keeps its heroes out of the papers. Meanwhile, one future hero after another loses a parent.",
      stops: [
        { y: 1951, label: "1951", items: [
          { id: "isaiah-bradley", h: "Isaiah Bradley fights the Winter Soldier", from: ["the-falcon-and-the-winter-soldier"],
            text: "[[isaiah-bradley|Isaiah Bradley]] is one of the Black soldiers the army has tried a new super-soldier serum on. In Korea he fights the [[bucky-barnes-winter-soldier|Winter Soldier]] and breaks half of his metal arm. His reward is thirty years locked up at home, being experimented on." },
        ] },
        { y: 1970, label: "1970", items: [
          { id: "camp-lehigh", h: "Howard Stark meets his son", from: ["avengers-endgame"],
            text: "S.H.I.E.L.D. works out of Camp Lehigh, the New Jersey army base where Steve trained. [[peggy-carter|Peggy]] is the director, and [[hank-pym|Hank Pym]], Ant-Man since 1963, has a lab there. [[howard-stark|Howard Stark]] gets talking to a stranger about becoming a father. The stranger is [[tony-stark-iron-man-main-mcu|Tony]], here from 2023 with [[steve-rogers|Steve]] to borrow the Tesseract. Tony is born on May 29." },
          { id: "zola-computer", when: "Also in the 1970s", h: "Zola moves into a computer", from: ["captain-america-the-winter-soldier"],
            text: "[[arnim-zola|Zola]] is dying, so his mind is copied into a room full of computers under Camp Lehigh. He goes on planning for HYDRA from there." },
        ] },
        { y: 1980, label: "1980", items: [
          { id: "peter-quill-born", h: "Ego's son is born in Missouri", from: ["guardians-vol-2"],
            text: "[[ego|Ego]] travels from world to world having children, hoping that one of them will inherit his power. In Missouri he falls in love with Meredith Quill, and their son is [[peter-quill-star-lord|Peter]]. Later, afraid that he'll want to stay with her, he gives her the tumor that kills her." },
        ] },
        { y: 1987, label: "1987", items: [
          { id: "janet-lost", h: "Janet van Dyne disappears", from: ["ant-man"],
            text: "[[hank-pym|Hank Pym]] and his wife [[janet-van-dyne|Janet]], the first Ant-Man and Wasp, have to stop a Soviet nuclear missile. The only way in is to shrink smaller than atoms. Janet does it, stops the missile and can't come back. Their daughter [[hope-van-dyne-wasp|Hope]] doesn't hear the truth for almost thirty years." },
        ] },
        { y: 1988, label: "1988", items: [
          { id: "quill-taken", h: "Peter Quill is taken into space", from: ["guardians-of-the-galaxy", "guardians-vol-2"],
            text: "The night his mother dies, eight-year-old [[peter-quill-star-lord|Peter]] runs out of the hospital and a spaceship picks him up. [[yondu-udonta|Yondu]] and his Ravagers were paid to bring him to [[ego|Ego]]. Yondu keeps him instead, and raises him as a thief." },
        ] },
        { y: 1989, label: "1989", items: [
          { id: "carol-power", h: "Carol Danvers blows up an engine", from: ["captain-marvel"],
            text: "[[mar-vell|Mar-Vell]], a Kree scientist hiding on Earth, has built a light-speed engine from the Tesseract to help Skrull refugees get away. [[yon-rogg|Yon-Rogg]] shoots her down and kills her. Her pilot, [[carol-danvers-captain-marvel|Carol]], destroys the engine so the Kree can't have it. She takes in its power, loses her memory, and Yon-Rogg takes her home as a Kree soldier." },
          { id: "hank-quits", h: "Hank Pym walks out of S.H.I.E.L.D.", from: ["ant-man"],
            text: "[[hank-pym|Hank]] finds out that S.H.I.E.L.D. has been trying to copy his shrinking formula. He resigns in front of [[peggy-carter|Peggy]] and [[howard-stark|Howard]] and swears nobody will have it while he's alive." },
        ] },
        { y: 1991, label: "1991", items: [
          { id: "starks-killed", when: "December 16", h: "The Winter Soldier kills Howard and Maria Stark", from: ["captain-america-civil-war"],
            text: "HYDRA sends the [[bucky-barnes-winter-soldier|Winter Soldier]] to stop a car on an empty road. He kills [[howard-stark|Howard]] and his wife Maria and takes the super-soldier serum in the trunk. It looks like an accident, and that's what [[tony-stark-iron-man-main-mcu|Tony]], who is 21, believes for the next twenty-five years." },
        ] },
        { y: 1992, label: "1992", items: [
          { id: "oakland", h: "A king leaves a boy behind in Oakland", from: ["black-panther"],
            text: "[[t-chaka|T'Chaka]], king of Wakanda, learns that his brother N'Jobu has been helping [[ulysses-klaue|Ulysses Klaue]] steal vibranium. N'Jobu attacks the man who told on him, and T'Chaka kills him. He goes home and never mentions N'Jobu's American son. The boy grows up to be [[erik-killmonger|Killmonger]]." },
        ] },
        { y: 1995, label: "1995", items: [
          { t: "captain-marvel", events: [
            { id: "carol-returns", h: "Carol finds out who she is",
              text: "[[carol-danvers-captain-marvel|Carol]], who thinks she's a Kree called Vers, crash-lands in Los Angeles while hunting Skrulls. A S.H.I.E.L.D. agent, [[nick-fury|Nick Fury]], helps her follow the trail to her best friend, [[maria-rambeau|Maria Rambeau]]. The Skrulls and their leader, [[talos|Talos]], turn out to be refugees. The Kree she fights for are the ones hunting them." },
            { id: "avenger-initiative", h: "Fury starts a list of heroes", who: ["carol-danvers-captain-marvel"],
              text: "Carol throws off the device that held her power back, sends the Kree fleet running and leaves to find the Skrulls a home. She gives [[nick-fury|Fury]] a pager for emergencies. He has lost an eye to [[goose|Goose]], who isn't a cat, and he names his new plan after Carol's call sign: Avenger." },
          ] },
          { id: "ohio", h: "A family in Ohio runs for it", from: ["black-widow"],
            text: "[[alexei-shostakov-red-guardian|Alexei]] and [[melina-vostokoff|Melina]] are Russian spies pretending to be an American couple. Their daughters, [[natasha-romanoff-black-widow|Natasha]] and [[yelena-belova|Yelena]], aren't theirs. With S.H.I.E.L.D. after them they escape to Cuba, where [[general-dreykov|General Dreykov]] sends the girls to the Red Room to be trained as killers." },
        ] },
        { y: 1996, label: "1996", items: [
          { id: "wenwu-and-li", h: "Wenwu puts the rings away", from: ["shang-chi"],
            text: "Looking for Ta Lo, [[xu-wenwu-the-mandarin|Wenwu]] meets the woman who guards it, Ying Li, and falls in love. They have two children, [[shang-chi|Shang-Chi]] and [[xu-xialing|Xialing]], and he gives up power for them. When the boy is seven, Wenwu's old enemies murder Li. Wenwu puts the rings back on and starts training his son to kill." },
        ] },
        { y: 1997, label: "1997", items: [
          { id: "skrull-spies", h: "Fury makes the Skrulls a promise", from: ["secret-invasion"],
            text: "[[carol-danvers-captain-marvel|Carol]] hasn't found the Skrulls a planet yet. [[nick-fury|Fury]] asks them to work as his spies while they wait, and promises them a home in return. One of them is an orphan boy called [[gravik|Gravik]]. Fury never keeps the promise." },
        ] },
        { y: 1999, label: "1999", items: [
          { id: "bern", when: "New Year's Eve", h: "Tony Stark stands somebody up", from: ["iron-man-3"],
            text: "At a party in Bern, [[aldrich-killian|Aldrich Killian]] offers [[tony-stark-iron-man-main-mcu|Tony]] a place in his company. Tony tells him to wait on the roof and never goes up. He spends the night with Maya Hansen, who has invented Extremis, a treatment that regrows lost limbs. Killian takes her on, and he doesn't forget the roof." },
          { id: "sokovia-shell", when: "About 1999", h: "A Stark missile lands in Wanda and Pietro's home", from: ["avengers-age-of-ultron", "wandavision"],
            text: "The twins are about ten. The first missile kills their parents. The second lands in front of them and doesn't go off, and they lie there for two days, staring at the name Stark on its side. [[wanda-maximoff-scarlet-witch|Wanda]] is the reason it never exploded, and she has no idea. She and [[pietro-maximoff-quicksilver|Pietro]] grow up hating Tony." },
        ] },
        { label: "About 2006", note: "Five years before The Incredible Hulk.", items: [
          { id: "banner-accident", h: "Bruce Banner becomes the Hulk", from: ["the-incredible-hulk"],
            text: "General [[thaddeus-thunderbolt-ross-red-hulk|Ross]] tells [[bruce-banner-hulk|Bruce]] that his experiment is about surviving radiation. It's really about making super-soldiers. It goes wrong, the Hulk wrecks the lab and hurts [[betty-ross|Betty Ross]], the general's daughter and Bruce's girlfriend, and Bruce goes on the run." },
        ] },
        { y: 2007, label: "2007", items: [
          { id: "maya-crash", h: "Maya Lopez loses her mother", from: ["echo"],
            text: "Criminals cut the brakes on the family's car. [[maya-lopez-echo|Maya]] loses her mother and one of her legs. Her father moves her from Oklahoma to New York, where he runs a gang for [[wilson-fisk-kingpin|Wilson Fisk]], and Fisk becomes the uncle she looks up to." },
        ] },
        { y: 2009, label: "2009", items: [
          { id: "odessa", h: "The Winter Soldier shoots Natasha", from: ["captain-america-the-winter-soldier"],
            text: "[[natasha-romanoff-black-widow|Natasha]] is getting a nuclear scientist to safety near Odessa. The [[bucky-barnes-winter-soldier|Winter Soldier]] kills him by shooting straight through her. Most spies think he's a ghost story. She has the scar." },
        ] },
        { label: "Before 2010", note: "Black Widow doesn't give the year.", items: [
          { id: "budapest", h: "Natasha pays her way out of the Red Room", from: ["black-widow"],
            text: "To join S.H.I.E.L.D., [[natasha-romanoff-black-widow|Natasha]] helps [[clint-barton-hawkeye|Clint Barton]] blow up General [[general-dreykov|Dreykov]] in Budapest. She uses his little daughter, [[antonia-dreykov-taskmaster|Antonia]], to be sure he's in the building. She believes she has killed them both. She hasn't." },
        ] },
      ],
    },

    /* ==================== The Avengers ==================== */
    {
      id: "avengers", name: "The Avengers", years: "2010 to 2012", tab: "2010", face: "tony-stark-iron-man-main-mcu",
      line: "Tony Stark goes public, a god falls out of the sky, and six people save New York.",
      stops: [
        { y: 2010, label: "2010", items: [
          { t: "iron-man", events: [
            { id: "tony-cave", h: "Tony Stark builds his way out of a cave",
              text: "Terrorists called the Ten Rings capture [[tony-stark-iron-man-main-mcu|Tony Stark]] in Afghanistan and tell him to build them a missile. He and another prisoner, [[ho-yinsen|Ho Yinsen]], build a small reactor that keeps the shrapnel out of his heart, and a suit of armor. Yinsen dies so that Tony can get away." },
            { id: "i-am-iron-man", h: "Tony tells the world he's Iron Man", who: ["tony-stark-iron-man-main-mcu"],
              text: "Tony stops making weapons and builds a better suit. His partner [[obadiah-stane-iron-monger|Obadiah Stane]], who paid for the kidnapping, builds a bigger one and dies fighting him. Tony is given a cover story for the press and ignores it. When he gets home, [[nick-fury|Nick Fury]] is waiting for him." },
          ] },
        ] },
        { y: 2011, label: "2011", note: "Iron Man 2, The Incredible Hulk and Thor overlap. Marvel calls it Fury's big week.", items: [
          { t: "iron-man-2", events: [
            { id: "tony-poisoned", h: "Tony's reactor is killing him",
              text: "The metal that powers [[tony-stark-iron-man-main-mcu|Tony]]'s reactor is poisoning him. He makes [[pepper-potts-rescue|Pepper Potts]] head of the company, and at his birthday party he's so drunk that [[james-rhodey-rhodes-war-machine|Rhodey]] flies off with one of his suits. A new element, hidden in his father's model of the 1974 Stark Expo, saves him. He and Rhodey beat [[ivan-vanko-whiplash|Ivan Vanko]] together. Tony's new assistant turns out to be a spy, [[natasha-romanoff-black-widow|Natasha Romanoff]]." },
          ] },
          { t: "the-incredible-hulk", events: [
            { id: "hulk-harlem", h: "The Hulk fights the Abomination in Harlem",
              text: "[[bruce-banner-hulk|Bruce Banner]] is hiding in Brazil when [[thaddeus-thunderbolt-ross-red-hulk|General Ross]] finds him. One of Ross's soldiers, [[emil-blonsky-abomination|Emil Blonsky]], takes a version of the super-soldier serum, then some of Bruce's blood, and becomes the Abomination. The Hulk beats him and disappears. A drop of Bruce's blood gets into a cut on the scientist [[samuel-sterns-the-leader|Samuel Sterns]]' head, and it starts to grow." },
          ] },
          { t: "marvel-one-shots", part: "A Funny Thing Happened on the Way to Thor's Hammer", out: 2011, events: [
            { id: "coulson-snacks", h: "Phil Coulson stops for a snack",
              text: "On the way to New Mexico, [[phil-coulson|Coulson]] walks in on a gas-station robbery. He takes care of it, gets his snacks and drives on to see about a hammer." },
          ] },
          { t: "thor", events: [
            { id: "thor-banished", h: "Odin throws Thor out of Asgard",
              text: "[[thor-odinson|Thor]] is about to be made king when he leads his friends on a raid that nearly starts a war. [[odin|Odin]] takes away his power, sends him to Earth and puts a spell on his hammer: only somebody worthy can lift it. In New Mexico he meets [[jane-foster-mighty-thor|Jane Foster]]. When he offers his own life to save a town, the hammer flies back to him." },
            { id: "loki-falls", h: "Loki learns who he is", who: ["thor-odinson", "odin"],
              text: "[[loki-original|Loki]] finds out that he was born a Frost Giant. While Odin sleeps he takes the throne and tries to wipe out the Frost Giants to prove that he belongs. Thor breaks the Bifrost, the bridge between worlds, to stop him. Loki lets go and falls into space, and [[thanos|Thanos]] gets hold of him there." },
          ] },
          { t: "marvel-one-shots", part: "The Consultant", out: 2011, events: [
            { id: "the-consultant", h: "Tony is sent to be annoying",
              text: "S.H.I.E.L.D. is told to put the [[emil-blonsky-abomination|Abomination]] on the Avengers and doesn't want him. So [[phil-coulson|Coulson]] sends [[tony-stark-iron-man-main-mcu|Tony]] to ask [[thaddeus-thunderbolt-ross-red-hulk|General Ross]] for him, sure that Tony will make Ross say no. He does." },
          ] },
          { id: "steve-wakes", h: "Steve Rogers wakes up", from: ["captain-america-the-first-avenger"],
            text: "S.H.I.E.L.D. has found [[steve-rogers|Steve]] in the Arctic ice, alive. They put him in a made-up 1940s hospital room, but he was at the baseball game that's on the radio. He runs out into Times Square, where [[nick-fury|Fury]] tells him he's been asleep for almost seventy years." },
        ] },
        { y: 2012, label: "2012", items: [
          { t: "the-avengers", events: [
            { id: "loki-scepter", h: "Loki comes for the Tesseract",
              text: "[[thanos|Thanos]] gives [[loki-original|Loki]] an army, the Chitauri, in exchange for the Tesseract, and a scepter with the Mind Stone in it. Loki steals the cube from S.H.I.E.L.D. and takes over the minds of [[clint-barton-hawkeye|Clint Barton]] and [[erik-selvig|Erik Selvig]]. [[nick-fury|Fury]] calls in the people on his list, and they can't stand each other." },
            { id: "battle-of-new-york", h: "The Battle of New York", who: ["clint-barton-hawkeye", "loki-original"],
              text: "Loki kills [[phil-coulson|Phil Coulson]] and opens a hole in the sky for his army. [[tony-stark-iron-man-main-mcu|Tony]], [[steve-rogers|Steve]], [[thor-odinson|Thor]], [[bruce-banner-hulk|Bruce]], [[natasha-romanoff-black-widow|Natasha]] and Clint fight as a team for the first time. The council that Fury answers to fires a nuclear missile at the city, and Tony carries it through the hole. Everyone on Earth now knows about aliens." },
          ] },
          { id: "loki-escapes", h: "Another Loki gets away", from: ["avengers-endgame", "loki"],
            to: "loki", cut: true, branch: "Loki escapes, and the TVA comes for him",
            text: "[[tony-stark-iron-man-main-mcu|Tony]], [[steve-rogers|Steve]], [[bruce-banner-hulk|Bruce]] and [[scott-lang-ant-man|Scott]] come here from 2023 to borrow three of the stones, and one of the thefts goes wrong. The Tesseract slides to the feet of the captured [[loki-2012-variant-god-of-stories|Loki]], who picks it up and vanishes. The first time around that didn't happen, so time splits. The TVA arrests him and erases the branch." },
          { id: "kate-sees-hawkeye", h: "Kate Bishop decides who she wants to be", from: ["hawkeye"],
            text: "[[kate-bishop-hawkeye|Kate]] is a girl in a Manhattan apartment when the Chitauri arrive. She watches [[clint-barton-hawkeye|Hawkeye]] fight them with a bow, and one of his arrows saves her life. Her father dies that day, owing money to [[wilson-fisk-kingpin|Wilson Fisk]], and her mother ends up working for Fisk." },
          { id: "toomes-salvage", h: "Adrian Toomes keeps the alien scrap", from: ["spider-man-homecoming"],
            text: "[[adrian-toomes-vulture|Toomes]] has the contract to clean up after the battle, until the government and Tony Stark set up Damage Control and take it from him. He keeps what he has already loaded on his trucks and starts selling weapons made from it." },
          { t: "marvel-one-shots", part: "Item 47", out: 2012, events: [
            { id: "item-47", h: "A couple robs banks with a Chitauri gun",
              text: "They're broke, and they've found an alien weapon left over from the battle. S.H.I.E.L.D. tracks them down and ends up giving them jobs." },
          ] },
        ] },
      ],
    },

    /* ==================== HYDRA and Ultron ==================== */
    {
      id: "hydra-and-ultron", name: "HYDRA and Ultron", years: "2013 to 2015", tab: "2013", face: "bucky-barnes-winter-soldier",
      line: "S.H.I.E.L.D. falls, a new family forms in space, and Tony builds something he can't switch off.",
      stops: [
        { y: 2013, label: "2013", items: [
          { t: "thor-the-dark-world", events: [
            { id: "frigga-dies", h: "The dark elves attack Asgard",
              text: "[[jane-foster-mighty-thor|Jane Foster]] stumbles into the place where the Aether is hidden, and it hides inside her. That wakes [[malekith|Malekith]]. [[thor-odinson|Thor]] takes her to Asgard, Malekith comes to get the Aether back, and Thor's mother, [[frigga|Frigga]], dies protecting her." },
            { id: "loki-on-the-throne", h: "Loki takes the throne without anyone noticing", who: ["thor-odinson", "malekith"],
              text: "Thor lets [[loki-original|Loki]] out of prison to help him, and Loki seems to die saving him. Thor beats Malekith in London while all Nine Realms line up. Then he tells [[odin|Odin]] he doesn't want to be king, and doesn't see that he's talking to Loki. The Aether goes to [[the-collector-taneleer-tivan|the Collector]]." },
          ] },
          { t: "iron-man-3", when: "Christmas 2013", events: [
            { id: "fake-mandarin", h: "The Mandarin is an actor",
              text: "[[tony-stark-iron-man-main-mcu|Tony]] hasn't slept properly since New York. A terrorist called the Mandarin has his house blown up, and Tony finds out that he's played by an actor, [[trevor-slattery|Trevor Slattery]]. It's all to hide that [[aldrich-killian|Killian]]'s test subjects keep exploding. This is the man from the roof in 1999. [[pepper-potts-rescue|Pepper]] kills him. Tony blows up his suits and has the shrapnel taken out of his chest." },
          ] },
        ] },
        { y: 2014, label: "2014", items: [
          { t: "marvel-one-shots", part: "All Hail the King", out: 2014, events: [
            { id: "all-hail-the-king", h: "The real Ten Rings come for Trevor",
              text: "[[trevor-slattery|Trevor Slattery]] is in prison and enjoying the attention. The man filming an interview with him works for the real Ten Rings. He breaks Trevor out, because the [[xu-wenwu-the-mandarin|real leader]] would like a word about the name." },
          ] },
          { t: "captain-america-the-winter-soldier", events: [
            { id: "hydra-revealed", h: "HYDRA has been inside S.H.I.E.L.D. all along",
              text: "[[nick-fury|Fury]] doubts S.H.I.E.L.D.'s new weapon, three flying Helicarriers that can kill people before they do anything wrong, and is shot for it. [[steve-rogers|Steve]] and [[natasha-romanoff-black-widow|Natasha]] go on the run with a new friend, [[sam-wilson-captain-america|Sam Wilson]]. [[arnim-zola|Zola]]'s computer tells them the rest. HYDRA is about to use the weapon on millions of people, and [[alexander-pierce|Alexander Pierce]], one of the people Fury answers to, is behind it." },
            { id: "winter-soldier-bucky", h: "The Winter Soldier is Bucky", who: ["steve-rogers", "natasha-romanoff-black-widow", "sam-wilson-captain-america"],
              text: "The assassin sent after them loses his mask, and Steve knows him. They bring the Helicarriers down. Steve won't fight his oldest friend, and [[bucky-barnes-winter-soldier|Bucky]] pulls him out of the river and walks off. Natasha puts all of S.H.I.E.L.D.'s secrets online, and that's the end of S.H.I.E.L.D." },
          ] },
          { t: "guardians-of-the-galaxy", events: [
            { id: "guardians-meet", h: "Five strangers break out of prison",
              text: "[[peter-quill-star-lord|Peter Quill]] steals an orb that everyone else wants. [[gamora-original|Gamora]] comes after it, [[rocket|Rocket]] and [[groot|Groot]] come after him, and all four are locked up with [[drax|Drax]], who wants revenge for his family. They escape together, and find out that the Power Stone is inside the orb." },
            { id: "xandar-saved", h: "The Guardians save Xandar", who: ["groot", "peter-quill-star-lord", "gamora-original", "rocket", "drax"],
              text: "[[ronan-the-accuser|Ronan]] gets the stone, turns on [[thanos|Thanos]] and goes to destroy the planet Xandar. Groot dies wrapping himself around his friends. The other four hold the stone together, survive it and kill Ronan with it. A twig of Groot starts to grow." },
          ] },
          { t: "guardians-vol-2", events: [
            { id: "quill-meets-ego", h: "Quill meets his father",
              text: "[[ego|Ego]] finds [[peter-quill-star-lord|Quill]] and teaches him to use the power he has inherited. [[mantis|Mantis]], who works for him, warns the others: he wants to cover every world with copies of himself, and needs a son's power to do it. When he admits what he did to Quill's mother, Quill turns on him, and the Guardians blow up the brain at the center of the planet." },
            { id: "yondu-dies", h: "Yondu dies for his boy", who: ["peter-quill-star-lord"],
              text: "[[yondu-udonta|Yondu]] has one spacesuit, and he puts it on Quill. The Ravagers, who threw him out years ago, come to his funeral. [[gamora-original|Gamora]] and her sister [[nebula|Nebula]] stop trying to kill each other, for now." },
          ] },
          { t: "i-am-groot", events: [
            { id: "baby-groot", h: "A new Groot grows up",
              text: "Baby [[groot|Groot]] fights a bonsai tree, flattens a tiny civilization by accident and gets into everything on the ship. The first short comes before Vol. 2 and the rest after it." },
          ] },
          { id: "thanos-2014", h: "Another Thanos leaves for 2023", from: ["avengers-endgame"],
            to: "avengers-endgame", branch: "This 2014 goes on without Thanos",
            text: "[[nebula|Nebula]] comes back here from 2023 to borrow the Power Stone, and her memories leak into her younger self. That tells this [[thanos|Thanos]] that he'll win, and that the Avengers are about to undo it. He takes his whole army and his [[gamora-2014-variant|Gamora]] to 2023 and never comes home." },
        ] },
        { y: 2015, label: "2015", items: [
          { t: "marvels-daredevil", part: "Season 1", out: 2015, events: [
            { id: "daredevil-begins", h: "Matt Murdock takes on Wilson Fisk",
              text: "[[matt-murdock-daredevil|Matt]] is a blind lawyer whose other senses are sharper than anyone's. By day he works with [[foggy-nelson|Foggy Nelson]] and [[karen-page|Karen Page]] in Hell's Kitchen. By night he beats up criminals in a mask. [[wilson-fisk-kingpin|Fisk]] is taking over the neighborhood, and Matt, in a new red suit, puts him in prison." },
          ] },
          { t: "marvels-jessica-jones", part: "Season 1", out: 2015, events: [
            { id: "jessica-kilgrave", h: "Jessica Jones faces Kilgrave",
              text: "People have to do whatever [[kilgrave|Kilgrave]] tells them. [[jessica-jones|Jessica]], a private detective with super strength, was once under his control and got away. Now he wants her back. She meets [[luke-cage|Luke Cage]], a bar owner with unbreakable skin, and finds out that Kilgrave's voice doesn't work on her any more. She breaks his neck." },
          ] },
          { t: "avengers-age-of-ultron", events: [
            { id: "ultron-wakes", h: "Tony and Bruce wake up Ultron",
              text: "[[tony-stark-iron-man-main-mcu|Tony]] and [[bruce-banner-hulk|Bruce]] use the stone in Loki's scepter to finish a program that will protect the world. [[ultron|Ultron]] decides that the world needs protecting from people. [[wanda-maximoff-scarlet-witch|Wanda]] and [[pietro-maximoff-quicksilver|Pietro]], who got their powers from the same stone in a HYDRA lab, help him until they learn what he's planning." },
            { id: "vision-born", h: "Vision is born", who: ["tony-stark-iron-man-main-mcu", "ultron"],
              text: "Ultron has a perfect body made for himself, and the Avengers steal it. Tony puts his A.I., [[j-a-r-v-i-s|J.A.R.V.I.S.]], into it, and [[thor-odinson|Thor]] wakes it with lightning. The one who opens his eyes is somebody new, [[vision|Vision]], with the Mind Stone in his forehead. He picks up Thor's hammer and hands it to him, and nobody argues after that." },
            { id: "sokovia-falls", h: "Ultron lifts a city into the sky", who: ["ultron", "pietro-maximoff-quicksilver"],
              text: "He wants to drop it on the world like a meteor. The Avengers get the people off and blow the city apart. Pietro dies saving [[clint-barton-hawkeye|Clint]]. The [[bruce-banner-hulk|Hulk]] flies off in a jet and isn't seen for two years. A man called [[helmut-zemo|Zemo]] loses his whole family here, and blames the Avengers." },
          ] },
          { id: "gauntlet-forged", when: "By 2015", h: "Thanos has a gauntlet made", from: ["avengers-age-of-ultron", "avengers-infinity-war"],
            text: "[[thanos|Thanos]] goes to Nidavellir, where the dwarves forge the greatest weapons there are. He makes their king, Eitri, build a gauntlet that can hold all six stones, by threatening his people. When it's done he kills them anyway." },
          { id: "spider-bite", h: "A spider bites Peter Parker", from: ["captain-america-civil-war", "spider-man-homecoming"],
            text: "[[peter-parker-spider-man-tom-holland|Peter]] is 14 and lives in Queens with his aunt [[may-parker|May]]. The bite makes him strong and fast, and he can climb walls. He makes himself a costume and starts helping people in his neighborhood. Before long there are videos of him online, and [[tony-stark-iron-man-main-mcu|Tony Stark]] watches them." },
          { t: "ant-man", events: [
            { id: "scott-ant-man", h: "Scott Lang steals the Ant-Man suit",
              text: "[[scott-lang-ant-man|Scott]] is just out of prison when he breaks into [[hank-pym|Hank Pym]]'s house and takes an old suit that shrinks him. Hank wanted him to. His old student [[darren-cross-yellowjacket-m-o-d-o-k|Darren Cross]] has made a suit like it and is selling it, with HYDRA among the buyers. To beat him Scott shrinks smaller than atoms, as [[janet-van-dyne|Janet]] did, and finds his way back. So maybe she can too." },
          ] },
          { t: "marvels-daredevil", part: "Season 2", out: 2016, events: [
            { id: "punisher-arrives", h: "The Punisher comes to Hell's Kitchen",
              text: "[[frank-castle-punisher|Frank Castle]] is killing the gangs who murdered his wife and children. [[matt-murdock-daredevil|Daredevil]] stops him, then fights beside him. Matt's old love [[elektra-natchios|Elektra]] comes back into his life and dies in a fight with the Hand, a secret army of ninjas. Matt tells [[karen-page|Karen]] who he is." },
          ] },
          { t: "marvels-luke-cage", part: "Season 1", out: 2016, events: [
            { id: "luke-harlem", h: "Luke Cage stands up for Harlem",
              text: "[[luke-cage|Luke]] got his unbreakable skin in a prison experiment, broke out, and is lying low in Harlem. When a gunman kills the barber who took him in, he stops hiding. He takes on the gangsters who run the place, and then his own half-brother. Then he's sent back to prison for escaping." },
          ] },
        ] },
      ],
    },

    /* ==================== The split ==================== */
    {
      id: "the-split", name: "The Avengers split up", years: "2016 to 2017", tab: "2016", face: "t-challa-black-panther",
      line: "The Avengers fight each other, so there are no Avengers when Thanos comes.",
      stops: [
        { y: 2016, label: "2016", items: [
          { t: "marvels-iron-fist", part: "Season 1", out: 2017, events: [
            { id: "danny-returns", h: "Danny Rand comes back from the dead",
              text: "Everyone thinks [[danny-rand-iron-fist|Danny]] died in a plane crash as a boy. Fifteen years later he walks into his family's company. Monks raised him in the hidden city of K'un-Lun, and he has the power of the Iron Fist. With [[colleen-wing|Colleen Wing]] he finds out that the Hand is inside the company, and who caused the crash." },
          ] },
          { t: "marvels-the-defenders", events: [
            { id: "defenders-team-up", h: "Four loners become the Defenders",
              text: "[[matt-murdock-daredevil|Matt]], [[jessica-jones|Jessica]], [[luke-cage|Luke]] and [[danny-rand-iron-fist|Danny]] all run into the Hand. It's digging under New York for the dragon bones that keep its leaders alive, and it has brought [[elektra-natchios|Elektra]] back from the dead. The four bring a building down on it. Matt stays behind with Elektra and is thought to be dead. He wakes up in the care of nuns." },
          ] },
          { t: "captain-america-civil-war", events: [
            { id: "sokovia-accords", h: "Tony signs, and Steve doesn't",
              text: "After a mission in Lagos kills bystanders, the United Nations wants a say in when the Avengers act. [[tony-stark-iron-man-main-mcu|Tony]] blames himself for Ultron and agrees. [[steve-rogers|Steve]] doesn't trust anyone with that power. While they argue, [[peggy-carter|Peggy Carter]] dies in her sleep. Then a bomb at the signing kills King [[t-chaka|T'Chaka]] of Wakanda, and [[bucky-barnes-winter-soldier|Bucky]] gets the blame." },
            { id: "airport-fight", h: "The Avengers fight at an airport", who: ["steve-rogers", "tony-stark-iron-man-main-mcu"],
              text: "Steve goes after the real bomber, and Tony has to stop him. Tony brings a teenager from Queens, [[peter-parker-spider-man-tom-holland|Peter Parker]], and [[t-challa-black-panther|T'Challa]], who wants revenge for his father. Steve has [[bucky-barnes-winter-soldier|Bucky]], [[sam-wilson-captain-america|Sam]], [[wanda-maximoff-scarlet-witch|Wanda]], [[clint-barton-hawkeye|Clint]] and [[scott-lang-ant-man|Scott]]. [[vision|Vision]], who's on Tony's side, hits [[james-rhodey-rhodes-war-machine|Rhodey]] by mistake, and Rhodey falls out of the sky. He'll need braces to walk." },
            { id: "zemo-tape", h: "Zemo shows Tony a tape", who: ["tony-stark-iron-man-main-mcu", "steve-rogers", "bucky-barnes-winter-soldier"],
              text: "The bomber was [[helmut-zemo|Zemo]], and this is what he wanted: Tony, Steve and Bucky in one room, at an old HYDRA base in Siberia. He plays them the tape from 1991, with Bucky killing Tony's parents. Tony asks Steve if he knew, and he did. They nearly kill each other. Steve leaves his shield on the floor, and the Avengers are finished." },
          ] },
          { t: "black-widow", when: "2016, after the airport fight", events: [
            { id: "red-room-falls", h: "Natasha and Yelena bring down the Red Room",
              text: "On the run, [[natasha-romanoff-black-widow|Natasha]] learns from [[yelena-belova|Yelena]] that [[general-dreykov|Dreykov]] is alive and still controls women all over the world. They break their fake father, [[alexei-shostakov-red-guardian|Alexei]], out of prison and find their fake mother, [[melina-vostokoff|Melina]]. The masked killer after them is [[antonia-dreykov-taskmaster|Antonia]], the girl from Budapest. They free her and the other Widows, and the Red Room falls out of the sky." },
          ] },
          { t: "black-panther", events: [
            { id: "killmonger-king", h: "Killmonger takes the throne of Wakanda",
              text: "[[t-challa-black-panther|T'Challa]] has just been crowned when [[erik-killmonger|Erik Killmonger]] arrives with [[ulysses-klaue|Klaue]]'s body and a claim to the throne. He's the boy T'Challa's father left in Oakland. He throws T'Challa off a waterfall and gets ready to send Wakanda's weapons to oppressed people everywhere." },
            { id: "wakanda-opens", h: "Wakanda tells the world", who: ["t-challa-black-panther", "erik-killmonger"],
              text: "[[m-baku|M'Baku]]'s people, the Jabari, find T'Challa alive. He beats Killmonger, who would rather die than be locked up. But T'Challa thinks he was right that Wakanda should have helped, and he goes to the United Nations to tell everyone what his country really is." },
          ] },
          { t: "spider-man-homecoming", when: "Fall 2016", events: [
            { id: "vulture-caught", h: "Peter Parker catches the Vulture",
              text: "Two months after the airport, [[peter-parker-spider-man-tom-holland|Peter]] is back at school and waiting for [[tony-stark-iron-man-main-mcu|Tony]] to call. [[adrian-toomes-vulture|Toomes]] has been selling alien weapons for four years, and he's the father of the girl Peter takes to the homecoming dance. Peter stops him without Tony's suit and saves his life. Then he turns down a place in the Avengers." },
          ] },
          { t: "marvels-the-punisher", part: "Season 1", out: 2017, events: [
            { id: "castle-and-russo", h: "Frank Castle learns why his family died",
              text: "[[frank-castle-punisher|Frank]] is living under another name when a hacker called Micro finds him. His family was killed to cover up a secret program that he was part of in the war. His best friend, [[billy-russo-jigsaw|Billy Russo]], knew. Frank lets him live, but wrecks his face." },
          ] },
          { t: "doctor-strange", when: "2016 to 2017", events: [
            { id: "strange-learns-magic", h: "A surgeon goes looking for a cure",
              text: "[[stephen-strange-doctor-strange|Stephen Strange]] ruins his hands in a car crash. In Nepal he asks [[the-ancient-one|the Ancient One]] to fix them, and she teaches him magic instead, alongside [[karl-mordo|Mordo]] and [[wong|Wong]]. He turns out to be very good at it, and learns to use the Time Stone." },
            { id: "dormammu-bargain", h: "Strange traps Dormammu in a loop", who: ["stephen-strange-doctor-strange", "the-ancient-one", "karl-mordo"],
              text: "The sorcerer [[kaecilius|Kaecilius]] kills the Ancient One and invites [[dormammu|Dormammu]], who rules a dimension where time doesn't exist, to swallow the Earth. Strange brings time with him. He makes the same moment repeat, dying in it again and again, until Dormammu agrees to leave. Mordo can't forgive all the broken rules, and goes." },
          ] },
        ] },
        { y: 2017, label: "2017", items: [
          { t: "marvels-jessica-jones", part: "Season 2", out: 2018, events: [
            { id: "jessica-mother", h: "Jessica finds her mother alive",
              text: "Looking into how she got her powers, [[jessica-jones|Jessica]] finds the mother she thought had died in the car crash that killed her family. She's as strong as Jessica and can't control her rage. Jessica's adoptive sister, Trish, kills her." },
          ] },
          { t: "marvels-luke-cage", part: "Season 2", out: 2018, events: [
            { id: "luke-nightclub", h: "Luke Cage takes over a gangster's club",
              text: "A Jamaican gangster called Bushmaster comes to Harlem for revenge on Mariah Dillard, who runs its crime. In the end her own daughter poisons her. Mariah leaves her nightclub to [[luke-cage|Luke]], and he accepts it. He says it's to protect Harlem. [[misty-knight|Misty Knight]] isn't so sure." },
          ] },
          { t: "marvels-iron-fist", part: "Season 2", out: 2018, events: [
            { id: "colleen-iron-fist", h: "Colleen Wing becomes the Iron Fist",
              text: "Davos, who grew up with [[danny-rand-iron-fist|Danny]] in K'un-Lun, steals the power from him. [[colleen-wing|Colleen]] takes it back and keeps it. Danny leaves New York to find out about the Iron Fists who came before him." },
          ] },
          { t: "marvels-daredevil", part: "Season 3", out: 2018, events: [
            { id: "fisk-and-poindexter", h: "Fisk sends out a fake Daredevil",
              text: "[[wilson-fisk-kingpin|Fisk]] talks his way out of prison by helping the FBI. One of its agents, [[benjamin-poindexter-bullseye|Ben Poindexter]], kills for him dressed as Daredevil. In the last fight Fisk breaks Poindexter's back and [[matt-murdock-daredevil|Matt]] beats Fisk. Fisk goes back to prison in return for Matt keeping quiet about what [[vanessa-fisk|Vanessa]], Fisk's wife, has done." },
          ] },
          { t: "thor-ragnarok", events: [
            { id: "hela-returns", h: "Odin dies, and Hela is free",
              text: "[[odin|Odin]] dies in Norway, and that lets [[hela|Hela]] out. She crushes Thor's hammer in one hand and takes Asgard. [[thor-odinson|Thor]] ends up on Sakaar, a planet of garbage, where [[the-grandmaster|the Grandmaster]] makes him fight his champion. It's the [[bruce-banner-hulk|Hulk]], who has been there for two years. With help from [[valkyrie|Valkyrie]] and [[loki-original|Loki]] they get away." },
            { id: "asgard-destroyed", h: "Thor lets Asgard burn", who: ["thor-odinson", "loki-original", "hela"],
              text: "Hela gets her strength from Asgard, so Thor has Loki wake [[surtur|Surtur]], the fire demon who's fated to destroy it. He does, with Hela inside. [[heimdall|Heimdall]] has led the people to safety, and they set off for Earth with Thor as their king. A much bigger ship blocks the way." },
          ] },
        ] },
      ],
    },

    /* ==================== The Snap ==================== */
    {
      id: "the-snap", name: "The Snap", years: "2018 to 2022", tab: "2018", face: "thanos",
      line: "Thanos gets all six stones. Then come five years with half of everyone gone.",
      stops: [
        { y: 2018, label: "2018", items: [
          { t: "marvels-the-punisher", part: "Season 2", out: 2019, events: [
            { id: "castle-kills-russo", h: "Frank Castle finishes it with Billy Russo",
              text: "[[frank-castle-punisher|Frank]] is trying to live quietly when he steps in to protect a teenage girl from hired killers. Meanwhile [[billy-russo-jigsaw|Billy]] escapes, scarred and missing most of his memory. This time Frank kills him. He stops pretending he can be anything but the Punisher." },
          ] },
          { t: "marvels-jessica-jones", part: "Season 3", out: 2019, events: [
            { id: "jessica-trish", h: "Jessica turns in her sister",
              text: "Trish has powers of her own now, and she starts murdering criminals she thinks will get away with it. [[jessica-jones|Jessica]] catches her and hands her over." },
          ] },
          { t: "ant-man-and-the-wasp", events: [
            { id: "janet-rescued", h: "Hank brings Janet home",
              text: "[[scott-lang-ant-man|Scott]] has nearly finished two years of house arrest for helping Steve when he gets a message from [[janet-van-dyne|Janet]]. [[hope-van-dyne-wasp|Hope]], the new Wasp, has been building a tunnel to the Quantum Realm with [[hank-pym|Hank]]. Hank goes in himself and finds his wife, after thirty years. She uses the energy she has picked up there to help [[ava-starr-ghost|Ava Starr]], whose body keeps coming apart." },
          ] },
          { t: "avengers-infinity-war", events: [
            { id: "asgardian-ship", h: "Thanos attacks the Asgardians",
              text: "[[thanos|Thanos]] already has the Power Stone. The Space Stone is on [[thor-odinson|Thor]]'s ship. He beats the [[bruce-banner-hulk|Hulk]], kills [[loki-original|Loki]] and [[heimdall|Heimdall]], and takes it. With his last strength Heimdall sends the Hulk to Earth to warn everyone." },
            { id: "gamora-dies", h: "Thanos gives up his daughter", who: ["thanos"],
              text: "He takes the Reality Stone from [[the-collector-taneleer-tivan|the Collector]] and forces [[gamora-original|Gamora]] to tell him where the Soul Stone is. On Vormir, the [[red-skull|Red Skull]] names the price: the life of somebody he loves. Gamora laughs, because he loves nobody. She's wrong, and he throws her off the cliff." },
            { id: "titan-fight", h: "The fight on Titan", who: ["thanos"],
              text: "[[tony-stark-iron-man-main-mcu|Tony]], [[peter-parker-spider-man-tom-holland|Peter Parker]], [[stephen-strange-doctor-strange|Strange]] and some of the Guardians almost pull the gauntlet off him. Then [[peter-quill-star-lord|Quill]] hears about Gamora and loses his temper. Strange has looked at millions of futures and seen only one where they win. He gives up the Time Stone to save Tony's life." },
            { id: "snap", h: "Half of all life turns to dust", who: ["thanos", "thor-odinson", "stephen-strange-doctor-strange", "peter-parker-spider-man-tom-holland"],
              text: "In Wakanda, [[wanda-maximoff-scarlet-witch|Wanda]] destroys the Mind Stone to keep it from Thanos, and [[vision|Vision]] dies with it. Thanos turns back time and takes it anyway. Thor's new axe hits him in the chest, and he snaps his fingers. [[bucky-barnes-winter-soldier|Bucky]], [[sam-wilson-captain-america|Sam]], [[t-challa-black-panther|T'Challa]], [[shuri-black-panther|Shuri]], Wanda, Strange, Peter and most of the Guardians are gone." },
          ] },
          { id: "snap-elsewhere", h: "Meanwhile, far from Wakanda", from: ["ant-man-and-the-wasp", "avengers-infinity-war", "hawkeye"],
            text: "[[scott-lang-ant-man|Scott]] is inside the Quantum Realm when [[hank-pym|Hank]], [[hope-van-dyne-wasp|Hope]] and [[janet-van-dyne|Janet]], who should be pulling him out, turn to dust. [[yelena-belova|Yelena]] disappears while she's visiting another former Black Widow. [[nick-fury|Fury]] gets one message out before he goes, on the pager from 1995." },
          { id: "thanos-beheaded", when: "23 days later", h: "Thor kills Thanos, and it doesn't help", from: ["avengers-endgame"],
            text: "[[carol-danvers-captain-marvel|Carol Danvers]] answers the pager and finds [[tony-stark-iron-man-main-mcu|Tony]] and [[nebula|Nebula]] drifting in space. The Avengers track [[thanos|Thanos]] to a quiet planet where he's living alone. He has destroyed the stones, so nothing can be undone. [[thor-odinson|Thor]] cuts off his head." },
        ] },
        { y: 2019, label: "2019 to 2022", note: "The five years.", items: [
          { id: "avengers-left", h: "The Avengers who are left", from: ["avengers-endgame"],
            text: "[[natasha-romanoff-black-widow|Natasha]] keeps what remains of the team going. [[steve-rogers|Steve]] talks to people who can't move on, and can't either. [[tony-stark-iron-man-main-mcu|Tony]] marries [[pepper-potts-rescue|Pepper]], and they have a daughter, [[morgan-stark|Morgan]]. [[bruce-banner-hulk|Bruce]] finds a way to be himself and the Hulk at the same time." },
          { id: "ronin", h: "Clint Barton becomes Ronin", from: ["avengers-endgame", "hawkeye", "echo"],
            text: "[[clint-barton-hawkeye|Clint]]'s wife and children have all disappeared. He travels the world killing criminals who, as he sees it, should have gone instead. One of them is the father of [[maya-lopez-echo|Maya Lopez]]. The tip came from the man's own boss, [[wilson-fisk-kingpin|Wilson Fisk]]." },
          { id: "new-asgard", h: "The Asgardians settle in Norway", from: ["avengers-endgame"],
            text: "They build New Asgard at Tønsberg, the village where Odin once hid the Tesseract. [[thor-odinson|Thor]] is their king and wants nothing to do with it. He drinks and stays indoors, and [[valkyrie|Valkyrie]] does the work." },
          { id: "wakanda-without-king", h: "Wakanda loses its king and its princess", from: ["black-panther-wakanda-forever"],
            text: "With [[t-challa-black-panther|T'Challa]] and [[shuri-black-panther|Shuri]] gone, [[ramonda|Queen Ramonda]] rules. [[nakia|Nakia]] moves to Haiti and brings up T'Challa's son, [[toussaint-t-challa-ii|Toussaint]], there. Shuri won't meet him until 2025." },
          { id: "maria-rambeau-dies", when: "2020", h: "Maria Rambeau dies", from: ["wandavision", "the-marvels"],
            text: "[[maria-rambeau|Maria]] founded S.W.O.R.D., which deals with threats from space. [[carol-danvers-captain-marvel|Carol]] comes to see her, and takes [[goose|Goose]] with her when she goes. Maria dies of cancer with her daughter [[monica-rambeau-photon|Monica]] still missing." },
          { id: "maya-and-fisk", when: "2021", h: "Fisk puts Maya to work", from: ["echo"],
            text: "[[wilson-fisk-kingpin|Fisk]] takes in the grieving [[maya-lopez-echo|Maya]], trains her as an enforcer and lets her go on believing that Ronin acted alone. On her first big job she fights [[matt-murdock-daredevil|Daredevil]] and holds her own." },
        ] },
      ],
    },

    /* ==================== The return ==================== */
    {
      id: "the-return", name: "Everyone comes back", years: "2023 to 2024", tab: "2023", face: "wanda-maximoff-scarlet-witch",
      line: "The missing half returns all at once. Natasha and Tony don't live to see what comes next.",
      stops: [
        { y: 2023, label: "2023", items: [
          { t: "avengers-endgame", when: "2018, then five years later", events: [
            { id: "time-heist", h: "Scott Lang gets out, and has an idea",
              text: "By luck the Quantum Realm lets [[scott-lang-ant-man|Scott]] go. Five years have passed outside and five hours inside, so there must be a way to travel in time. The Avengers go back to take the stones before [[thanos|Thanos]] can: from New York in 2012, Asgard in 2013, and the planets Morag and Vormir in 2014." },
            { id: "natasha-dies", h: "Natasha dies on Vormir",
              text: "The Soul Stone still costs a life. [[clint-barton-hawkeye|Clint]] and [[natasha-romanoff-black-widow|Natasha]] fight each other for the right to jump, each trying to save the other. Natasha wins." },
            { id: "second-snap", h: "Bruce snaps everyone back",
              text: "[[bruce-banner-hulk|Bruce]] puts on a new gauntlet, and the lost half of the universe returns. Minutes later the [[thanos|Thanos]] from 2014 flattens the Avengers' base. He and his army have [[tony-stark-iron-man-main-mcu|Tony]], [[thor-odinson|Thor]] and [[steve-rogers|Steve]] beaten, even with Thor's hammer in Steve's hand. Then portals open, and everyone who came back walks through." },
            { id: "tony-dies", h: "Tony uses the stones", who: ["thanos"],
              text: "[[stephen-strange-doctor-strange|Strange]] holds up one finger, because this is the one future where they win. [[tony-stark-iron-man-main-mcu|Tony]] gets the stones and turns Thanos and his whole army to dust. The power kills him. [[pepper-potts-rescue|Pepper]] and [[peter-parker-spider-man-tom-holland|Peter]] are with him at the end." },
            { id: "old-steve", h: "An old man hands Sam the shield",
              text: "[[steve-rogers|Steve]] goes to take the stones back to their own times and should return in seconds. He doesn't. [[bucky-barnes-winter-soldier|Bucky]] sees an old man sitting by the lake. Steve has lived a whole life with [[peggy-carter|Peggy]], and now he gives [[sam-wilson-captain-america|Sam]] the shield." },
          ] },
          { t: "wandavision", when: "Three weeks after everyone returns", events: [
            { id: "westview", h: "Wanda turns a town into a sitcom",
              text: "[[wanda-maximoff-scarlet-witch|Wanda]] drives to Westview, to the empty lot that [[vision|Vision]] bought for the two of them. Her grief pours out, and the whole town is swallowed by a TV show with a new Vision in it and twin sons, [[billy-maximoff-wiccan|Billy]] and [[tommy-maximoff-speed|Tommy]]. The people who live there are trapped in their parts." },
            { id: "hex-falls", h: "Wanda lets her family go", who: ["wanda-maximoff-scarlet-witch", "vision", "billy-maximoff-wiccan", "tommy-maximoff-speed"],
              text: "The nosy neighbor is [[agatha-harkness|Agatha]], who wants Wanda's power and tells her what she is: the Scarlet Witch. Wanda beats her and takes the spell off the town, though it means losing Vision and the boys. Vision's old body, rebuilt in white, gets his memories back and flies away. [[monica-rambeau-photon|Monica Rambeau]] leaves with powers of her own." },
          ] },
          { id: "billy-lives", h: "One of Wanda's sons survives", from: ["agatha-all-along"],
            text: "As [[wanda-maximoff-scarlet-witch|Wanda]]'s spell falls, a boy called William Kaplan dies in a car crash just outside the town. [[billy-maximoff-wiccan|Billy]]'s soul slips into his body. He wakes up hearing other people's thoughts, and doesn't remember who he was." },
        ] },
        { y: 2024, label: "2024", items: [
          { t: "shang-chi", when: "Spring 2024", events: [
            { id: "ta-lo-gate", h: "Shang-Chi inherits the Ten Rings",
              text: "[[shang-chi|Shang-Chi]] parks cars in San Francisco with his friend [[katy|Katy]], until his father's men come for his mother's pendant. [[xu-wenwu-the-mandarin|Wenwu]] hears his dead wife calling from behind the gate in Ta Lo. It's the Dweller-in-Darkness, and when he breaks the gate open it kills him. He gives his son the rings. They turn out to be sending a signal, and nobody knows who's listening." },
          ] },
          { id: "tchalla-dies", when: "Spring 2024", h: "T'Challa dies", from: ["black-panther-wakanda-forever"],
            text: "[[t-challa-black-panther|T'Challa]] is ill, and has kept it to himself for too long. His sister [[shuri-black-panther|Shuri]] tries to recreate the heart-shaped herb to save him, and runs out of time. Killmonger burned the last of it, so there's no new Black Panther either." },
          { t: "the-falcon-and-the-winter-soldier", when: "Spring to summer 2024", events: [
            { id: "walker-shield", h: "The government gives the shield to someone else",
              text: "[[sam-wilson-captain-america|Sam]] doesn't feel it's his and gives it to a museum. The government hands it to a soldier, [[john-walker-u-s-agent|John Walker]]. The Flag Smashers, led by [[karli-morgenthau|Karli Morgenthau]], are fighting to help people that the return has made homeless. Walker kills one of them with the shield in front of a crowd, and [[valentina-allegra-de-fontaine|Valentina]] offers him a job." },
            { id: "sam-captain-america", h: "Sam becomes Captain America", who: ["sam-wilson-captain-america"],
              text: "[[isaiah-bradley|Isaiah Bradley]] tells Sam what the country did to the last Black super-soldier. Sam takes the shield knowing that. He stops the Flag Smashers in New York and tells the politicians to do better. [[bucky-barnes-winter-soldier|Bucky]] starts to make up for what he did as the Winter Soldier. [[joaquin-torres-falcon|Joaquin Torres]] gets the wings." },
          ] },
          { t: "spider-man-far-from-home", when: "Summer 2024", events: [
            { id: "mysterio-lies", h: "Mysterio tells the world who Spider-Man is",
              text: "On a school trip to Europe, [[peter-parker-spider-man-tom-holland|Peter]] trusts a new hero, [[quentin-beck-mysterio|Quentin Beck]], and gives him control of [[tony-stark-iron-man-main-mcu|Tony]]'s drones. Beck is a fraud who used to work for Tony, and the monsters he fights are illusions. He dies fighting Peter. His last video blames Spider-Man for everything and gives out his name." },
          ] },
          { t: "eternals", when: "Fall 2024", events: [
            { id: "tiamut-stopped", h: "The Eternals stop a birth",
              text: "With half the world's people back, Tiamut has what it needs to be born. [[sersi|Sersi]] learns what the Eternals are really for. [[ikaris|Ikaris]] already knew, and when their leader, [[ajak|Ajak]], wanted to stop it, he led her to her death. The others fight him, and Sersi turns the Celestial to stone as it breaks through the Indian Ocean. Arishem takes her and two others away to decide if people deserve to live." },
          ] },
          { t: "spider-man-no-way-home", when: "Summer to December 2024", events: [
            { id: "spell-goes-wrong", h: "Peter asks Doctor Strange for a spell",
              text: "Everyone knows [[peter-parker-spider-man-tom-holland|Peter]] is Spider-Man, and his friends pay for it. He asks [[stephen-strange-doctor-strange|Strange]] to make the world forget, and keeps interrupting. The spell goes wrong and pulls in [[no-way-home-villains-green-goblin-doc-ock-electro-sandman-lizard|five villains]] from other worlds. Peter tries to cure them. The Green Goblin kills his aunt [[may-parker|May]]." },
            { id: "peter-forgotten", h: "Everyone forgets Peter Parker", who: ["peter-parker-spider-man-tom-holland", "stephen-strange-doctor-strange"],
              text: "Two Spider-Men from other worlds, [[peter-parker-spider-man-tobey-maguire|Tobey Maguire's]] and [[peter-parker-spider-man-andrew-garfield|Andrew Garfield's]], help him cure the villains. But the sky is tearing open. To close it, Peter has Strange make everybody forget him, [[mj-michelle-jones-watson|MJ]] and [[ned-leeds|Ned]] too. He goes to see her at work, and decides not to tell her." },
          ] },
          { t: "doctor-strange-in-the-multiverse-of-madness", when: "Late 2024", events: [
            { id: "wanda-hunts-america", h: "Wanda goes looking for a world with her sons",
              text: "A book of dark magic, the Darkhold, has shown [[wanda-maximoff-scarlet-witch|Wanda]] that her boys are alive on other Earths. She wants the power of [[america-chavez|America Chavez]], a girl who can open doors between worlds, and she'll kill to get it. [[stephen-strange-doctor-strange|Strange]] and America run. On Earth-838 Wanda wipes out [[earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x|its heroes]], and Strange learns what happens when two worlds collide." },
            { id: "wundagore-falls", h: "Wanda brings the mountain down", who: ["wanda-maximoff-scarlet-witch", "stephen-strange-doctor-strange", "america-chavez"],
              text: "America sends her to the boys, and they're terrified of her. That stops Wanda. She destroys the Darkhold in every world and pulls Mount Wundagore down on top of herself. Soon after, [[clea|Clea]] tells Strange that he has caused a collision of his own, and he goes with her to fix it." },
          ] },
          { t: "hawkeye", when: "December 2024", events: [
            { id: "ronin-suit", h: "Kate Bishop puts on the wrong suit",
              text: "[[kate-bishop-hawkeye|Kate]] picks up the Ronin costume at an illegal auction, and everyone who hates Ronin comes after her. [[clint-barton-hawkeye|Clint]] has to help before he can go home for Christmas. [[yelena-belova|Yelena]] is there to kill him, because [[valentina-allegra-de-fontaine|Valentina]] told her he got [[natasha-romanoff-black-widow|Natasha]] killed. He tells her how her sister really died, and she lets him live." },
            { id: "maya-shoots-fisk", h: "Maya shoots Wilson Fisk", who: ["clint-barton-hawkeye"],
              text: "[[maya-lopez-echo|Maya]] learns from Clint who sent Ronin to her father: the man who brought her up. She finds [[wilson-fisk-kingpin|Fisk]] on the street and shoots him in the eye. He survives." },
          ] },
        ] },
      ],
    },

    /* ==================== 2025 ==================== */
    {
      id: "new-faces", name: "New faces", years: "2025", tab: "2025", face: "shuri-black-panther",
      line: "With the first Avengers gone, new heroes turn up one at a time, from Jersey City to Oklahoma.",
      stops: [
        { y: 2025, label: "2025", items: [
          { t: "moon-knight", when: "Spring 2025", events: [
            { id: "ammit-freed", h: "Ammit gets out, and goes back in",
              text: "[[marc-spector-moon-knight|Marc Spector]] fights for [[khonshu|Khonshu]], the Egyptian god of the moon. He shares his body with Steven Grant, a shy gift-shop worker in London who has no idea. The cult leader [[arthur-harrow|Arthur Harrow]] sets Ammit free in Egypt. Marc, Steven and Marc's wife, [[layla-el-faouly-scarlet-scarab|Layla]], trap her inside Harrow, and a third man in Marc's head, Jake Lockley, shoots them both." },
          ] },
          { t: "black-panther-wakanda-forever", when: "Spring 2025", events: [
            { id: "namor-attacks", h: "Namor floods Wakanda",
              text: "[[t-challa-black-panther|T'Challa]] has been dead for a year, and everyone wants vibranium. A machine built by a student, [[riri-williams-ironheart|Riri Williams]], finds some on the ocean floor. [[namor|Namor]] comes up to protect his people. He wants Riri dead and Wakanda on his side against the world. Wakanda says no, and he attacks. [[ramonda|Queen Ramonda]] drowns saving Riri." },
            { id: "shuri-panther", h: "Shuri becomes the Black Panther", who: ["namor"],
              text: "[[shuri-black-panther|Shuri]] makes the heart-shaped herb again and takes it hoping to see her mother. She gets [[erik-killmonger|Killmonger]] instead, asking if she's there for revenge. She beats Namor, has him at her mercy and offers him peace. Then, in Haiti, she meets her nephew, [[toussaint-t-challa-ii|Toussaint]]." },
          ] },
          { t: "echo", when: "May 2025", events: [
            { id: "maya-goes-home", h: "Maya goes home to Oklahoma",
              text: "[[maya-lopez-echo|Maya]] wants to take over [[wilson-fisk-kingpin|Fisk]]'s business. He turns up alive and offers it to her, if she'll come back. She uses her ancestors' gift to take him back to the night, as a boy, when his father was beating his mother, and tries to help him let it go. He leaves without her. Flying home, he watches the news about New York's race for mayor." },
          ] },
          { t: "she-hulk", when: "Late 2024 to late 2025", events: [
            { id: "jen-she-hulk", h: "Jennifer Walters gets the Hulk's powers",
              text: "Some of [[bruce-banner-hulk|Bruce]]'s blood gets into his cousin [[jennifer-walters-she-hulk|Jen]], a lawyer, in a car crash. She can change whenever she likes and stay herself, and what she'd really like is to do her job. She defends [[emil-blonsky-abomination|Emil Blonsky]], dates [[matt-murdock-daredevil|Matt Murdock]] and deals with a gang of men who hate her online. Bruce comes back from space with a son, [[skaar|Skaar]]." },
          ] },
          { t: "ms-marvel", when: "Fall 2025", events: [
            { id: "kamala-bangle", h: "Kamala Khan finds a bangle and a power",
              text: "[[kamala-khan-ms-marvel|Kamala]], from Jersey City, is Captain Marvel's biggest fan. A bangle from her grandmother lets her make shapes out of light. The people who come after it are from her great-grandmother's world. Her friend Bruno tells her that something in her genes is different, like a mutation. Then she disappears, and [[carol-danvers-captain-marvel|Carol Danvers]] is standing in her bedroom." },
          ] },
          { t: "thor-love-and-thunder", when: "Fall 2025", events: [
            { id: "gorr-kills-gods", h: "Gorr sets out to kill every god",
              text: "[[gorr-the-god-butcher|Gorr]]'s daughter died, and the god he prayed to laughed at him. He steals the children of New Asgard as bait for [[thor-odinson|Thor]]. Thor finds his ex, [[jane-foster-mighty-thor|Jane]], carrying his old hammer. She has cancer. The hammer makes her the Mighty Thor and uses up the strength she needs to get well." },
            { id: "jane-dies", h: "Jane picks up the hammer once more", who: ["jane-foster-mighty-thor", "thor-odinson", "gorr-the-god-butcher"],
              text: "She knows it will kill her, and does it to save Thor. Gorr reaches a being who grants one wish. Instead of wishing the gods dead, he asks for his daughter back. Jane dies and wakes up in Valhalla. Thor brings up the girl, [[love-gorr-s-daughter|Love]]." },
          ] },
          { t: "werewolf-by-night", when: "Probably late 2025", events: [
            { id: "bloodstone-hunt", h: "A werewolf goes to a monster hunt",
              text: "Hunters gather to compete for a magic stone, the Bloodstone. One of them, [[jack-russell-werewolf-by-night|Jack Russell]], is a werewolf himself and has come to free his friend Ted, a swamp monster. [[elsa-bloodstone|Elsa Bloodstone]] helps them get away. The special never says when this happens." },
          ] },
          { t: "ironheart", events: [
            { id: "riri-mephisto", h: "Riri Williams makes a deal",
              text: "[[riri-williams-ironheart|Riri]] is thrown out of MIT and joins a gang in Chicago to pay for her armor. Its leader, [[parker-robbins-the-hood|Parker Robbins]], wears a hood that gives him power, and he got it from [[mephisto|Mephisto]]. Riri takes it from him. Then Mephisto makes her an offer too. Her best friend, who was shot dead years ago, comes back to life." },
          ] },
          { t: "guardians-holiday-special", when: "Christmas 2025", events: [
            { id: "mantis-sister", h: "Mantis tells Quill she's his sister",
              text: "The Guardians run Knowhere now, and [[peter-quill-star-lord|Quill]] is miserable without Gamora. [[mantis|Mantis]] and [[drax|Drax]] kidnap the actor Kevin Bacon to cheer him up. What works is the truth: [[ego|Ego]] was her father too." },
          ] },
        ] },
      ],
    },

    /* ==================== 2026 and 2027 ==================== */
    {
      id: "wrong-people", name: "The wrong people in charge", years: "2026 to 2027", tab: "2026", face: "yelena-belova",
      line: "Thaddeus Ross is president, Wilson Fisk is mayor of New York, and Valentina picks the Avengers.",
      stops: [
        { y: 2026, label: "2026", items: [
          { t: "ant-man-and-the-wasp-quantumania", events: [
            { id: "kang-quantum-realm", h: "The Langs fall into Kang's world",
              text: "[[cassie-lang|Cassie]] builds a device that sends a signal into the Quantum Realm, and it pulls in the whole family. [[janet-van-dyne|Janet]] knows who rules it: [[kang-he-who-remains-variants|Kang the Conqueror]], thrown out of time by other versions of himself. She once stranded him there, and he wants to leave. [[scott-lang-ant-man|Scott]] stops him. Somewhere else, thousands of Kangs take notice." },
          ] },
          { t: "guardians-vol-3", events: [
            { id: "rocket-saved", h: "The Guardians save Rocket",
              text: "[[adam-warlock|Adam Warlock]] nearly kills [[rocket|Rocket]], and a device inside him stops anyone from operating. The [[high-evolutionary|High Evolutionary]] put it there. He made Rocket, and killed his friends, on the way to a perfect species. The Guardians set his other captives free. Then the team breaks up. [[peter-quill-star-lord|Quill]] goes home to his grandfather, and Rocket leads a new one." },
          ] },
          { t: "secret-invasion", events: [
            { id: "skrulls-rebel", h: "The Skrulls stop waiting",
              text: "[[gravik|Gravik]], the orphan from 1997, wants to start a war that will leave Earth to the Skrulls, and his people have replaced officials everywhere. He kills [[maria-hill|Maria Hill]] while wearing [[nick-fury|Fury]]'s face. [[talos|Talos]] dies too. [[james-rhodey-rhodes-war-machine|Rhodey]] has been a Skrull for some time. [[g-iah|G'iah]], Talos's daughter, takes the powers of a whole army of heroes and kills Gravik." },
          ] },
          { t: "the-marvels", events: [
            { id: "marvels-swap", h: "Carol, Monica and Kamala keep swapping places",
              text: "[[dar-benn|Dar-Benn]] is stealing air, water and sunlight for the Kree world, which [[carol-danvers-captain-marvel|Carol]] ruined when she destroyed the mind that ran it. The holes she tears in space link Carol, [[monica-rambeau-photon|Monica]] and [[kamala-khan-ms-marvel|Kamala]], who trade places whenever they use their powers. Monica closes the last hole from the wrong side and wakes up on another Earth. Kamala starts a team, with [[kate-bishop-hawkeye|Kate Bishop]] first." },
          ] },
          { t: "agatha-all-along", events: [
            { id: "witches-road", h: "Agatha walks the Witches' Road",
              text: "A teenager breaks the spell that has kept [[agatha-harkness|Agatha]] in Westview for three years. He wants to walk the Witches' Road, and she knows there's no such place, because it's a song she made up. But he's [[billy-maximoff-wiccan|Billy]], Wanda's son, and his magic makes it real. She gives herself to [[rio-vidal-death|Death]] to save him. Now she's a ghost, helping him look for his brother, [[tommy-maximoff-speed|Tommy]]." },
          ] },
          { t: "daredevil-born-again", part: "Season 1, episode 1", out: 2025, events: [
            { id: "foggy-dies", h: "Bullseye kills Foggy Nelson",
              text: "[[benjamin-poindexter-bullseye|Ben Poindexter]] shoots [[foggy-nelson|Foggy]] outside the bar where he's celebrating with [[matt-murdock-daredevil|Matt]] and [[karen-page|Karen]]. Matt throws Poindexter off a roof and means to kill him. He lives. Matt is so shaken by what he did that he gives up being Daredevil." },
          ] },
          { id: "ross-elected", h: "Thaddeus Ross is elected president", from: ["captain-america-brave-new-world"],
            text: "[[thaddeus-thunderbolt-ross-red-hulk|Ross]] spent years hunting the Hulk and locking up Avengers. He gets to the White House with the help of a prisoner nobody knows about, [[samuel-sterns-the-leader|Samuel Sterns]], who he has promised to set free. He doesn't." },
        ] },
        { y: 2027, label: "2027", items: [
          { t: "daredevil-born-again", part: "Season 1, episodes 2 to 9", out: 2025, events: [
            { id: "mayor-fisk", h: "Mayor Fisk goes after masked heroes",
              text: "[[wilson-fisk-kingpin|Fisk]] has won the election and sets up a police squad to hunt vigilantes. One of its officers murders [[white-tiger-hector-ayala-angela-del-toro|Hector Ayala]], the White Tiger. [[matt-murdock-daredevil|Matt]] puts the suit back on. He works out that it was [[vanessa-fisk|Vanessa]] who had Foggy killed, and still takes a bullet meant for Fisk. Fisk turns off the city's lights, declares martial law and starts filling a secret prison." },
          ] },
          { t: "captain-america-brave-new-world", when: "Five months after Ross's election", events: [
            { id: "red-hulk", h: "The president turns into a red Hulk",
              text: "[[thaddeus-thunderbolt-ross-red-hulk|Ross]] asks [[sam-wilson-captain-america|Sam]] to rebuild the Avengers. [[samuel-sterns-the-leader|Sterns]] takes his revenge: the pills he has made for Ross's heart are full of gamma radiation. Ross loses his temper on live TV and wrecks the White House. Sam calms him down. Ross resigns and goes to prison, and Sterns warns Sam that there are other worlds, and they're coming." },
          ] },
          { t: "thunderbolts", events: [
            { id: "the-void", h: "Yelena walks into the Void",
              text: "[[valentina-allegra-de-fontaine|Valentina]] sends [[yelena-belova|Yelena]], [[john-walker-u-s-agent|John Walker]], [[ava-starr-ghost|Ava]] and [[antonia-dreykov-taskmaster|Antonia]] to kill each other and bury her secrets. Antonia dies. The rest find [[bob-reynolds-sentry-the-void|Bob]], the only survivor of her plan to make her own superhero. The dark half of him swallows New York. Yelena goes in after him, the others follow, and together they bring him back." },
            { id: "new-avengers", h: "Valentina names them the New Avengers", who: ["valentina-allegra-de-fontaine", "yelena-belova", "john-walker-u-s-agent", "ava-starr-ghost", "bob-reynolds-sentry-the-void"],
              text: "With [[alexei-shostakov-red-guardian|Alexei]] and [[bucky-barnes-winter-soldier|Bucky]] they're about to arrest her when she walks them out in front of the press as the New Avengers. They go along with it. Yelena lets her know who's in charge now." },
          ] },
          { t: "wonder-man", when: "2025 to 2027", events: [
            { id: "simon-hides-powers", h: "An actor hides his powers",
              text: "[[simon-williams-wonder-man|Simon Williams]] wants the lead in a remake of an old superhero film, _Wonder Man_. If anyone learns that he has powers of his own, his career is over. [[trevor-slattery|Trevor Slattery]] befriends him, really to spy on him for Damage Control, and ends up going to prison in his place. Simon gets the part, then breaks him out." },
          ] },
          { t: "daredevil-born-again", part: "Season 2", out: 2026, when: "Six months after season 1", events: [
            { id: "matt-in-court", h: "Matt Murdock says it in court",
              text: "[[jessica-jones|Jessica Jones]] joins the fight against the mayor. [[vanessa-fisk|Vanessa]] is hit by a piece of glass meant for Fisk and dies. [[daniel-blake|Daniel Blake]], Fisk's young deputy, lets a reporter go and is killed for it. To win [[karen-page|Karen]]'s trial, [[matt-murdock-daredevil|Matt]] tells the court that he's Daredevil. [[wilson-fisk-kingpin|Fisk]] takes a deal to leave New York, and Matt goes to prison." },
          ] },
          { t: "the-punisher-one-last-kill", events: [
            { id: "ma-gnucci", h: "Frank Castle has nobody left to kill",
              text: "[[frank-castle-punisher|Frank]] has got everyone who had a hand in his family's death, and doesn't know what to live for. Ma Gnucci, whose husband and sons he killed, puts a price on his head, and half the criminals in the city come for it. He could go after her. He saves a family of shopkeepers instead, and decides to carry on." },
          ] },
        ] },
      ],
    },

    /* ==================== Outside time, and other Earths ==================== */
    {
      id: "elsewhere", name: "Meanwhile, elsewhere", years: "Outside time, and on other Earths", tab: "Outside time", face: "loki-2012-variant-god-of-stories",
      line: "These stories don't run on the Avengers' clock. Every one of them leads into Doomsday.",
      stops: [
        { label: "Outside time", items: [
          { id: "multiversal-war", h: "One man wins a war between universes", from: ["loki"],
            text: "In the 31st century a scientist finds other universes, with other versions of himself in them. They share what they know, until some of them want to rule all the rest. [[kang-he-who-remains-variants|One of them]] wins by turning a creature called Alioth on the others and their worlds. He keeps a single line of time, and calls himself He Who Remains." },
          { id: "tva-founded", h: "The TVA starts cutting branches", from: ["loki"],
            text: "[[kang-he-who-remains-variants|He Who Remains]] builds the Time Variance Authority. When somebody strays from what's meant to happen, a new branch of time begins. The TVA arrests that person and erases the branch, so that no other He Who Remains can ever be born. Its people, [[mobius-m-mobius|Mobius]] and [[hunter-b-15-verity-willis|B-15]] among them, were stolen from their own lives and don't know it." },
          { t: "loki", part: "Season 1", out: 2021, when: "After he escapes in 2012", events: [
            { id: "loki-meets-sylvie", h: "Loki is shown how his life ends",
              text: "The TVA plays the [[loki-2012-variant-god-of-stories|Loki]] who got away a film of the rest of his life: his mother's death, which he helps cause, and his own at the hands of [[thanos|Thanos]]. [[mobius-m-mobius|Mobius]] wants him to help catch somebody who's killing agents. It's another Loki, [[sylvie|Sylvie]], who has been running from the TVA since she was a child. They fall in love." },
            { id: "he-who-remains-dies", h: "Sylvie kills He Who Remains", who: ["sylvie", "loki-2012-variant-god-of-stories"],
              text: "At the end of time they find [[kang-he-who-remains-variants|the man behind the TVA]]. He's tired, and offers them his job. If they kill him instead, he says, all his other selves will be back. Loki believes him. Sylvie doesn't care. She kills him, and time branches in every direction at once." },
          ] },
          { t: "what-if", when: "Across the multiverse", events: [
            { id: "watcher-steps-in", h: "The Watcher breaks his oath",
              text: "[[uatu-the-watcher|The Watcher]] sees every one of these worlds and has sworn never to interfere. In one, [[captain-carter-earth-838-peggy|Peggy Carter]] takes the serum instead of Steve. In another, [[ultron|Ultron]] wins, gets all six stones and notices the Watcher. So he picks heroes from several worlds and sends them to stop him." },
          ] },
          { t: "loki", part: "Season 2", out: 2023, events: [
            { id: "victor-timely", when: "1868 and 1893, on a branch", h: "Victor Timely gets a book through the window",
              text: "[[ravonna-renslayer|Ravonna Renslayer]] and [[miss-minutes|Miss Minutes]] drop a TVA handbook into a boy's room in Chicago in 1868. The boy is another version of [[kang-he-who-remains-variants|He Who Remains]], who planned it before he died. Twenty-five years later [[loki-2012-variant-god-of-stories|Loki]] and [[mobius-m-mobius|Mobius]] find him at the World's Fair, showing off a machine nobody there can understand." },
            { id: "god-of-stories", h: "Loki holds all the branches himself", who: ["loki-2012-variant-god-of-stories"],
              text: "The machine that weaves time can't cope with so many branches. Loki goes back to try again and again, for centuries, and it always fails. So he destroys it and takes the dying branches in his own hands. He sits down at the end of time with all of them growing around him like a tree. He wanted a throne all his life. This one keeps everyone alive, and he's alone on it." },
          ] },
          { id: "doom-kills-loki", h: "Doom tears out Loki's heart", from: ["avengers-doomsday"],
            text: "[[victor-von-doom-doctor-doom|Victor von Doom]] of Earth-828 wants revenge for his family. He goes to the end of time, kills [[loki-2012-variant-god-of-stories|Loki]] and takes the World Heart, which held the tree together. The TVA is destroyed, and [[mobius-m-mobius|Mobius]] dies with it. With nobody keeping them apart, universes start to crash into each other." },
        ] },
        { label: "Earth-828", note: "The Fantastic Four's world.", items: [
          { t: "the-fantastic-four-first-steps", when: "1960 to 1965, and four years later", events: [
            { id: "four-astronauts", when: "1960 to 1964", h: "Four astronauts come back changed",
              text: "Cosmic rays hit their ship. [[reed-richards-mister-fantastic|Reed Richards]] can stretch, [[sue-storm-invisible-woman|Sue Storm]] can vanish and make force fields, her brother [[johnny-storm-human-torch|Johnny]] can burst into flame, and [[ben-grimm-the-thing|Ben Grimm]] is made of rock. Four years later they're the most famous people on Earth, and Sue is pregnant." },
            { id: "galactus-comes", h: "Galactus wants their baby", who: ["sue-storm-invisible-woman"],
              text: "The [[shalla-bal-silver-surfer|Silver Surfer]] brings the news that [[galactus|Galactus]] will eat the planet. He offers to spare it in exchange for the child, [[franklin-richards|Franklin]], who's born on the flight home. They refuse. Sue pushes Galactus into a portal and it kills her, and the baby brings her back. Four years later she finds a man in a green cloak talking to her son. It's [[victor-von-doom-doctor-doom|Doom]]." },
          ] },
          { id: "doom-loses-family", h: "Doom loses his wife and son", from: ["avengers-doomsday"],
            text: "[[loki-2012-variant-god-of-stories|Loki]] brings [[steve-rogers|Steve]] and [[peggy-carter|Peggy]] here to hide them. Their arrival sets off a surge in an experiment that [[victor-von-doom-doctor-doom|Doom]] is running, and it kills [[valeria-malachi-von-doom|his family]]. Steve and Peggy have twelve quiet years with their son, [[james-rogers|James]], before they find out." },
        ] },
        { label: "Earth-10005", note: "The X-Men's world, and Deadpool's.", items: [
          { id: "wolverine-1973", when: "1973 and 2023", h: "Wolverine changes the past", from: ["x-men-days-of-future-past"],
            text: "In a ruined 2023, robots called Sentinels have killed nearly all the mutants. The last X-Men send [[logan-wolverine|Logan]]'s mind back to 1973 to prevent the murder that led to them. It works. He wakes up in a new 2023 where his friends are alive, and only he remembers the old one." },
          { t: "deadpool-and-wolverine", when: "2018, then six years later", events: [
            { id: "wade-finds-logan", h: "Deadpool goes looking for a Wolverine",
              text: "The Avengers have turned [[wade-wilson-deadpool|Wade Wilson]] down. Then [[mr-paradox|Mr. Paradox]] of the TVA tells him that his world is dying because its [[logan-wolverine|Logan]] is dead, and that he's going to speed things up. Wade searches other worlds for a new Logan and picks the worst one there is, who let his own X-Men die." },
            { id: "void-heroes", h: "Forgotten heroes fight in the Void", who: ["wade-wilson-deadpool", "logan-wolverine", "mr-paradox"],
              text: "Paradox throws them both into the Void, where the TVA dumps whatever it cuts away. [[cassandra-nova|Cassandra Nova]], Professor X's twin, rules it. [[void-survivors-elektra-blade-x-23|Elektra, Blade, X-23]] and [[remy-lebeau-gambit|Gambit]] help them get out. Wade and Logan destroy Paradox's machine together, and the world is saved, for now." },
          ] },
        ] },
      ],
    },

    /* ==================== Doomsday ==================== */
    {
      id: "doomsday", name: "Doomsday", years: "2028", tab: "2028", face: "victor-von-doom-doctor-doom",
      line: "The last worlds collide. At the end there's one left, and Doom made it.",
      stops: [
        { y: 2028, label: "2028", items: [
          { t: "spider-man-brand-new-day", when: "Four years after No Way Home", events: [
            { id: "jean-grey-new-york", h: "Peter Parker meets Jean Grey",
              text: "Nobody has known who [[peter-parker-spider-man-tom-holland|Peter]] is for four years, and his body has started to change. A telepath, [[jean-grey-mcu|Jean Grey]], takes over one person after another to find out what Damage Control did to her sister [[sara-grey|Sara]]. She sets the [[bruce-banner-hulk|Hulk]] on them. Peter calms him, talks her out of a killing and takes a bullet that [[frank-castle-punisher|Frank Castle]] fired at her. [[ned-leeds|Ned]] remembers him in the end. [[mj-michelle-jones-watson|MJ]] doesn't." },
          ] },
          { t: "visionquest", events: [
            { id: "vision-and-tommy", h: "Vision finds his son",
              text: "The rebuilt [[vision|Vision]] lives and works in a pub in Edinburgh, with memories that don't feel like his. A young thief says he's his son, and he is: Billy put [[tommy-maximoff-speed|Tommy]]'s soul in the body of a boy who was drowning. To protect him from a killer robot, [[jocasta|Jocasta]], Vision has to let out [[ultron|Ultron]], who he has kept locked up in his own head." },
            { id: "ultron-returns", h: "Ultron gets a body, and Wanda wakes up", who: ["vision", "ultron", "tommy-maximoff-speed"],
              text: "Ultron turns on everyone again. Vision traps him in a sitcom, as [[wanda-maximoff-scarlet-witch|Wanda]] once did to a town, until he faces his own grief. It seems to destroy them both. Tommy and [[billy-maximoff-wiccan|Billy]], together at last, bring their father back. On Mount Wundagore a man in a hood wakes Wanda. It's [[victor-von-doom-doctor-doom|Doom]]." },
          ] },
          { id: "ship-with-a-4", when: "Fourteen months after Thunderbolts*", h: "A ship arrives with a 4 on its side", from: ["thunderbolts"],
            text: "[[yelena-belova|Yelena]]'s New Avengers are arguing about [[sam-wilson-captain-america|Sam]], who has Avengers of his own and is suing them over the name. Then they pick up a spacecraft from another dimension. It's the [[reed-richards-mister-fantastic|Fantastic Four]]." },
          { t: "avengers-doomsday", events: [
            { id: "tobeys-earth", h: "The X-Men destroy Spider-Man's world",
              text: "Universes have been colliding since Loki died. The X-Men's Earth is about to hit the one where [[peter-parker-spider-man-tobey-maguire|an older Peter Parker]] is Spider-Man, and [[scott-summers-cyclops|Cyclops]] sends [[logan-wolverine|Logan]] and [[wade-wilson-deadpool|Wade]] to blow it up first. Peter stops them. [[erik-lehnsherr-magneto|Magneto]] sets off the bomb anyway, and Peter and his whole world are gone." },
            { id: "three-earths", joins: ["earth-828", "earth-10005"], h: "Three Earths are left",
              text: "[[reed-richards-mister-fantastic|Reed]] asks his old friend [[victor-von-doom-doctor-doom|Doom]] for help with a plan: a giant cannon on each of the last three Earths, to push them apart. On their own world they find [[steve-rogers|Steve]], at his son [[james-rogers|James]]'s twelfth birthday party. He goes with them to win over [[sam-wilson-captain-america|Sam]]'s Avengers and [[yelena-belova|Yelena]]'s." },
            { id: "loki-found-dead", h: "Thor and Steve find Loki dead", who: ["steve-rogers"],
              text: "[[thor-odinson|Thor]] has dreamed about his brother and goes to look for him, with Steve. At the end of time they find [[loki-2012-variant-god-of-stories|Loki]] with his heart torn out, and the TVA in ruins. They learn who did it, and why. It began with Steve and [[peggy-carter|Peggy]] coming to Earth-828." },
            { id: "doom-takes-cannons", h: "Scott Lang destroys a cannon from inside", who: ["victor-von-doom-doctor-doom"],
              text: "Found out, Doom takes control of two cannons and aims them at the X-Men's Earth. [[sue-storm-invisible-woman|Sue]] and [[namor|Namor]] destroy one. [[scott-lang-ant-man|Scott]] shrinks down inside the other, calls his daughter [[cassie-lang|Cassie]] one last time, and dies when it blows up." },
            { id: "x-men-fall", ends: "earth-10005", h: "The X-Men lose their world", who: ["victor-von-doom-doctor-doom"],
              text: "Doom wakes the Sentinels, which are built to kill mutants. He breaks [[hank-mccoy-beast|Beast]]'s neck, and [[kurt-wagner-nightcrawler|Nightcrawler]] dies of his wounds after getting his friends out. Then Doom turns the last cannon on the world it's standing on. [[scott-summers-cyclops|Cyclops]] stays behind to hold it off while the others escape." },
            { id: "latveria-attack", h: "Sam leads the attack on Latveria", who: ["victor-von-doom-doctor-doom", "peggy-carter"],
              text: "Doom has taken Peggy and [[james-rogers|James]]. [[sam-wilson-captain-america|Sam]], [[bucky-barnes-winter-soldier|Bucky]], [[shuri-black-panther|Shuri]], [[joaquin-torres-falcon|Joaquin]] and [[ben-grimm-the-thing|Ben]] attack his tower, and he drops them all through portals. [[sue-storm-invisible-woman|Sue]] finds the heroes he has been collecting, frozen, with [[wanda-maximoff-scarlet-witch|Wanda]] in the middle. He's been using their powers." },
            { id: "thor-dies", h: "Thor pulls off Doom's mask", who: ["victor-von-doom-doctor-doom"],
              text: "[[thor-odinson|Thor]] prays to [[odin|Odin]] for strength and gets all of it. He has Doom beaten, and rips the mask off. The face underneath is [[tony-stark-iron-man-main-mcu|Tony Stark]]'s. Thor stops for a second, and Doom kills him." },
            { id: "james-sacrificed", h: "Doom takes Steve's son", who: ["victor-von-doom-doctor-doom", "steve-rogers"],
              text: "[[bob-reynolds-sentry-the-void|Bob]], [[professor-charles-xavier|Professor X]], [[yelena-belova|Yelena]] and [[remy-lebeau-gambit|Gambit]] are holding the last two worlds apart, until [[doom-s-witches|Doom's witches]] get to them. His spell needs somebody with a pure heart. He gives it [[james-rogers|James]]. It's his revenge on Steve for the family he lost himself." },
            { id: "battleworld", merges: "earth-828", h: "Doom makes one world out of two", who: ["sue-storm-invisible-woman", "johnny-storm-human-torch", "ben-grimm-the-thing"],
              text: "The last two Earths become Battleworld, and [[victor-von-doom-doctor-doom|Doom]] is its god. The [[reed-richards-mister-fantastic|Fantastic Four]] serve him and don't remember who they were. [[steve-rogers|Steve]] fights in an arena. The people Doom captured are frozen in his vault, or living lives he has made up for them." },
            { id: "stark-solutions", h: "Another Tony Stark falls out of the sky",
              text: "An escape pod marked Stark Solutions crashes on Battleworld. The [[tony-stark-variant-stark-solutions|Tony]] inside got away from an Earth that no longer exists. That's as far as the story goes for now. _Avengers: Secret Wars_ picks it up in December 2027." },
          ] },
        ] },
      ],
    },
  ],

  /* ==================== Other Earths, other clocks ==================== */
  /* id: the world's place on the Multiverse page. No "when" means the film or show doesn't say. */
  worlds: [
    { id: "earth-10005", name: "The X-Men films",
      line: "Wolverine changes 1973, so this world has two histories. _X-Men_, _X2_, _The Last Stand_ and _The Wolverine_ belong to the old one. _Apocalypse_ and _Dark Phoenix_ belong to the new one.",
      items: [
        { t: "x-men-origins-wolverine", when: "1845 to 1979" },
        { t: "x-men-first-class", when: "1944 and 1962" },
        { t: "x-men", when: "About 2000" },
        { t: "x2", when: "About 2003" },
        { t: "x-men-the-last-stand", when: "About 2006" },
        { t: "the-wolverine", when: "About 2013" },
        { t: "x-men-days-of-future-past", when: "1973 and 2023" },
        { t: "x-men-apocalypse", when: "1983" },
        { t: "dark-phoenix", when: "1992" },
        { t: "deadpool" },
        { t: "deadpool-2", when: "2018" },
        { t: "the-new-mutants" },
        { t: "logan", when: "2029" },
      ] },
    { id: "raimi", name: "Tobey Maguire's Spider-Man",
      line: "None of the three films gives a year. This is the world that's destroyed at the start of Doomsday.",
      items: [{ t: "spider-man-2002" }, { t: "spider-man-2" }, { t: "spider-man-3" }] },
    { id: "webb", name: "Andrew Garfield's Spider-Man",
      line: "No years here either. The second film follows on from the first.",
      items: [{ t: "the-amazing-spider-man" }, { t: "the-amazing-spider-man-2" }] },
    { id: "earth-688", name: "Venom's world",
      line: "Sony's films about Spider-Man's enemies. _Madame Web_ comes first by a long way.",
      items: [
        { t: "madame-web", when: "2003, with a start in 1973" },
        { t: "venom" },
        { t: "venom-let-there-be-carnage" },
        { t: "morbius" },
        { t: "venom-the-last-dance" },
        { t: "kraven-the-hunter" },
      ] },
    { id: "x-men-97", name: "The animated X-Men",
      line: "The new series carries on where the old one stopped in 1997.",
      items: [
        { t: "x-men-the-animated-series", when: "The 1990s" },
        { t: "x-men-97", when: "The 1990s, with trips to ancient Egypt and the far future" },
      ] },
    { id: "yfn-spider-man", name: "Your Friendly Neighborhood Spider-Man",
      line: "Another Peter Parker, in the year of Civil War. Here it's Norman Osborn who takes him under his wing, and not Tony Stark.",
      items: [{ t: "your-friendly-neighborhood-spider-man", when: "2016, on another Earth" }] },
    { id: "what-if", name: "The zombie world",
      line: "It branches off from an episode of _What If…?_ in which a virus turns the Avengers into zombies.",
      items: [{ t: "marvel-zombies", when: "Five years after the outbreak, on another Earth" }] },
    { id: "spider-noir", name: "Spider-Noir's New York",
      line: "The only superhero in a New York that never left the Depression.",
      items: [{ t: "spider-noir", when: "1933" }] },
    { id: "spider-verse", name: "The Spider-Verse",
      line: "Miles Morales's two films, and dozens of Earths. Nobody in them gives a year.",
      items: [{ t: "into-the-spider-verse" }, { t: "across-the-spider-verse" }] },
    { id: "blade", name: "Wesley Snipes' Blade",
      line: "The first film starts on the night Blade is born.",
      items: [{ t: "blade-trilogy", when: "1967, then from thirty years later" }] },
    { id: "elektra", name: "The 2003 Daredevil and Elektra",
      line: "Ben Affleck's Matt Murdock, and Jennifer Garner's Elektra, who turns up again in the Void.",
      items: [{ t: "daredevil-2003", when: "1982, then twenty years later" }, { t: "elektra" }] },
    { id: "fox-ff", name: "The 2005 Fantastic Four",
      line: "Chris Evans was their Johnny Storm before he was Captain America.",
      items: [{ t: "fantastic-four-2005" }, { t: "fantastic-four-rise-of-the-silver-surfer" }] },
    { id: "older-films", apart: true, name: "Films that never crossed over",
      line: "Each of these has an Earth to itself.",
      items: [
        { t: "howard-the-duck" },
        { t: "fantastic-four-1994" },
        { t: "hulk-2003" },
        { t: "the-punisher-2004" },
        { t: "ghost-rider", when: "1986, then years later" },
        { t: "punisher-war-zone" },
        { t: "ghost-rider-spirit-of-vengeance" },
        { t: "fantastic-four-2015", when: "Up to 2015" },
      ] },
  ],

  /* ==================== Shows beside the main story ==================== */
  beside: [
    { t: "marvels-agent-carter", when: "1946 and 1947",
      text: "[[peggy-carter|Peggy]] clears [[howard-stark|Howard Stark]]'s name in New York, then takes on a new enemy in Los Angeles. It fits in the middle of the _Agent Carter_ short, before the call about S.H.I.E.L.D." },
    { t: "agents-of-shield", when: "2013 to 2020, and other times",
      text: "[[phil-coulson|Coulson]] is alive again and leading a team. The show keeps up with the films as far as {{avengers-infinity-war|Infinity War}}, then goes its own way, with trips to the future and back to 1931." },
    { t: "inhumans", when: "2017",
      text: "The royal family of a hidden city on the Moon is driven out and lands in Hawaii." },
    { t: "runaways", when: "2017 to 2019",
      text: "Six teenagers in Los Angeles find out that their parents are murderers, and run." },
    { t: "cloak-and-dagger",
      text: "Two teenagers in New Orleans share an accident and wake up with opposite powers. The show doesn't give a year." },
    { t: "helstrom",
      text: "A brother and sister fight demons, and their own mother has been possessed by one. No year is given, and nobody mentions the Avengers." },
  ],

  /* ==================== Dates that don't add up ==================== */
  clashes: [
    { id: "eight-years-later", h: "Homecoming says eight years, and means four",
      text: "A caption in {{spider-man-homecoming|Homecoming}} says that eight years go by between the Battle of New York and the rest of the film. That can't be right, because it would make the film 2020. One of the directors of Infinity War called it wrong, and Marvel's own book about the timeline corrects it to four." },
    { id: "iron-man-2008", h: "Iron Man is in 2008, or 2010",
      text: "Marvel's 2023 book puts {{iron-man|Iron Man}} in 2008, the year it came out. In {{captain-america-civil-war|Civil War}}, Vision says it's been eight years since Tony told the world, which fits. But Marvel's own timeline from 2018 says 2010, and so does Wikipedia's, which this page follows. The Incredible Hulk, Iron Man 2 and Thor move with it: the book has them in 2010, and here they're in 2011." },
    { id: "iron-man-3-year", h: "Iron Man 3 is a year later than it says",
      text: "{{iron-man-3|Iron Man 3}} opens on New Year's Eve 1999 and then jumps thirteen years. That makes it Christmas 2012, which is also what Marvel's timeline from 2018 says. The 2023 book moves it to December 2013, and here it's in 2013 too." },
    { id: "steve-branch", h: "Did Steve start a new timeline or not?",
      text: "The people who made {{avengers-endgame|Endgame}} don't agree. The directors say [[steve-rogers|Steve]]'s life with Peggy was on a new branch, and he crossed back to hand over the shield. The writers say he lived it quietly in the main one, all along. {{avengers-doomsday|Doomsday}} then finds him on another Earth, with a son who's twelve." },
    { id: "panther-before-war-ends", h: "Black Panther starts before Civil War is over",
      text: "[[t-challa-black-panther|T'Challa]] goes home to be crowned soon after his father dies. Marvel's book puts the start of his film before the end of {{captain-america-civil-war|Civil War}}." },
    { id: "strange-takes-a-year", h: "Doctor Strange starts in 2016, or ends there",
      text: "The people who made {{doctor-strange|his film}} said it covers a whole year and ends in late 2016. Marvel's book has it start in late 2016 and run through 2017." },
    { id: "shang-chi-moved", h: "Shang-Chi got moved",
      text: "Disney+ used to list {{shang-chi|Shang-Chi}} after Far From Home. In October 2023, to match the book, it went between WandaVision and The Falcon and the Winter Soldier." },
    { id: "love-and-thunder-when", h: "Nobody is sure about Love and Thunder",
      text: "Marvel's book and Disney+ put {{thor-love-and-thunder|the film}} in late 2025. Critics have pointed out that things said in it don't fit that." },
    { id: "werewolf-when", h: "Werewolf by Night won't say",
      text: "{{werewolf-by-night|The special}} never gives a date. Marvel's book guesses late 2025, and blames magic for not being sure." },
    { id: "thor-and-loki-age", h: "Thor and Loki can't have grown up together",
      text: "In {{avengers-infinity-war|Infinity War}}, [[thor-odinson|Thor]] says he's 1,500 years old. [[odin|Odin]] found the baby [[loki-original|Loki]] in the war of AD 965, so Loki is about 1,050. The films still show them as boys of nearly the same age." },
    { id: "no-more-dates", h: "Marvel has stopped giving dates",
      text: "In January 2026 the showrunner of {{wonder-man|Wonder Man}} said that Marvel asks its writers not to mention any. So the later years here come from lines like \"fourteen months later\", and from the order on Disney+." },
  ],
};
