// Variation III · The Specimen Cabinet
import { geo, S, T, PH, TILES, stateBox, noise } from "./lib.mjs";

const P = { kraft: "#C9B48F", manila: "#EADFC3", page: "#F3EDE0", walnut: "#4A3626", brass: "#A8873F", red: "#A23A2A", green: "#3E5545", ink: "#2A2724", pencil: "#8B8680" };
const fx = geo.pts.felton, aq = geo.pts.aquarium;
const ROWS = "ABCDEFGH";
const tileRef = (id) => ROWS[TILES[id][1]] + (TILES[id][0] + 1);

export const css = `
.vC{background:linear-gradient(#ebe8e1,#e6e2d9)}
.vC .vname{font-family:"Libre Caslon Text",serif;font-weight:400}
.c-spread{width:1180px;height:843px;display:flex;filter:drop-shadow(0 10px 18px rgba(30,20,10,.28));margin:0 auto;font-family:"Libre Caslon Text",serif;color:${P.ink};font-variant-numeric:normal}
.c-page{position:relative;width:590px;height:843px;background-color:${P.page};background-image:${noise(0.9, 0.09, "0.3 0.25 0.15")};overflow:hidden}
.c-page.l{padding:44px 44px 40px 56px;background-image:${noise(0.9, 0.09, "0.3 0.25 0.15")},linear-gradient(90deg,transparent 90%,rgba(70,50,20,.13))}
.c-page.r{padding:44px 56px 40px 44px;background-image:${noise(0.9, 0.09, "0.3 0.25 0.15")},linear-gradient(90deg,rgba(70,50,20,.15),transparent 10%)}
.c-rh{display:flex;justify-content:space-between;font:600 9px/1 "Libre Franklin",sans-serif;letter-spacing:.2em;color:#5d574f;padding-bottom:6px;border-bottom:.5px solid #8d867a}
.c-plate{margin:26px 0 0;background:#efe7d4;padding:14px;box-shadow:inset 0 0 0 1px rgba(80,60,30,.25),inset 2px 2px 0 rgba(255,255,255,.6),inset -2px -2px 0 rgba(80,60,30,.12)}
.c-plate svg{display:block;width:100%;height:auto}
.c-pcap{font:italic 12.5px/1.4 "Libre Caslon Text",serif;margin:8px 2px 0}
.c-pcap b{font-style:normal;font-weight:400;font-variant:small-caps;letter-spacing:.05em}
.c-label{margin:22px 0 0;background:${P.manila};padding:12px 14px 10px;box-shadow:0 1px 3px rgba(0,0,0,.18),inset 0 0 0 1px ${P.ink},inset 0 0 0 3px ${P.manila},inset 0 0 0 3.6px ${P.ink};font:12px/1.5 "Courier Prime",monospace;transform:rotate(-.4deg)}
.c-label .hd{display:flex;justify-content:space-between;font:700 9px/1 "Libre Franklin",sans-serif;letter-spacing:.18em;border-bottom:.6px solid ${P.ink};padding-bottom:6px;margin-bottom:6px}
.c-label .hd span:last-child{font:13px "Courier Prime",monospace;letter-spacing:0;color:${P.red}}
.c-label dl{display:grid;grid-template-columns:72px 1fr;margin:0;gap:0 8px}
.c-label dt{font:600 8px/1.9 "Libre Franklin",sans-serif;letter-spacing:.14em;color:#5d574f}
.c-label dd{margin:0}
.c-title{font:400 44px/1 "Libre Caslon Text",serif;margin:30px 0 0}
.c-title2{font:italic 20px/1.2 "Libre Caslon Text",serif;margin:4px 0 0;color:#4f4a43}
.c-notes{font-size:16px;line-height:1.6;margin:18px 0 0;hyphens:auto}
.c-h{font:700 8.5px/1 "Libre Franklin",sans-serif;letter-spacing:.2em;color:#5d574f;margin:24px 0 6px;border-bottom:.5px solid #8d867a;padding-bottom:5px}
table.c-meas{width:100%;border-collapse:collapse;font:12px/1.3 "Libre Franklin",sans-serif;font-variant-numeric:tabular-nums}
table.c-meas td{padding:4px 0;border-bottom:.5px solid rgba(42,39,36,.15)}
table.c-meas td:last-child{text-align:right}
table.c-meas td.bar{width:120px;padding-left:12px}
.c-lot{margin-top:16px;background:${P.manila};padding:8px 12px;font:11px/1.5 "Courier Prime",monospace;box-shadow:0 1px 2px rgba(0,0,0,.15),inset 0 0 0 .7px ${P.ink};width:82%;transform:rotate(.5deg)}
.c-lot b{font-weight:400;color:${P.red}}
.c-pos{display:grid;grid-template-columns:150px 1fr;gap:14px;align-items:center;margin-top:6px;font:12px/1.45 "Libre Caslon Text",serif}
.c-fol{position:absolute;bottom:22px;font:600 8.5px "Libre Franklin",sans-serif;letter-spacing:.2em;color:#5d574f}
.c-page.l .c-fol{left:56px}.c-page.r .c-fol{right:56px}
.c-reg{position:absolute;inset:0;background:${P.page} ${noise(0.9, 0.09, "0.3 0.25 0.15")};padding:16px 18px;display:grid;grid-template-columns:1.25fr 1fr;gap:16px;color:${P.ink}}
.c-reg h5{font:700 8px/1 "Libre Franklin",sans-serif;letter-spacing:.2em;margin:0 0 6px;color:#5d574f;border-bottom:.5px solid #8d867a;padding-bottom:5px}
.c-reg table{width:100%;border-collapse:collapse;font:8px/1.2 "Courier Prime",monospace;white-space:nowrap}
.c-reg th{font:600 6.5px "Libre Franklin",sans-serif;letter-spacing:.12em;text-align:left;color:#5d574f;padding:2px 3px 3px 0}
.c-reg td{border-top:.5px solid rgba(42,39,36,.2);padding:3px 3px 3px 0;height:16px}
.c-reg td.a{color:${P.red}}
.c-card{position:relative;background:#fbf8f0;box-shadow:0 2px 4px rgba(0,0,0,.2);padding:8px 10px 18px;font:8px/12px "Courier Prime",monospace;background-image:linear-gradient(transparent 20px,${P.red} 20px 21px,transparent 21px),repeating-linear-gradient(transparent 0 11.5px,rgba(80,120,160,.22) 11.5px 12px);background-position:0 0,0 8px;margin-top:6px;white-space:nowrap}
.c-card:after{content:"";position:absolute;left:50%;bottom:6px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#d9cfb9;box-shadow:inset 1px 1px 2px rgba(0,0,0,.35)}
.c-card+.c-card{margin-top:10px;margin-left:12px;transform:rotate(1.5deg)}
`;

