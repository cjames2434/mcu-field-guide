/* Writes everyone's home world, from data/variants.js and data/multiverse.js, into the "universe" line of
   data/marvel-characters.json and data/characters.js. Changes nothing else.

   Run it from the site folder after changing who is from where (needs Node.js):   node tools/set-worlds.js */
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const at = (p) => path.join(root, p);
const read = (p) => fs.readFileSync(at(p), "utf8").replace(/^\uFEFF/, ""); // some editors start a file with an invisible mark
const W = {};
["data/characters.js", "data/multiverse.js", "data/variants.js", "assets/worlds.js"].forEach((f) => new Function("window", read(f))(W));

const JSON_FILE = "data/marvel-characters.json";
const JS_FILE = "data/characters.js";
const json = read(JSON_FILE);
const js = read(JS_FILE);
const data = JSON.parse(json);

// Both files must hold the same data, laid out the way this script writes it, or saving would change more than the worlds.
const mark = "window.MCU_DATA = ";
const start = js.indexOf(mark) + mark.length;
const tail = js.slice(js.lastIndexOf("}") + 1);
const jsBody = js.slice(start, js.length - tail.length);
const flat = (x) => JSON.stringify(x);
if (start < mark.length || flat(JSON.parse(jsBody)) !== flat(data)) {
  console.error(`${JS_FILE} and ${JSON_FILE} don't hold the same data. Rebuild characters.js first (README, "Editing the data").`);
  process.exit(1);
}
const eol = (s) => (s.includes("\r\n") ? "\r\n" : "\n");
const write = (old) => JSON.stringify(data, null, 2).replace(/\n/g, eol(old));
if (write(json) !== json.trimEnd()) {
  console.error(`${JSON_FILE} isn't laid out as expected (two spaces a level), so nothing was changed.`);
  process.exit(1);
}

let changed = 0;
data.characters.forEach((c) => {
  const now = W.MCU_WORLDS.text(c.id);
  if (c.universe === now) return;
  console.log(`${c.id}: ${c.universe}  ->  ${now}`);
  c.universe = now;
  changed++;
});
if (changed) {
  fs.writeFileSync(at(JSON_FILE), write(json) + json.slice(json.trimEnd().length));
  fs.writeFileSync(at(JS_FILE), js.slice(0, start) + write(js) + tail);
}
console.log(changed ? `${changed} updated.` : "Everyone's world is already up to date.");
