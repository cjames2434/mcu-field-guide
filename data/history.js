/* Marvel Studios' own history, for history.html. Checked against Wikipedia in December 2026.

   eras: [{ id, name, years, line, events: [{ id, d (date as shown), k, h (heading), t? (title id), text }] }]
     k is one of: film, deal, people, tv
   rights: [{ id, who: [character ids], name, had, back, home?: true (back at Marvel), text }]
   recasts: [{ who: character id, chain: [[actor, title id or "", note?], ...], text }]
   kang: [{ d, h, text }]
   doubles: [{ actor, roles: [[character id or "Name", title id, label?], ...], text? }]
   never: [{ name, years, was, text }]
   people: [{ name, role, text }]
   box: [[title id, worldwide gross in US dollars], ...] in release order

   Text can use _italics_, [[character-id|name]] and {{title-id|title}}. */
window.MCU_HISTORY = {
  short: [
    "In the 1990s Marvel was broke, so it sold other studios the right to film its best-known characters. Those studios kept most of the money the films made.",
    "In 2005 it borrowed $525 million to make its own films with the characters it still had, and put those characters up as security. {{iron-man|Iron Man}} (2008) was the first. Disney bought the company the next year.",
    "It then bought or borrowed back nearly everyone it had sold: Spider-Man on loan from Sony in 2015, and the X-Men and Fantastic Four from Fox in 2019."
  ],

  kinds: { film: "Films", deal: "Deals and rights", people: "People and casting", tv: "Television" },

  eras: [
    {
      id: "for-sale", name: "Everything's for sale", years: "1986–2002",
      line: "Marvel needs cash, and film rights are easy to sell. The studios that buy them keep most of the profit.",
      events: [
        { id: "howard", d: "August 1986", k: "film", t: "howard-the-duck", h: "The first big Marvel film flops", text: "{{howard-the-duck|Howard the Duck}} is the first film on the big screen from a Marvel comic, and it bombs. Over the next ten years most of the famous names are optioned to other studios: the Fantastic Four, the X-Men, Daredevil, the Hulk, the Silver Surfer and Iron Man." },
        { id: "marvel-films", d: "1993", k: "people", h: "Marvel Films opens", text: "Avi Arad, from the toy company ToyBiz, takes charge of a new film arm. By the end of the year he has a deal with 20th Century Fox for the X-Men." },
        { id: "marvel-studios", d: "August 7, 1996", k: "deal", h: "Marvel Studios is formed", text: "The plan is to get films ready in-house, with a script, a director and a cast, then hand the package to a big studio to shoot and release." },
        { id: "bankrupt", d: "December 1996", k: "deal", h: "Marvel goes bankrupt", text: "The company files for bankruptcy protection. It comes out the other side in June 1998, merged with ToyBiz." },
        { id: "blade-1998", d: "August 21, 1998", k: "film", t: "blade-trilogy", h: "Blade works", text: "{{blade-trilogy|Blade}} is the first film Marvel Studios packages for somebody else, in this case New Line Cinema. It makes $131 million with a hero most people had never heard of." },
        { id: "sony-buys", d: "1999", k: "deal", h: "Sony gets Spider-Man for $7 million", text: "The rights had been tangled in lawsuits for years. Sony keeps him for as long as it keeps making films: a new one has to start shooting within three years and nine months of the last, and come out within five years and nine months, or he goes back to Marvel." },
        { id: "x-men-2000", d: "July 14, 2000", k: "film", t: "x-men", h: "X-Men", text: "Fox's {{x-men|X-Men}} makes $296 million. One of the people sent to the set to keep it on track is a young associate producer called Kevin Feige." },
        { id: "spider-man-2002", d: "May 3, 2002", k: "film", t: "spider-man-2002", h: "Spider-Man, and a very small share", text: "{{spider-man-2002|Spider-Man}} makes $822 million for Sony. By one analyst's count, Marvel Studios earns just $62 million from the first two films together." }
      ]
    },
    {
      id: "gamble", name: "The gamble", years: "2003–2008",
      line: "About a dozen people in a small office decide to make their own films, and bet the characters they still own on it.",
      events: [
        { id: "maisel", d: "2003", k: "people", h: "One man's plan", text: "David Maisel tells Arad and Marvel's boss, Ike Perlmutter, that the company should pay for its own films and keep the profits. By 2004 he's president of the studio. Feige is a junior there, writing notes on other studios' scripts." },
        { id: "loan", d: "September 2005", k: "deal", h: "The $525 million loan", text: "Merrill Lynch puts up enough for as many as ten films over eight years. The security is the film rights to ten names: Ant-Man, the Avengers, Black Panther, Captain America, Cloak & Dagger, Doctor Strange, Hawkeye, Nick Fury, Power Pack and Shang-Chi. If the films fail, Marvel loses them." },
        { id: "iron-man-back", d: "November 2005", k: "deal", h: "Iron Man comes home", text: "New Line Cinema lets the rights to [[tony-stark-iron-man-main-mcu|Iron Man]] go. The Hulk follows from Universal in February 2006, though Universal keeps the right to distribute his solo films." },
        { id: "shared-world", d: "2006", k: "people", h: "Feige's big idea", text: "Jon Favreau is hired in April to direct Iron Man. Around this time Feige notices that nobody ever bought the Avengers. He wants to introduce the heroes one by one and then bring them together, the way Stan Lee and Jack Kirby did it in the 1960s." },
        { id: "arad-leaves", d: "May 2006", k: "people", h: "Avi Arad quits", text: "The man who founded the studio argues with Maisel over how fast to make films and which characters could carry one. Perlmutter backs Maisel. Arad leaves, doubting a shared universe will work." },
        { id: "downey", d: "September 2006", k: "people", h: "Robert Downey Jr. gets the part", text: "Marvel's executives don't want him. Favreau and Feige won't let it go, and Favreau leaks to the press that Downey is in talks. Fans love the idea and the executives give in. He's paid $500,000." },
        { id: "iron-man-2008", d: "May 2, 2008", k: "film", t: "iron-man", h: "Iron Man", text: "The first film Marvel paid for itself makes $586 million. After the credits [[nick-fury|Nick Fury]] brings up \"the Avenger Initiative\". Soon after opening weekend Feige is made president of the studio." },
        { id: "hulk-2008", d: "June 13, 2008", k: "film", t: "the-incredible-hulk", h: "The Incredible Hulk", text: "The second film arrives six weeks later and makes $265 million, still the second-lowest total in the series. Tony Stark walks in at the end, so now it's one world." }
      ]
    },
    {
      id: "disney", name: "Disney and the Avengers", years: "2008–2014",
      line: "The plan pays off, Disney buys the company, and the smaller characters start coming back.",
      events: [
        { id: "cheadle", d: "October 2008", k: "people", h: "A new Rhodey", text: "Don Cheadle replaces Terrence Howard for {{iron-man-2|Iron Man 2}}. The two sides tell the story differently." },
        { id: "disney-buys", d: "August 31, 2009", k: "deal", h: "Disney buys Marvel", text: "The price is $4 billion for the whole company, and the sale closes on December 31. Deals already made with other studios stay in place. Maisel leaves once it's done." },
        { id: "marvel-tv", d: "June 2010", k: "tv", h: "Marvel Television opens", text: "A TV arm starts up under writer and producer Jeph Loeb. It goes on to make {{agents-of-shield|Agents of S.H.I.E.L.D.}}, {{marvels-agent-carter|Agent Carter}} and the Netflix shows." },
        { id: "ruffalo", d: "July 2010", k: "people", h: "A new Bruce Banner", text: "Marvel says it won't bring Edward Norton back. Mark Ruffalo takes over for {{the-avengers|The Avengers}}." },
        { id: "avengers-2012", d: "May 4, 2012", k: "film", t: "the-avengers", h: "The Avengers", text: "Four years of setup pays off with $1.52 billion. No Marvel film had passed $1 billion before." },
        { id: "small-returns", d: "2012–2013", k: "deal", h: "The smaller sales are undone", text: "Daredevil comes back from Fox, Blade from New Line, Ghost Rider and Luke Cage from Columbia, and the Punisher from Lionsgate. Most of them turn up next on television." },
        { id: "netflix-order", d: "November 2013", k: "tv", h: "Netflix orders four shows and a team-up", text: "{{marvels-daredevil|Daredevil}}, {{marvels-jessica-jones|Jessica Jones}}, {{marvels-luke-cage|Luke Cage}} and {{marvels-iron-fist|Iron Fist}} will lead to {{marvels-the-defenders|The Defenders}}. The Punisher gets his own show later." },
        { id: "wright-leaves", d: "May 2014", k: "people", h: "Edgar Wright leaves Ant-Man", text: "He'd been developing {{ant-man|Ant-Man}} since 2006, before Iron Man was even shot. He goes three months before filming starts, over \"creative differences\". Peyton Reed directs it instead, and Wright keeps a writing credit." },
        { id: "guardians-2014", d: "August 1, 2014", k: "film", t: "guardians-of-the-galaxy", h: "Guardians of the Galaxy", text: "A film with a talking raccoon and a tree makes $773 million. Marvel had put a _Runaways_ film on hold to concentrate on it." }
      ]
    },
    {
      id: "top", name: "On top of the world", years: "2015–2019",
      line: "Spider-Man joins, Fox's characters come home, and Endgame becomes the highest-grossing film ever.",
      events: [
        { id: "sony-deal", d: "February 2015", k: "deal", h: "Sony shares Spider-Man", text: "{{the-amazing-spider-man-2|The Amazing Spider-Man 2}} had let Sony down. Under the new deal Sony pays for the films, releases them, owns them and has the last word. Feige produces them, and Spider-Man can turn up in Marvel's. Tom Holland is cast that June." },
        { id: "horn", d: "August 2015", k: "people", h: "Feige gets away from Perlmutter", text: "Marvel Studios moves into Walt Disney Studios, and Feige reports to its chairman, Alan Horn. The New York committee that used to weigh in on every film loses nearly all its say. Television stays on Perlmutter's side." },
        { id: "black-panther-2018", d: "February 16, 2018", k: "film", t: "black-panther", h: "Black Panther", text: "It makes $1.35 billion and is the first superhero film nominated for the Best Picture Oscar. It wins three others, for its costumes, production design and score. They're the studio's first." },
        { id: "infinity-war-2018", d: "April 27, 2018", k: "film", t: "avengers-infinity-war", h: "Infinity War", text: "The first superhero film to make more than $2 billion." },
        { id: "gunn", d: "July 2018", k: "people", h: "James Gunn is fired, then isn't", text: "Disney drops him over old jokes on Twitter, and his whole cast stands up for him. By October he's been told in private that he can come back, and it's announced the next March. He makes _The Suicide Squad_ for DC first, so {{guardians-vol-3|Guardians Vol. 3}} doesn't arrive until 2023." },
        { id: "netflix-ends", d: "February 2019", k: "tv", h: "Netflix cancels the last of its Marvel shows", text: "[[matt-murdock-daredevil|Matt Murdock]] and [[wilson-fisk-kingpin|the Kingpin]] aren't seen again until December 2021." },
        { id: "fox-deal", d: "March 20, 2019", k: "deal", h: "Disney buys Fox", text: "First agreed in December 2017, the deal ends up at $71.3 billion. The X-Men, Deadpool and the Fantastic Four belong to Marvel again." },
        { id: "endgame-2019", d: "April 26, 2019", k: "film", t: "avengers-endgame", h: "Endgame", text: "The end of a story told over 22 films. By July it's the highest-grossing film ever, passing _Avatar_. (_Avatar_ takes the record back in 2021 with a re-release in China.)" },
        { id: "spidey-split", d: "August 2019", k: "deal", h: "Spider-Man leaves for a month", text: "Talks over a new deal break down and Marvel Studios walks away. After a month of angry fans the two studios agree after all, with Disney putting in a quarter of the budget for a quarter of the profit." },
        { id: "cco", d: "October 2019", k: "people", h: "Feige takes on television too", text: "He's named chief creative officer of Marvel. In December Marvel Television is folded into his studio, and its last shows are finished there." }
      ]
    },
    {
      id: "too-much", name: "Too much at once", years: "2020–2023",
      line: "A new streaming service needs shows. The studio goes from three titles in 2019 to nine in 2021.",
      events: [
        { id: "covid", d: "March 2020", k: "film", t: "black-widow", h: "Cinemas close", text: "{{black-widow|Black Widow}} is pulled from the calendar and comes out in July 2021. It makes 2020 the first year since 2009 without a Marvel Studios release." },
        { id: "boseman", d: "August 28, 2020", k: "people", h: "Chadwick Boseman dies", text: "He'd been living with colon cancer. Marvel decides not to recast [[t-challa-black-panther|T'Challa]], and {{black-panther-wakanda-forever|Wakanda Forever}} is rewritten around losing him." },
        { id: "disney-plus", d: "January 15, 2021", k: "tv", t: "wandavision", h: "WandaVision opens the Disney+ years", text: "The studio's own series have film actors and film-sized budgets. Four films and five series come out in 2021." },
        { id: "nwh", d: "December 17, 2021", k: "film", t: "spider-man-no-way-home", h: "No Way Home", text: "Three Spider-Men and five old villains make $1.92 billion, the most of any MCU film since Endgame." },
        { id: "netflix-moves", d: "March 16, 2022", k: "tv", h: "The Netflix shows move to Disney+", text: "Netflix's license runs out and Disney takes the shows back. {{daredevil-born-again|Daredevil: Born Again}} is announced four months later." },
        { id: "multiverse-saga", d: "July 2022", k: "film", h: "The Multiverse Saga gets its name", text: "At San Diego Comic-Con, Feige says Phases Four to Six are one story. It'll end with _Avengers: The Kang Dynasty_ and _Avengers: Secret Wars_, and [[kang-he-who-remains-variants|Kang]] is the villain." },
        { id: "quantumania", d: "February 17, 2023", k: "film", t: "ant-man-and-the-wasp-quantumania", h: "Quantumania stumbles", text: "The film meant to launch Kang makes $476 million, less than either Ant-Man film before it." },
        { id: "march-2023", d: "March 2023", k: "people", h: "A very bad month", text: "Jonathan Majors, who plays Kang, is arrested. Victoria Alonso, who ran visual effects and production, is fired. Perlmutter is let go, and Disney breaks up his side of the company." },
        { id: "iger", d: "July 2023", k: "people", h: "\"Diluted focus and attention\"", text: "That's how Disney's boss, Bob Iger, describes what the rush of films and shows did. By 2024 the limit is two films a year, three at most, and two series." },
        { id: "the-marvels-2023", d: "November 10, 2023", k: "film", t: "the-marvels", h: "The Marvels", text: "It makes $206 million, the lowest total of any film in the series." },
        { id: "majors", d: "December 18, 2023", k: "people", h: "Majors is convicted and dropped", text: "He's found guilty of assault and harassment, and Marvel parts ways with him the same day." }
      ]
    },
    {
      id: "doom", name: "Doom", years: "2024–2026",
      line: "Fewer films, a new villain with an old face, and the records start falling again.",
      events: [
        { id: "deadpool-2024", d: "July 26, 2024", k: "film", t: "deadpool-and-wolverine", h: "Deadpool & Wolverine", text: "The only MCU film of 2024 makes $1.34 billion. It's a send-off for Fox's Marvel films, and it makes the MCU the first film series to pass $30 billion." },
        { id: "doom-cast", d: "July 2024", k: "people", h: "Downey comes back as Doom", text: "The news breaks at Comic-Con: _The Kang Dynasty_ is now {{avengers-doomsday|Avengers: Doomsday}}, Robert Downey Jr. is [[victor-von-doom-doctor-doom|Doctor Doom]], and the Russo brothers are directing. Downey had said he'd only do it with them." },
        { id: "three-films", d: "2025", k: "film", h: "Three films, and no big hit", text: "{{captain-america-brave-new-world|Brave New World}} makes $415 million, {{thunderbolts|Thunderbolts*}} $382 million and {{the-fantastic-four-first-steps|First Steps}} $522 million. After that there's no MCU film for a year." },
        { id: "chairs", d: "March 2025", k: "people", h: "Five and a half hours of chairs", text: "Marvel names 26 more of the Doomsday cast on a livestream, one chair at a time. Several are from Fox's X-Men films." },
        { id: "bnd", d: "July 31, 2026", k: "film", t: "spider-man-brand-new-day", h: "Brand New Day", text: "$2.54 billion. It's the third-highest total of all time, and the highest ever in the US and Canada." },
        { id: "encore", d: "September 25, 2026", k: "film", t: "avengers-endgame", h: "Endgame takes the record back", text: "A re-release called _Encore_, with two extra minutes, adds $142.9 million. The new total of $2.94 billion puts it ahead of _Avatar_ again." },
        { id: "doomsday-2026", d: "December 18, 2026", k: "film", t: "avengers-doomsday", h: "Doomsday", text: "It opens with $978 million around the world, the second-biggest opening weekend ever. It's also one of the most expensive films ever made, at an estimated $400 to $500 million." }
      ]
    }
  ],

  rights: [
    { id: "spider-man", who: ["peter-parker-spider-man-tom-holland"], name: "Spider-Man and his villains", had: "Sony, since 1999", back: "Shared since 2015", text: "Sony still owns the films, and its deal covers 856 characters. Marvel Studios produces the Tom Holland films and can use him in its own. It can also put him in short cartoons, but long-form television is Sony's." },
    { id: "x-men", who: ["logan-wolverine", "professor-charles-xavier", "wade-wilson-deadpool"], name: "The X-Men and Deadpool", had: "20th Century Fox, from 1993", back: "March 2019", home: true, text: "They came back when Disney bought Fox. {{deadpool-and-wolverine|Deadpool & Wolverine}} was the first film to make full use of them." },
    { id: "fantastic-four", who: ["reed-richards-mister-fantastic", "ben-grimm-the-thing"], name: "The Fantastic Four", had: "Constantin Film from 1986, then Fox", back: "March 2019", home: true, text: "Constantin made a cheap {{fantastic-four-1994|Fantastic Four}} in 1994 that was never meant to come out. Fox made three more." },
    { id: "hulk", who: ["bruce-banner-hulk"], name: "The Hulk", had: "Universal", back: "February 2006", home: true, text: "Universal missed its deadline for a sequel to {{hulk-2003|Hulk}}. It kept the first claim on distributing any solo Hulk film, which is one reason he hasn't had a second. The rights to {{the-incredible-hulk|The Incredible Hulk}} itself went back to Marvel in June 2023." },
    { id: "namor", who: ["namor"], name: "Namor", had: "Universal, from 2002", back: "In films from 2022", home: true, text: "The old contract took years to untangle. In 2022 Marvel was still saying it couldn't give him a film of his own, because Universal would get to distribute it." },
    { id: "daredevil", who: ["matt-murdock-daredevil", "wilson-fisk-kingpin", "elektra-natchios"], name: "Daredevil and his world", had: "Fox and New Regency", back: "2012", home: true, text: "Three years later he had a Netflix show. The Kingpin is also in Sony's Spider-Man deal, so both studios can use him." },
    { id: "blade", who: ["eric-brooks-blade-mcu"], name: "Blade", had: "New Line Cinema", back: "By 2012", home: true, text: "Marvel has had him back for more than ten years without making his film." },
    { id: "iron-man", who: ["tony-stark-iron-man-main-mcu"], name: "Iron Man", had: "New Line Cinema", back: "November 2005", home: true, text: "He came back just in time. Two and a half years later he launched the studio." },
    { id: "black-panther", who: ["t-challa-black-panther"], name: "Black Panther", had: "Columbia, then Artisan", back: "2005", home: true, text: "Wesley Snipes tried to get a film made at both studios, starting in 1992." },
    { id: "thor", who: ["thor-odinson"], name: "Thor", had: "Columbia", back: "2006", home: true, text: "Artisan also had plans for him around 2000, as a television series." },
    { id: "black-widow", who: ["natasha-romanoff-black-widow"], name: "Black Widow", had: "Lionsgate", back: "2006", home: true, text: "Lionsgate had been working on a film since 2004 and dropped it." },
    { id: "ghost-rider", who: ["luke-cage"], name: "Ghost Rider and Luke Cage", had: "Columbia (Sony)", back: "2013", home: true, text: "Luke Cage went to Netflix. Ghost Rider went to Agents of S.H.I.E.L.D., as Robbie Reyes." },
    { id: "punisher", who: ["frank-castle-punisher"], name: "The Punisher", had: "Artisan, then Lionsgate", back: "2013", home: true, text: "He'd had three films by three different teams, and none of them got a sequel." },
    { id: "ego", who: ["ego"], name: "Ego", had: "20th Century Fox", back: "2016", home: true, text: "A swap. Marvel let Fox change a character's powers for {{deadpool|Deadpool}} (Negasonic Teenage Warhead), and Fox let Marvel have Ego for {{guardians-vol-2|Guardians Vol. 2}}." }
  ],

  recasts: [
    { who: "james-rhodey-rhodes-war-machine", chain: [["Terrence Howard", "iron-man"], ["Don Cheadle", "iron-man-2"]], text: "Howard was the first actor hired for Iron Man and the best paid. For the sequel Marvel wanted to pay him less. He says the offer was far below what his contract promised, and that Downey \"took the money that was supposed to go to me\". _Entertainment Weekly_ reported that Favreau hadn't enjoyed working with him and wanted a smaller part; Howard's publicist said the first film had gone well. Cheadle got a few hours to say yes to a six-film deal." },
    { who: "bruce-banner-hulk", chain: [["Edward Norton", "the-incredible-hulk"], ["Mark Ruffalo", "the-avengers"]], text: "Norton rewrote much of the script for his film and wasn't credited for it. In 2010 Feige said the studio wanted someone with a more \"collaborative spirit\". Norton's agent called that \"purposefully misleading\", and Norton later said it was his own choice. Ruffalo had been the director's first pick back in 2008." },
    { who: "thaddeus-thunderbolt-ross-red-hulk", chain: [["William Hurt", "the-incredible-hulk"], ["Harrison Ford", "captain-america-brave-new-world"]], text: "Hurt played Ross in five films and had been told the plan was to make him the Red Hulk. He died on March 13, 2022. Marvel was rethinking the story when Ford got in touch with Feige about doing a Marvel film." },
    { who: "thanos", chain: [["Damion Poitier", "the-avengers"], ["Josh Brolin", "guardians-of-the-galaxy"]], text: "Poitier turns and smiles at the end of The Avengers, credited only as \"Man #1\". He thought he was there to play a Skrull until the makeup went on. Marvel always meant to cast a bigger name once Thanos had something to do." },
    { who: "red-skull", chain: [["Hugo Weaving", "captain-america-the-first-avenger"], ["Ross Marquand", "avengers-infinity-war"]], text: "Weaving had said he wasn't keen to come back. The Skull is computer-generated in Infinity War, so all Marquand needed was the voice." },
    { who: "howard-stark", chain: [["Gerard Sanders", "iron-man", "in photos"], ["John Slattery", "iron-man-2", "older"], ["Dominic Cooper", "captain-america-the-first-avenger", "younger"]], text: "Sanders is only in the slideshow at the start of Iron Man. After that Slattery and Cooper split the part by age, and both kept coming back." },
    { who: "warriors-three-fandral-volstagg-hogun", chain: [["Josh Dallas", "thor"], ["Zachary Levi", "thor-the-dark-world"]], text: "Fandral took four tries. Levi was the first choice for Thor but had a clash of dates. Stuart Townsend was cast instead and left days before filming. Dallas stepped in, then couldn't do the sequel because of _Once Upon a Time_, and Levi finally got the part." },
    { who: "cassie-lang", chain: [["Abby Ryder Fortson", "ant-man"], ["Emma Fuhrmann", "avengers-endgame"], ["Kathryn Newton", "ant-man-and-the-wasp-quantumania"]], text: "Fortson played her as a child. Fuhrmann played the teenager Scott finds after the Blip, and was sad to hear Newton had been given the part." },
    { who: "billy-maximoff-wiccan", chain: [["Julian Hilliard", "wandavision"], ["Joe Locke", "agatha-all-along"]], text: "There's a story reason for this one. Billy's soul ends up in the body of another boy, William Kaplan." },
    { who: "tommy-maximoff-speed", chain: [["Jett Klyne", "wandavision"], ["Ruaridh Mollica", "visionquest"]], text: "Same reason as his brother. Tommy wakes up as Thomas Shepherd, an orphan in London." },
    { who: "vanessa-fisk", chain: [["Ayelet Zurer", "marvels-daredevil"], ["Sandrine Holt", "", "cast for Born Again, then replaced"], ["Ayelet Zurer", "daredevil-born-again"]], text: "Holt was hired for the first version of Born Again. When Marvel reworked the show, it asked Zurer back." }
  ],
  notRecast: "[[t-challa-black-panther|T'Challa]] is the one part Marvel said it wouldn't recast. After Chadwick Boseman died in 2020, director Ryan Coogler said it \"felt like it was much too soon\".",

  kang: [
    { d: "July 14, 2021", h: "A strong first impression", text: "Jonathan Majors plays He Who Remains in the season finale of {{loki|Loki}}. Marvel hadn't planned to build a saga around Kang. It decides to after seeing this and his work on Quantumania." },
    { d: "July 2022", h: "Two Avengers films announced", text: "_The Kang Dynasty_ is set for May 2025, with Destin Daniel Cretton directing and Jeff Loveness writing. _Secret Wars_ is set for that November." },
    { d: "February 2023", h: "Quantumania", text: "The film that should have made Kang the next Thanos has him lose to Ant-Man. It makes less money than either Ant-Man film before it." },
    { d: "March 2023", h: "The arrest", text: "Majors is arrested in New York and charged with assault and harassment." },
    { d: "Mid-2023", h: "The writer is out", text: "Loveness is gone by May, reportedly because Marvel is already \"moving away\" from Kang. In June both films are put back a year or more." },
    { d: "November 2023", h: "The director is out", text: "Cretton steps down. (He goes on to direct {{spider-man-brand-new-day|Brand New Day}}.) Michael Waldron, who was writing _Secret Wars_, is asked to rewrite this one too." },
    { d: "December 18, 2023", h: "The conviction", text: "Majors is found guilty and fired. Inside Marvel the film is now just called \"Avengers 5\". By February both scripts are being rewritten to shrink Kang's part or cut it." },
    { d: "Spring 2024", h: "Back to Tony Stark", text: "Marvel asks Robert Downey Jr. to play Victor von Doom. He'll do it if Joe and Anthony Russo come back too. Writer Stephen McFeely takes them an idea they like, and they're in talks by July." },
    { d: "July 2024", h: "Doomsday", text: "The new title, the new villain and the old directors are all announced at San Diego Comic-Con. Feige puts it this way: \"He played the most iconic hero. Let's have him play the most iconic villain.\"" },
    { d: "In the story", h: "And Kang?", text: "He isn't in Doomsday. The Council of Kangs from the end of Quantumania is still out there somewhere, on [[kang-he-who-remains-variants|a very long list]] of loose ends." }
  ],

  doubles: [
    { actor: "Robert Downey Jr.", roles: [["tony-stark-iron-man-main-mcu", "iron-man"], ["victor-von-doom-doctor-doom", "avengers-doomsday", "Doctor Doom"]] },
    { actor: "Chris Evans", roles: [["johnny-storm-human-torch-fox-version", "fantastic-four-2005", "Johnny Storm"], ["steve-rogers", "captain-america-the-first-avenger"]], text: "He went back to Johnny Storm for {{deadpool-and-wolverine|Deadpool & Wolverine}}." },
    { actor: "Michael B. Jordan", roles: [["Johnny Storm", "fantastic-four-2015"], ["erik-killmonger", "black-panther", "Killmonger"]] },
    { actor: "Josh Brolin", roles: [["thanos", "guardians-of-the-galaxy"], ["cable", "deadpool-2", "Cable"]], text: "Both films came out within a month of each other: {{avengers-infinity-war|Infinity War}} in April 2018 and Deadpool 2 in May." },
    { actor: "Mahershala Ali", roles: [["Cottonmouth", "marvels-luke-cage"], ["eric-brooks-blade-mcu", "eternals", "Blade"]], text: "His Blade is only ever a voice." },
    { actor: "Gemma Chan", roles: [["Minn-Erva", "captain-marvel"], ["sersi", "eternals"]] },
    { actor: "Michelle Yeoh", roles: [["Aleta Ogord", "guardians-vol-2"], ["Ying Nan", "shang-chi"]] },
    { actor: "Ebon Moss-Bachrach", roles: [["Micro", "marvels-the-punisher"], ["ben-grimm-the-thing", "the-fantastic-four-first-steps", "The Thing"]] },
    { actor: "Ryan Reynolds", roles: [["Hannibal King", "blade-trilogy"], ["wade-wilson-deadpool", "x-men-origins-wolverine", "Deadpool"]] },
    { actor: "Evan Peters", roles: [["Peter Maximoff", "x-men-days-of-future-past"], ["Ralph Bohner", "wandavision"]], text: "The joke in WandaVision is that he turns up claiming to be Pietro." },
    { actor: "Nathan Fillion", roles: [["An alien prisoner (voice)", "guardians-of-the-galaxy"], ["Master Karja", "guardians-vol-3"], ["Headpool (voice)", "deadpool-and-wolverine"]], text: "He was also on film posters as Simon Williams in a scene cut from Guardians Vol. 2, years before {{wonder-man|Wonder Man}}." },
    { actor: "Ralph Ineson", roles: [["A Ravager pilot", "guardians-of-the-galaxy"], ["galactus", "the-fantastic-four-first-steps"]] },
    { actor: "James D'Arcy", roles: [["edwin-jarvis", "marvels-agent-carter"], ["j-a-r-v-i-s", "visionquest"]], text: "First the butler, then the A.I. named after him." },
    { actor: "Ross Marquand", roles: [["red-skull", "avengers-infinity-war"], ["Ultron (voice)", "what-if"], ["Professor X (voice)", "x-men-97"]] },
    { actor: "Alfre Woodard", roles: [["Miriam Sharpe", "captain-america-civil-war"], ["Mariah Dillard", "marvels-luke-cage"]], text: "Both in 2016, and both in the same universe." },
    { actor: "Kenneth Choi", roles: [["Jim Morita", "captain-america-the-first-avenger"], ["Principal Morita", "spider-man-homecoming"]], text: "The principal is a descendant of the Howling Commando, so this one is on purpose." },
    { actor: "Linda Cardellini", roles: [["Laura Barton", "avengers-age-of-ultron"], ["Lylla", "guardians-vol-3"]] },
    { actor: "Laura Haddock", roles: [["An autograph hunter", "captain-america-the-first-avenger"], ["Meredith Quill", "guardians-of-the-galaxy"]] },
    { actor: "David Dastmalchian", roles: [["Kurt", "ant-man"], ["Veb", "ant-man-and-the-wasp-quantumania"]] },
    { actor: "Enver Gjokaj", roles: [["A New York police officer", "the-avengers"], ["Daniel Sousa", "marvels-agent-carter"]] },
    { actor: "Tony Curran", roles: [["Bor, Odin's father", "thor-the-dark-world"], ["Finn Cooley", "marvels-daredevil"], ["Derrik Weatherby", "secret-invasion"]] },
    { actor: "Rhys Ifans", roles: [["The Lizard", "the-amazing-spider-man"], ["Martin Moon", "venom-the-last-dance"]] }
  ],

  never: [
    { name: "James Cameron's Spider-Man", years: "Early 1990s", was: "Carolco Pictures", text: "Cameron wrote a 57-page outline with a more gray-area Peter Parker. The budget went from $15 million to $50 million, Carolco gave up by 1992, and years of lawsuits followed. Some of his ideas made it into the 2002 film." },
    { name: "Wesley Snipes as Black Panther", years: "1992 to the early 2000s", was: "Columbia, then Artisan", text: "Stan Lee joined him on it in 1994 but wasn't happy with the scripts, and some people thought it was about the Black Panther Party. It was never made, and Snipes played {{blade-trilogy|Blade}} instead." },
    { name: "Spider-Man 4", years: "2007–2010", was: "Sony", text: "Sam Raimi and Tobey Maguire's fourth film was due on May 6, 2011. Raimi went through four scripts, didn't like any of them, and told Sony he couldn't make the date. Sony started over with Andrew Garfield." },
    { name: "Edgar Wright's Ant-Man", years: "2006–2014", was: "Marvel Studios", text: "Eight years of work and some test footage. The finished film still carries his story credit." },
    { name: "The Amazing Spider-Man 3 and The Sinister Six", years: "2013–2015", was: "Sony", text: "Sony had dates out to 2018 for two more sequels, plus spin-offs for the Sinister Six, Venom and Black Cat. The 2015 deal with Marvel ended all of it." },
    { name: "Runaways, the film", years: "2008–2010", was: "Marvel Studios", text: "It had a director and a script Feige loved. A committee worried the characters wouldn't sell toys. It became {{runaways|a Hulu series}} in 2017." },
    { name: "Inhumans, the film", years: "2014–2016", was: "Marvel Studios", text: "Announced for July 2019 as part of Phase Three, then taken off the calendar. {{inhumans|The 2017 series}} was a separate project and lasted one season." },
    { name: "Gambit", years: "2014–2019", was: "20th Century Fox", text: "Channing Tatum spent five years attached to it, with a release date as late as March 2020. Disney's purchase of Fox finished it. He finally played [[remy-lebeau-gambit|Gambit]] in {{deadpool-and-wolverine|Deadpool & Wolverine}}." },
    { name: "Avengers: The Kang Dynasty", years: "2022–2024", was: "Marvel Studios", text: "It turned into Doomsday. The whole story is further up this page." },
    { name: "Blade", years: "2019–2026", was: "Marvel Studios", text: "Mahershala Ali asked for the part himself. The film went through two directors and seven writers, lost its date in October 2024, and by July 2026 Ali had moved on. All that's left is his voice at the end of {{eternals|Eternals}}." }
  ],

  people: [
    { name: "Kevin Feige", role: "President of Marvel Studios since 2008", text: "He started as an associate producer on Fox's X-Men and became Arad's second-in-command. The shared universe was his idea, and he has produced every MCU film." },
    { name: "Avi Arad", role: "Founder, left in 2006", text: "He came from ToyBiz and made the deals for Blade, X-Men and Spider-Man. He still produces Spider-Man films." },
    { name: "David Maisel", role: "President, then chairman, 2004–2009", text: "The plan for Marvel to pay for its own films was his." },
    { name: "Ike Perlmutter", role: "Ran Marvel until 2023", text: "He came from ToyBiz, the toy company that merged with Marvel after its bankruptcy. He lost control of the films in 2015 and his job in 2023." },
    { name: "Louis D'Esposito", role: "Co-president since 2009", text: "He ran the studio's budgets and shooting schedules before he was promoted, and produced Doomsday with Feige." },
    { name: "Jon Favreau", role: "Director and actor", text: "He directed the first two Iron Man films, fought for Downey, and plays [[happy-hogan|Happy Hogan]]." },
    { name: "Sarah Halley Finn", role: "Casting director", text: "She has cast nearly every film and series the studio has made. It was her idea for Downey to record an audition tape." },
    { name: "Joe and Anthony Russo", role: "Directors", text: "The Winter Soldier, Civil War, Infinity War, Endgame and Doomsday. Secret Wars is next." },
    { name: "Christopher Markus and Stephen McFeely", role: "Writers", text: "They wrote all three Captain America films with Steve Rogers, plus Infinity War and Endgame. McFeely came back for Doomsday and Secret Wars." },
    { name: "Jeph Loeb", role: "Head of Marvel Television, 2010–2019", text: "Every ABC, Netflix, Hulu and Freeform show of those years was his." },
    { name: "Amy Pascal", role: "Spider-Man producer", text: "She was running Sony's film studio while the 2015 deal was being worked out, and she produces the Tom Holland films with Feige." },
    { name: "Stan Lee", role: "Co-creator of most of the characters", text: "He had a cameo in every film up to Endgame, where a computer makes him young again. He died on November 12, 2018, five months before it came out." },
    { name: "Brad Winderbaum", role: "Head of television, animation and comics", text: "He ran streaming and animation, and since May 2026 the comics as well." }
  ],

  box: [
    ["iron-man", 585796247], ["the-incredible-hulk", 264770996], ["iron-man-2", 623933331], ["thor", 449326618],
    ["captain-america-the-first-avenger", 370569774], ["the-avengers", 1518815515], ["iron-man-3", 1214811252],
    ["thor-the-dark-world", 644783140], ["captain-america-the-winter-soldier", 714421503], ["guardians-of-the-galaxy", 773350147],
    ["avengers-age-of-ultron", 1402809540], ["ant-man", 519311965], ["captain-america-civil-war", 1153337496],
    ["doctor-strange", 677796076], ["guardians-vol-2", 863756051], ["spider-man-homecoming", 880918840],
    ["thor-ragnarok", 853983879], ["black-panther", 1347280838], ["avengers-infinity-war", 2048359754],
    ["ant-man-and-the-wasp", 622674139], ["captain-marvel", 1128274794], ["avengers-endgame", 2942767760],
    ["spider-man-far-from-home", 1132679685], ["black-widow", 379751655], ["shang-chi", 432243292], ["eternals", 402064899],
    ["spider-man-no-way-home", 1922598800], ["doctor-strange-in-the-multiverse-of-madness", 955775804],
    ["thor-love-and-thunder", 760928081], ["black-panther-wakanda-forever", 859208836],
    ["ant-man-and-the-wasp-quantumania", 476071180], ["guardians-vol-3", 845555777], ["the-marvels", 206136825],
    ["deadpool-and-wolverine", 1338073645], ["captain-america-brave-new-world", 415101577], ["thunderbolts", 382436917],
    ["the-fantastic-four-first-steps", 521858728], ["spider-man-brand-new-day", 2540639362], ["avengers-doomsday", 977551677]
  ],
  boxNote: "Worldwide totals in US dollars, including re-releases, from Wikipedia's table in December 2026. They aren't adjusted for inflation. Doomsday's is Box Office Mojo's count after its first weekend, and will keep climbing."
};