// One tray: [col,row] grid of wells. `filled` maps id → "real" | "hypo".
const tray = (x, y, cell, gap, filled = {}, opt = {}) => Object.entries(TILES).map(([id, [c, r]]) => {
  const tx = x + c * (cell + gap), ty = y + r * (cell + gap), f = filled[id];
  if (!f) return `<g><rect x="${tx}" y="${ty}" width="${cell}" height="${cell}" fill="#b39d74"/>
    <path d="M${tx} ${ty + cell}V${ty}H${tx + cell}" fill="none" stroke="#7d6a48" stroke-width="${cell / 30}"/>
    <path d="M${tx + cell} ${ty}V${ty + cell}H${tx}" fill="none" stroke="#dccaa2" stroke-width="${cell / 40}"/>
    ${opt.mini ? "" : `<svg x="${tx + cell * 0.18}" y="${ty + cell * 0.22}" width="${cell * 0.64}" height="${cell * 0.64}" viewBox="${stateBox(id)}"><use href="#st-${id}" fill="none" stroke="#8a764f" stroke-width=".6" opacity=".7"/></svg>
    <text x="${tx + cell * 0.08}" y="${ty + cell * 0.2}" font-family="Libre Franklin" font-weight="600" font-size="${cell * 0.13}" letter-spacing=".5" fill="#7d6a48">${id}</text>`}</g>`;
  if (f === "hypo") return `<rect x="${tx}" y="${ty}" width="${cell}" height="${cell}" fill="#9a958c"/>`;
  return `<g filter="${opt.mini ? "" : "url(#drop)"}"><rect x="${tx}" y="${ty}" width="${cell}" height="${cell}" fill="${P.manila}"/>
    ${opt.mini ? `<rect x="${tx}" y="${ty}" width="${cell}" height="${cell}" fill="${P.green}"/>` : `
    <rect x="${tx + cell * 0.05}" y="${ty + cell * 0.05}" width="${cell * 0.9}" height="${cell * 0.9}" fill="none" stroke="${P.green}" stroke-width="${cell / 60}"/>
    <svg x="${tx + cell * 0.2}" y="${ty + cell * 0.2}" width="${cell * 0.6}" height="${cell * 0.6}" viewBox="${stateBox(id)}"><use href="#st-${id}" fill="${P.green}"/><circle cx="${fx[0]}" cy="${fx[1]}" r="${S.CA.b[2] / 160}" fill="${P.red}"/><circle cx="${aq[0]}" cy="${aq[1]}" r="${S.CA.b[2] / 160}" fill="${P.red}"/></svg>
    <text x="${tx + cell * 0.1}" y="${ty + cell * 0.21}" font-family="Libre Caslon Text" font-size="${cell * 0.16}" fill="${P.ink}">${id}</text>
    <text x="${tx + cell * 0.9}" y="${ty + cell * 0.88}" text-anchor="end" font-family="Courier Prime" font-size="${cell * 0.1}" fill="${P.red}">2026.01</text>`}</g>`;
}).join("");

