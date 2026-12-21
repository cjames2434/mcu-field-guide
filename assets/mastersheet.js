/* MCU Field Guide — the Mastersheet page: the original spreadsheet, shown as plain tables.
   Data comes from data/mastersheet.js, which tools/update-mastersheet.py builds from the .xlsx. */
(function () {
  "use strict";

  const M = window.MCU;
  const S = window.MCU_SHEET;
  const $ = (sel) => document.querySelector(sel);
  const esc = M.esc;

  if (!S) {
    $("#ms-lede").textContent =
      "The spreadsheet hasn't been converted yet. Run tools/update-mastersheet.py (see README.md).";
    return;
  }

  /* ---------- intro ---------- */

  const fileHref = "data/" + encodeURIComponent(S.file);
  $("#ms-lede").innerHTML =
    `Every row and column of <a href="${fileHref}" download>${esc(S.file)}</a>, as it is. ` +
    `${S.rows.length} characters, ${S.columns.length} columns. Scroll sideways for more columns.`;

  /* ---------- main table ---------- */

  // Character pages, matched on the exact "Character" text.
  const idByName = new Map(M.chars.map((c) => [c.character, c.id]));

  // Wider columns for longer text.
  const widths = S.columns.map((_, i) => {
    const avg = S.rows.reduce((n, r) => n + (r[i] || "").length, 0) / Math.max(1, S.rows.length);
    return avg > 90 ? "w-xxl" : avg > 50 ? "w-xl" : avg > 20 ? "w-l" : avg > 12 ? "w-m" : "w-s";
  });

  const cell = (text, i) => {
    if (i === 0 && idByName.has(text)) {
      return `<th scope="row"><a href="character.html?id=${encodeURIComponent(idByName.get(text))}">${esc(text)}</a></th>`;
    }
    return i === 0 ? `<th scope="row">${esc(text)}</th>` : `<td>${esc(text)}</td>`;
  };

  const lower = S.rows.map((r) => r.join("\n").toLowerCase());

  $("#ms-scroll").innerHTML =
    `<table class="ms-table"><thead><tr>${S.columns
      .map((h, i) => `<th scope="col" class="${widths[i]}">${esc(h)}</th>`)
      .join("")}</tr></thead><tbody>${S.rows
      .map((r, n) => `<tr data-n="${n}">${S.columns.map((_, i) => cell(r[i] || "", i)).join("")}</tr>`)
      .join("")}</tbody></table>`;

  const trs = [...document.querySelectorAll(".ms-table tbody tr")];

  function applyFilter() {
    const q = $("#ms-filter").value.trim().toLowerCase();
    let shown = 0;
    trs.forEach((tr, n) => {
      const hit = !q || lower[n].includes(q);
      tr.hidden = !hit;
      if (hit) shown++;
    });
    $("#ms-count").textContent = q ? `${shown} of ${S.rows.length} rows` : `${S.rows.length} rows`;
  }
  $("#ms-filter").addEventListener("input", applyFilter);
  applyFilter();

  /* ---------- the blocks below the main table ---------- */

  // A block's first row is its title when it holds a single cell. A row where every
  // filled cell is bold is a header row; other bold cells are row labels.
  const blockCell = ([text, bold, url], tag) => {
    const inner = url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>` : esc(text);
    if (tag) return `<th scope="col">${inner}</th>`;
    return bold ? `<th scope="row">${inner}</th>` : `<td>${inner}</td>`;
  };

  $("#ms-blocks").innerHTML = S.blocks
    .map((rows) => {
      let title = "";
      if (rows.length > 1 && rows[0].filter((c) => c[0]).length === 1) {
        title = rows[0].find((c) => c[0])[0];
        rows = rows.slice(1);
      }
      const width = Math.max(...rows.map((r) => r.length));
      const pad = (r) => r.concat(Array.from({ length: width - r.length }, () => ["", false, ""]));
      const isHead = (r) => r.filter((c) => c[0]).length > 1 && r.every((c) => !c[0] || c[1]);
      const head = rows.length > 1 && isHead(rows[0]) ? rows[0] : null;
      const body = head ? rows.slice(1) : rows;
      return `<section class="ms-block">
        ${title ? `<h2>${esc(title)}</h2>` : ""}
        <table class="ms-mini">
          ${head ? `<thead><tr>${pad(head).map((c) => blockCell(c, "col")).join("")}</tr></thead>` : ""}
          <tbody>${body.map((r) => `<tr>${pad(r).map((c) => blockCell(c)).join("")}</tr>`).join("")}</tbody>
        </table>
      </section>`;
    })
    .join("");

  $("#footer").textContent =
    `A fan-made study guide. Not affiliated with Marvel or Disney. ` +
    `Mastersheet built from ${S.file} on ${M.formatDate(S.built)}.`;
})();
