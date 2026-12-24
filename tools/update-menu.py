"""Write the parts every page shares: the bar along the top (menu and search box), the list of
pages at the bottom, the tab icon, and the title, line and picture that chat apps show when
somebody sends a link.

The site has no build step, so each .html file carries its own copy.
To add, rename or reorder a page in the menu, edit the lists below, then run this
from the site folder:   python tools\\update-menu.py
"""
import glob
import html
import os
import re

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Always visible on a wide screen.
MAIN = [
    ("index.html", "Characters"),
    ("watch.html", "Movies & shows"),
    ("doomsday.html", "Doomsday"),
    ("multiverse.html", "Multiverse"),
    ("timeline.html", "Timeline"),
    ("mastersheet.html", "Mastersheet"),
    ("predictions.html", "Predictions"),
    ("rivals.html", "Rivals"),
]

# Under "More". On a narrow screen the button says "Menu" and lists every page.
MORE = [
    ("stones.html", "Infinity Stones", "Who had each one, film by film"),
    ("teams.html", "Teams", "Every lineup, film by film"),
    ("deaths.html", "Who died and when", "Every death and return, year by year"),
    ("credits.html", "After the credits", "What each scene set up, and whether it paid off"),
    ("comics.html", "The comics", "Where it all came from, and what to read"),
    ("glossary.html", "Glossary", "Variants, incursions and the rest"),
    ("next.html", "What's next", "Release dates, and what to watch first"),
    ("history.html", "Studio history", "Rights, recasts and the road to Doom"),
]

# The list at the bottom of every page: a heading, then its pages.
FOOT = [
    ("The people", ["index.html", "teams.html", "deaths.html", "mastersheet.html"]),
    ("The films and shows", ["watch.html", "credits.html", "comics.html", "next.html"]),
    ("The big story", ["timeline.html", "doomsday.html", "multiverse.html", "stones.html", "predictions.html"]),
    ("Looking things up", ["search.html", "glossary.html", "history.html", "rivals.html"]),
]

# What a shared link shows. Keep spoilers out of these: people see them before they click.
SITE_URL = "https://cjames2434.github.io/mcu-field-guide/"
ABOUT = {
    "index.html": ("MCU Field Guide", "Who's who in the MCU after Avengers: Doomsday. Look people up by team, universe or status. Full spoilers inside."),
    "character.html": ("MCU Field Guide: one character's story", "Who they are, what they did in each film, their powers, their comics, and where Doomsday leaves them. Full spoilers inside."),
    "watch.html": ("MCU Field Guide: Movies & shows", "Marvel on screen in release or story order, with short watch paths to follow. Full spoilers inside."),
    "title.html": ("MCU Field Guide: Movies & shows", "What happens, who's in it, which comics it came from, and why it matters. Full spoilers inside."),
    "doomsday.html": ("MCU Field Guide: Avengers: Doomsday", "The whole plot, Battleworld, and who ended up where. Full spoilers inside."),
    "multiverse.html": ("MCU Field Guide: Multiverse & Battleworld", "Every world, who's from each one, every variant, and a map of Battleworld. Full spoilers inside."),
    "timeline.html": ("MCU Field Guide: Timeline", "The whole story of the films and shows, in the order it happens. Full spoilers inside."),
    "deaths.html": ("MCU Field Guide: Who died and when", "Every death and every return, year by year. Full spoilers inside."),
    "mastersheet.html": ("MCU Field Guide: Mastersheet", "The original spreadsheet, every row and column. Full spoilers inside."),
    "predictions.html": ("MCU Field Guide: Secret Wars predictions", "Make your calls for Avengers: Secret Wars and compare them with a friend's. Spoilers for Doomsday inside."),
    "stones.html": ("MCU Field Guide: The Infinity Stones", "Where each Stone was and who had it, film by film. Full spoilers inside."),
    "teams.html": ("MCU Field Guide: Teams", "Who was on the Avengers, the Guardians, the X-Men and the rest, film by film. Full spoilers inside."),
    "credits.html": ("MCU Field Guide: Credits scenes", "What each mid- and post-credits scene set up, and whether it paid off. Full spoilers inside."),
    "comics.html": ("MCU Field Guide: Comics", "The comics each film and show came from, and what to read before Secret Wars. Full spoilers inside."),
    "glossary.html": ("MCU Field Guide: Glossary", "Variants, incursions and the rest, in plain words. Full spoilers inside."),
    "next.html": ("MCU Field Guide: What's next", "Marvel's release calendar, and what to watch before each one."),
    "history.html": ("MCU Field Guide: Studio history", "Film rights, recasts, the Kang plan and the money: how Marvel Studios got here."),
    "rivals.html": ("MCU Field Guide: Marvel Rivals", "Every hero in the game Marvel Rivals, next to the one from the films and shows. Spoilers for the game's story inside."),
    "rival.html": ("MCU Field Guide: a hero of Marvel Rivals", "Who they are in the game, how they play, and how the comics and the screen tell it. Spoilers for the game's story inside."),
    "search.html": ("MCU Field Guide: Search", "One search across the whole guide. Full spoilers inside."),
}

