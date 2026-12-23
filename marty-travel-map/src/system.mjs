// Shared sections: comparison, Notion schema and flow, path to print.
export const css = `
.flow{display:block;width:100%;height:auto;margin:18px 0 6px}
.schema{display:grid;grid-template-columns:1fr 1fr;gap:28px 40px;margin-top:22px}
.schema h4{font-weight:400;font-size:21px;margin:0 0 2px}
.schema h4 small{font-size:15px;color:#6a6357;font-style:italic}
.schema table.x td:nth-child(2){color:#6a6357;white-space:nowrap}
.cmp td:first-child{font-variant:small-caps;letter-spacing:.05em;color:#6a6357}
.cmp th{font-size:16px}
@media (max-width:980px){.schema{grid-template-columns:1fr}}
`;

const box = (x, y, w, h, title, lines, accent = "#26231f") => `<g transform="translate(${x} ${y})">
  <rect width="${w}" height="${h}" fill="#fbf9f4" stroke="${accent}" stroke-width=".8"/>
  <text x="12" y="22" font-family="IM Fell English SC" font-size="13" letter-spacing="1.6" fill="${accent}">${title}</text>
  ${lines.map((l, i) => `<text x="12" y="${42 + i * 17}" font-family="ET Book" font-size="13.5" fill="#4a443c">${l}</text>`).join("")}
</g>`;
const arrow = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#9B2B22" stroke-width="1" fill="none" marker-end="url(#arr)"/>`;

const flow = () => `<svg class="flow" viewBox="0 0 1200 330" role="img" aria-label="Flow from receipts and memory into Notion and out to the journal and the map">
  <defs><marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#9B2B22"/></marker></defs>
  <g font-family="ET Book" font-size="12.5" fill="#8a8275" font-style="italic"><text x="0" y="14">1 · gather</text><text x="262" y="14">2 · record and confirm</text><text x="604" y="14">3 · build</text><text x="906" y="14">4 · make</text></g>
  ${box(0, 28, 220, 112, "EMAIL RECEIPTS", ["Flights, hotels, Airbnbs,", "car hire, tickets. A Gmail", "label per trip, or a search."])}
  ${box(0, 160, 220, 112, "FAMILY MEMORY", ["A sitting with a calendar", "and phone photos: who came,", "what happened, notes."])}
  ${box(262, 28, 290, 244, "NOTION", ["<tspan font-style='italic'>Sources</tspan>: one row per receipt", "<tspan font-style='italic'>Trips</tspan>: dates, party, transit,", "    lodging, field notes, status", "<tspan font-style='italic'>Places</tspan>: one row per pin, with", "    coordinates and state", "<tspan font-style='italic'>States</tspan>: 51 rows, first visit,", "    piece order, tray well", "", "Draft → Confirmed → Typeset →", "Printed → On the wall"], "#9B2B22")}
  ${box(604, 92, 250, 116, "EXPORT SCRIPT", ["Reads Notion via its API,", "assigns numbers, renders", "templates in the chosen", "variation's style."])}
  ${box(906, 28, 294, 70, "JOURNAL SPREAD", ["PDF with bleed: one spread per trip"])}
  ${box(906, 106, 294, 70, "STATE PIECE OR TILE", ["Print and cut files, new states only"])}
  ${box(906, 184, 294, 88, "PIN TAGS AND INDEXES", ["Pin labels; gazetteer, register or", "catalogue pages, reprinted"])}
  ${arrow(222, 84, 258, 110)}${arrow(222, 216, 258, 190)}${arrow(554, 150, 600, 150)}
  ${arrow(856, 130, 902, 64)}${arrow(856, 150, 902, 141)}${arrow(856, 170, 902, 226)}
  <text x="600" y="314" text-anchor="middle" font-family="ET Book" font-style="italic" font-size="13.5" fill="#6a6357">Notion stays the only place facts are edited. Every printed thing is regenerated from it, so a correction never has to be made twice.</text>
</svg>`;

const t = (rows) => `<table class="x"><tr><th>Field</th><th>Type</th><th>Notes</th></tr>${rows.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join("")}</table>`;