const panelTray = () => {
  const cell = 60, gap = 7, gw = 12 * cell + 11 * gap, gh = 8 * cell + 7 * gap, pad = 26, head = 54;
  const w = gw + 2 * pad, h = gh + pad + head, x0 = (1100 - w) / 2, y0 = (720 - h) / 2 + 4;
  return `<svg viewBox="0 0 1100 720" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="cWood" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#5a4130"/><stop offset=".5" stop-color="#3f2d20"/><stop offset="1" stop-color="#2c1f16"/></linearGradient>
  <pattern id="cGrain" width="300" height="8" patternUnits="userSpaceOnUse"><path d="M0 2C80 1 160 4 300 2M0 6C100 7 200 5 300 6" stroke="#2a1c12" stroke-width=".6" fill="none" opacity=".5"/></pattern>
  <linearGradient id="cGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#fff" stop-opacity=".05"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
  <rect width="1100" height="720" fill="url(#cWood)"/><rect width="1100" height="720" fill="url(#cGrain)"/>
  <rect x="${x0 - 14}" y="${y0 - 14}" width="${w + 28}" height="${h + 28}" fill="#2a1c12"/>
  <rect x="${x0 - 10}" y="${y0 - 10}" width="${w + 20}" height="${h + 20}" fill="#6a4c36"/>
  <rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${P.kraft}"/>
  <rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="url(#stipple)" opacity=".25"/>
  <path d="M${x0} ${y0 + h}V${y0}H${x0 + w}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="6"/>
  <g transform="translate(${x0 + w / 2 - 170} ${y0 + 12})"><rect width="340" height="30" rx="2" fill="url(#brass)"/><rect x="3" y="3" width="334" height="24" rx="1" fill="none" stroke="#6f5524" stroke-width=".6"/>
    <circle cx="10" cy="15" r="2.2" fill="#6f5524"/><circle cx="330" cy="15" r="2.2" fill="#6f5524"/>
    <text x="170" y="20" text-anchor="middle" font-family="Libre Franklin" font-weight="600" font-size="11" letter-spacing="3.5" fill="#3d2e12">UNITED STATES · WITH MARTY</text></g>
  ${tray(x0 + pad, y0 + head, cell, gap, { CA: "real" })}
  <rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="url(#cGlass)"/>
  </svg>`;
};

