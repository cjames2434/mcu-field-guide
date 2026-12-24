# MCU Field Guide

A plain static website for learning who's who in the Marvel Cinematic Universe after *Avengers: Doomsday*.
No server or install needed: double-click `index.html` to open it in your browser.

## What's in the folder

| Path | What it is |
| --- | --- |
| `index.html` | Home page: every character, with search and filters |
| `character.html` | One page per character, opened as `character.html?id=<id>` |
| `watch.html` | Movies & shows: every title by phase, by year or in story order (`watch.html?order=story#all`), watch paths, and "follow one character" (`watch.html?who=<id>`) |
| `title.html` | One page per movie or show, opened as `title.html?id=<id>`: story, why it matters, credits scenes, comic sources, cast |
| `doomsday.html` | The plot of *Avengers: Doomsday*, Battleworld, and who ended up where |
| `multiverse.html` | The multiverse before Doom, who's from each world, every variant, how the last worlds ended, and a diagram of Battleworld. `multiverse.html?place=<id>` opens one world, `multiverse.html?q=<name>#versions` one person's versions |
| `timeline.html` | The whole story in the order it happens. `timeline.html?who=<id>` follows one character, `timeline.html#y2016` jumps to a year and `timeline.html#<title-id>` to a film or show |
| `deaths.html` | Who died and when: deaths and returns by year, charted in faces. `deaths.html?who=<id>` shows one character |
| `mastersheet.html` | The original spreadsheet, every row and column, as plain tables |
| `predictions.html` | Secret Wars predictions to make and compare with friends |
| `stones.html` | The Infinity Stones: where each one was and who had it, film by film |
| `teams.html` | Every lineup of the Avengers, Guardians, X-Men and other teams, film by film |
| `credits.html` | Every mid- and post-credits scene, what it set up, and whether it paid off. `credits.html#<title-id>` jumps to one title |
| `comics.html` | The comics each film and show came from, and a reading list for *Avengers: Secret Wars* |
| `glossary.html` | MCU terms explained, searchable. `glossary.html#<id>` opens one entry |
| `next.html` | What's next: a release calendar, and what to watch before each one |
| `history.html` | Marvel Studios' own story: film rights, recasts, Kang, box office |
| `rivals.html` | The game *Marvel Rivals*: every hero, the game's picture next to the film's, and the story season by season. `rivals.html?role=vanguard` shows one role |
| `rival.html` | One page per hero of the game, opened as `rival.html?id=<id>`: their story, how they play, and how the films and comics tell it |
| `search.html` | One search over everything above. `search.html?q=<words>` opens it with results |
| `assets/` | Styles (`style.css`) and scripts. `assets/worlds.js` works out who is from where, for every page and tool that asks. `assets/heroes.js` is what the *Marvel Rivals* pages share. `assets/story.js` works out when each title is set and what comes before and after it |
| `assets/fonts/` | The typeface, Archivo, and its licence (free to use and to share) |
| `data/marvel-characters.json` | The character data (source of truth) |
| `data/characters.js` | The same data wrapped so browsers can load it from disk |
| `data/lore/*.js` | The written lore on each character page |
| `data/deep/*.js` | The "In depth" sections on character pages: key moments, relationships, powers, comics, open questions |
| `data/titles.js` | Every movie and show: release date, phase, and what it's called in the character data |
| `data/title-text/*.js` | The written summary of each movie and show |
| `data/timeline.js` | The story in the order it happens: every event, and when each film and show is set |
| `data/doomsday-plot.js` | The written story on the Doomsday page |
| `data/multiverse.js` | The worlds, places and Battleworld locations on the map page, and the names in the home page's Universe filter |
| `data/variants.js` | Which world everyone is from, and every other version of them |
| `data/predictions.js` | The prediction questions, and the place to fill in the answers after Secret Wars |
| `data/stones.js` | What happened to each Infinity Stone |
| `data/teams.js` | Who was on each team, and when |
| `data/credits.js` | The credits scenes, and what each one is marked as (paid off, still waiting and so on) |
| `data/comics.js` | The comic sources for each title, and the Secret Wars reading list |
| `data/glossary.js` | The glossary entries. Terms listed under `link` are underlined wherever they appear in the lore |
| `data/next.js` | The release calendar |
| `data/history.js` | Studio events, film rights, recasts and box office |
| `data/rivals.js` | *Marvel Rivals*: heroes, roles, seasons, who plays them on screen, and where their pictures came from |
| `data/rivals-lore/*.js` | What's written about each hero of the game |
| `data/Marvel characters after Doomsday.xlsx` | A copy of the original spreadsheet (the Mastersheet's source) |
| `data/mastersheet.js` | The spreadsheet converted for the Mastersheet page |
| `data/pictures.js` | What kind each picture is, and where it came from (shown under it on character pages) |
| `data/faces.js` | Where the face is in each picture, so that no crop cuts it off |
| `images/` | One picture per character id (see `images/README.txt` and `images/CREDITS.txt`) |
| `images/rivals/` | The pictures for *Marvel Rivals* |
| `tools/update-menu.py` | Writes the menu, the list of pages at the bottom, the tab icon and the link preview into every page |
| `tools/update-mastersheet.py` | Rebuilds `data/mastersheet.js` from the spreadsheet |
| `tools/set-worlds.js` | Copies everyone's home world from `data/variants.js` into the character data |
| `tools/check-site.js` | Checks that every id, world and link in the guide points at something real |

## Pictures

56 of the pictures (Doom, the Fantastic Four, Namor and others) were saved by hand; the rest were
downloaded from Wikipedia and Wikimedia Commons. A film or TV still (or a poster) was used wherever
one existed; otherwise comic art, or a photo of the actor when the comic version is a different
person or doesn't exist. `images/CREDITS.txt` lists each source. The stills, posters and comic art
belong to Marvel and the studios. Actor photos are freely licensed, and must keep their credit:
the photographer (`by`) and the `licence` are in `data/pictures.js` and show on the character's page.

To use your own picture, save it in `images/` named after the character's id, e.g. `images/steve-rogers.jpg`,
and delete that character's line from `data/pictures.js`. Then change their line in `data/faces.js`: three
numbers that say where the face is (the comment at the top explains them). If you'd rather not work them out,
delete the line, and the picture fills its frame without zooming in on the face.
`.jpg`, `.png`, `.webp` and `.jpeg` all work. `images/README.txt` lists every id.
Until a picture is there, the site shows a gray box with the character's initials.

## The look

The idea is a stack of comics. Every page opens on a cover: one flat color, big condensed lettering, a yellow
caption box, and people in slanted panels. Inside it's plain black on white. Color means alive: people who
died are in black and white, and the ones in Doom's vault are green.

`assets/style.css` starts with the colors and fonts, then has the parts every page shares, then one part for
each page. The pictures in `images/` are never changed; the black and white and the green are put on by the
styles. `assets/preview.jpg`, `assets/icon.png` and `assets/icon-phone.png` are the picture for shared links and
the icons for browser tabs and phone home screens.

## Editing the data

Browsers block pages opened from disk from reading `.json` files directly, so the site reads
`data/characters.js` instead. After editing `data/marvel-characters.json`, run this in PowerShell
from this folder to rebuild it:

```powershell
$j = Get-Content "data\marvel-characters.json" -Raw -Encoding UTF8; Set-Content "data\characters.js" -Encoding UTF8 -Value ("window.MCU_DATA = " + $j + ";")
```

After editing any data file, run this to catch a mistyped id or a link that goes nowhere
(it needs [Node.js](https://nodejs.org)). It changes nothing:

```powershell
node tools/check-site.js
```

### Worlds and variants

`data/variants.js` says who is from which world, and the comments at the top explain how. Under `homes`,
each character page gets its world; anyone who isn't there is from Earth-616. Under `people`, everyone with
more than one version gets a list of them, with or without a page of their own. Character pages, the
multiverse page, the Universe filter, the Doomsday page's counts and search all read it.

So a new variant takes one line, under the person's name in `people`:

```js
{ as: "Party Thor", w: "what-if:party-thor", by: "Chris Hemsworth", note: `Grew up without a brother.` },
```

`w` is a world from `data/multiverse.js`; for a new world, add it there first. The `universe` line in the
character data is made from `homes`, so don't edit it by hand. After changing `homes`, run:

```powershell
node tools/set-worlds.js
```

### The timeline

`data/timeline.js` has the whole story, first to last, and the comments at the top explain how it's written. A
new film or show goes in once, at the year it's set in, with two or three events; a series that comes back
gets one entry for each season, with the year that season came out in `out`. Every event counts for the people
linked in its text; anyone else it's about goes in `who`, or "Follow one person" leaves it out of their story
(`tools/check-site.js` tells you if the heading names somebody who's missing). The Timeline page, "In story
order" on Movies & shows, "Takes place" on title pages and search all read it. The years follow [Wikipedia's
timeline](https://en.wikipedia.org/wiki/Marvel_Cinematic_Universe_timeline), and `clashes` at the bottom is
for the dates that don't agree with each other.

### The menu and link previews

Every page carries its own copy of the menu, and of the title and line that chat apps show when
somebody sends a link (with `assets/preview.jpg` as the picture). To add, rename or reorder a page,
edit the lists at the top of `tools/update-menu.py`, then run it. If the site ever moves to another
address, change `SITE_URL` there too:

```powershell
python tools\update-menu.py
```

### Marvel Rivals

The game gets a new hero about once a month. To add one, copy an entry in `data/rivals.js` (keep the list in
alphabetical order) and one in `data/rivals-lore/`; the comments at the top of the first file explain every
line. Then save the pictures in `images/rivals/`: `game/<id>.webp` is the whole figure and `bust/<id>.webp`
the head and shoulders, both see-through, from the hero's page on [marvelrivals.com](https://www.marvelrivals.com/heroes/).
If the guide already has a film picture of them, point `pic` at it; otherwise add `screen/<id>.jpg` and its
`source`. Add new seasons to `seasons`, and change `now` and `asOf` at the top. The balance and the team-ups
change with the seasons, so the page says which season they were checked in.

### What's next

Release dates move. After changing anything in `data/next.js`, set `checked` at the top to the day you
checked. Sixty days after that, the page starts telling visitors the dates may be out of date.
Something whose date has passed moves to "Should be out by now" on its own; when it's really out, take it
out of `data/next.js` and add it to `data/titles.js`, with a summary in `data/title-text/`.

### Search

New characters, titles, terms, teams, heroes and so on turn up in search on their own. Pages don't: add a new one
to `PAGES` near the top of `assets/search.js`, along with other names people might type for it.

### The Mastersheet

The Mastersheet page shows the spreadsheet itself, not the JSON. After you change the spreadsheet,
save it over `data/Marvel characters after Doomsday.xlsx`, then run this from this folder
(it needs Python, nothing else):

```powershell
python tools\update-mastersheet.py
```

To read a copy somewhere else instead, give its path:
`python tools\update-mastersheet.py "C:\path\to\your sheet.xlsx"`.
Only the Mastersheet follows the spreadsheet; the other pages read `data/marvel-characters.json`.

### Secret Wars predictions

Picks are saved in each person's own browser, and a share link carries them after the `#`, so
nothing is ever sent to a server. When *Avengers: Secret Wars* is out, fill in `results` at the
bottom of `data/predictions.js` (the comments there explain how) and every comparison table
shows scores. Don't reorder, remove or insert questions, options or characters once people
have shared links: add new ones only at the end of a list, or old links will read wrong.

### What updates on its own

The Doomsday page's groups and counts, who's from each world on the multiverse page, and most of
"Who died and when" are worked out from the data, so they follow your edits. These parts are written by hand and won't
change on their own:
the story text in `data/doomsday-plot.js`; the timeline; the Stones, teams, credits, comics, history and calendar pages;
the deaths and returns of about 30 characters with tangled histories (faked deaths, comebacks, several versions), listed under `EXPLICIT`
near the top of `assets/events.js`; the title summaries, in-depth sections and glossary; and
who stands where on Battleworld (`data/multiverse.js`), except Doom's vault, which is worked out from the data.

---
A fan-made study guide. Not affiliated with Marvel or Disney.
