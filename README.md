# MCU Field Guide

A plain static website for learning who's who in the Marvel Cinematic Universe after *Avengers: Doomsday*.
No server or install needed: double-click `index.html` to open it in your browser.

## What's in the folder

| Path | What it is |
| --- | --- |
| `index.html` | Home page: searchable, filterable grid of every character |
| `character.html` | One page per character, opened as `character.html?id=<id>`. 55 key characters also get an "In depth" section |
| `watch.html` | Movies & Shows: every title in release or story order, watch paths, and "follow one character" (`watch.html?who=<id>`) |
| `title.html` | One page per movie or show, opened as `title.html?id=<id>`: story, why it matters, cast |
| `doomsday.html` | The plot of *Avengers: Doomsday*, Battleworld, and who ended up where |
| `multiverse.html` | The multiverse before Doom, how its last worlds ended, and a diagram of Battleworld |
| `timeline.html` | Deaths and returns by year, with a chart. `timeline.html?who=<id>` shows one character |
| `glossary.html` | 92 MCU terms explained, searchable. `glossary.html#<id>` opens one entry |
| `predictions.html` | Secret Wars predictions to make and compare with friends |
| `mastersheet.html` | The original spreadsheet, every row and column, as plain tables |
| `assets/` | Styles and scripts |
| `data/marvel-characters.json` | The character data (source of truth) |
| `data/characters.js` | The same data wrapped so browsers can load it from disk |
| `data/lore/*.js` | The written lore on each character page, in 7 files |
| `data/doomsday-plot.js` | The written story on the Doomsday page |
| `data/deep/*.js` | The "In depth" sections on character pages: key moments, relationships, powers, comics, open questions |
| `data/titles.js` | Every movie and show: release date, phase, story order, and who's in it |
| `data/title-text/*.js` | The written summary of each movie and show, in 3 files |
| `data/multiverse.js` | The worlds, places and Battleworld locations on the map page |
| `data/glossary.js` | The glossary entries. Terms listed under `link` are underlined wherever they appear in the lore |
| `data/predictions.js` | The prediction questions, and the place to fill in the answers after Secret Wars |
| `data/Marvel characters after Doomsday.xlsx` | A copy of the original spreadsheet (the Mastersheet's source) |
| `data/mastersheet.js` | The spreadsheet converted for the Mastersheet page |
| `tools/update-mastersheet.py` | Rebuilds `data/mastersheet.js` from the spreadsheet |
| `data/pictures.js` | What kind each picture is, and where it came from (shown under it on character pages) |
| `images/` | One picture per character id (see `images/README.txt` and `images/CREDITS.txt`) |

## Pictures

208 of the 210 characters have a picture. 56 of them (Doom, the Fantastic Four, Namor and others)
were saved by hand; the rest were downloaded from Wikipedia and Wikimedia Commons.
A film or TV still was used wherever one existed; otherwise comic art, or a photo of the actor
when the comic version is a different person or doesn't exist. `images/CREDITS.txt` lists
each source. The stills and comic art belong to Marvel / Disney, so keep the site private.

To use your own picture, save it in `images/` named after the character's id, e.g. `images/steve-rogers.jpg`,
and delete that character's line from `data/pictures.js`.
`.jpg`, `.png`, `.webp` and `.jpeg` all work. `images/README.txt` lists every id.
Until a picture is there, the site shows a styled placeholder with the character's initials.

## Editing the data

Browsers block pages opened from disk from reading `.json` files directly, so the site reads
`data/characters.js` instead. After editing `data/marvel-characters.json`, run this in PowerShell
from this folder to rebuild it:

```powershell
$j = Get-Content "data\marvel-characters.json" -Raw -Encoding UTF8; Set-Content "data\characters.js" -Encoding UTF8 -Value ("window.MCU_DATA = " + $j + ";")
```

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

The Doomsday page's groups and counts, and most of the timeline, are worked out from the data,
so they follow your edits. These parts are written by hand and won't change on their own:
the story text in `data/doomsday-plot.js`; the timeline entries for about 20 characters
with tangled histories (faked deaths, comebacks, several versions), listed under `EXPLICIT`
near the top of `assets/events.js`; the title summaries, in-depth sections and glossary; and
who stands where on the multiverse map (`data/multiverse.js`), except Earth-616's list and
Doom's vault, which are worked out from the data.

---
A fan-made study guide. Not affiliated with Marvel or Disney.
