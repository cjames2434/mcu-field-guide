/* Secret Wars predictions (predictions.html).
   Share links store picks by position, so once this is published NEVER reorder, remove or insert
   questions, options or characters. Only add new ones at the end of a list (and bump nothing else).
   `context` lines are facts from the guide's data, to help people choose; the options are guesses.
   `who` gives a picture to the options that are people: character ids, in the order of the options.
   The first question is the page's cover, so all of its options but the last need one.
   After Avengers: Secret Wars comes out, fill in `results`:
     results.answers: { questionId: optionIndex }      (0-based index into that question's options)
     results.calls:   { characterId: 1 | 2 | 3 }        (1 = survives, 2 = dies, 3 = not in it)
   Markup: _Title_, [[character-id|text]], {{title-id|text}}. */
window.MCU_PREDICTIONS = {
  v: 1,
  film: "Avengers: Secret Wars",
  release: "December 2027",

  questions: [
    {
      id: "beats-doom",
      q: "Who finally beats Doom?",
      context: `[[steve-rogers|Steve]] seems to remember the old reality, and the [[tony-stark-variant-stark-solutions|Stark Solutions Tony]] arrived from outside it. In the comics' _Secret Wars_ (2015), it's Reed Richards who faces Doom at the end.`,
      options: ["Steve Rogers", "The Stark Solutions Tony", "Reed Richards", "Franklin Richards", "Wanda Maximoff", "It takes everyone together"],
      who: ["steve-rogers", "tony-stark-variant-stark-solutions", "reed-richards-mister-fantastic", "franklin-richards", "wanda-maximoff-scarlet-witch", null],
    },
    {
      id: "multiverse",
      q: "Does the multiverse come back?",
      context: `Doom ended it and built one world, Battleworld. In the comics, Reed, Franklin and Valeria rebuild the multiverse.`,
      options: ["Yes, as it was", "Yes, but a new, changed multiverse", "No: there's only one world now", "Some worlds come back, not all"],
    },
    {
      id: "rebuilds",
      q: "Who puts reality back together?",
      context: `The World Heart, torn from [[loki-2012-variant-god-of-stories|Loki]], powers Battleworld with [[james-rogers|James Rogers]] inside it. [[franklin-richards|Franklin]] is frozen in Doom's vault.`,
      options: ["Franklin Richards", "Reed and the Richards family", "Loki, the God of Stories", "James Rogers, through the World Heart", "Doom himself", "Someone else"],
      who: ["franklin-richards", "reed-richards-mister-fantastic", "loki-2012-variant-god-of-stories", "james-rogers", "victor-von-doom-doctor-doom", null],
    },
    {
      id: "doom-fate",
      q: "What happens to Doom?",
      context: `He lost his wife and son, and blames Steve for it. Under the mask is Tony Stark's face.`,
      options: ["He dies", "He's beaten and locked away or exiled", "He's redeemed, or makes peace", "He gets away to come back later", "He becomes something else entirely"],
    },
    {
      id: "james",
      q: "Is James Rogers saved?",
      context: `The World Heart absorbed him, and his soul powers Battleworld. Whether he's truly gone is unclear.`,
      options: ["Yes, he comes home", "His soul is freed, but he stays gone", "No"],
    },
    {
      id: "loki",
      q: "Does Loki, the God of Stories, come back?",
      context: `Doom killed him at the end of time. His heart, the World Heart, still exists inside Battleworld.`,
      options: ["Yes, in person", "Only as a voice or a vision", "No"],
    },
    {
      id: "thor",
      q: "Does Thor come back from Valhalla?",
      context: `Doom killed him after he unmasked Doom, and his body was sent to Valhalla, where Jane and Heimdall already are.`,
      options: ["Yes, fully back", "Only a cameo, in Valhalla", "No"],
    },
    {
      id: "stark-tony",
      q: "Who is the Stark Solutions Tony?",
      context: `A long-haired Tony who crash-lands on Battleworld in an escape pod, free of Doom's control. Doom, who has the same face, says he has buried "thousands of Starks."`,
      options: ["A Tony from a world Doom destroyed", "A Tony who never became Iron Man", "A Tony who has fought Doom before", "Something nobody's guessed"],
    },
    {
      id: "steve",
      q: "How does Steve's story end?",
      context: `He's fighting in the pits as "Nomad," apparently still remembering the old reality, and in Doomsday's final act he couldn't lift Mjolnir.`,
      options: ["He gets his family back", "He dies saving everyone", "He survives, but without them", "Something else"],
    },
    {
      id: "vault-first",
      q: "Who's the first hero freed from Doom's vault?",
      context: `Everyone in the vault is alive. [[wanda-maximoff-scarlet-witch|Wanda]] is at its center.`,
      options: ["Wanda Maximoff", "Peter Parker (Tom Holland)", "Sam Wilson", "Carol Danvers", "Doctor Strange", "Bruce Banner", "Someone else"],
      who: ["wanda-maximoff-scarlet-witch", "peter-parker-spider-man-tom-holland", "sam-wilson-captain-america", "carol-danvers-captain-marvel", "stephen-strange-doctor-strange", "bruce-banner-hulk", null],
    },
    {
      id: "red-hulks",
      q: "Who leads the Red Hulk army?",
      context: `In the post-credits scene a mohawked Red Hulk rides a dinosaur widely identified as [[devil-dinosaur|Devil Dinosaur]]. In the comics' Battleworld, a Hulk called the Red King rules a land of Hulks.`,
      options: ["Thaddeus Ross", "A Bruce Banner variant", "A Hulk we've never met", "Someone else"],
      who: ["thaddeus-thunderbolt-ross-red-hulk", "bruce-banner-hulk", null, null],
    },
    {
      id: "x-men",
      q: "What happens to the X-Men after Secret Wars?",
      context: `The Fox X-Men's world was destroyed in Doomsday. The main MCU is bringing in its own: [[kamala-khan-ms-marvel|Kamala Khan]]'s genes carry a "mutation," and [[jean-grey-mcu|Jean Grey]] appears in {{spider-man-brand-new-day|Brand New Day}}.`,
      options: ["The Fox cast carries on", "A brand-new MCU X-Men team takes over", "A mix of both", "No X-Men team for a while"],
    },
  ],

  /* Character calls, in groups. The order of `ids` is part of every share link: never reorder. */
  callOptions: ["Survives", "Dies", "Not in it"],
  callGroups: [
    {
      name: "Frozen in Doom's vault",
      note: "All alive, so all can be freed.",
      ids: ["peggy-carter", "sam-wilson-captain-america", "joaquin-torres-falcon", "bucky-barnes-winter-soldier", "shuri-black-panther", "m-baku", "john-walker-u-s-agent", "alexei-shostakov-red-guardian", "ava-starr-ghost", "franklin-richards", "wanda-maximoff-scarlet-witch", "bruce-banner-hulk", "carol-danvers-captain-marvel", "monica-rambeau-photon", "stephen-strange-doctor-strange", "wong", "peter-parker-spider-man-tom-holland", "logan-wolverine", "wade-wilson-deadpool"],
    },
    {
      name: "On Battleworld",
      note: "Doom's court, Steve, the Stark Solutions Tony and the post-credits newcomers.",
      ids: ["victor-von-doom-doctor-doom", "steve-rogers", "tony-stark-variant-stark-solutions", "reed-richards-mister-fantastic", "sue-storm-invisible-woman", "johnny-storm-human-torch", "ben-grimm-the-thing", "red-hulk-army", "devil-dinosaur"],
    },
    {
      name: "Presumed dead or fate unknown",
      note: "No death shown on screen.",
      ids: ["namor", "namora", "shang-chi", "yelena-belova", "bob-reynolds-sentry-the-void", "professor-charles-xavier", "erik-lehnsherr-magneto", "raven-darkholme-mystique", "remy-lebeau-gambit", "cassie-lang", "kate-bishop-hawkeye", "kamala-khan-ms-marvel"],
    },
    {
      name: "Killed in Doomsday",
      note: "For these, \"Survives\" means they come back.",
      ids: ["thor-odinson", "loki-2012-variant-god-of-stories", "mobius-m-mobius", "scott-lang-ant-man", "james-rogers", "peter-parker-spider-man-tobey-maguire", "scott-summers-cyclops", "hank-mccoy-beast", "kurt-wagner-nightcrawler"],
    },
  ],

  /* Filled in after Secret Wars. Empty means no scores are shown yet. */
  results: {},
};