const panelTile = () => {
  const box = stateBox("CA").split(" ").map(Number);
  const k = S.CA.b[2] / 160;
  return `<svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice">
  <rect width="640" height="480" fill="${P.kraft}"/><rect width="640" height="480" fill="url(#stipple)" opacity=".3"/>
  <g transform="translate(36 42)" filter="url(#drop)">
    <rect width="396" height="396" fill="${P.manila}"/>
    <rect x="12" y="12" width="372" height="372" fill="none" stroke="${P.green}" stroke-width="1.4"/>
    <rect x="16" y="16" width="364" height="364" fill="none" stroke="${P.green}" stroke-width=".4"/>
    <text x="30" y="70" font-family="Libre Caslon Text" font-size="52" fill="${P.ink}">CA</text>
    <text x="122" y="50" font-family="Libre Caslon Text" font-style="italic" font-size="21" fill="${P.ink}">California</text>
    <text x="122" y="68" font-family="Libre Franklin" font-weight="600" font-size="8.5" letter-spacing="2" fill="#5d574f">FIPS 06 · TRAY ${tileRef("CA")} · 1 OF 51</text>
    <path d="M30 86h336" stroke="${P.ink}" stroke-width=".5"/>
    <svg x="22" y="96" width="190" height="260" viewBox="${box.join(" ")}">
      <use href="#st-CA" fill="${P.green}"/>
      <circle cx="${fx[0]}" cy="${fx[1]}" r="${k * 1.6}" fill="${P.red}" stroke="${P.manila}" stroke-width="${k * 0.5}"/>
      <circle cx="${aq[0]}" cy="${aq[1]}" r="${k * 1.6}" fill="${P.red}" stroke="${P.manila}" stroke-width="${k * 0.5}"/>
    </svg>
    <g font-family="Courier Prime" font-size="10" fill="${P.ink}">
      <path d="M74 214L132 200M75 228L132 234" stroke="${P.ink}" stroke-width=".5"/>
      <text x="134" y="203" fill="${P.red}">a</text><text x="134" y="238" fill="${P.red}">b</text>
    </g>
    <g transform="translate(222 100)">
      <text font-family="Libre Franklin" font-weight="700" font-size="7.5" letter-spacing="2" fill="#5d574f">ACCESSIONS</text>
      <g font-family="Courier Prime" font-size="10.5" fill="${P.ink}"><text y="20"><tspan fill="${P.red}">2026.01a</tspan> Felton</text><text y="36"><tspan fill="${P.red}">2026.01b</tspan> Monterey</text><text x="64" y="49">Bay Aq.</text>
      <path d="M0 62h144M0 78h144M0 94h144" stroke="${P.pencil}" stroke-width=".4" stroke-dasharray="1 2"/></g>
      <text y="124" font-family="Libre Franklin" font-weight="700" font-size="7.5" letter-spacing="2" fill="#5d574f">NIGHTS BY YEAR</text>
      <g font-family="Libre Franklin" font-size="8.5" fill="${P.ink}">
        <text y="142">2025</text><path d="M30 139h1" stroke="${P.ink}" stroke-width="5"/><text x="36" y="142" fill="#5d574f">0</text>
        <text y="158">2026</text><rect x="30" y="151" width="${11 * 7}" height="6" fill="${P.green}"/><text x="${34 + 77}" y="158">11</text></g>
      <text y="190" font-family="Libre Franklin" font-weight="700" font-size="7.5" letter-spacing="2" fill="#5d574f">FIRST COLLECTED</text>
      <text y="206" font-family="Courier Prime" font-size="10.5" fill="${P.ink}">15.XII.2026, aged 15 mo.</text>
    </g>
    <path d="M30 352h336" stroke="${P.ink}" stroke-width=".5"/>
    <text x="30" y="368" font-family="Libre Franklin" font-weight="600" font-size="7.5" letter-spacing="2" fill="#5d574f">MARTY TRAVEL COLLECTION</text>
    <text x="366" y="368" text-anchor="end" font-family="Courier Prime" font-size="9" fill="#5d574f">tile rev. 1 · 22.XII.2026</text>
  </g>
  <g transform="translate(462 210) rotate(4)">
    <rect x="3" y="5" width="150" height="150" fill="#000" opacity=".3" filter="url(#soft)"/>
    <rect width="150" height="150" fill="#b8a27a"/><rect width="150" height="150" fill="url(#stipple)" opacity=".4"/>
    <rect x="16" y="30" width="118" height="78" fill="#f6f1e4" stroke="${P.ink}" stroke-width=".5"/>
    <g font-family="Courier Prime" font-size="7.5" fill="${P.ink}"><text x="22" y="44">Tile CA  rev. 1</text><text x="22" y="56">printed XII.2026</text><text x="22" y="72">Reprinted when a</text><text x="22" y="82">new lot is added;</text><text x="22" y="92">old revisions kept</text><text x="22" y="102">in the drawer.</text></g>
    <circle cx="75" cy="128" r="8" fill="#555" stroke="#333" stroke-width=".6"/><text x="75" y="146" text-anchor="middle" font-family="Libre Franklin" font-size="6" fill="#3d2e12">magnet</text>
  </g>
  <text x="462" y="190" font-family="Libre Franklin" font-weight="600" font-size="8" letter-spacing="2" fill="#4e4032">BACK</text>
  </svg>`;
};

