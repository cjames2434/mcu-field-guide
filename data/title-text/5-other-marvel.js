/* Movies & Shows, batch 5: titles added in December 2026. The One-Shots and I Am Groot, the Marvel films
   made by other studios that the guide didn't cover yet, and the rest of Marvel's TV shows.
   Plots were checked against Wikipedia's articles in December 2026.
   Markup: _Title_ = italics, [[character-id|text]] = character link, {{title-id|text}} = title link. */
window.MCU_TITLE_TEXT = Object.assign(window.MCU_TITLE_TEXT || {}, {

  /* ---------- Shorts ---------- */

  "marvel-one-shots": {
    summary: [
      `Five short films, three to fifteen minutes long, that came out on the films' Blu-rays. _The Consultant_ (2011) explains the last scene of {{the-incredible-hulk|The Incredible Hulk}}: S.H.I.E.L.D. didn't want [[emil-blonsky-abomination|the Abomination]] on the Avengers, so [[phil-coulson|Coulson]] sent [[tony-stark-iron-man-main-mcu|Tony Stark]] to annoy [[thaddeus-thunderbolt-ross-red-hulk|General Ross]] into saying no. In _A Funny Thing Happened on the Way to Thor's Hammer_ (2011), Coulson stops a gas-station robbery without putting down his snacks.`,
      `_Item 47_ (2012) follows a broke couple who rob banks with a Chitauri gun left over from the Battle of New York and end up hired by S.H.I.E.L.D. _Agent Carter_ (2013) has [[peggy-carter|Peggy]], stuck behind a desk a year after losing Steve, take a mission alone, and then get the call from [[howard-stark|Howard Stark]] to help run the new S.H.I.E.L.D. In _All Hail the King_ (2014) a man from the real Ten Rings breaks [[trevor-slattery|Trevor Slattery]] out of prison to meet the real Mandarin.`,
    ],
    matters: `_All Hail the King_ is the one that pays off: Trevor turns up as a prisoner of [[xu-wenwu-the-mandarin|Wenwu]], the real Mandarin, in {{shang-chi|Shang-Chi}} seven years later, and again in {{wonder-man|Wonder Man}}.`,
    trivia: [
      `Two of them helped start TV shows: _Item 47_ was part of the idea behind {{agents-of-shield|Agents of S.H.I.E.L.D.}}, and _Agent Carter_ led to {{marvels-agent-carter|its own series}}.`,
      `Taika Waititi's three _Team Thor_ shorts (2016–2018), about [[thor-odinson|Thor]]'s time with a human roommate named Darryl, are now filed with the One-Shots on Disney+.`,
    ],
  },

  "i-am-groot": {
    summary: [
      `Two seasons of five shorts each, a few minutes apiece. Baby [[groot|Groot]] takes his first steps out of his pot, feuds with a bonsai tree, befriends and accidentally flattens a tiny civilization, chases an ice cream truck through space, and blows a hole in the ship while making a drawing of the Guardians for [[rocket|Rocket]].`,
    ],
    matters: `Nothing here feeds into the films. It's a treat.`,
    trivia: [
      `[[uatu-the-watcher|The Watcher]] narrates the last short of season 2.`,
    ],
  },

  /* ---------- Films from other studios ---------- */

  "howard-the-duck": {
    summary: [
      `Howard lives on Duckworld until an experiment on Earth yanks him out of his armchair and drops him in Cleveland. He's taken in by Beverly, a rock singer, and tries to find a way home. A second test of the machine brings something worse: a Dark Overlord of the Universe, which takes over one of the scientists. Howard blasts the creature and destroys the machine to stop more of them coming, giving up his only way back, and becomes the manager of Beverly's band.`,
    ],
    matters: `It was the first Marvel character's film in cinemas since a _Captain America_ serial in 1944, and its failure became a byword for how not to do it. Howard himself came back as a cameo in {{guardians-of-the-galaxy|Guardians of the Galaxy}}.`,
    trivia: [
      `George Lucas was the executive producer.`,
    ],
  },

  "fantastic-four-1994": {
    summary: [
      `Reed Richards, Sue and Johnny Storm and Ben Grimm fly an experimental ship past a comet. A thief called the Jeweler has swapped the diamond meant to shield them for a fake, and they crash back to Earth with powers. Reed's old friend Victor, believed dead in an earlier experiment, is now Doctor Doom. He steals the diamond to power a laser aimed at New York, and Johnny outruns the beam and knocks it off course.`,
    ],
    matters: `It was made on a tiny budget so its producer could keep the film rights, and it was never officially released. It gave the screen its first live-action Doctor Doom, Joseph Culp, and he has a cameo as a congressional aide in {{avengers-doomsday|Avengers: Doomsday}}.`,
  },

  "hulk-2003": {
    summary: [
      `As a boy, Bruce Banner inherited altered DNA from his father David, a scientist who had experimented on himself. David killed Bruce's mother while trying to kill Bruce, and Bruce has blocked the memory out. Years later a lab accident floods Bruce with gamma radiation, and anger turns him into the Hulk. General Ross hunts him, Ross's daughter Betty stands by him, and his father comes back wanting the power for himself.`,
      `David gives himself the power to absorb anything he touches and tries to drain the Hulk. Bruce lets him take everything, and it's too much for him. A year later Bruce is a doctor in the jungle, hiding from the army.`,
    ],
    matters: `The planned sequel turned into a fresh start, {{the-incredible-hulk|The Incredible Hulk}} (2008), the second film in the MCU. This one isn't part of it.`,
    trivia: [
      `Ang Lee edited it with split screens and moving panels, like a comic page, and did the Hulk's motion capture himself.`,
    ],
  },

  "the-punisher-2004": {
    summary: [
      `Undercover FBI agent Frank Castle's last job gets the son of crime boss Howard Saint killed. Saint has Frank's whole family murdered at a reunion in Puerto Rico. Frank survives, moves into a run-down building in Tampa and takes Saint's life apart: he wrecks his business, tricks him into killing his own wife and best friend, and then kills Saint himself.`,
    ],
    matters: `It has no link to the MCU, where [[frank-castle-punisher|Jon Bernthal's Punisher]] starts over with a new story.`,
    trivia: [
      `Much of it comes from the comic _Welcome Back, Frank_ by Garth Ennis, including the neighbors and the fight with the giant Russian.`,
    ],
  },

  "punisher-war-zone": {
    summary: [
      `A new start with a new Punisher, Ray Stevenson. Frank Castle attacks a mob party and throws the vain gangster Billy Russoti into a glass crusher. Russoti lives, stitched together, and calls himself Jigsaw. But one of the men Frank killed was an undercover FBI agent. When Jigsaw goes after the agent's widow and daughter for revenge, Frank, sick with guilt, has to save them.`,
    ],
    matters: `It was the last Punisher film before Marvel got the rights back. The Netflix show used Billy Russo again, as Frank's friend turned enemy.`,
    trivia: [
      `Ray Stevenson also plays Volstagg, one of [[warriors-three-fandral-volstagg-hogun|the Warriors Three]], in the _Thor_ films.`,
    ],
  },

  "fantastic-four-2015": {
    summary: [
      `Teenage inventor Reed Richards is recruited to help build a machine that can cross to another dimension. When the bosses decide to send NASA instead, Reed, Johnny Storm, Victor von Doom and Reed's friend Ben Grimm go without permission. It goes wrong: Victor is lost there, and Reed, Sue, Johnny and Ben come back changed. The army holds and studies them, and uses Ben as a weapon, while Reed runs.`,
      `A year later an expedition finds Victor alive, fused to his suit and able to kill with his mind. He sets out to destroy Earth to protect his new world, and the four work together for the first time to stop him.`,
    ],
    matters: `It flopped, its sequel was canceled, and the rights came to Marvel Studios when Disney bought Fox. {{the-fantastic-four-first-steps|First Steps}} (2025) started again from scratch.`,
    trivia: [
      `Its Johnny Storm, Michael B. Jordan, went on to play [[erik-killmonger|Erik Killmonger]] in {{black-panther|Black Panther}}.`,
      `Director Josh Trank publicly disowned the finished film, which the studio had partly reshot.`,
    ],
  },

  "the-new-mutants": {
    summary: [
      `After something destroys her reservation, Dani Moonstar wakes up in a hospital that seems empty except for Dr. Reyes and four other young mutants: Illyana, Rahne, Sam and Roberto. They think they're being prepared for the X-Men. In fact Reyes works for the Essex Corporation, which wants them as killers. Dani's power is to make people's worst fears real, and when Reyes tries to kill her, it lets loose the Demon Bear. Dani faces it, calms it, and the five walk out.`,
    ],
    matters: `It was the last of Fox's X-Men films, finished after Disney had bought the studio. The Essex Corporation, teased at the end of {{x-men-apocalypse|X-Men: Apocalypse}}, belongs to Mister Sinister in the comics, but he never appeared.`,
    trivia: [
      `Filmed in 2017 and planned for April 2018, it came out in August 2020.`,
    ],
  },

  "ghost-rider": {
    summary: [
      `As a teenager, stunt rider Johnny Blaze sells his soul to Mephistopheles to cure his father's cancer, and his father dies soon after in a stunt anyway. Years later the devil collects: at night, near evil, Johnny turns into the Ghost Rider, a burning skeleton on a burning motorcycle. He's sent to stop Mephistopheles' son Blackheart from claiming a contract worth a thousand evil souls. Johnny wins, refuses to give the power back, and promises to use it against the devil.`,
    ],
    matters: `A new Ghost Rider film, with Ryan Gosling as Johnny Blaze, is set for 2028. Mephistopheles is the comics' [[mephisto|Mephisto]], who has since joined the MCU in {{ironheart|Ironheart}}.`,
    trivia: [
      `Nicolas Cage went on to voice Spider-Man Noir in {{into-the-spider-verse|Into the Spider-Verse}}, and to star in {{spider-noir|Spider-Noir}}.`,
    ],
  },

  "ghost-rider-spirit-of-vengeance": {
    summary: [
      `Johnny Blaze is hiding in Eastern Europe, trying to keep the Rider in check. A monk named Moreau offers to lift the curse if he saves a boy, Danny, whom the devil fathered and means to use as his next body. Johnny learns that the spirit inside him was once an angel of justice, driven mad in Hell. He gets rid of it, takes it back to save Danny, and sends the devil back to Hell. By the end his flames burn blue.`,
    ],
    matters: `Cage didn't want a third film, and Marvel had the rights back by 2013. A different Ghost Rider, Robbie Reyes, then appeared in {{agents-of-shield|Agents of S.H.I.E.L.D.}}`,
    trivia: [
      `Idris Elba, who plays Moreau, is [[heimdall|Heimdall]] in the _Thor_ films.`,
    ],
  },

  "into-the-spider-verse": {
    summary: [
      `Brooklyn teenager Miles Morales is bitten by a radioactive spider just before he sees the Kingpin kill Peter Parker. Kingpin has built a collider to reach other universes and bring back versions of his dead wife and son. It has pulled in other Spider-People: the tired, divorced Peter B. Parker, Gwen Stacy, Spider-Man Noir, Peni Parker and the pig Spider-Ham, and they'll fall apart if they can't get home.`,
      `Miles finds out that his beloved uncle Aaron is Kingpin's enforcer, the Prowler, and loses him when Aaron refuses to kill him. He learns to control his powers, sends the others home, beats Kingpin and becomes his world's Spider-Man.`,
    ],
    matters: `It won the Oscar for Best Animated Feature and made the multiverse easy for everyone to follow, three years before {{spider-man-no-way-home|No Way Home}}. {{venom|Venom}} ran a clip of it after the credits.`,
    trivia: [
      `Mahershala Ali, long attached to play [[eric-brooks-blade-mcu|Blade]], voices Uncle Aaron. Hailee Steinfeld, who voices Gwen, is the MCU's [[kate-bishop-hawkeye|Kate Bishop]].`,
    ],
  },

  "across-the-spider-verse": {
    summary: [
      `Sixteen months later, Miles is hiding his double life from his parents when Gwen comes back. She's secretly tracking the Spot, a scientist full of portals who blames Miles for what he became. Following her, Miles finds the Spider-Society, hundreds of Spider-People led by Miguel O'Hara. Miguel believes some tragedies are "canon events" that have to happen or a universe falls apart, and one of them is coming for Miles's father.`,
      `Miles refuses to accept it and runs. He learns the spider that bit him came from another universe, Earth-42, which was left without a Spider-Man. Trying to get home, he lands on Earth-42 by mistake, where his father is dead and he himself is the Prowler. Gwen gathers a team to find him.`,
    ],
    matters: `The story stops mid-cliffhanger, and _Spider-Man: Beyond the Spider-Verse_ is set for June 18, 2027. In December 2026 Sony hinted at a link to the MCU: its online version of {{spider-man-brand-new-day|Brand New Day}}'s last scene runs straight into footage from _Beyond the Spider-Verse_.`,
    trivia: [
      `Donald Glover, who plays Aaron Davis in {{spider-man-homecoming|Spider-Man: Homecoming}}, appears in live action as a captured Prowler.`,
    ],
  },

  "madame-web": {
    summary: [
      `New York, 2003. Paramedic Cassie Webb nearly drowns and starts seeing moments of the future. She sees a man in a black spider-suit, Ezekiel Sims, killing three teenage girls, Julia, Anya and Mattie, on a train, and gets them away. Ezekiel has dreamed for years that the three will grow up to be the heroes who kill him. He also murdered Cassie's mother in Peru in 1973 over a rare spider. Cassie beats him but is left blind and unable to walk, with a much clearer view of the future.`,
    ],
    matters: `It belongs to Sony's own series, with no link to the MCU. Cassie's work partner is a young Ben Parker, and his sister-in-law Mary gives birth to a baby boy: Peter, though nobody says the name.`,
    trivia: [
      `There's no scene after the credits. The director felt the film had said everything it needed to.`,
    ],
  },

  "kraven-the-hunter": {
    summary: [
      `Sergei Kravinoff, son of a Russian crime lord, is mauled by a lion as a boy and healed by a girl named Calypso with a serum that gives him an animal's senses and strength. He leaves his cruel father and grows up to hunt criminals as Kraven. When a rival criminal who can turn into the Rhino kidnaps his half-brother Dmitri, Kraven kills him, then finds out his father set the whole thing up. He lets a bear deal with his father. A year later Dmitri has taken over the family business and can change his face.`,
    ],
    matters: `It was the last of Sony's films about Spider-Man's enemies without Spider-Man. Dmitri is on his way to being the Chameleon, the first supervillain Spider-Man ever fought.`,
    trivia: [
      `Aaron Taylor-Johnson, who plays Kraven, was also the MCU's [[pietro-maximoff-quicksilver|Pietro Maximoff]].`,
    ],
  },

  /* ---------- TV ---------- */

  "x-men-the-animated-series": {
    summary: [
      `Five seasons and 76 episodes on Fox Kids. The team is Cyclops, Jean Grey, Wolverine, Storm, Rogue, Gambit, Beast, Jubilee, Professor X and Morph. The first season sets them against the Sentinels, Magneto and Apocalypse. The second has Mister Sinister tearing the team apart while Xavier and Magneto are stranded in the Savage Land. The third tells the Phoenix and Dark Phoenix stories.`,
      `In the last episode a dying Xavier says goodbye to each of the X-Men before the alien Shi'ar take him into space to be healed.`,
    ],
    matters: `{{x-men-97|X-Men '97}} picks up where it ended, with many of the same voices. The MCU has borrowed from it too: when [[professor-charles-xavier|Professor X]] appears in {{doctor-strange-in-the-multiverse-of-madness|Multiverse of Madness}}, he arrives in the cartoon's yellow hoverchair to its theme tune.`,
    trivia: [
      `Morph was made up for the show, based on a minor comics character called Changeling.`,
    ],
  },

  "inhumans": {
    summary: [
      `The Inhumans are people with alien-altered genes who live in Attilan, a hidden city on the Moon. Their king is Black Bolt, whose slightest whisper can level a building, so he never speaks. His brother Maximus, who has no powers, leads a coup. The royal family, including Queen Medusa, Karnak, Gorgon and Crystal, escapes to Hawaii with the help of the giant teleporting dog Lockjaw, and gets split up.`,
      `They find each other, go back and beat Maximus, but Attilan is lost. Black Bolt locks his brother in a bunker beneath it, and the Inhumans start again on Earth.`,
    ],
    matters: `It was canceled after eight episodes, but Anson Mount got to play Black Bolt again: another version of him sits on [[earth-838-illuminati-black-bolt-reed-richards-maria-rambeau-professor-x|the Illuminati]] in {{doctor-strange-in-the-multiverse-of-madness|Multiverse of Madness}}.`,
    trivia: [
      `Marvel Studios first planned the Inhumans as a Phase Three film.`,
      `The first two episodes played in IMAX theaters four weeks before the show reached TV.`,
    ],
  },

  "runaways": {
    summary: [
      `Alex, Nico, Karolina, Gert, Chase and Molly walk in on their parents killing a girl. The parents are the Pride, a secret group working for Jonah, an ancient alien who needs lives to stay young. The kids discover their own gifts, from Nico's magic staff to Gert's pet dinosaur, and go on the run. Later seasons bring in Jonah's alien family and the sorceress Morgan le Fay.`,
    ],
    matters: `It was made as part of the MCU, but the films never mention it, and no Avenger ever turns up. A different Nico Minoru is Peter's best friend in {{your-friendly-neighborhood-spider-man|Your Friendly Neighborhood Spider-Man}}.`,
    trivia: [
      `The heroes of {{cloak-and-dagger|Cloak & Dagger}} cross over in season 3.`,
    ],
  },

  "cloak-and-dagger": {
    summary: [
      `The night a Roxxon oil platform collapses in the Gulf of Mexico, two children, Tandy Bowen and Tyrone Johnson, each lose someone and gain powers. They meet again as teenagers in New Orleans. Tandy can make daggers of light and see people's hopes. Tyrone can teleport through darkness and see their fears. Their powers grow when they're together, and they use them to go after Roxxon, a crooked cop and, in season 2, a man who traps the women he abducts.`,
    ],
    matters: `Like {{runaways|Runaways}}, it was made as part of the MCU without ever touching the films. Roxxon, its villain, has been in the background of the MCU since {{iron-man|Iron Man}}.`,
  },

  "helstrom": {
    summary: [
      `Daimon and Ana Helstrom are the children of a serial killer who was more than human, and their mother has been locked up for years with a demon inside her. He teaches ethics and performs exorcisms; she runs an auction house and kills bad people. When something their father started comes back, they have to work together.`,
    ],
    matters: `It was announced as part of the MCU, but by the time it came out its showrunner said it stood alone. It was the last show from Marvel Television, which had been folded into Marvel Studios in December 2019.`,
    trivia: [
      `In the comics he's Daimon Hellstrom, the Son of Satan.`,
    ],
  },

  "spider-noir": {
    summary: [
      `New York, 1933. Ben Reilly is an aging private detective who used to be the Spider, the city's only superhero, until his fiancée was killed. A case about a nightclub singer, Cat Hardy, leads him to the crime boss Silvermane and to a group of war veterans who came home with strange powers, including Flint Marko and Lonnie Lincoln. Ben got his own in the same war. He puts the mask back on, and a cure for the veterans' condition becomes the thing everyone wants.`,
    ],
    matters: `It's set in its own universe, away from the MCU and from the animated films that made Cage's version popular. It was canceled after one season.`,
    trivia: [
      `It was released in two versions, one in black and white and one in color.`,
      `It won five Primetime Emmys.`,
    ],
  },
});