export const html = () => `
<section class="plain" id="compare"><div class="wrap">
  <h2>Side by side</h2>
  <p>All three share the database, the trip-per-spread journal and the add-a-piece map. They differ in how the wall object is made and in what the numbering feels like.</p>
  <table class="x cmp" style="margin-top:18px">
    <tr><th></th><th>I · Survey Office</th><th>II · Lodge Ledger</th><th>III · Specimen Cabinet</th></tr>
    <tr><td>Map geometry</td><td>True Albers projection</td><td>True Albers projection</td><td>Equal-square tile grid</td></tr>
    <tr><td>State piece</td><td>Laser-cut birch inlay, UV-printed</td><td>Museum-board piece with a wax seal</td><td>3 in. square magnetic tile</td></tr>
    <tr><td>Pins</td><td>Brass tacks with paper flags</td><td>Brass tacks, keyed in the margin</td><td>Red dots printed on the tile</td></tr>
    <tr><td>Trip number</td><td><code>001</code>, place <code>001a</code></td><td>Folio <code>1</code>, pin <code>I · 1a</code></td><td>Accession <code>2026.01</code>, lot <code>2026.01a</code></td></tr>
    <tr><td>State number</td><td>Postal code, grid square</td><td>Roman numeral by order of first visit</td><td>Postal code, tray well</td></tr>
    <tr><td>Journal voice</td><td>Field book, sidenotes</td><td>Ledger, account, family handwriting</td><td>Specimen plate and typed label</td></tr>
    <tr><td>Adding a state</td><td>Cut a piece, drop it in</td><td>Print, seal, sign the register</td><td>Print a tile, place it</td></tr>
    <tr><td>Hardest part</td><td>Tiny pieces (RI, DE, DC)</td><td>Wax, seal-making, hand entry</td><td>Building the shadow-box tray</td></tr>
    <tr><td>Cost to make</td><td>Highest</td><td>Middle</td><td>Lowest</td></tr>
  </table>
  <p class="note" style="margin-top:14px">The parts mix well. A likely hybrid is III’s tray on the wall with I’s journal and grid-free cross-references, or II’s sealing ritual applied to I’s wooden pieces.</p>
</div></section>

<section class="plain" id="schema"><div class="wrap">
  <h2>Notion schema and the life of an entry</h2>
  <p>Four linked databases. <i>Trips</i> is the journal and <i>Places</i> are the pins; <i>States</i> drives the map pieces, and <i>Sources</i> keeps every receipt behind a fact. Private details such as confirmation codes and amounts stay in Notion and are never printed. Only the source ID appears on paper.</p>
  ${flow()}
  <div class="schema">
    <div><h4>Trips <small>one row per spread</small></h4>${t([
      ["Title", "Title", "“Felton, California”"],
      ["Entry number", "Number", "Set on confirmation, in date order; never reused"],
      ["Dates", "Date range", "15–26 Dec 2026"],
      ["Nights", "Formula", "dateBetween(end, start, “days”) → 11"],
      ["Marty’s age", "Formula", "Months since his birth date → 15"],
      ["Party", "Multi-select", "Who was there"],
      ["Transit", "Multi-select", "Car, plane, train, ferry"],
      ["Lodging", "Select + text", "Family, hotel, Airbnb, camping; name"],
      ["Field notes", "Text", "One or two sentences, ≤ 280 characters"],
      ["Places", "Relation", "→ Places"],
      ["States", "Rollup", "Unique states of its Places"],
      ["Sources", "Relation", "→ Sources"],
      ["Status", "Status", "Draft, Confirmed, Typeset, Printed, On the wall"],
      ["Photo", "Files", "Optional; one image per spread at most"],
    ])}</div>
    <div><h4>Places <small>one row per pin</small></h4>${t([
      ["Name", "Title", "“Monterey Bay Aquarium”"],
      ["Trip", "Relation", "→ Trips"],
      ["Letter", "Text", "a, b, c … within the trip"],
      ["Kind", "Select", "Stay, outing, passing through"],
      ["Latitude, Longitude", "Number", "36.6182, −121.9019 (decimal degrees)"],
      ["Elevation", "Number", "Metres, optional"],
      ["Address, County", "Text", "886 Cannery Row; Monterey County"],
      ["State", "Relation", "→ States"],
    ])}
    <h4 style="margin-top:24px">States <small>51 rows, pre-filled</small></h4>${t([
      ["Name, USPS, FIPS", "Title, text", "California, CA, 06"],
      ["First visit", "Rollup", "Earliest trip date through Places"],
      ["Order", "Number", "Piece number (I) or Roman numeral (II)"],
      ["Tray well", "Text", "E2 (III only)"],
      ["Piece", "Select", "None, printed, on the wall"],
    ])}
    <h4 style="margin-top:24px">Sources <small>one row per receipt or recollection</small></h4>${t([
      ["Title, ID", "Title, unique ID", "“Aquarium tickets”, S-001.2"],
      ["Kind", "Select", "Flight, hotel, Airbnb, car, tickets, memory"],
      ["Trip, Date, Vendor", "Relation, date, text", ""],
      ["Email link", "URL", "Link to the Gmail message"],
      ["Confirmation, Amount", "Text, number", "Private; never printed"],
    ])}</div>
  </div>
  <h3>A NEW TRIP, START TO WALL</h3>
  <ol class="steps">
    <li><b>Gather.</b> Search Gmail for the trip’s receipts and add each one as a <i>Sources</i> row with a link. Add a “memory” source for anything only the family knows.</li>
    <li><b>Draft.</b> Create the <i>Trips</i> row from the sources: dates from the first and last receipts, lodging from the hotel or Airbnb, transit from flights or car hire. Status: Draft.</li>
    <li><b>Place.</b> Add a <i>Places</i> row for the stay and each outing, with coordinates (paste from a map) and state. A state with no earlier visit is flagged as new.</li>
    <li><b>Confirm.</b> Together, fill in the party and the field notes, then set Confirmed. The entry gets its number; a new state gets its piece order.</li>
    <li><b>Build.</b> The export script turns confirmed rows into a print packet: the spread, any new piece or tile, pin tags and fresh index pages.</li>
    <li><b>Make.</b> Print, file the spread, swap the index pages, mount the piece and pin the places. Status: On the wall.</li>
  </ol>
  <p class="note">Trips remembered later, after earlier ones are printed, take the next free number and appear in date order in the index, so nothing already printed has to change.</p>
</div></section>

<section class="plain" id="print"><div class="wrap">
  <h2>What it takes to reach print-ready files</h2>
  <div class="cols2">
    <div>
      <h3 style="margin-top:10px">WHAT WE NEED FROM YOU</h3>
      <ol class="steps">
        <li>Your pick of a variation, or the parts to combine.</li>
        <li>The trip list so far, plus access to the receipts: a Gmail label or export, and the Notion workspace where the database should live.</li>
        <li>Facts the receipts won’t give us: where home is and whether the home state counts as visited, who travelled and how names should print, how you reached Felton, the aquarium day, and Marty’s birth date (or just the month) for ages.</li>
        <li>Physical choices: map size and wall, journal trim size and binding, and a rough budget, which settles the making method (local laser shop or an online cutting service, giclée print shop).</li>
        <li>Once a shop is chosen, its file spec: bleed, colour profile, PDF/X version and cut-line conventions. For II, a seal maker; for III, a frame shop for the tray.</li>
      </ol>
    </div>
    <div>
      <h3 style="margin-top:10px">WHAT WE WOULD DELIVER</h3>
      <ol class="steps">
        <li>The Notion databases set up as above, with the Felton entry and its sources filled in.</li>
        <li>The export script, kept in this repository, that turns confirmed entries into print packets.</li>
        <li>Print-ready PDFs: every spread with bleed and crop marks, the index pages, and title and endpapers for the journal.</li>
        <li>The full-size base map and vector cut files for each state piece or tile, made from the same Census geometry shown here.</li>
        <li>Pin tags, a proof sheet of colours and type at actual size, and a one-page guide to adding a trip.</li>
      </ol>
    </div>
  </div>
</div></section>`;
