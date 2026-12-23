/* MCU Field Guide — which world everyone is from, worked out from data/multiverse.js and data/variants.js.
   For the character, multiverse, home, Doomsday and search pages, and for the scripts in tools/.
   Needs data/characters.js too. Never touches the page. */
(function () {
  "use strict";

  const MAP = window.MCU_MULTIVERSE;
  const V = window.MCU_VARIANTS;
  const MAIN = "earth-616"; // anyone data/variants.js doesn't list is from here
  const uniq = (list) => [...new Set(list)];

  /* ---------- worlds ---------- */

  const places = new Map(MAP.realities.concat(MAP.outside).map((p) => [p.id, p]));
  const known = new Map();

  function look(ref) {
    if (ref === "battleworld") {
      const name = "Battleworld";
      return { ref, id: ref, part: "", name, full: name, one: name, short: name, filter: name, fate: "bw", animated: false, t: "avengers-doomsday", url: "multiverse.html#battleworld" };
    }
    const [id, partId] = String(ref).split(":");
    const p = places.get(id);
    const part = p && partId ? (p.parts || []).find((x) => x.id === partId) : null;
    if (!p || (partId && !part)) return null;
    const full = part ? part.full || (p.lead ? `${p.lead} (${part.name})` : part.name) : p.full || p.name;
    return {
      ref, id, part: partId || "", full, one: (part && part.one) || full, filter: p.filter, fate: p.fate || "outside", animated: !!(p.animated || (part && part.animated)),
      name: part ? part.name : p.name,
      short: part ? full : p.short || p.name,
      t: (part && part.t) || p.t || (p.titles.length === 1 ? p.titles[0] : ""),
      url: part ? `multiverse.html?place=${ref}#mv-part` : `multiverse.html?place=${id}#mv-panel`,
    };
  }

  // "earth-838", "what-if:zombies", "tva" or "battleworld" -> its names, filter, fate and link. Null if there's no such world.
  function world(ref) {
    if (!known.has(ref)) known.set(ref, look(ref));
    return known.get(ref);
  }

  /* ---------- who is from where ---------- */

  // Where a character page's people are from: one entry, or one for each if the page is about several.
  function homes(id) {
    const h = V.homes[id];
    return !h ? [{ w: MAIN }] : h.members || [h];
  }

  // The worlds they're from, and the one they ended up in, if it's the same for all of them.
  function summary(id) {
    const list = homes(id);
    const to = uniq(list.map((h) => h.to || ""));
    return {
      from: [...new Map(list.map((h) => world(h.w)).map((w) => [w.full, w])).values()],
      to: to.length === 1 && to[0] ? world(to[0]) : null,
    };
  }

  // The same in words, as kept in the character data: "Earth-616 (main MCU), then Earth-828".
  function text(id) {
    const { from, to } = summary(id);
    const names = from.map((w, i) => (i ? w.full.replace(/^(The|A|An|Their|Her|His) /, (m) => m.toLowerCase()) : w.full));
    return names.join("; ") + (to ? `, then ${to.short}` : "");
  }

  // Where they go in the home page's Universe filter: the worlds they're from, and the ones they moved to.
  const groups = (id) => uniq(homes(id).flatMap((h) => [h.w, h.to]).filter(Boolean).map((ref) => world(ref).filter));

  /* ---------- versions ---------- */

  // One person in one world. `id` is their page, if they have one, and `member` their name on a page about several people.
  // `name` is empty when the page's own name is the one to show.
  function version(person, id, member, h) {
    const w = world(h.w);
    return {
      person, id, member, w, to: h.to ? world(h.to) : null,
      name: h.as || (id ? "" : person.name), by: h.by || "", t: h.t || (id ? "" : w.t), note: h.note || "",
    };
  }

  // Everyone with more than one version: [{ name, aka, note, versions }].
  const people = V.people.map((p) => {
    const person = { name: p.name, aka: p.aka || "", note: p.note || "" };
    person.versions = p.who.map((x) => {
      if (typeof x !== "string") return version(person, "", "", x);
      const [id, member] = x.split("#");
      return version(person, id, member || "", homes(id).find((h) => !member || h.as === member));
    });
    return person;
  });

  // The other versions of whoever is on a character page: [{ person, versions }].
  function othersOf(id) {
    return people.filter((p) => p.versions.some((v) => v.id === id))
      .map((person) => ({ person, versions: person.versions.filter((v) => v.id !== id) }))
      .filter((x) => x.versions.length);
  }

  // The page whose picture shows a person from `people`: their own, or one that's only about versions of them, like Kang's.
  function faceOf(person) {
    const all = (v) => homes(v.id).every((h) => person.versions.some((x) => x.id === v.id && x.member === (h.as || "")));
    const v = person.versions.find((x) => x.id && !x.member) || person.versions.find((x) => x.id && all(x));
    return v ? v.id : "";
  }

  // Every character page's people, then every version without a page.
  let all = null;
  function everyone() {
    all = all || window.MCU_DATA.characters.flatMap((c) => homes(c.id).map((h) => version(null, c.id, h.as || "", h)))
      .concat(people.flatMap((p) => p.versions.filter((v) => !v.id)));
    return all;
  }

  // Everyone from a place, and everyone who ended up there. Those nobody is credited for, like silent cameos, come last.
  const uncredited = (v) => (v.id || v.by ? 0 : 1);
  const inWorld = (id) => ({
    from: everyone().filter((v) => v.w.id === id).sort((a, b) => uncredited(a) - uncredited(b)),
    came: everyone().filter((v) => v.to && v.to.id === id && v.w.id !== id),
  });

  window.MCU_WORLDS = { MAIN, places, world, summary, text, groups, order: MAP.filters, people, othersOf, faceOf, everyone, inWorld };
})();