# Pages that aren't in the menu light up the page they belong to.
PARENT = {"character.html": "index.html", "title.html": "watch.html", "rival.html": "rivals.html"}

ICON = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">'
        '<circle cx="10" cy="10" r="7"/><path d="m15.5 15.5 6.5 6.5"/></svg>')


def head(page):
    if page not in ABOUT:
        raise SystemExit(f"{page}: say what it's about in ABOUT, near the top of this file")
    title, about = (html.escape(s, quote=False).replace('"', "&quot;") for s in ABOUT[page])
    return "\n".join([
        f'  <meta name="description" content="{about}">',
        '  <meta name="theme-color" content="#111111">',
        '  <meta property="og:type" content="website">',
        f'  <meta property="og:title" content="{title}">',
        f'  <meta property="og:description" content="{about}">',
        f'  <meta property="og:image" content="{SITE_URL}assets/preview.jpg">',
        '  <meta property="og:image:width" content="1200">',
        '  <meta property="og:image:height" content="630">',
        '  <meta name="twitter:card" content="summary_large_image">',
        '  <link rel="icon" href="assets/icon.png">',
        '  <link rel="apple-touch-icon" href="assets/icon-phone.png">',
        '  <link rel="preload" href="assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>',
        '  <link rel="stylesheet" href="assets/style.css">',
    ])


def header(page):
    def current(href):
        if href == page:
            return ' aria-current="page"'
        return ' aria-current="true"' if PARENT.get(page) == href else ""

    esc = lambda s: html.escape(s, quote=False)
    out = [
        '  <header class="masthead">',
        '    <a class="skip" href="#main">Skip the menu</a>',
        '    <a class="logo" href="index.html"><b>MCU</b> <span>Field <br>Guide</span></a>',
        '    <nav aria-label="Main">',
    ]
    out += [f'      <a href="{h}"{current(h)}>{esc(t)}</a>' for h, t in MAIN]
    out += [
        '      <details class="more">',
        '        <summary><span class="wide">More</span><span class="narrow">Menu</span></summary>',
        '        <div class="more-list">',
    ]
    out += [f'          <a class="narrow" href="{h}"{current(h)}>{esc(t)}</a>' for h, t in MAIN]
    out += [f'          <a href="{h}"{current(h)}>{esc(t)}<small>{esc(d)}</small></a>' for h, t, d in MORE]
    out += [
        '        </div>',
        '      </details>',
        '    </nav>',
        f'    <a class="find-link" href="search.html" aria-label="Search the whole guide">{ICON}</a>',
        '    <form class="find" action="search.html" role="search"><input type="search" name="q" placeholder="Search the guide" aria-label="Search the whole guide" title="Press / to search" autocomplete="off"></form>',
        '  </header>',
    ]
    return "\n".join(out)


def footer():
    names = dict(MAIN + [(h, t) for h, t, _ in MORE] + [("search.html", "Search the guide"), ("doomsday.html", "Avengers: Doomsday"), ("multiverse.html", "The multiverse"),
                 ("stones.html", "The Infinity Stones"), ("predictions.html", "Secret Wars predictions"), ("next.html", "What's next"), ("rivals.html", "Marvel Rivals")])
    left = (set(names) - {h for _, pages in FOOT for h in pages})
    if left:
        raise SystemExit(f"Not in FOOT, near the top of this file: {', '.join(sorted(left))}")
    out = ['  <footer class="site-footer">', '    <nav aria-label="Every page">']
    for title, pages in FOOT:
        out.append(f'      <div><h2>{html.escape(title, quote=False)}</h2>')
        out += [f'        <a href="{h}">{html.escape(names[h], quote=False)}</a>' for h in pages]
        out.append('      </div>')
    out += ['    </nav>', '    <p id="footer">A fan-made study guide. Not affiliated with Marvel or Disney.</p>', '  </footer>']
    return "\n".join(out)


def main():
    changed = 0
    for path in sorted(glob.glob(os.path.join(SITE, "*.html"))):
        page = os.path.basename(path)
        with open(path, encoding="utf-8", newline="") as f:
            old = f.read()
        nl = "\r\n" if "\r\n" in old else "\n"
        new, n = re.subn(r'  <header class="(?:site-header|masthead)">.*?</header>', lambda m: header(page).replace("\n", nl), old, count=1, flags=re.S)
        if n != 1:
            raise SystemExit(f"{page}: no header found")
        new, n = re.subn(r'  <footer class="site-footer".*?</footer>', lambda m: footer().replace("\n", nl), new, count=1, flags=re.S)
        if n != 1:
            raise SystemExit(f"{page}: no footer found")
        new, n = re.subn(r'(?<=</title>\n)(?:  <(?:meta|link) [^\n]*\n)*?  <link rel="stylesheet" href="assets/style\.css">'.replace(r"\n", nl),
                         lambda m: head(page).replace("\n", nl), new, count=1)
        if n != 1:
            raise SystemExit(f"{page}: no stylesheet link found after the title")
        if new != old:
            with open(path, "w", encoding="utf-8", newline="") as f:
                f.write(new)
            changed += 1
    print(f"Menu, footer, icon and link previews written. {changed} pages changed.")


if __name__ == "__main__":
    main()
