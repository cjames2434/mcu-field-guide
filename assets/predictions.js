/* MCU Field Guide — Secret Wars predictions (predictions.html)
   Picks live in localStorage. A share link is predictions.html#p=1~Name~ANSWERS~CALLS:
   ANSWERS has one character per question (0 = no pick, otherwise the option number in base 36),
   CALLS one character per character (0 = no call, 1 = survives, 2 = dies, 3 = not in it).
   The part after # never leaves the browser. */
(function () {
  "use strict";

  const M = window.MCU;
  const P = window.MCU_PREDICTIONS;
  const esc = M.esc;
  const $ = (id) => document.getElementById(id);
  const KEY_ME = "mcu-predictions-v1";
  const KEY_FRIENDS = "mcu-predictions-friends-v1";
  const CALL_IDS = P.callGroups.flatMap((g) => g.ids);

  /* ---------- storage ---------- */

  function load(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked: picks last for this visit only */ }
  }

  /* ---------- share codes ---------- */

  const cleanName = (s) => String(s || "").replace(/[‘’]/g, "'").replace(/[^\p{L}\p{N} .'-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 24);

  function encode(pick) {
    const a = P.questions.map((q) => (q.id in pick.a ? (pick.a[q.id] + 1).toString(36) : "0")).join("");
    const c = CALL_IDS.map((id) => String(pick.c[id] || 0)).join("");
    return `${P.v}~${encodeURIComponent(cleanName(pick.name) || "Someone")}~${a}~${c}`;
  }

  function decode(code) {
    const parts = String(code || "").split("~");
    if (parts.length !== 4 || parts[0] !== String(P.v)) return null;
    let name;
    try { name = cleanName(decodeURIComponent(parts[1])); } catch (e) { return null; }
    const pick = { name: name || "Someone", a: {}, c: {} };
    P.questions.forEach((q, i) => {
      const ch = parts[2][i];
      if (!ch || ch === "0") return;
      const n = parseInt(ch, 36) - 1;
      if (n >= 0 && n < q.options.length) pick.a[q.id] = n;
    });
    CALL_IDS.forEach((id, i) => {
      const n = Number(parts[3][i]);
      if (n >= 1 && n <= 3) pick.c[id] = n;
    });
    return pick;
  }

  // Accepts a full link, a "#p=..." hash or a bare code.
  function codeFrom(text) {
    const m = String(text || "").match(/(?:#|^)p=([^&\s]+)/) || String(text || "").match(/^(\d+~[^\s]+)$/);
    return m ? m[1] : null;
  }

  const shareLink = (pick) => `${location.href.split("#")[0].split("?")[0]}#p=${encode(pick)}`;

  /* ---------- state ---------- */

  const me = Object.assign({ name: "", a: {}, c: {} }, load(KEY_ME, {}));
  let friends = load(KEY_FRIENDS, []).map((code) => ({ code, pick: decode(code) })).filter((f) => f.pick);

  function saveMe() {
    save(KEY_ME, me);
    renderCounts();
    renderShare();
    renderCompare();
  }
  function saveFriends() { save(KEY_FRIENDS, friends.map((f) => f.code)); }

  /* ---------- the questions ---------- */

  const [first, ...rest] = P.questions;
  const radio = (q, j, cls) => `<input type="radio"${cls ? ` class="${cls}"` : ""} name="pq-${esc(q.id)}" value="${j}"${me.a[q.id] === j ? " checked" : ""}>`;
  const face = (id) => M.portraitHTML(M.byId.get(id), { plain: true });

  // The first one is the cover: every answer is a panel, and the last, "everyone", is a pile of faces.
  const EVERYONE = ["sam-wilson-captain-america", "carol-danvers-captain-marvel", "peter-parker-spider-man-tom-holland", "shuri-black-panther"];
  $("pr-first").innerHTML = `${M.rich(first.context)} Pick one.`;
  $("pr-first-options").innerHTML = first.options.map((o, j) => `<label>${radio(first, j, "unseen")}${first.who[j]
    ? face(first.who[j]) : `<span class="vote-all">${EVERYONE.map(face).join("")}</span>`}<b>${esc(o)}</b></label>`).join("");

  $("pr-questions").innerHTML = rest.map((q) => `<section class="ask" data-q="${esc(q.id)}">
      <div>
        <h3 id="ask-${esc(q.id)}">${M.nameHTML(q.q)}</h3>
        <p class="ask-context">${M.rich(q.context)}</p>
        <button type="button" class="link" data-clear>Clear my answer</button>
      </div>
      <div role="radiogroup" aria-labelledby="ask-${esc(q.id)}">${q.options.map((o, j) =>
        `<label>${radio(q, j)}${q.who ? (q.who[j] ? face(q.who[j]) : `<i class="ask-noface"></i>`) : ""}<span>${esc(o)}</span></label>`).join("")}</div>
    </section>`).join("");
  const seen = new Set();
  document.querySelectorAll("#pr-first, .ask-context").forEach((p) => M.glossify(p, seen));

  const questionOf = (el) => el.closest("[data-q]");
  const showClear = (box) => { box.querySelector("[data-clear]").hidden = !(box.dataset.q in me.a); };
  document.querySelectorAll("[data-q]").forEach((box) => {
    showClear(box);
    box.addEventListener("change", (e) => {
      if (e.target.type !== "radio") return;
      me.a[box.dataset.q] = Number(e.target.value);
      showClear(box);
      saveMe();
    });
    box.querySelector("[data-clear]").addEventListener("click", (e) => {
      delete me.a[questionOf(e.target).dataset.q];
      box.querySelectorAll("input").forEach((i) => { i.checked = false; });
      box.querySelector("input").focus({ preventScroll: true });
      showClear(box);
      saveMe();
    });
  });

  /* ---------- who lives, who dies ---------- */

  $("pr-calls").innerHTML = P.callGroups.map((g) => `<h3 class="also">${esc(g.name)} <span class="count">${g.ids.length}</span></h3>
    ${g.note ? `<p>${esc(g.note)}</p>` : ""}
    <ul class="calls">${g.ids.map((id) => M.byId.get(id)).filter(Boolean).map((c) => {
      const name = M.shortName(c);
      const alias = M.nameParts(c).alias;
      return `<li data-call="${me.c[c.id] || 0}" data-id="${esc(c.id)}">
        <a href="character.html?id=${encodeURIComponent(c.id)}">${M.portraitHTML(c)}<b>${esc(name)}</b>${alias ? `<small>${esc(alias)}</small>` : ""}</a>
        <div role="group" aria-label="${esc(name)}">${P.callOptions.map((o, k) => `<button type="button" data-v="${k + 1}" aria-pressed="${me.c[c.id] === k + 1}">${esc(o)}</button>`).join("")}</div>
      </li>`;
    }).join("")}</ul>`).join("");

  $("pr-calls").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-v]");
    if (!b) return;
    const li = b.closest("li");
    const id = li.dataset.id;
    const v = Number(b.dataset.v);
    if (me.c[id] === v) delete me.c[id]; else me.c[id] = v;
    li.dataset.call = me.c[id] || 0;
    li.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(me.c[id] === Number(x.dataset.v))));
    saveMe();
  });

  function renderCounts() {
    $("pr-q-count").innerHTML = `<b>${Object.keys(me.a).length} of ${P.questions.length}</b> answered`;
    $("pr-c-count").innerHTML = `<b>${Object.keys(me.c).length} of ${CALL_IDS.length}</b> called`;
  }

  /* ---------- sending ---------- */

  const nameInput = $("pr-name");
  nameInput.value = me.name || "";
  nameInput.addEventListener("input", () => { me.name = cleanName(nameInput.value); saveMe(); });

  const linkInput = $("pr-link");
  function renderShare() { linkInput.value = shareLink(me); }
  linkInput.addEventListener("focus", () => linkInput.select());
  $("pr-copy").addEventListener("click", () => {
    const done = (msg) => { $("pr-copied").textContent = msg; };
    const fallback = () => { linkInput.select(); done("The link is selected. Press Ctrl+C (or ⌘C) to copy it."); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(linkInput.value)
        .then(() => done(me.name ? "Copied. Send it to your friends." : "Copied, but without a name. Add yours so friends know whose picks these are, then copy it again."), fallback);
    } else fallback();
  });

  /* ---------- comparing ---------- */

  function addFriend(code, fromLink) {
    const pick = decode(code);
    const msg = $("pr-add-msg");
    if (!pick) { msg.textContent = "That doesn't look like a predictions link from this guide."; return false; }
    if (code === encode(me)) { msg.textContent = "That's your own link."; return false; }
    // One entry per name: a newer link from the same person replaces the old one.
    friends = friends.filter((f) => f.pick.name !== pick.name);
    friends.push({ code, pick });
    saveFriends();
    renderCompare();
    msg.textContent = fromLink ? "" : `Added ${pick.name}.`;
    return pick;
  }

  $("pr-add").addEventListener("submit", (e) => {
    e.preventDefault();
    const box = $("pr-friend");
    const code = codeFrom(box.value.trim());
    if (!code) { $("pr-add-msg").textContent = "Paste the whole link a friend sent you."; return; }
    if (addFriend(code)) box.value = "";
  });

  const results = P.results || {};
  const hasResults = Object.keys(results.answers || {}).length + Object.keys(results.calls || {}).length > 0;

  function score(pick) {
    let s = 0;
    let of = 0;
    Object.keys(results.answers || {}).forEach((qid) => { of += 1; if (pick.a[qid] === results.answers[qid]) s += 1; });
    Object.keys(results.calls || {}).forEach((id) => { of += 1; if (pick.c[id] === results.calls[id]) s += 1; });
    return { s, of };
  }

  // The most common answer among everyone who picked; null on a tie or no picks.
  function mostPicked(values) {
    const counts = new Map();
    values.filter((v) => v != null).forEach((v) => counts.set(v, (counts.get(v) || 0) + 1));
    let best = null;
    let n = 0;
    let tie = false;
    counts.forEach((k, v) => {
      if (k > n) { best = v; n = k; tie = false; } else if (k === n) tie = true;
    });
    return n ? { v: tie ? null : best, n, of: values.filter((v) => v != null).length } : null;
  }

  function renderCompare() {
    const people = [{ pick: Object.assign({}, me, { name: me.name || "You" }), mine: true }].concat(friends);
    $("pr-people").innerHTML = friends.map((f, i) => `<button type="button" class="picked" data-remove="${i}" aria-label="Remove ${esc(f.pick.name)}">${esc(f.pick.name)} <i aria-hidden="true">×</i></button>`).join("");
    if (!friends.length) {
      $("pr-compare").innerHTML = `<p class="soft">No friends added yet. Once you add one, everyone's picks stand here side by side.</p>`;
      return;
    }
    const none = `<span class="soft">No pick</span>`;
    const head = (what) => `<thead><tr><th scope="col">${what}</th>${people.map((p) => `<th scope="col">${esc(p.pick.name)}${p.mine && me.name ? " <small>(you)</small>" : ""}</th>`).join("")}<th scope="col">Most picked</th>${hasResults ? `<th scope="col">What happened</th>` : ""}</tr></thead>`;
    // One line: what it's about, everybody's pick, the favorite and, once the film is out, the right answer.
    const row = (label, vals, name, right) => {
      const most = mostPicked(vals);
      return `<tr><th scope="row">${label}</th>${vals.map((v) => `<td${right != null && v === right ? ` class="right"` : ""}>${v == null ? none : esc(name(v))}</td>`).join("")}
        <td>${most ? (most.v == null ? `<span class="soft">Split</span>` : `<strong>${esc(name(most.v))}</strong>, ${most.n} of ${most.of}`) : none}</td>${hasResults ? `<td>${right == null ? "" : `<strong>${esc(name(right))}</strong>`}</td>` : ""}</tr>`;
    };
    const table = (what, body) => `<div class="picks"><table>${head(what)}${body}</table></div>`;

    const scoreRow = hasResults
      ? `<tr><th scope="row">Score</th>${people.map((p) => { const r = score(p.pick); return `<td><b>${r.s} of ${r.of}</b></td>`; }).join("")}<td></td><td></td></tr>` : "";
    const qRows = P.questions.map((q) => row(esc(q.q), people.map((p) => (q.id in p.pick.a ? p.pick.a[q.id] : null)), (v) => q.options[v], (results.answers || {})[q.id])).join("");
    const cRows = P.callGroups.map((g) => `<tbody><tr><th scope="rowgroup" class="picks-group" colspan="${people.length + 2 + (hasResults ? 1 : 0)}">${esc(g.name)}</th></tr>${g.ids.map((id) => {
      const c = M.byId.get(id);
      return row(`<a href="character.html?id=${encodeURIComponent(id)}">${esc(c ? M.shortName(c) : id)}</a>`, people.map((p) => p.pick.c[id] || null), (v) => P.callOptions[v - 1], (results.calls || {})[id]);
    }).join("")}</tbody>`).join("");

    $("pr-compare").innerHTML = `${hasResults ? "" : `<p>Scores appear here once the guide is updated with what happens in <cite>${esc(P.film)}</cite> (${esc(P.release)}).</p>`}
      ${table("The big questions", `<tbody>${scoreRow}${qRows}</tbody>`)}
      ${table("Who lives, who dies", cRows)}`;
  }

  $("pr-people").addEventListener("click", (e) => {
    const b = e.target.closest("[data-remove]");
    if (!b) return;
    friends.splice(Number(b.dataset.remove), 1);
    saveFriends();
    renderCompare();
  });

  /* ---------- opened from a friend's link ---------- */

  function openLink() {
    const incoming = codeFrom(location.hash);
    if (!incoming) return;
    const pick = addFriend(incoming, true);
    $("pr-banner").hidden = false;
    $("pr-banner").innerHTML = pick
      ? `You opened <strong>${esc(pick.name)}</strong>'s picks. They're in your <a href="#compare">comparison</a>. Make your own to see how you line up.`
      : esc($("pr-add-msg").textContent);
    // Drop the code from the address so a reload doesn't add it again or get shared by mistake.
    history.replaceState(null, "", location.pathname + location.search);
    return true;
  }
  openLink();
  // Pasted into the address bar while this page was open already.
  window.addEventListener("hashchange", () => { if (openLink()) $("pr-banner").scrollIntoView({ block: "center" }); });

  if (hasResults) $("pr-caption").textContent = `${P.film}: the results are in`;

  renderCounts();
  renderShare();
  renderCompare();
  M.observePortraits(document.querySelector("main"));
  M.landOn(M.fromHash());
})();
