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
  const KEY_ME = "mcu-predictions-v1";
  const KEY_FRIENDS = "mcu-predictions-friends-v1";
  const CALL_IDS = P.callGroups.flatMap((g) => g.ids);
  const CALL_CLS = ["", "lives", "dies", "absent"];

  /* ---------- storage ---------- */

  function load(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked: picks last for this visit only */ }
  }

  /* ---------- share codes ---------- */

  const cleanName = (s) => String(s || "").replace(/[^\p{L}\p{N} .'-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 24);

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

  const shareLink = (pick) => {
    const base = location.href.split("#")[0].split("?")[0];
    return `${base}#p=${encode(pick)}`;
  };

  /* ---------- state ---------- */

  const me = Object.assign({ name: "", a: {}, c: {} }, load(KEY_ME, {}));
  let friends = load(KEY_FRIENDS, []).map((code) => ({ code, pick: decode(code) })).filter((f) => f.pick);

  function saveMe() {
    save(KEY_ME, me);
    renderProgress();
    renderShare();
    renderCompare();
  }
  function saveFriends() { save(KEY_FRIENDS, friends.map((f) => f.code)); }

  /* ---------- 01 · questions ---------- */

  const qBox = document.getElementById("pr-questions");
  qBox.innerHTML = P.questions.map((q, i) => `
    <fieldset class="pq" data-q="${esc(q.id)}">
      <legend><span class="pq-n">${String(i + 1).padStart(2, "0")}</span>${esc(q.q)}</legend>
      ${q.context ? `<p class="pq-context">${M.rich(q.context)}</p>` : ""}
      <div class="pq-opts">${q.options.map((o, j) => `
        <label class="pq-opt"><input type="radio" name="pq-${esc(q.id)}" value="${j}"${me.a[q.id] === j ? " checked" : ""}><span>${esc(o)}</span></label>`).join("")}
      </div>
      <button type="button" class="pq-clear" data-clear="${esc(q.id)}"${q.id in me.a ? "" : " hidden"}>Clear</button>
    </fieldset>`).join("");

  qBox.addEventListener("change", (e) => {
    const fs = e.target.closest(".pq");
    if (!fs || e.target.type !== "radio") return;
    me.a[fs.dataset.q] = Number(e.target.value);
    fs.querySelector(".pq-clear").hidden = false;
    saveMe();
  });
  qBox.addEventListener("click", (e) => {
    const b = e.target.closest("[data-clear]");
    if (!b) return;
    delete me.a[b.dataset.clear];
    b.closest(".pq").querySelectorAll("input").forEach((i) => { i.checked = false; });
    b.hidden = true;
    saveMe();
  });
  qBox.querySelectorAll(".pq-context").forEach((p) => M.glossify(p));

  const nameInput = document.getElementById("pr-name");
  nameInput.value = me.name || "";
  nameInput.addEventListener("input", () => { me.name = cleanName(nameInput.value); saveMe(); });

  /* ---------- 02 · character calls ---------- */

  const callBox = document.getElementById("pr-calls");
  callBox.innerHTML = P.callGroups.map((g) => `
    <div class="pc-group">
      <h3>${esc(g.name)} <span class="n">${g.ids.length}</span></h3>
      ${g.note ? `<p class="pc-note">${esc(g.note)}</p>` : ""}
      <ul class="pc-list">${g.ids.map((id) => {
        const c = M.byId.get(id);
        if (!c) return "";
        const parts = M.nameParts(c);
        return `<li class="pc-row">
          <a class="pc-who" href="character.html?id=${encodeURIComponent(id)}">
            <span class="mini-pic">${M.portraitHTML(c, { hint: false })}</span>
            <span><b>${esc(M.shortName(c))}</b>${parts.alias ? `<small>${esc(parts.alias)}</small>` : ""}</span>
          </a>
          <div class="pc-seg" role="group" aria-label="${esc(M.shortName(c))}">${P.callOptions.map((o, k) => `
            <button type="button" class="pc-${CALL_CLS[k + 1]}" data-id="${esc(id)}" data-v="${k + 1}" aria-pressed="${me.c[id] === k + 1}">${esc(o)}</button>`).join("")}
          </div>
        </li>`;
      }).join("")}</ul>
    </div>`).join("");

  callBox.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-v]");
    if (!b) return;
    const id = b.dataset.id;
    const v = Number(b.dataset.v);
    if (me.c[id] === v) delete me.c[id]; else me.c[id] = v;
    b.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(me.c[id] === Number(x.dataset.v))));
    saveMe();
  });
  M.observePortraits(callBox, (el) => (M.byId.get(el.dataset.imgId) || {}).character || "");

  function renderProgress() {
    const qa = Object.keys(me.a).length;
    const cc = Object.keys(me.c).length;
    document.getElementById("pr-progress").textContent =
      `${qa} of ${P.questions.length} questions answered · ${cc} of ${CALL_IDS.length} character calls made`;
  }

  /* ---------- 03 · share ---------- */

  const linkInput = document.getElementById("pr-link");
  function renderShare() { linkInput.value = shareLink(me); }
  document.getElementById("pr-copy").addEventListener("click", () => {
    const done = (msg) => { document.getElementById("pr-copied").textContent = msg; };
    if (!me.name) done("Tip: add your name at the top so friends know whose picks these are.");
    const fallback = () => { linkInput.select(); done("Selected: press Ctrl+C (or ⌘C) to copy."); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(linkInput.value).then(() => done(me.name ? "Copied. Send it to your friends." : "Copied. (Add your name at the top so friends know it's you.)"), fallback);
    } else fallback();
  });
  linkInput.addEventListener("focus", () => linkInput.select());

  /* ---------- 04 · compare ---------- */

  function addFriend(code, fromLink) {
    const pick = decode(code);
    const msg = document.getElementById("pr-add-msg");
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

  document.getElementById("pr-add").addEventListener("submit", (e) => {
    e.preventDefault();
    const box = document.getElementById("pr-friend");
    const code = codeFrom(box.value.trim());
    if (!code) { document.getElementById("pr-add-msg").textContent = "Paste the whole link a friend sent you."; return; }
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
    document.getElementById("pr-people").innerHTML = friends.length
      ? friends.map((f, i) => `<span class="pr-chip">${esc(f.pick.name)}<button type="button" data-remove="${i}" aria-label="Remove ${esc(f.pick.name)}">×</button></span>`).join("")
      : "";
    const out = document.getElementById("pr-compare");
    if (!friends.length) {
      out.innerHTML = `<p class="pr-hint">No friends added yet. Once you add one, you'll see everyone's picks side by side.</p>`;
      return;
    }
    const head = `<tr><th scope="col">${hasResults ? "" : ""}</th>${people.map((p) => `<th scope="col">${esc(p.pick.name)}${p.mine ? " <small>(you)</small>" : ""}</th>`).join("")}<th scope="col" class="pr-most">Most picked</th>${hasResults ? `<th scope="col">Result</th>` : ""}</tr>`;
    const scoreRow = hasResults
      ? `<tr class="pr-score"><th scope="row">Score</th>${people.map((p) => { const r = score(p.pick); return `<td><b>${r.s}</b> / ${r.of}</td>`; }).join("")}<td></td><td></td></tr>`
      : "";

    const qRows = P.questions.map((q) => {
      const vals = people.map((p) => (q.id in p.pick.a ? p.pick.a[q.id] : null));
      const most = mostPicked(vals);
      const res = hasResults && results.answers && q.id in results.answers ? results.answers[q.id] : null;
      return `<tr><th scope="row">${esc(q.q)}</th>${vals.map((v) => `<td class="${res != null && v === res ? "pr-right" : ""}">${v == null ? `<span class="pr-none">—</span>` : esc(q.options[v])}</td>`).join("")}
        <td class="pr-most">${most ? (most.v == null ? `<span class="pr-none">Split</span>` : `${esc(q.options[most.v])} <small>${most.n} of ${most.of}</small>`) : `<span class="pr-none">—</span>`}</td>
        ${hasResults ? `<td>${res == null ? "" : esc(q.options[res])}</td>` : ""}</tr>`;
    }).join("");

    const callCell = (v) => (v ? `<span class="pr-call pc-${CALL_CLS[v]}">${esc(P.callOptions[v - 1])}</span>` : `<span class="pr-none">—</span>`);
    const cRows = P.callGroups.map((g) => `<tr class="pr-group"><th scope="rowgroup" colspan="${people.length + 2 + (hasResults ? 1 : 0)}">${esc(g.name)}</th></tr>` + g.ids.map((id) => {
      const c = M.byId.get(id);
      const vals = people.map((p) => p.pick.c[id] || null);
      const most = mostPicked(vals);
      const res = hasResults && results.calls ? results.calls[id] : null;
      return `<tr><th scope="row"><a href="character.html?id=${encodeURIComponent(id)}">${esc(c ? M.shortName(c) : id)}</a></th>${vals.map((v) => `<td class="${res && v === res ? "pr-right" : ""}">${callCell(v)}</td>`).join("")}
        <td class="pr-most">${most ? (most.v == null ? `<span class="pr-none">Split</span>` : `${callCell(most.v)} <small>${most.n} of ${most.of}</small>`) : `<span class="pr-none">—</span>`}</td>
        ${hasResults ? `<td>${res ? callCell(res) : ""}</td>` : ""}</tr>`;
    }).join("")).join("");

    out.innerHTML = `
      ${hasResults ? "" : `<p class="pr-hint">Scores appear here once the guide is updated with what happens in ${esc(P.film)} (${esc(P.release)}).</p>`}
      <h3 class="pr-table-head">The big questions</h3>
      <div class="pr-table-wrap"><table class="pr-table"><thead>${head}</thead><tbody>${scoreRow}${qRows}</tbody></table></div>
      <h3 class="pr-table-head">Who lives, who dies</h3>
      <div class="pr-table-wrap"><table class="pr-table"><thead>${head}</thead><tbody>${cRows}</tbody></table></div>`;
  }

  document.getElementById("pr-people").addEventListener("click", (e) => {
    const b = e.target.closest("[data-remove]");
    if (!b) return;
    friends.splice(Number(b.dataset.remove), 1);
    saveFriends();
    renderCompare();
  });

  /* ---------- opened from a friend's link ---------- */

  const incoming = codeFrom(location.hash);
  if (incoming) {
    const banner = document.getElementById("pr-banner");
    const pick = addFriend(incoming, true);
    if (pick) {
      banner.hidden = false;
      banner.innerHTML = `You opened <b>${esc(pick.name)}</b>'s picks. They're in your <a href="#compare">comparison</a>. Make your own picks below to see how you line up.`;
    }
    // Drop the code from the address so a reload doesn't add it again or get shared by mistake.
    history.replaceState(null, "", location.pathname + location.search);
  }

  if (hasResults) document.getElementById("pr-eyebrow").textContent = `${P.film} · results are in`;

  renderProgress();
  renderShare();
  renderCompare();
})();