const register = () => `<div class="c-reg">
  <div><h5>ACCESSION REGISTER</h5><table>
    <tr><th>ACC.</th><th>LOCALITY</th><th>ST.</th><th>COLLECTED</th><th>N.</th><th>TILE</th></tr>
    <tr><td class="a">2026.01a</td><td>Felton</td><td>CA</td><td>15–26.XII.26</td><td>11</td><td>${tileRef("CA")}</td></tr>
    <tr><td class="a">2026.01b</td><td>Monterey Bay Aq.</td><td>CA</td><td>XII.26</td><td>–</td><td>${tileRef("CA")}</td></tr>
    ${"<tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>".repeat(11)}
  </table></div>
  <div><h5>CARD CATALOGUE</h5>
    <div class="c-card">CALIF., Santa Cruz Co.<br><b style="font-weight:700">FELTON</b> <span style="color:${P.red}">2026.01a</span><br>Stay with family,<br>15–26.XII.2026<br>see also: 2026.01b<br>Tile ${tileRef("CA")} · Pl. 1</div>
    <div class="c-card">CALIF., Monterey Co.<br><b style="font-weight:700">MONTEREY BAY AQ.</b><br><span style="color:${P.red}">2026.01b</span> excursion<br>Tile ${tileRef("CA")} · Pl. 1</div>
  </div>
</div>`;

const HYPO = [
  { label: "December 2026", note: "actual · 1 of 51", f: { CA: "real" } },
  { label: "2028", note: "hypothetical · 6", f: { CA: "real", OR: "hypo", NV: "hypo", AZ: "hypo", NY: "hypo", MA: "hypo" } },
  { label: "2031", note: "hypothetical · 14", f: { CA: "real", OR: "hypo", NV: "hypo", AZ: "hypo", NY: "hypo", MA: "hypo", WA: "hypo", UT: "hypo", CO: "hypo", IL: "hypo", HI: "hypo", TX: "hypo", FL: "hypo", NM: "hypo" } },
  { label: "2036", note: "hypothetical · 27", f: Object.fromEntries(["CA", "OR", "NV", "AZ", "NY", "MA", "WA", "UT", "CO", "IL", "HI", "TX", "FL", "NM", "ID", "MT", "WY", "PA", "NJ", "CT", "RI", "VT", "ME", "GA", "NC", "VA", "DC"].map((k) => [k, k === "CA" ? "real" : "hypo"])) },
];
const panelGrowth = () => `<svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice">
  <rect width="640" height="480" fill="${P.page}"/>
  <text x="320" y="40" text-anchor="middle" font-family="Libre Franklin" font-weight="700" font-size="10" letter-spacing="3.5" fill="#5d574f">THE TRAY OVER TIME · SAME SCALE</text>
  ${HYPO.map((h, i) => {
    const x = 64 + (i % 2) * 290, y = 62 + Math.floor(i / 2) * 184, cell = 16, gap = 3;
    return `<g>${tray(x, y, cell, gap, h.f, { mini: true })}
    <text x="${x}" y="${y + 8 * 19 + 14}" font-family="Libre Caslon Text" font-size="12" fill="${P.ink}">${h.label}</text>
    <text x="${x + 12 * 19 - 3}" y="${y + 8 * 19 + 14}" text-anchor="end" font-family="Libre Franklin" font-size="9" letter-spacing=".5" fill="${i ? "#7d776d" : P.green}">${h.note}</text></g>`;
  }).join("")}
  <text x="320" y="462" text-anchor="middle" font-family="Libre Caslon Text" font-style="italic" font-size="11.5" fill="#5d574f">Green: visited. Grey: a made-up future, to show how the tray fills. Empty wells stay kraft.</text>
