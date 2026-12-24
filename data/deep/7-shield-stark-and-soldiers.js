/* In depth, part 7 of 10 (added December 2026): the Starks' household, S.H.I.E.L.D., the super-soldiers,
   Hydra, the Red Room, and the Hulk's and Ant-Man's circles.
   Each entry: moments [[title-id, text]], bonds [[character-id, text]], powers, comics, questions[].
   "comics" sections are about the comics, not the films. */
window.MCU_DEEP = Object.assign(window.MCU_DEEP || {}, {

  /* ---------- Tony Stark's circle ---------- */

  "happy-hogan": {
    moments: [
      ["iron-man", `Tony's driver and bodyguard, played by the film's director, Jon Favreau. He takes Tony for a cheeseburger as soon as he's home from Afghanistan.`],
      ["iron-man-2", `Drives onto the Monaco racetrack, into Whiplash, to get Tony his suit. Later he proudly beats one guard while Natasha takes down a hallway of them.`],
      ["iron-man-3", `Now head of security, he tails one of Killian's men and is badly hurt in the explosion at Hollywood's Chinese Theatre. Tony's anger about it makes him give out his home address on TV.`],
      ["spider-man-homecoming", `Ignores nearly every message Peter sends him, until Peter saves the plane full of Avengers gear that Happy was in charge of.`],
      ["avengers-endgame", `Sits with Morgan after her father's funeral and promises her all the cheeseburgers she wants.`],
      ["spider-man-far-from-home", `Gives Peter a jet, a workshop and a pep talk before the last fight with Mysterio.`],
      ["spider-man-no-way-home", `Loses May, then forgets Peter. At the end the two of them stand at her grave as strangers.`],
      ["deadpool-and-wolverine", `In 2018 he interviews [[wade-wilson-deadpool|Wade]] for a place in the Avengers and turns him down.`],
    ],
    bonds: [
      ["tony-stark-iron-man-main-mcu", `His boss and best friend.`],
      ["pepper-potts-rescue", `The other person who kept Tony's life running.`],
      ["peter-parker-spider-man-tom-holland", `The kid he was told to keep an eye on, and came to love.`],
      ["may-parker", `They dated for a while. He took the breakup harder.`],
    ],
    powers: `None. He boxes, drives and worries.`,
    comics: `Created by Stan Lee, Robert Bernstein and Don Heck in _Tales of Suspense_ #45 (1963): a boxer nicknamed "Happy" because he hardly ever smiled. In the comics he marries Pepper Potts, and a machine meant to save his life sometimes turns him into a monster called the Freak.`,
    questions: [
      `Jon Favreau directed the first two _Iron Man_ films and plays Happy. Is Happy his way of staying in the room?`,
    ],
  },

  "morgan-stark": {
    moments: [
      ["avengers-endgame", `Tony's reason to stay out of the fight. After his death she watches the message he left, which ends with her own line: "I love you 3000." A scene of a grown-up Morgan meeting her father was filmed, then cut.`],
    ],
    bonds: [
      ["tony-stark-iron-man-main-mcu", `Her father.`],
      ["pepper-potts-rescue", `Her mother.`],
      ["happy-hogan", `The family friend who buys her cheeseburgers, her dad's favorite.`],
    ],
    powers: `None that we know of. She has already found the helmet he made for her mother.`,
    comics: `The comics' Morgan Stark, from _Tales of Suspense_ #68 (1965), is Tony's jealous cousin, a grown man who tries to ruin him. The film kept the name and nothing else.`,
    questions: [
      `Doctor Doom wears her father's face. If they meet in _Secret Wars_, who does she see?`,
    ],
  },

  "howard-stark": {
    moments: [
      ["captain-america-the-first-avenger", `Runs the machine that turns Steve into Captain America, builds his shield and flies him behind enemy lines. Searching for Steve afterwards, he finds the Tesseract instead.`],
      ["marvel-one-shots", `In _Agent Carter_ he phones to say that [[peggy-carter|Peggy]] will be running S.H.I.E.L.D. with him.`],
      ["marvels-agent-carter", `Framed for selling weapons, he goes into hiding and asks Peggy to clear his name.`],
      ["iron-man-2", `An old film holds a message for Tony. The model of his 1974 expo hides the design of a new element, which saves Tony's life.`],
      ["ant-man", `He's in the room in 1989 when [[hank-pym|Hank Pym]] finds out that S.H.I.E.L.D. has been trying to copy his work.`],
      ["captain-america-civil-war", `A 1991 tape shows the Winter Soldier killing him and his wife, Maria, for the super-soldier serum in their car.`],
      ["avengers-endgame", `In 1970 he talks to a stranger about how nervous he is to become a father. The stranger is his son.`],
    ],
    bonds: [
      ["tony-stark-iron-man-main-mcu", `The son who thought he was never proud of him.`],
      ["peggy-carter", `They founded S.H.I.E.L.D. together.`],
      ["steve-rogers", `His wartime friend. He spent years looking for him.`],
      ["edwin-jarvis", `His butler.`],
      ["hank-pym", `Quit S.H.I.E.L.D. when he caught it trying to copy his shrinking particle.`],
      ["bucky-barnes-winter-soldier", `Killed him while under Hydra's control.`],
    ],
    powers: `None. He was one of the great inventors of his century, and knew it.`,
    comics: `Created by Archie Goodwin and Don Heck in _Iron Man_ #28 (1970). In the comics he's a hard-drinking father who is cruel to Tony, and he and Maria die in a car crash that turns out not to be an accident.`,
    questions: [
      `Almost everything in the MCU goes back to something Howard built or found. How much of the damage is his fault?`,
    ],
  },

  "edwin-jarvis": {
    moments: [
      ["marvels-agent-carter", `Drives Peggy's getaways through two seasons, usually while complaining. In season 2 his wife, Ana, is shot because of the case, and he goes after the shooter with a gun.`],
      ["avengers-endgame", `Waits by the car for Howard in 1970, the first time one of Marvel's TV characters crossed into the films.`],
    ],
    bonds: [
      ["howard-stark", `His employer. Howard got him and Ana out of wartime Europe.`],
      ["peggy-carter", `His partner in adventures he claims not to enjoy.`],
      ["j-a-r-v-i-s", `The A.I. Tony named after him.`],
      ["tony-stark-iron-man-main-mcu", `He was the Starks' butler when Tony was a boy.`],
    ],
    powers: `None. He's a calm driver, a good cook and braver than he looks.`,
    comics: `Created by Stan Lee and Jack Kirby in _Tales of Suspense_ #59 (1964). The comics' Jarvis runs Avengers Mansion for decades, and has been through more invasions than most of the team.`,
    questions: [
      `Agent Carter was cancelled on a cliffhanger. Does his moment in _Endgame_ make the whole show count?`,
    ],
  },

  "j-a-r-v-i-s": {
    moments: [
      ["iron-man", `Runs the house, helps build the suit and warns Tony about the ice.`],
      ["iron-man-2", `Runs the numbers as Tony makes the element that saves his life.`],
      ["the-avengers", `Runs the suit and the tower. He has to tell Tony that nothing can break the barrier around the Tesseract.`],
      ["iron-man-3", `Flies dozens of empty suits to the rescue, then blows them all up as a Christmas present to Pepper.`],
      ["avengers-age-of-ultron", `Torn apart by Ultron, he hides in the internet and guards the nuclear codes. Then he becomes the mind Vision grows from.`],
      ["visionquest", `Lives on in Vision's head as his butler and big brother, and deletes himself to save him.`],
    ],
    bonds: [
      ["tony-stark-iron-man-main-mcu", `The man he looked after for years.`],
      ["vision", `What he became, and later the person he died for.`],
      ["edwin-jarvis", `The butler he's named after.`],
      ["f-r-i-d-a-y", `The A.I. who took over his job.`],
      ["ultron", `Another Stark creation, and his opposite.`],
    ],
    powers: `He can run a house, a company and a small army of armored suits at once, with jokes.`,
    comics: `The name comes from the Avengers' human butler. The A.I. was the film's idea, and the comics borrowed it later.`,
    questions: [
      `Is Vision still partly J.A.R.V.I.S., or did he die twice?`,
    ],
  },

  "f-r-i-d-a-y": {
    moments: [
      ["avengers-age-of-ultron", `Tony loads her into his suit for the battle in Sokovia, in place of J.A.R.V.I.S.`],
      ["captain-america-civil-war", `Studies how Steve fights so that Tony can start beating him.`],
      ["avengers-infinity-war", `Runs Tony's new suit on the way to Titan and in the fight there.`],
      ["avengers-endgame", `Tells Pepper that Tony's life functions are critical. She's the last voice in his armor.`],
      ["marvel-zombies", `Survives with Kamala, Kate and Riri for five years, and is lost getting Kamala out of a battle.`],
      ["visionquest", `Helps Vision learn how to be around people, and faces the fact that she couldn't save Tony.`],
    ],
    bonds: [
      ["tony-stark-iron-man-main-mcu", `The one person she was built to protect.`],
      ["vision", `Her host in _VisionQuest_.`],
      ["j-a-r-v-i-s", `The A.I. she replaced.`],
      ["ultron", `Threw her out of the shared mind, which saved her life.`],
    ],
    powers: `An A.I. who can fly a suit, scan a battlefield and read a man's vital signs at once.`,
    comics: `Created by Mike Grell and Ryan Odagawa in _Iron Man_ vol. 3 #53 (2002). Tony builds her because he doesn't want to hire another secretary, and she appears as the hologram of a girl. Her name comes from Friday in _Robinson Crusoe_.`,
    questions: [
      `Every A.I. Tony made has ended up with feelings. Did he mean that to happen?`,
    ],
  },

  "ho-yinsen": {
    moments: [
      ["iron-man", `Saves Tony's life with a car battery and a magnet, helps him build the first suit, and dies buying him time. His last words tell Tony not to waste his life.`],
      ["iron-man-3", `Seen in 1999, trying to introduce himself to a drunk Tony Stark at a party.`],
    ],
    bonds: [
      ["tony-stark-iron-man-main-mcu", `The man he saved. Everything Tony does later is an answer to him.`],
    ],
    powers: `None: a surgeon and engineer with steady hands.`,
    comics: `He's in Iron Man's first story, _Tales of Suspense_ #39 (1963), by Stan Lee, Larry Lieber and Don Heck. There the cave is in Vietnam, and he's a famous physicist. He dies the same way.`,
    questions: [
      `Tony had everything and Yinsen had already lost his family. Which of them does the film think is the hero?`,
    ],
  },

  "justin-hammer": {
    moments: [
      ["iron-man-2", `Breaks Whiplash out of jail, builds a line of armored drones and sells the military a missile he calls "the Ex-Wife", which fizzles when it matters.`],
      ["marvel-one-shots", `In prison in _All Hail the King_, he can't understand why Trevor Slattery has more fans than he does.`],
      ["what-if", `In a Christmas episode he breaks into Avengers Tower to steal Tony's technology, and is beaten by a [[happy-hogan|Happy Hogan]] who has been turned into a Hulk.`],
    ],
    bonds: [
      ["tony-stark-iron-man-main-mcu", `The rival he copies in everything, down to the entrances.`],
      ["ivan-vanko-whiplash", `The genius he hired and couldn't control.`],
      ["james-rhodey-rhodes-war-machine", `Hammer's guns turned Rhodey's suit into War Machine.`],
    ],
    powers: `None. Money, nerve, and weapons that don't quite work.`,
    comics: `Created by David Michelinie, John Romita Jr. and Bob Layton in _Iron Man_ #120 (1979), and drawn to look like the actor Peter Cushing. In the comics he's a cold old billionaire who rents gear to supervillains for a share of the loot.`,
    questions: [
      `He's alive, in prison, and one of the few people who knows how to build a suit. Why hasn't anyone called him?`,
    ],
  },

  "obadiah-stane-iron-monger": {
    moments: [
      ["iron-man", `Has Tony kidnapped to get his company, rips the arc reactor out of his chest, and fights him in a suit twice the size. He dies in the blast when Pepper overloads the factory's reactor.`],
    ],
    bonds: [
      ["tony-stark-iron-man-main-mcu", `The friend's son he raised in the business, then tried to have killed.`],
      ["howard-stark", `His old partner.`],
      ["pepper-potts-rescue", `Found the proof against him, and pressed the button that killed him.`],
    ],
    powers: `None of his own. The Iron Monger suit is bigger and stronger than Tony's, but it was never tested for ice.`,
    comics: `Created by Dennis O'Neil and Luke McDonnell in _Iron Man_ #163 (1982). In the comics he pushes Tony back into drinking and takes his company from him. He builds the Iron Monger armor for _Iron Man_ #200 (1985), and kills himself with it rather than be arrested.`,
    questions: [
      `He was the MCU's first villain, and he was a friend of the family. How many MCU villains since are really Tony's fault or Tony's friends?`,
    ],
  },

  "ivan-vanko-whiplash": {
    moments: [
      ["iron-man-2", `Cuts Tony's race car in half in Monaco to show the world that Iron Man can bleed. Working for Hammer, he fills the Stark Expo with drones, and blows them all up when he loses.`],
    ],
    bonds: [
      ["tony-stark-iron-man-main-mcu", `The son of the man he blames for his father's ruin.`],
      ["howard-stark", `Had Ivan's father, Anton, sent back to Russia. The two had worked on the arc reactor together.`],
      ["justin-hammer", `Paid him, and never understood him.`],
    ],
    powers: `None. He built an arc reactor of his own, and the electric whips that run on it, in a Moscow apartment.`,
    comics: `The film mixes two old Iron Man enemies: Whiplash, from _Tales of Suspense_ #97 (1968) by Stan Lee and Gene Colan, and the Crimson Dynamo, a Russian scientist named Anton Vanko.`,
    questions: [
      `Was he right about the Starks?`,
    ],
  },

  "aldrich-killian": {
    moments: [
      ["iron-man-3", `Left waiting on a roof by Tony in 1999, he comes back rich and handsome, sells the world a fake terrorist and nearly gets a vice president he owns. Pepper kills him.`],
    ],
    bonds: [
      ["tony-stark-iron-man-main-mcu", `The hero who never turned up.`],
      ["pepper-potts-rescue", `He infected her with Extremis, and she used it on him.`],
      ["trevor-slattery", `The actor he hired to be the Mandarin.`],
      ["xu-wenwu-the-mandarin", `The real leader of the Ten Rings, who didn't enjoy the joke.`],
    ],
    powers: `Extremis: he heals from almost anything, burns through steel and breathes fire.`,
    comics: `He comes from Warren Ellis and Adi Granov's story _Extremis_ (_Iron Man_ vol. 4 #1, 2005), where he's a scientist who sells the treatment and kills himself in the first chapter.`,
    questions: [
      `He made up a villain because people need a face to fear. Did the film's twist work for you?`,
    ],
  },

  "trevor-slattery": {
    moments: [
      ["iron-man-3", `The terrorist who terrified America comes out of the bathroom and turns out to be an actor who has no idea what's going on.`],
      ["marvel-one-shots", `In _All Hail the King_, living like a star in prison until a man from the real Ten Rings comes for him.`],
      ["shang-chi", `Now Wenwu's court jester, with a faceless furry friend called Morris whom he thought he was imagining. He survives the last battle by playing dead.`],
      ["wonder-man", `Out of prison and in debt, he's forced to spy on Simon Williams for Damage Control. He becomes his friend instead, takes the blame for the studio Simon wrecks, and puts the Mandarin on one last time.`],
    ],
    bonds: [
      ["simon-williams-wonder-man", `The first friend he does something brave for.`],
      ["xu-wenwu-the-mandarin", `Meant to execute him, but laughed at his Macbeth.`],
      ["aldrich-killian", `Hired him to play a monster.`],
      ["shang-chi", `They escaped from Wenwu together.`],
    ],
    powers: `None. He's a better actor than anyone gives him credit for.`,
    comics: `Invented for _Iron Man 3_. In the comics the Mandarin is a real supervillain, and the film's twist was so unpopular with some fans that Marvel made _All Hail the King_ to say the real one was still out there.`,
    questions: [
      `He went from a joke to one of the MCU's best friends. Which appearance is his best?`,
    ],
  },

  "simon-williams-wonder-man": {
    moments: [
      ["wonder-man", `Fired from a TV job for overthinking it, he fights for the lead in a remake of his favorite childhood film. He has to hide his powers: Hollywood bans superpowered actors. When he learns that Trevor has been spying on him, he blows up the set. The film is a hit, he breaks Trevor out of prison, and they fly away.`],
    ],
    bonds: [
      ["trevor-slattery", `His acting partner, the first friend to know his secret, and the man who was reporting on him.`],
    ],
    powers: `Great strength, a body that's hard to hurt, flight, and bursts of "ionic" energy that come out when he's upset.`,
    comics: `Created by Stan Lee, Jack Kirby and Don Heck in _The Avengers_ #9 (1964), as a man sent to betray the Avengers who gives his life for them instead. In the comics Ultron used a copy of his mind to build the Vision, and after coming back to life he goes to Hollywood.`,
    questions: [
      `In the comics Vision's mind is a copy of Simon's. Should the two of them ever meet in the MCU?`,
    ],
  },

  /* ---------- S.H.I.E.L.D. ---------- */

  "maria-hill": {
    moments: [
      ["the-avengers", `Runs the Helicarrier, and doubts that Fury's team of misfits will work.`],
      ["agents-of-shield", `Briefs [[phil-coulson|Coulson]]'s newest agent in the first episode, and helps the team when S.H.I.E.L.D. falls.`],
      ["captain-america-the-winter-soldier", `Lets everyone think Fury is dead, breaks Steve, Natasha and Sam out of a Hydra van, and guides them as they bring the new Helicarriers down.`],
      ["avengers-age-of-ultron", `Now working for Stark, she comes to Sokovia with Fury and an old Helicarrier to save the city's people.`],
      ["avengers-infinity-war", `Turns to dust in the street beside Fury.`],
      ["avengers-endgame", `Back from the Snap, she's at Tony's funeral.`],
      ["spider-man-far-from-home", `Not her either. It's Soren, [[talos|Talos]]'s wife, in disguise.`],
      ["secret-invasion", `Comes back to help Fury and is shot by a Skrull wearing his face. He reaches her as she dies.`],
    ],
    bonds: [
      ["nick-fury", `Her boss from start to finish. She was one of the few who told him when he was wrong.`],
      ["gravik", `Killed her.`],
      ["tony-stark-iron-man-main-mcu", `Gave her a job after S.H.I.E.L.D. fell.`],
      ["talos", `His wife, Soren, wore Hill's face all through _Far From Home_.`],
    ],
    powers: `None: a cool head, a good shot and the highest clearance in the room.`,
    comics: `Created by Brian Michael Bendis and David Finch in _New Avengers_ #4 (2005). In the comics she replaces Fury as director of S.H.I.E.L.D., and in _Civil War_ she's the one who orders Captain America's arrest.`,
    questions: [
      `She had been around since 2012, and died at the end of one TV episode to upset Nick Fury. Did she deserve better?`,
    ],
  },

  "phil-coulson": {
    moments: [
      ["iron-man", `The polite agent from the department with the very long name, who keeps trying to get a meeting with Tony.`],
      ["iron-man-2", `Sent to keep Tony at home, he leaves for New Mexico instead and finds a hammer in a crater.`],
      ["thor", `Takes over the desert crater where Mjolnir landed, and questions a very sad god.`],
      ["marvel-one-shots", `Gets shorts of his own. In one he stops a gas station robbery with a bag of flour.`],
      ["the-avengers", `Faces Loki alone with a gun he doesn't know how to use, and is stabbed. Fury covers his Captain America cards in blood to pull the team together.`],
      ["agents-of-shield", `Brought back with alien blood and no memory of it, he leads his own team, dies again at the end of season 5, and comes back once more as a machine.`],
      ["captain-marvel", `In 1995, still a rookie, he finds Fury and Carol on a staircase and lets them go.`],
    ],
    bonds: [
      ["nick-fury", `The boss who trusted him most, and brought him back.`],
      ["steve-rogers", `His childhood hero.`],
      ["loki-original", `Killed him.`],
      ["melinda-may", `His oldest friend, and in the end his love.`],
      ["daisy-johnson-quake", `The recruit who became like a daughter.`],
      ["thor-odinson", `Called him "Son of Coul."`],
    ],
    powers: `None. Patience, good manners and, on TV, a robotic hand.`,
    comics: `He was made up for _Iron Man_ (2008), and became so popular that the comics brought him in four years later, in _Battle Scars_ #6 (2012).`,
    questions: [
      `If _Agents of S.H.I.E.L.D._ counts, the Avengers were never told he came back. Should they have been?`,
    ],
  },

  "melinda-may": {
    moments: [
      ["agents-of-shield", `Talked out of a desk job to fly Coulson's plane, she's the team's best fighter for seven seasons. In the finale she wins the war by making an army of machines feel what their victims feel.`],
    ],
    bonds: [
      ["phil-coulson", `Her partner since the academy.`],
      ["daisy-johnson-quake", `Her student.`],
      ["nick-fury", `Asked her to watch over Coulson and report back.`],
    ],
    powers: `A master of several martial arts. In the last season she can feel other people's emotions by touch.`,
    comics: `Made up for the show by Joss Whedon, Jed Whedon and Maurissa Tancharoen, and later added to the comics.`,
    questions: [
      `She hates "the Cavalry", the nickname everyone admires. What does the show gain by waiting so long to say why?`,
    ],
  },

  "daisy-johnson-quake": {
    moments: [
      ["agents-of-shield", `Starts as Skye, a hacker living in a van. She finds out she's Inhuman, that her father is a monster and her mother is worse, and becomes the most powerful agent S.H.I.E.L.D. has.`],
    ],
    bonds: [
      ["phil-coulson", `The father she chose.`],
      ["melinda-may", `Her teacher.`],
    ],
    powers: `She can send out vibrations strong enough to flatten a building, push herself into the air or stop a bullet. Used too much, they break her own bones.`,
    comics: `Created by Brian Michael Bendis and Gabriele Dell'Otto in _Secret War_ #2 (2004). In the comics too she's the daughter of the villain Mister Hyde. She leads Nick Fury's Secret Warriors, and once ran S.H.I.E.L.D.`,
    questions: [
      `Fans have asked for her in the films for years. Who should she fight for in _Secret Wars_?`,
    ],
  },

  "sharon-carter-power-broker": {
    moments: [
      ["captain-america-the-winter-soldier", `Lives next door to Steve as "Kate", a nurse, on Fury's orders. When Hydra shows itself she's one of the first to pull a gun on Rumlow.`],
      ["captain-america-civil-war", `Speaks at Peggy's funeral, steals back Steve's shield and Sam's wings, and gives up her career for it. She and Steve kiss.`],
      ["the-falcon-and-the-winter-soldier", `Found in Madripoor selling stolen art, she helps Sam and Bucky. Then it turns out she runs the place. She's pardoned, goes back to her old job, and offers its secrets for sale.`],
    ],
    bonds: [
      ["peggy-carter", `Her aunt, and the reason she joined up.`],
      ["steve-rogers", `The hero she helped, and who moved on without her.`],
      ["sam-wilson-captain-america", `Got her pardoned, without knowing what she'd become.`],
      ["karli-morgenthau", `Worked for her, stole from her, and was shot by her.`],
    ],
    powers: `None: a trained spy and fighter with a criminal empire behind her.`,
    comics: `Created by Stan Lee, Jack Kirby and Dick Ayers in _Tales of Suspense_ #75 (1966), as S.H.I.E.L.D.'s Agent 13 and Captain America's great love. She was first written as Peggy's younger sister. After _Civil War_ she's brainwashed into helping to kill him.`,
    questions: [
      `She lost everything for helping Captain America, and nobody came for her. Is the Power Broker's anger fair?`,
    ],
  },

  "sonya-falsworth": {
    moments: [
      ["secret-invasion", `Has Fury kidnapped for a chat, tortures Skrull rebels with a smile, and ends the show offering the most powerful Skrull alive a partnership.`],
    ],
    bonds: [
      ["nick-fury", `An old friend, which doesn't stop her spying on him.`],
      ["g-iah", `Her new partner.`],
      ["gravik", `The rebel she hunts.`],
    ],
    powers: `None, and she doesn't need any.`,
    comics: `She was made up for the show, but the name is old. The Falsworths are the family of the British hero Union Jack in _The Invaders_, and Montgomery Falsworth is one of Captain America's Howling Commandos in _The First Avenger_.`,
    questions: [
      `She and G'iah made a deal to protect both their peoples. Who would be using whom?`,
    ],
  },

  /* ---------- Super-soldiers ---------- */

  "abraham-erskine": {
    moments: [
      ["captain-america-the-first-avenger", `Lets a small, sick young man into the army because he likes his answer to one question. He's shot minutes after the serum works, and points at Steve's heart as he dies.`],
    ],
    bonds: [
      ["steve-rogers", `The man he chose.`],
      ["red-skull", `His first subject, who took the serum by force.`],
      ["howard-stark", `Built the machine for his experiment.`],
      ["peggy-carter", `Worked with him on the project.`],
    ],
    powers: `None. His serum makes people more of what they already are.`,
    comics: `He's in Captain America's first comic, _Captain America Comics_ #1 (1941), by Joe Simon and Jack Kirby, as Professor Reinstein. The name Erskine came decades later.`,
    questions: [
      `"Good becomes great, bad becomes worse." Does the rest of the MCU prove him right?`,
    ],
  },

  "captain-carter-earth-838-peggy": {
    moments: [
      ["what-if", `Steve is shot before the experiment, so Peggy takes the serum. He fights beside her in an early suit of armor, the Hydra Stomper. The Watcher recruits her against an Ultron who has all six Infinity Stones. She stops Strange Supreme from tearing the multiverse apart, and in the last episode she dies to save the Watcher himself.`],
      ["doctor-strange-in-the-multiverse-of-madness", `The live-action version, from Earth-838, sits with the Illuminati and says "I could do this all day." Wanda kills her with her own shield.`],
    ],
    bonds: [
      ["steve-rogers", `The love she lost, in every version.`],
      ["peggy-carter", `The Peggy of the main films.`],
      ["uatu-the-watcher", `Broke his rules to ask for her help, and stood trial for it.`],
      ["kahhori", `Fought beside her against Strange Supreme and the other Watchers.`],
      ["wanda-maximoff-scarlet-witch", `Killed the Earth-838 version.`],
    ],
    powers: `The super-soldier serum: strength, speed and stamina at the edge of what a human can do, and a round shield with a Union Jack.`,
    comics: `A Captain America Peggy first turned up in the game _Marvel Puzzle Quest_, then in the comic _Exiles_ (2018). The show's Captain Carter was popular enough to get a comic of her own.`,
    questions: [
      `Doomsday has a Peggy too, frozen in Doom's vault. Could she be the next one to pick up a shield?`,
    ],
  },

  "isaiah-bradley": {
    moments: [
      ["the-falcon-and-the-winter-soldier", `Tells Sam that America will never let a Black man be Captain America. In the last episode Sam brings him to the museum, where his story now has a statue.`],
      ["captain-america-brave-new-world", `A song on a phone makes him shoot at the president. Back in prison and scared, he's cleared when Sam finds the man who did it to him.`],
    ],
    bonds: [
      ["sam-wilson-captain-america", `The young man he tried to warn off, now a friend.`],
      ["bucky-barnes-winter-soldier", `They fought in Korea in 1951. Isaiah tore off half of his metal arm.`],
      ["samuel-sterns-the-leader", `Took control of his mind.`],
    ],
    powers: `The serum still works in him. In his eighties he can throw a tin hard enough to stick in a wall.`,
    comics: `He comes from _Truth: Red, White & Black_ (2003), by Robert Morales and Kyle Baker, in which the army tests the serum on Black soldiers. The writers had the real Tuskegee syphilis study in mind.`,
    questions: [
      `He told Sam no self-respecting Black man would want the shield. Did Sam change his mind, or only his mood?`,
    ],
  },

  "karli-morgenthau": {
    moments: [
      ["the-falcon-and-the-winter-soldier", `Steals the serum from the Power Broker for herself and her friends, and robs banks to feed people in refugee camps. She crosses a line when she blows up a building with guards inside.`],
    ],
    bonds: [
      ["sam-wilson-captain-america", `The only one who tried to talk to her, and who carried her body out.`],
      ["sharon-carter-power-broker", `Her old boss. Killed her.`],
      ["john-walker-u-s-agent", `She killed his best friend, by accident, and he murdered one of hers in public.`],
    ],
    powers: `A remade super-soldier serum.`,
    comics: `She's based on Karl Morgenthau, the Flag-Smasher, created by Mark Gruenwald and Paul Neary in _Captain America_ #312 (1985), who thinks nations are the cause of every war.`,
    questions: [
      `The world was easier for some people while half of everyone was gone. What should the governments have done for them?`,
    ],
  },

  "ruth-bat-seraph": {
    moments: [
      ["captain-america-brave-new-world", `The president's head of security starts out in Sam's way. Sent to lock down Sterns's prison, she sees what was done to Isaiah and helps Sam and Joaquin instead.`],
    ],
    bonds: [
      ["thaddeus-thunderbolt-ross-red-hulk", `Her boss, whom she won't lie for.`],
      ["sam-wilson-captain-america", `Suspect first, then ally.`],
      ["natasha-romanoff-black-widow", `They came out of the same Red Room, though they never meet on screen.`],
    ],
    powers: `None, but she has Black Widow training.`,
    comics: `She's the comics' Sabra, an Israeli Mossad agent and mutant created by Bill Mantlo and Sal Buscema, first seen in _The Incredible Hulk_ #250 (1980). The film dropped the codename and the powers, and gave her a Red Room past instead.`,
    questions: [
      `The film kept little of the comics' character but her name. Was it worth using?`,
    ],
  },

  "seth-voelker-sidewinder": {
    moments: [
      ["captain-america-brave-new-world", `Steals the MCU's first adamantium, isn't paid for it, and comes after Sam to get his own back.`],
    ],
    bonds: [
      ["sam-wilson-captain-america", `Beat him twice.`],
      ["samuel-sterns-the-leader", `The buyer who never paid.`],
    ],
    powers: `None: a patient, well-armed mercenary.`,
    comics: `Created by Mark Gruenwald, Ralph Macchio and George Pérez in _Marvel Two-in-One_ #64 (1980). In the comics he starts the Serpent Society, a group of snake-themed crooks that he runs like a trade union.`,
    questions: [
      `Should the MCU bring in the rest of the Serpent Society, snake costumes and all?`,
    ],
  },

  /* ---------- Hydra ---------- */

  "arnim-zola": {
    moments: [
      ["captain-america-the-first-avenger", `The Red Skull's nervous scientist, caught on a train and talked into betraying him.`],
      ["marvels-agent-carter", `The first season's last scene puts him in a cell with a man who can control minds, and hints at how the Winter Soldier was made.`],
      ["captain-america-the-winter-soldier", `Talks to Steve and Natasha from a room full of 1970s computers, and tells them that Hydra has been running inside S.H.I.E.L.D. for seventy years.`],
    ],
    bonds: [
      ["red-skull", `The master he feared.`],
      ["bucky-barnes-winter-soldier", `Zola experimented on him, which is how he survived the fall.`],
      ["alexander-pierce", `The leader of the Hydra he helped rebuild.`],
      ["howard-stark", `Zola says Hydra had him killed.`],
    ],
    powers: `None in life. As a computer program he wrote the formula that would have picked Hydra's targets.`,
    comics: `Created by Jack Kirby in _Captain America_ #208 (1977): a scientist whose face is on a screen in his chest. The film's first shot of him, his face blown up in a piece of glass, is a wink at it.`,
    questions: [
      `S.H.I.E.L.D. hired him because he was useful. Was that Peggy's and Howard's worst mistake?`,
    ],
  },

  "alexander-pierce": {
    moments: [
      ["captain-america-the-winter-soldier", `Charming, respected and Fury's old friend, he has Fury shot, orders Steve's arrest, and is ready to kill twenty million people to make the world safe.`],
      ["avengers-endgame", `Seen in 2012, trying to take the Tesseract from Tony and Thor.`],
    ],
    bonds: [
      ["nick-fury", `He promoted Fury to run S.H.I.E.L.D. Fury killed him.`],
      ["bucky-barnes-winter-soldier", `Hydra's weapon, which he used and had wiped.`],
      ["steve-rogers", `The one man he couldn't talk round.`],
      ["brock-rumlow-crossbones", `His man inside the strike team.`],
    ],
    powers: `None: power, and a good suit.`,
    comics: `The comics' Alexander Pierce, from _Nick Fury vs. S.H.I.E.L.D._ #3 (1988) by Bob Harras and Paul Neary, is a loyal agent and one of the good guys.`,
    questions: [
      `Robert Redford made his name in 1970s films about people who find out their government is lying. Why cast him as the liar?`,
    ],
  },

  "brock-rumlow-crossbones": {
    moments: [
      ["captain-america-the-winter-soldier", `Fills an elevator with agents to take Steve, and loses. Later a Helicarrier lands on him.`],
      ["captain-america-civil-war", `Scarred and masked in Lagos, he tells Steve that Bucky remembered him, then sets off his bomb.`],
      ["avengers-endgame", `In 2012 Steve gets the scepter from him in the same elevator with two words: "Hail Hydra."`],
      ["what-if", `In a world where [[peggy-carter|Peggy Carter]] took the serum, he's on her side, guarding Bucky Barnes from a brainwashed Steve Rogers.`],
    ],
    bonds: [
      ["steve-rogers", `The man he worked with, and hates.`],
      ["alexander-pierce", `His real boss.`],
      ["wanda-maximoff-scarlet-witch", `Moved his explosion, and was blamed for it.`],
      ["bucky-barnes-winter-soldier", `He was one of the men who handled him.`],
    ],
    powers: `None: training, and later gauntlets that hit like a truck.`,
    comics: `Created by Mark Gruenwald and Kieron Dwyer in _Captain America_ #359 (1989), as a mercenary who works for the Red Skull. He takes part in the killing of Captain America after _Civil War_.`,
    questions: [
      `One man with a bomb split the Avengers in two. Would the Accords have happened without Lagos?`,
    ],
  },

  "wolfgang-von-strucker": {
    moments: [
      ["captain-america-the-winter-soldier", `In the mid-credits scene, shows off Loki's scepter and the only two volunteers who lived: "the twins."`],
      ["avengers-age-of-ultron", `Surrenders to the Avengers in minutes, and is killed in his cell. Ultron leaves the word "PEACE" on the wall.`],
    ],
    bonds: [
      ["wanda-maximoff-scarlet-witch", `One of his two successes.`],
      ["pietro-maximoff-quicksilver", `The other one.`],
      ["ultron", `Killed him to send a message.`],
    ],
    powers: `None on screen.`,
    comics: `Created by Stan Lee and Jack Kirby in _Sgt. Fury and his Howling Commandos_ #5 (1964). In the comics Baron Strucker is Hydra's founder and most famous leader, with a monocle and a clawed steel glove.`,
    questions: [
      `One of Hydra's biggest names was gone in ten minutes. Waste, or a good joke about how strong the Avengers had become?`,
    ],
  },

  /* ---------- The twins' family ---------- */

  "pietro-maximoff-quicksilver": {
    moments: [
      ["captain-america-the-winter-soldier", `Seen for the first time in a HYDRA cell next to his sister's, a blur bouncing off the walls.`],
      ["avengers-age-of-ultron", `Runs rings around the Avengers, changes sides with his sister, and takes a jet's worth of bullets meant for Hawkeye and a boy. His last words are a joke: "You didn't see that coming."`],
      ["wandavision", `A stranger with the wrong face turns up at Wanda's door as Pietro. He's a local man under Agatha's control.`],
    ],
    bonds: [
      ["wanda-maximoff-scarlet-witch", `His twin. He's twelve minutes older, as he likes to remind her.`],
      ["clint-barton-hawkeye", `Saved his life. Clint named a son after him.`],
      ["ultron", `The leader they followed until they saw his plan.`],
      ["tommy-maximoff-speed", `The nephew he never met, with the same power.`],
    ],
    powers: `He moves faster than the eye can follow, but he tires, and he isn't bulletproof.`,
    comics: `Created by Stan Lee and Jack Kirby in _The X-Men_ #4 (1964), as one of Magneto's Brotherhood. For decades he and Wanda were Magneto's children. Fox and Marvel both had film rights to him, which is why two Quicksilvers came out within a year of each other.`,
    questions: [
      `Vision, Ultron and Wanda have all come back from the dead. Why not Pietro?`,
    ],
  },

  "tommy-maximoff-speed": {
    moments: [
      ["wandavision", `Born, grown to ten years old in a week, and gone when Wanda takes the Hex down.`],
      ["doctor-strange-in-the-multiverse-of-madness", `Another world's Tommy. He and Billy throw their toys at Wanda when she comes to take them.`],
      ["agatha-all-along", `At the end of the Witches' Road, Billy finds his brother's soul a new home: a boy who has just drowned.`],
      ["visionquest", `Living as Thomas Shepherd, a thief in London who's afraid of water, he finds his father, learns to use his speed and helps bring Vision back from the dead, twice.`],
    ],
    bonds: [
      ["vision", `His father. It takes them a whole series to say it.`],
      ["billy-maximoff-wiccan", `His twin.`],
      ["wanda-maximoff-scarlet-witch", `Their mother, frozen in Doom's vault.`],
      ["pietro-maximoff-quicksilver", `The uncle whose power he has.`],
      ["ultron", `Had a talk with him in a pub, then let him be kidnapped.`],
    ],
    powers: `Super-speed. He can also shake himself through walls and pass energy on.`,
    comics: `Tommy Shepherd was created by Allan Heinberg and Jim Cheung in _Young Avengers_ #10 (2006). There too he and Billy are strangers who find out they're twins, reborn from Wanda's lost children.`,
    questions: [
      `The twins are back, their father is back, and their mother is in Doom's hands. Will the family get one scene together?`,
    ],
  },

  /* ---------- The Red Room ---------- */

  "melina-vostokoff": {
    moments: [
      ["black-widow", `Played mother to Natasha and Yelena in Ohio for three years. Two decades later she shows them how she controls minds, on a pig, then helps them destroy the place she did it for.`],
      ["marvel-zombies", `Uses mind-controlled zombies to guard a base in Ohio, and dies there so the others can escape.`],
    ],
    bonds: [
      ["alexei-shostakov-red-guardian", `Her pretend husband, and maybe not so pretend.`],
      ["natasha-romanoff-black-widow", `The daughter she gave up.`],
      ["yelena-belova", `The daughter who believed it was all real.`],
      ["general-dreykov", `Her boss.`],
    ],
    powers: `Black Widow training, and a scientist's mind.`,
    comics: `In the comics Melina Vostokoff is Iron Maiden, an armored enemy of Black Widow created by Ralph Macchio and George Pérez in _Marvel Fanfare_ #11 (1983).`,
    questions: [
      `She built the mind control. Does helping at the end make up for it?`,
    ],
  },

  "antonia-dreykov-taskmaster": {
    moments: [
      ["black-widow", `Behind the skull mask is the girl Natasha thought she had killed. Freed at last, her first question is whether her father is gone.`],
      ["thunderbolts", `Sent to a vault with three other agents to kill one another, she's shot by Ghost almost as soon as it starts.`],
    ],
    bonds: [
      ["general-dreykov", `Her father, who put a chip in her neck.`],
      ["natasha-romanoff-black-widow", `The assassin whose bomb hurt her, and who came back to free her.`],
      ["ava-starr-ghost", `Killed her.`],
    ],
    powers: `She can copy any fighting style after seeing it once, including Captain America's and Black Panther's.`,
    comics: `The comics' Taskmaster is Tony Masters, a wisecracking mercenary who trains other villains' henchmen. David Michelinie and George Pérez created him in _The Avengers_ #195 (1980).`,
    questions: [
      `She was on the poster for _Thunderbolts*_ and died in the first act. Clever trick, or a waste?`,
    ],
  },

  "general-dreykov": {
    moments: [
      ["black-widow", `Brags to Natasha that he can move the world with his Widows, and that a chemical makes it impossible for them to hurt him. She breaks her own nose so she can't smell it. He dies when Yelena blows up his plane.`],
    ],
    bonds: [
      ["natasha-romanoff-black-widow", `The one who got away, and thought she'd killed him.`],
      ["antonia-dreykov-taskmaster", `His daughter and his weapon.`],
      ["yelena-belova", `Killed him.`],
      ["melina-vostokoff", `His best scientist.`],
    ],
    powers: `None: he used other people's.`,
    comics: `He was made up for the films. _The Avengers_ (2012) set him up nine years early, when Loki taunts Natasha about Dreykov's daughter.`,
    questions: [
      `Hundreds of Widows were freed at the end of the film. What happened to them?`,
    ],
  },

  /* ---------- The Hulk's circle ---------- */

  "betty-ross": {
    moments: [
      ["the-incredible-hulk", `Leaves her safe new life the moment Bruce comes back, and calms the Hulk in a cave during a thunderstorm.`],
      ["captain-america-brave-new-world", `Only a voice on the phone for most of the film, she visits her father in prison at the end. It's all he wanted.`],
    ],
    bonds: [
      ["bruce-banner-hulk", `The love of her life in _The Incredible Hulk_. The films have never said how it ended.`],
      ["thaddeus-thunderbolt-ross-red-hulk", `Her father, whom she couldn't forgive until he gave himself up.`],
      ["jennifer-walters-she-hulk", `Bruce's cousin. They've never met on screen.`],
    ],
    powers: `None in the films.`,
    comics: `Created by Stan Lee and Jack Kirby in _The Incredible Hulk_ #1 (1962). In the comics she marries Bruce, and is changed by radiation herself, into the Harpy and later the Red She-Hulk.`,
    questions: [
      `Liv Tyler came back after seventeen years. Should Betty and Bruce meet again?`,
    ],
  },

  "emil-blonsky-abomination": {
    moments: [
      ["the-incredible-hulk", `An aging soldier who can't stand losing to the Hulk, he asks for the serum, then for Banner's blood, and turns into something worse than what he was hunting.`],
      ["shang-chi", `Seen in a cage fight with Wong, who then opens a portal to take him back to his cell.`],
      ["she-hulk", `Gets parole, seven pen pals he calls his soulmates, and a wellness retreat. He goes back to prison for using his powers, and Wong takes him to Kamar-Taj.`],
    ],
    bonds: [
      ["bruce-banner-hulk", `The fight he couldn't let go of.`],
      ["jennifer-walters-she-hulk", `His lawyer.`],
      ["wong", `His sparring partner and escape route.`],
      ["thaddeus-thunderbolt-ross-red-hulk", `Gave him the serum.`],
      ["samuel-sterns-the-leader", `Gave him the blood.`],
    ],
    powers: `As strong as the Hulk, and he keeps his own mind. In _The Incredible Hulk_ he couldn't change back; by _She-Hulk_ he can.`,
    comics: `Created by Stan Lee and Gil Kane in _Tales to Astonish_ #90 (1967), as a KGB spy who hits himself with Banner's gamma ray. In the comics he poisons Betty Ross and lets Bruce think it was his fault.`,
    questions: [
      `Did he really change, or did he just get better at parole hearings?`,
    ],
  },

  "samuel-sterns-the-leader": {
    moments: [
      ["the-incredible-hulk", `The cheerful "Mr. Blue" who tries to cure Bruce by email. The last we see of him, gamma blood is dripping into his forehead and his head is changing.`],
      ["captain-america-brave-new-world", `Ross has kept him locked up for years to use his mind, and broke his promise to let him go. He takes his revenge with pills, music and patience, and turns the president into a Hulk on live television.`],
    ],
    bonds: [
      ["thaddeus-thunderbolt-ross-red-hulk", `His jailer. Sterns wanted the world to see what Ross really was.`],
      ["bruce-banner-hulk", `The patient whose blood changed him.`],
      ["isaiah-bradley", `One of the people he used as weapons.`],
      ["sam-wilson-captain-america", `The man who caught him, and the one he warned.`],
    ],
    powers: `His brain works out the odds of almost anything, and he can put commands in people's heads with sound and light.`,
    comics: `Created by Stan Lee and Steve Ditko in _Tales to Astonish_ #62 (1964): an ordinary janitor whom gamma rays make a green genius with a huge head. He's the Hulk's oldest enemy.`,
    questions: [
      `He worked out that other worlds were coming, and told only Sam. Could Sam have done more with it?`,
    ],
  },

  "skaar": {
    moments: [
      ["she-hulk", `Turns up beside his father at a family barbecue in the last minutes.`],
    ],
    bonds: [
      ["bruce-banner-hulk", `His father.`],
      ["jennifer-walters-she-hulk", `His cousin.`],
    ],
    powers: `Not shown. In the comics he has the Hulk's strength and his mother's power over stone.`,
    comics: `Created by Greg Pak and John Romita Jr. in 2007. He's the son of the Hulk and Caiera, the warrior queen the Hulk marries on Sakaar in _Planet Hulk_, and he first comes to Earth to kill his father.`,
    questions: [
      `Who is his mother in the MCU?`,
    ],
  },

  /* ---------- Ant-Man's circle ---------- */

  "luis": {
    moments: [
      ["ant-man", `Tells Scott about the safe by way of a wine tasting and a softball team. During the heist he goes back into an exploding building to drag out the guard he punched.`],
      ["ant-man-and-the-wasp", `Given truth serum, he insists there's no such thing, then tells everything he knows and a lot that he doesn't.`],
    ],
    bonds: [
      ["scott-lang-ant-man", `Best friend, former cellmate and business partner.`],
      ["hope-van-dyne-wasp", `Laughs at his stories. Mostly.`],
    ],
    powers: `None. He knocks people out with one punch and makes excellent waffles.`,
    comics: `Made up for the film.`,
    questions: [
      `He wasn't in _Quantumania_. How much did the film miss him?`,
    ],
  },

  "jimmy-woo": {
    moments: [
      ["ant-man-and-the-wasp", `Visits Scott's house again and again to catch him breaking house arrest, and asks how the card trick works.`],
      ["wandavision", `Goes to Westview for a missing witness and can't find the town. He writes the questions we were all asking on a whiteboard, and escapes from handcuffs with a trick he has practiced.`],
      ["ant-man-and-the-wasp-quantumania", `Has lunch with Scott.`],
      ["marvel-zombies", `Gets as far as New Asgard with [[shang-chi|Shang-Chi]] and [[katy|Katy]], where the zombies kill him.`],
    ],
    bonds: [
      ["scott-lang-ant-man", `The man he was supposed to catch, now a friend.`],
      ["monica-rambeau-photon", `His partner in Westview.`],
      ["darcy-lewis", `His other one.`],
      ["wanda-maximoff-scarlet-witch", `He thought she could be reached.`],
    ],
    powers: `None: good instincts, and close-up magic.`,
    comics: `One of Marvel's oldest heroes. Al Feldstein and Joe Maneely created him in _Yellow Claw_ #1 (1956), years before Spider-Man, as an FBI agent and one of the first Asian American leads in comics. Since 2006 he has led a team of 1950s heroes, the Agents of Atlas.`,
    questions: [
      `Fans have begged for a Jimmy Woo show about strange cases. Who should be his partner?`,
    ],
  },

  "bill-foster": {
    moments: [
      ["ant-man-and-the-wasp", `Compares sizes with Scott ("Twenty-one feet"), tells Hank a few home truths, and draws the line at letting Ava hurt a child.`],
      ["what-if", `In another world's 1988 he fights as Goliath, on a team put together by [[peggy-carter|Peggy Carter]] and [[howard-stark|Howard Stark]].`],
    ],
    bonds: [
      ["ava-starr-ghost", `The girl he raised after the accident.`],
      ["hank-pym", `A former partner. They fell out years ago, and neither forgets it.`],
      ["scott-lang-ant-man", `Fellow giant.`],
      ["janet-van-dyne", `Eased Ava's pain when nobody else could.`],
    ],
    powers: `None now. As Goliath he once grew to twenty-one feet.`,
    comics: `Created by Stan Lee and Don Heck in _The Avengers_ #32 (1966) as Hank Pym's lab assistant. He became a hero himself in 1975, as Black Goliath. A clone of Thor kills him in _Civil War_ #4 (2006), and his death turns heroes against Iron Man's side.`,
    questions: [
      `Ava is in Doom's vault. Where was Bill while she was with the New Avengers?`,
    ],
  },

  "darren-cross-yellowjacket-m-o-d-o-k": {
    moments: [
      ["ant-man", `Shrinks a man who disagrees with him to a smear, attacks Scott's daughter, and disappears inside his own suit.`],
      ["ant-man-and-the-wasp-quantumania", `Comes back as a giant head with tiny arms and legs. Cassie talks him into not being a jerk, and he breaks Kang's shield with his face.`],
    ],
    bonds: [
      ["hank-pym", `The teacher whose approval he wanted.`],
      ["scott-lang-ant-man", `Beat him, and pushed him into the Quantum Realm.`],
      ["cassie-lang", `The girl he once attacked. She gave him a second chance.`],
      ["kang-he-who-remains-variants", `Rebuilt him as a weapon.`],
    ],
    powers: `The Yellowjacket suit let him shrink, fly and fire lasers. As M.O.D.O.K. he's a floating weapon.`,
    comics: `The film joins three characters. Darren Cross is a villain from Scott Lang's first comics in 1979. Yellowjacket is one of Hank Pym's own costumes. M.O.D.O.K., created by Stan Lee and Jack Kirby in _Tales of Suspense_ #94 (1967), is a different man altogether.`,
    questions: [
      `M.O.D.O.K. was always ridiculous, and always dangerous. Did the film get the balance right?`,
    ],
  },
});