</svg>`;

const plate = () => {
  const b = geo.bay.pts, pxPerMi = Math.hypot(b.aquarium[0] - b.felton[0], b.aquarium[1] - b.felton[1]) / T.mi;
  return `<svg viewBox="30 58 250 200">
  <rect x="30" y="58" width="250" height="200" fill="#e6e2d2"/>
  <use href="#bay-grat" fill="none" stroke="#9aa6a0" stroke-width=".35"/>
  <use href="#bay-land" fill="#efe7d4"/>
  <use href="#bay-sc" fill="${P.green}" opacity=".13"/>
  <use href="#bay-lines" fill="none" stroke="${P.ink}" stroke-width=".35" stroke-dasharray="2 1.5" opacity=".6"/>
  <use href="#bay-land" fill="none" stroke="${P.ink}" stroke-width=".7"/>
  <g font-family="Libre Franklin">
    ${[["felton", "a"], ["aquarium", "b"]].map(([k, l]) => `<circle cx="${b[k][0]}" cy="${b[k][1]}" r="5.2" fill="${P.manila}" stroke="${P.red}" stroke-width=".8"/><text x="${b[k][0]}" y="${b[k][1] + 2.4}" text-anchor="middle" font-family="Courier Prime" font-size="7" fill="${P.red}">${l}</text>`).join("")}
    <text x="${b.felton[0] + 8}" y="${b.felton[1] + 2.5}" font-family="Libre Caslon Text" font-style="italic" font-size="8" fill="${P.ink}">Felton</text>
    <text x="${b.aquarium[0] - 11}" y="${b.aquarium[1] + 2.5}" text-anchor="end" font-family="Libre Caslon Text" font-style="italic" font-size="8" fill="${P.ink}">Monterey Bay Aquarium</text>
    <circle cx="${b.santacruz[0]}" cy="${b.santacruz[1]}" r="1.2" fill="${P.ink}"/><text x="${b.santacruz[0] + 3}" y="${b.santacruz[1] - 3}" font-size="5.5" fill="#4f4a43">Santa Cruz</text>
    <circle cx="${b.watsonville[0]}" cy="${b.watsonville[1]}" r="1.2" fill="${P.ink}"/><text x="${b.watsonville[0] + 4}" y="${b.watsonville[1] + 2}" font-size="5.5" fill="#4f4a43">Watsonville</text>
    <text x="96" y="186" font-size="6" font-weight="600" letter-spacing="2.2" fill="#6d7d78">MONTEREY BAY</text>
    <text x="40" y="120" font-size="5.5" font-weight="600" letter-spacing="2" fill="#6d7d78">PACIFIC OCEAN</text>
    <text x="196" y="88" font-size="5" font-weight="600" letter-spacing="1.5" fill="#6b655b">SANTA CRUZ CO.</text>
    <text x="224" y="214" font-size="5" font-weight="600" letter-spacing="1.5" fill="#6b655b">MONTEREY CO.</text>
  </g>
  <g transform="translate(40 246)" font-family="Libre Franklin" font-size="5" fill="${P.ink}"><path d="M0 0h${(pxPerMi * 10).toFixed(1)}" stroke="${P.ink}" stroke-width=".8"/><path d="M0 -2v2M${(pxPerMi * 5).toFixed(1)} -1.5v1.5M${(pxPerMi * 10).toFixed(1)} -2v2" stroke="${P.ink}" stroke-width=".5"/><text x="${(pxPerMi * 10 + 3).toFixed(1)}" y="2">10 mi</text></g>
  <g transform="translate(266 76)" font-family="Libre Franklin" font-size="6" fill="${P.ink}"><path d="M0 10V-6M-3 -2L0 -7L3 -2" stroke="${P.ink}" stroke-width=".6" fill="none"/><text y="20" text-anchor="middle">N</text></g>
  </svg>`;
};

const posGrid = () => `<svg viewBox="0 0 150 100" width="150" height="100">${Object.entries(TILES).map(([id, [c, r]]) => `<rect x="${c * 12.4}" y="${r * 12.4}" width="11" height="11" fill="${id === "CA" ? P.green : "none"}" stroke="${id === "CA" ? P.green : "#a59c8c"}" stroke-width=".6"/>`).join("")}</svg>`;

export const spread = () => `<div class="c-spread">
  <div class="c-page l">
    <div class="c-rh"><span>MARTY TRAVEL COLLECTION</span><span>PLATE 1</span></div>
    <div class="c-plate">${plate()}</div>
    <div class="c-pcap"><b>Plate 1.</b> Felton (a) and the Monterey Bay Aquarium (b); Santa Cruz and Monterey counties, California. Lot a, the stay, is shaded.</div>
    <div class="c-label">
      <div class="hd"><span>MARTY TRAVEL COLLECTION</span><span>No. 2026.01</span></div>
      <dl>
        <dt>LOCALITY</dt><dd>Felton, Santa Cruz Co., California. San Lorenzo Valley, Santa Cruz Mts.</dd>
        <dt>LAT · LONG</dt><dd>${T.felton.lat} ${T.felton.lon} · elev. 87 m</dd>
        <dt>COLLECTED</dt><dd>15–26.XII.2026 (12 days, 11 nights)</dd>
        <dt>PARTY</dt><dd>Marty (15 mo.), parents, family ${PH}</dd>
        <dt>HABITAT</dt><dd>Redwood forest; stayed with family</dd>
        <dt>TRANSIT</dt><dd>${PH} from receipts</dd>
        <dt>VOUCHERS</dt><dd>S-001.1 ${PH} · S-001.2 ${PH}</dd>
      </dl>
    </div>
    <div class="c-fol">PL. 1</div>
  </div>
  <div class="c-page r">
    <div class="c-rh"><span>NO. 2026.01</span><span>FELTON, CALIFORNIA</span></div>
    <h4 class="c-title">Felton</h4>
    <div class="c-title2">Santa Cruz County, California</div>
    <p class="c-notes">Twelve days with family in the Santa Cruz Mountains, under the redwoods of the San Lorenzo Valley, through Christmas. One day down the coast to the Monterey Bay Aquarium.</p>
    <div class="c-h">MEASUREMENTS</div>
    <table class="c-meas">
      <tr><td>Duration</td><td class="bar"><svg width="110" height="6"><rect width="${11 * 6}" height="6" fill="${P.green}"/></svg></td><td>11 nights</td></tr>
      <tr><td>Marty’s age</td><td class="bar"></td><td>15 months</td></tr>
      <tr><td>Elevation at Felton</td><td class="bar"></td><td>87 m</td></tr>
      <tr><td>Felton to aquarium, straight line</td><td class="bar"></td><td>${T.dist} ${T.dir}</td></tr>
      <tr><td>Lots in this accession</td><td class="bar"></td><td>2 (a, b)</td></tr>
      <tr><td>New states</td><td class="bar"></td><td>1 · California</td></tr>
    </table>
    <div class="c-lot">Lot <b>2026.01b</b> · ${T.aq.name}, ${T.aq.addr}, Monterey Co. · ${T.aq.lat} ${T.aq.lon} · excursion, date ${PH}</div>
    <div class="c-h">IN THE TRAY</div>
    <div class="c-pos">${posGrid()}<div>Tile <b style="font-weight:400;color:${P.red}">CA</b>, row ${tileRef("CA")[0]}, well ${tileRef("CA").slice(1)}. The tile lists both lots and plots them as red dots.</div></div>
    <div class="c-fol">NO. 2026.01 · TILE ${tileRef("CA")}</div>
  </div>
</div>`;

export const html = () => `<section class="var vC" id="cabinet"><div class="wrap">
  <div class="vhead"><div class="vnum">III</div><h2 class="vname">The Specimen Cabinet</h2>
  <p class="thesis">Every state is an equal-sized specimen tile in a collector’s tray, and every trip is an accessioned specimen with a typed label: geography traded for comparability.</p></div>
  <h3>STORYBOARD</h3>
  <div class="board">
    <figure class="panel wide"><div class="stage">${panelTray()}</div><figcaption><b>1 · The tray on the wall.</b> A glazed walnut shadow box holding a 12 × 8 tile grid, one equal well per state plus DC. Empty wells show a pencil-grey outline and postal code; a visited state gets a printed tile with its outline, red dots for each place, and its accession numbers.</figcaption></figure>
    <figure class="panel"><div class="stage">${panelTile()}</div><figcaption><b>2 · A state tile.</b> 3 in. square, magnet-backed. Every tile uses the same layout, so the tray reads as small multiples: outline with pins, accession list, nights per year, first visit. A tile is reprinted when a new lot is added; old revisions go in the drawer.</figcaption></figure>
    <figure class="panel"><div class="stage" style="background:#4a3626"><div class="thumb" style="transform:scale(.3)">${spread()}</div></div><figcaption><b>3 · The journal plate.</b> The left page is a mounted plate with the specimen label typed beneath it. The right page carries the field notes, a measurements table, the second lot’s label and the tile’s place in the tray.</figcaption></figure>
    <figure class="panel"><div class="stage">${register()}</div><figcaption><b>4 · Register and catalogue.</b> The accession register lists every lot in order; the card catalogue files places A–Z with <i>see also</i> links. Both print from the same Notion export.</figcaption></figure>
    <figure class="panel"><div class="stage">${panelGrowth()}</div><figcaption><b>5 · How it fills.</b> Because every well is the same size, the tray stays legible from one state to fifty, and a photo each December makes a small-multiple record of the collection growing.</figcaption></figure>
  </div>
  <h3>JOURNAL PLATE · 7 × 10 IN. PAGES, SHOWN NEAR ACTUAL SIZE</h3>
  <div class="spread-scroll">${spread()}</div>
  <p class="spread-cap">Printed on a smooth cotton stock (e.g. Mohawk Superfine or Crane Lettra) and kept in a cloth clamshell or post binder; the specimen labels could be printed separately on manila card and tipped in.</p>
  <h3>SPECIFICATIONS</h3>
  <div class="specs">
    <div><h4>Palette</h4>
      ${[["Kraft board", P.kraft, "tray bed, empty wells"], ["Manila label", P.manila, "tiles, labels"], ["Cotton page", P.page, "journal"], ["Cabinet walnut", P.walnut, "case"], ["Brass", P.brass, "label plate"], ["Label red", P.red, "accession numbers, pins"], ["Bottle green", P.green, "visited states, data"], ["Typewriter ink", P.ink, "text"], ["Pencil", P.pencil, "empty outlines"]].map(([n, h, r]) => `<div class="sw"><i style="background:${h}"></i><span>${n} <span style="color:#8a8275;font-size:13.5px">· ${r}</span></span><code>${h}</code></div>`).join("")}
    </div>
    <div><h4>Type</h4>
      <div class="tf"><span class="spec" style="font-family:'Libre Caslon Text'">Felton, <i>California</i></span><small><b>Libre Caslon Text</b>: Pablo Impallari’s Caslon, the face of colonial American printing. Titles and field notes.</small></div>
      <div class="tf"><span class="spec" style="font-family:'Courier Prime';font-size:21px">No. 2026.01a</span><small><b>Courier Prime</b>: Alan Dague-Greene’s refined Courier. Typed labels and accession numbers.</small></div>
      <div class="tf"><span class="spec" style="font-family:'Libre Franklin';font-weight:600;font-size:15px;letter-spacing:.2em">MEASUREMENTS</span><small><b>Libre Franklin</b>: revival of Morris Fuller Benton’s Franklin Gothic (1902). Data labels and tabular figures.</small></div>
    </div>
    <div><h4>Cross-reference</h4>
      <table class="x"><tr><th>Key</th><th>Form</th><th>Where it appears</th></tr>
        <tr><td>Accession</td><td><code>2026.01</code></td><td>Year and sequence, one per trip. Label, journal header, tile, register.</td></tr>
        <tr><td>Lot</td><td><code>2026.01a</code></td><td>One per pinned place. Dot on the tile, letter on the plate, catalogue card.</td></tr>
        <tr><td>Tray well</td><td><code>CA</code> · <code>${tileRef("CA")}</code></td><td>Rows A–H, wells 1–12. Journal footer, register, tile back.</td></tr>
        <tr><td>Plate</td><td><code>Pl. 1</code></td><td>The spread’s number, cited on catalogue cards.</td></tr>
      </table>
      <p class="xnote">Strength: the cheapest and most forgiving to make (identical square tiles, no tiny states), and the most Tufte-like. Cost: no true geography on the wall, so places are only located on each tile and in the journal plates.</p>
    </div>
  </div>
</div></section>`;
