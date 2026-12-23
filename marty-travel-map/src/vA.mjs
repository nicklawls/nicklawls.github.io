// Variation I · The Survey Office
import { geo, S, T, PH, stateMini, tack, noise } from "./lib.mjs";

const P = { paper: "#EFE7D4", ink: "#2B2A26", blue: "#2F4858", sepia: "#8A6F4E", blank: "#E4DAC2", brass: "#A88A4A", red: "#9B2B22" };
const fx = geo.pts.felton, aq = geo.pts.aquarium;

export const css = `
.vA{background:linear-gradient(#efece4,#ebe7dd)}
.vA .vname{font-family:"IM Fell English SC",serif;font-weight:400;letter-spacing:.04em}
.a-spread{width:1180px;height:843px;display:flex;filter:drop-shadow(0 10px 18px rgba(40,30,15,.25));margin:0 auto;font-family:"ET Book",serif;color:${P.ink}}
.a-page{position:relative;width:590px;height:843px;background:${P.paper} ${noise(0.8, 0.13, "0.35 0.27 0.15")};overflow:hidden}
.a-page.l{padding:50px 46px 46px 58px;background-image:${noise(0.8, 0.13, "0.35 0.27 0.15")},linear-gradient(90deg,rgba(0,0,0,0) 88%,rgba(90,60,20,.16))}
.a-page.r{padding:50px 58px 46px 46px;background-image:${noise(0.8, 0.13, "0.35 0.27 0.15")},linear-gradient(90deg,rgba(90,60,20,.18),rgba(0,0,0,0) 12%)}
.a-rh{font:10.5px/1 "IM Fell English SC",serif;letter-spacing:.18em;display:flex;justify-content:space-between;border-bottom:.5px solid ${P.ink};padding-bottom:5px;color:#4b463d}
.a-no{font:15px/1 "IM Fell English SC",serif;letter-spacing:.12em;color:${P.red};margin:26px 0 2px}
.a-title{font:italic 40px/1 "ET Book",serif;margin:0;letter-spacing:-.005em}
.a-sub{font-size:13.5px;color:#5b554b;margin:6px 0 12px}
.a-loc{display:block;width:478px;height:300px;margin:0 0 10px}
.a-tbl{border-collapse:collapse;width:100%;font:12.5px/1.32 "ET Book Lining",serif}
.a-tbl th{font:10px/1.3 "IM Fell English SC",serif;letter-spacing:.12em;text-align:left;font-weight:400;color:#5b554b;padding:3px 10px 3px 0;vertical-align:top;white-space:nowrap;width:86px}
.a-tbl td{padding:3px 0;border-top:.5px solid rgba(43,42,38,.22)}
.a-tbl tr:first-child td{border-top:0}
.a-days{margin-top:12px}
.a-days .lab{font:10px/1 "IM Fell English SC",serif;letter-spacing:.12em;color:#5b554b;margin-bottom:4px;display:flex;justify-content:space-between}
.a-folio{position:absolute;bottom:22px;font:11px "ET Book",serif;letter-spacing:.1em;color:#5b554b}
.a-page.l .a-folio{left:58px}.a-page.r .a-folio{right:58px}
.a-body{display:grid;grid-template-columns:1fr 140px;gap:0 22px;margin-top:30px}
.a-lab{font:10.5px/1 "IM Fell English SC",serif;letter-spacing:.16em;color:#5b554b;margin:0 0 8px}
.a-notes{font-size:19.5px;line-height:1.48;margin:0;hyphens:auto}
.a-notes .sc{font-variant:small-caps;letter-spacing:.06em}
.a-notes sup,.a-side sup{font-size:.62em;color:${P.red};line-height:0}
.a-side{font-size:11.5px;line-height:1.38;color:#4b463d}
.a-side p{margin:0 0 10px}
.a-lines{margin:26px 0 0;height:150px;background:repeating-linear-gradient(transparent 0 24px,rgba(47,72,88,.32) 24px 24.6px)}
.a-xref{margin-top:24px;font:12.5px/1.45 "ET Book Lining",serif;border-top:.5px solid ${P.ink};padding-top:8px;display:grid;grid-template-columns:96px 1fr;gap:2px 10px}
.a-xref dt{font:10px/1.6 "IM Fell English SC",serif;letter-spacing:.12em;color:#5b554b}
.a-xref dd{margin:0}
.a-xref b{font-weight:400;color:${P.red}}
.a-rec{margin-top:18px;font:italic 12px/1.4 "ET Book",serif;color:#5b554b}
.a-gaz{position:absolute;inset:0;background:${P.paper} ${noise(0.8, 0.12, "0.35 0.27 0.15")};padding:18px 22px;display:grid;grid-template-columns:1.05fr 1fr;gap:14px 18px;color:${P.ink};grid-template-rows:1fr auto}
.a-gaz h5{font:10px/1 "IM Fell English SC",serif;letter-spacing:.16em;font-weight:400;margin:0 0 6px;border-bottom:.5px solid ${P.ink};padding-bottom:4px}
.a-gaz table{width:100%;border-collapse:collapse;font:10.5px/1.25 "ET Book Lining",serif}
.a-gaz td{padding:2.5px 4px 2.5px 0;border-bottom:.5px solid rgba(43,42,38,.18)}
.a-gaz td.n{color:${P.red}}
.a-gaz tr.e td{height:17px}
.a-sm{display:grid;grid-template-columns:repeat(9,1fr);gap:3px 4px}
.a-sm div{text-align:center;font:6.5px/1 "ET Book Lining",serif;color:#7a7266;letter-spacing:.04em}
.a-sm svg{display:block;width:100%;height:20px}
.a-tot{grid-column:1/-1;font:italic 11px "ET Book",serif;color:#5b554b;border-top:.5px solid ${P.ink};padding-top:5px;align-self:end}
`;

// Engraved coastline "waterlines": alternating ink and paper strokes under the land.
const waterlines = (href, color, paper, widths) =>
  widths.map((w, i) => `<use href="${href}" fill="none" stroke="${i % 2 ? paper : color}" stroke-width="${w}" stroke-linejoin="round" opacity="${i % 2 ? 1 : 0.55}"/>`).join("");

// The national map in survey style, drawn in 975×610 map units.
const usMap = ({ pins = true, labels = true } = {}) => `
  <clipPath id="aClipUS"><rect width="975" height="610"/></clipPath>
  <g clip-path="url(#aClipUS)">
  <rect width="975" height="610" fill="${P.paper}"/>
  <use href="#us-grat" fill="none" stroke="${P.blue}" stroke-width=".35" opacity=".45"/>
  ${waterlines("#us-outer", P.blue, P.paper, [15, 13, 10, 8, 5.5, 3.8, 2])}
  <use href="#us-all" fill="${P.blank}" stroke="none"/>
  <use href="#us-all" fill="url(#stipple)" opacity=".5"/>
  <use href="#us-inner" fill="none" stroke="${P.ink}" stroke-width=".45" stroke-dasharray="2 1.4" opacity=".75"/>
  <use href="#us-outer" fill="none" stroke="${P.ink}" stroke-width=".9"/>
  </g>
  <g filter="url(#drop)"><use href="#st-CA" fill="${P.paper}" stroke="${P.ink}" stroke-width="1.1"/></g>
  <use href="#st-CA" fill="url(#hatchA)" opacity=".8"/>
  ${labels ? `<text x="72" y="236" font-family="IM Fell English SC" font-size="11" letter-spacing="3" fill="${P.ink}" transform="rotate(54 72 236)">CALIFORNIA</text>` : ""}
  ${pins ? `
  <path d="M${fx[0]} ${fx[1]}L14 318M${aq[0]} ${aq[1]}L14 340" stroke="${P.ink}" stroke-width=".5" fill="none"/>
  <text x="4" y="316" font-family="ET Book Lining" font-size="8.5" fill="${P.red}">001a</text>
  <text x="4" y="349" font-family="ET Book Lining" font-size="8.5" fill="${P.red}">001b</text>
  ${tack(fx[0], fx[1], 2.6)}${tack(aq[0], aq[1], 2.6)}` : ""}
`;

const grid = (w, h, m) => {
  const cols = "ABCDEFGHIJKLMNOP".split(""), cw = w / 16, rh = h / 10;
  return `<g font-family="IM Fell English SC" font-size="9" fill="${P.ink}" text-anchor="middle">
    <rect x="${-m}" y="${-m}" width="${w + 2 * m}" height="${h + 2 * m}" fill="none" stroke="${P.ink}" stroke-width="1.6"/>
    <rect x="-3" y="-3" width="${w + 6}" height="${h + 6}" fill="none" stroke="${P.ink}" stroke-width=".5"/>
    ${cols.map((c, i) => `<text x="${(i + 0.5) * cw}" y="${-m / 2 + 3}">${c}</text><text x="${(i + 0.5) * cw}" y="${h + m / 2 + 3}">${c}</text>${i ? `<path d="M${i * cw} ${-m}v${m - 3}M${i * cw} ${h + 3}v${m - 3}" stroke="${P.ink}" stroke-width=".5"/>` : ""}`).join("")}
    ${Array.from({ length: 10 }, (_, i) => `<text x="${-m / 2}" y="${(i + 0.5) * rh + 3}">${i + 1}</text><text x="${w + m / 2}" y="${(i + 0.5) * rh + 3}">${i + 1}</text>${i ? `<path d="M${-m} ${i * rh}h${m - 3}M${w + 3} ${i * rh}h${m - 3}" stroke="${P.ink}" stroke-width=".5"/>` : ""}`).join("")}
  </g>`;
};

const panelWall = () => {
  const s = 0.76, mw = 975 * s, mh = 610 * s, m = 16, mat = 26, fr = 14, band = 34;
  const fw = mw + 2 * (m + mat + fr), fh = mh + 2 * (m + mat + fr) + band, fx0 = (1100 - fw) / 2, fy0 = (720 - fh) / 2 - 6;
  const ix = fx0 + fr + mat + m, iy = fy0 + fr + mat + m;
  return `<svg viewBox="0 0 1100 720" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="aWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8479"/><stop offset="1" stop-color="#5f665c"/></linearGradient>
  <radialGradient id="aLamp" cx=".5" cy="-.1" r=".9"><stop offset="0" stop-color="#fff6dc" stop-opacity=".35"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient></defs>
  <rect width="1100" height="720" fill="url(#aWall)"/><rect width="1100" height="720" fill="url(#aLamp)"/>
  <rect x="${fx0 + 6}" y="${fy0 + 12}" width="${fw}" height="${fh}" fill="#000" opacity=".35" filter="url(#soft)"/>
  <rect x="${fx0}" y="${fy0}" width="${fw}" height="${fh}" fill="#1d1b18"/>
  <rect x="${fx0 + fr - 2}" y="${fy0 + fr - 2}" width="${fw - 2 * fr + 4}" height="${fh - 2 * fr + 4}" fill="url(#brass)"/>
  <rect x="${fx0 + fr}" y="${fy0 + fr}" width="${fw - 2 * fr}" height="${fh - 2 * fr}" fill="#efe9da"/>
  <g transform="translate(${ix} ${iy})">
    <rect x="${-m}" y="${-m}" width="${mw + 2 * m}" height="${mh + 2 * m + band - 6}" fill="${P.paper}"/>
    <g transform="scale(${s})">${usMap()}</g>
    ${grid(mw, mh, m)}
    <text x="0" y="${mh + m + 22}" font-family="IM Fell English SC" font-size="13" letter-spacing="3.5" fill="${P.ink}">THE MARTY SURVEY</text>
    <text x="${mw}" y="${mh + m + 22}" text-anchor="end" font-family="ET Book" font-style="italic" font-size="11" fill="#4b463d">Places visited with Marty · Albers equal-area · 1 of 51 states surveyed · revised 22 December 2026</text>
  </g>
  </svg>`;
};

const panelPiece = () => {
  const ca = geo.ca.pts;
  return `<svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice">
  <rect width="640" height="480" fill="#d9cfb9"/><rect width="640" height="480" fill="url(#stipple)" opacity=".25"/>
  <g transform="translate(18 56) scale(.95)">
    <use href="#ca-out" transform="translate(4 7)" fill="#000" opacity=".35" filter="url(#soft)"/>
    <use href="#ca-out" transform="translate(1.6 3)" fill="#9a7a4f"/>
    <use href="#ca-out" fill="${P.paper}"/>
    <g clip-path="url(#clip-ca)">
      <use href="#ca-grat" fill="none" stroke="${P.blue}" stroke-width=".4" opacity=".5"/>
      <use href="#ca-out" fill="none" stroke="${P.sepia}" stroke-width="16" opacity=".22"/>
      <use href="#ca-out" fill="none" stroke="url(#hatchA)" stroke-width="10"/>
      <use href="#ca-cty" fill="none" stroke="${P.ink}" stroke-width=".35" stroke-dasharray="1.5 1.2" opacity=".55"/>
    </g>
    <use href="#ca-out" fill="none" stroke="${P.ink}" stroke-width="1"/>
    ${geo.ca.latlabels.map((l) => `<text x="${l.p[0] + 3}" y="${l.p[1] - 2}" font-family="ET Book Lining" font-size="6.5" fill="${P.blue}">${l.lat}°</text>`).join("")}
    <text x="122" y="128" font-family="IM Fell English SC" font-size="14" letter-spacing="4" fill="${P.ink}" transform="rotate(58 122 128)">CALIFORNIA</text>
    ${tack(ca.felton[0], ca.felton[1], 3.3)}${tack(ca.aquarium[0], ca.aquarium[1], 3.3)}
    <path d="M${ca.felton[0] + 4} ${ca.felton[1] - 2}L104 176M${ca.aquarium[0] + 4} ${ca.aquarium[1] + 1}L108 214" stroke="${P.ink}" stroke-width=".5"/>
    <text x="106" y="178" font-family="ET Book Lining" font-size="8.5" fill="${P.red}">001a <tspan fill="${P.ink}" font-family="ET Book" font-style="italic">Felton</tspan></text>
    <text x="110" y="217" font-family="ET Book Lining" font-size="8.5" fill="${P.red}">001b <tspan fill="${P.ink}" font-family="ET Book" font-style="italic">Monterey Bay Aq.</tspan></text>
  </g>
  <g transform="translate(622 56) scale(-.95 .95)">
    <use href="#ca-out" transform="translate(-4 7)" fill="#000" opacity=".3" filter="url(#soft)"/>
    <use href="#ca-out" fill="#c8b48e"/>
    <use href="#ca-out" fill="url(#stipple)" opacity=".35"/>
    <use href="#ca-out" fill="none" stroke="#7d6440" stroke-width=".8"/>
  </g>
  <g font-family="ET Book" fill="${P.ink}" transform="translate(470 238) rotate(-56) translate(-84 -44)">
    <rect x="-12" y="-16" width="192" height="106" fill="${P.paper}" stroke="${P.ink}" stroke-width=".6"/>
    <rect x="-9" y="-13" width="186" height="100" fill="none" stroke="${P.ink}" stroke-width=".3"/>
    <text x="72" y="2" text-anchor="middle" font-family="IM Fell English SC" font-size="11" letter-spacing="2.5">CALIFORNIA</text>
    <text x="72" y="16" text-anchor="middle" font-size="8.5" font-style="italic">Piece 1 of 51 · FIPS 06</text>
    <g font-family="ET Book Lining" font-size="8.5"><text x="0" y="34">Surveyed</text><text x="78" y="34" text-anchor="end">15 Dec 2026</text>
    <text x="0" y="50">Map grid</text><text x="78" y="50" text-anchor="end">${T.grid}</text>
    <text x="92" y="34">Entries</text><text x="168" y="34" text-anchor="end" fill="${P.red}">001</text>
    <text x="92" y="50">Places</text><text x="168" y="50" text-anchor="end" fill="${P.red}">001a · 001b</text></g>
    <path d="M0 74h168M0 86h168" stroke="${P.ink}" stroke-width=".3" stroke-dasharray="1 2"/>
    <text x="0" y="66" font-size="6.5" font-style="italic" fill="#5b554b">later entries, by hand:</text>
  </g>
  <text x="34" y="34" font-family="IM Fell English SC" font-size="11" letter-spacing="2" fill="#5b554b">FACE</text>
  <text x="606" y="34" text-anchor="end" font-family="IM Fell English SC" font-size="11" letter-spacing="2" fill="#5b554b">VERSO</text>
  </svg>`;
};

const gazetteer = () => {
  const ids = Object.keys(S).sort();
  return `<div class="a-gaz">
  <div><h5>GAZETTEER OF PLACES</h5><table>
    <tr><td><i>Felton</i></td><td class="n">001a</td><td>CA</td><td>${T.grid}</td><td>2026</td></tr>
    <tr><td><i>Monterey Bay Aquarium</i></td><td class="n">001b</td><td>CA</td><td>${T.grid}</td><td>2026</td></tr>
    ${'<tr class="e"><td></td><td></td><td></td><td></td><td></td></tr>'.repeat(6)}
  </table></div>
  <div><h5>STATES · 1 OF 51</h5><div class="a-sm">${ids.map((id) => `<div>${stateMini(id, id === "CA" ? `fill="url(#hatchA)" stroke="${P.ink}" stroke-width=".9"` : `fill="${P.blank}" stroke="#8d8270" stroke-width=".4"`)}${id}</div>`).join("")}</div></div>
  <div class="a-tot">1 state · 1 entry · 2 places · ${T.nights} nights · revised 22 December 2026</div>
  </div>`;
};

const panelChain = () => `<svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice">
  <rect width="640" height="480" fill="${P.paper}"/><rect width="640" height="480" fill="url(#stipple)" opacity=".2"/>
  <text x="320" y="40" text-anchor="middle" font-family="IM Fell English SC" font-size="15" letter-spacing="4" fill="${P.ink}">ONE NUMBER, FOUR PLACES</text>
  <g font-family="ET Book" fill="${P.ink}">
    <g transform="translate(60 90)">${tack(30, 40, 9)}<path d="M30 40V12" stroke="#555" stroke-width="1.2"/><path d="M30 12h52v20H30z" fill="#f7f1e2" stroke="${P.ink}" stroke-width=".7"/>
      <text x="56" y="26.5" text-anchor="middle" font-family="ET Book Lining" font-size="13" fill="${P.red}">001a</text>
      <text x="0" y="86" font-family="IM Fell English SC" font-size="10.5" letter-spacing="1.5">PIN FLAG</text><text x="0" y="102" font-size="11" font-style="italic">on the wall map</text></g>
    <g transform="translate(250 82)"><use href="#ca-out" transform="scale(.22) translate(20 0)" fill="#c8b48e" stroke="#7d6440" stroke-width=".6"/>
      <rect x="18" y="20" width="44" height="22" fill="${P.paper}" stroke="${P.ink}" stroke-width=".5"/><text x="40" y="35" text-anchor="middle" font-family="ET Book Lining" font-size="11" fill="${P.red}">001</text>
      <text x="0" y="94" font-family="IM Fell English SC" font-size="10.5" letter-spacing="1.5">PIECE VERSO</text><text x="0" y="110" font-size="11" font-style="italic">lists every entry in the state</text></g>
    <g transform="translate(450 90)"><rect x="0" y="0" width="120" height="58" fill="#f7f1e2" stroke="${P.ink}" stroke-width=".5"/>
      <text x="10" y="18" font-family="IM Fell English SC" font-size="9" letter-spacing="1.5" fill="${P.red}">NO. 001</text><text x="10" y="36" font-size="15" font-style="italic">Felton, California</text><text x="10" y="50" font-family="ET Book Lining" font-size="8.5">Grid ${T.grid} · Piece CA · Pins a, b</text>
      <text x="0" y="86" font-family="IM Fell English SC" font-size="10.5" letter-spacing="1.5">JOURNAL HEADER</text><text x="0" y="102" font-size="11" font-style="italic">and the spread's footer</text></g>
    <g transform="translate(150 280)"><rect x="0" y="0" width="340" height="62" fill="#f7f1e2" stroke="${P.ink}" stroke-width=".5"/>
      <g font-family="ET Book Lining" font-size="12"><text x="12" y="24" font-family="ET Book" font-style="italic">Felton</text><text x="190" y="24" fill="${P.red}">001a</text><text x="240" y="24">CA</text><text x="280" y="24">${T.grid}</text>
      <text x="12" y="46" font-family="ET Book" font-style="italic">Monterey Bay Aquarium</text><text x="190" y="46" fill="${P.red}">001b</text><text x="240" y="46">CA</text><text x="280" y="46">${T.grid}</text></g>
      <text x="0" y="86" font-family="IM Fell English SC" font-size="10.5" letter-spacing="1.5">GAZETTEER</text><text x="0" y="102" font-size="11" font-style="italic">every place, A to Z, with number and grid square</text></g>
    <path d="M142 112C200 112 220 112 268 112M342 112C380 112 410 112 448 112M510 154C510 230 430 250 420 278M90 200C90 250 150 260 200 278" fill="none" stroke="${P.red}" stroke-width=".8" stroke-dasharray="3 2"/>
  </g>
  <text x="320" y="420" text-anchor="middle" font-family="ET Book" font-style="italic" font-size="13" fill="#5b554b">The grid square (${T.grid}) is read off the map's lettered margin, like a road atlas.</text>
</svg>`;

const locator = () => {
  const b = geo.bay.pts, pxPerMi = Math.hypot(b.aquarium[0] - b.felton[0], b.aquarium[1] - b.felton[1]) / T.mi;
  const k = 478 / 300;
  const lbl = (p, t, dx, dy, it = true, size = 8.5) => `<text x="${p[0] + dx}" y="${p[1] + dy}" font-family="ET Book" ${it ? 'font-style="italic"' : ""} font-size="${size}" fill="${P.ink}">${t}</text>`;
  return `<svg class="a-loc" viewBox="0 50 300 ${(300 / k).toFixed(1)}" preserveAspectRatio="xMidYMid slice">
  <g clip-path="url(#clip-bay)">
  <rect width="300" height="260" fill="#e7e4d6"/>
  <use href="#bay-grat" fill="none" stroke="${P.blue}" stroke-width=".3" opacity=".5"/>
  ${waterlines("#bay-land", P.blue, "#e7e4d6", [13, 11, 8.5, 6.6, 4.4, 2.8, 1.2])}
  <use href="#bay-land" fill="${P.paper}"/>
  <use href="#bay-land" fill="url(#stipple)" opacity=".35"/>
  <use href="#bay-sc" fill="url(#hatchA2)" opacity=".7"/>
  <use href="#bay-lines" fill="none" stroke="${P.ink}" stroke-width=".4" stroke-dasharray="2 1.2" opacity=".7"/>
  <use href="#bay-land" fill="none" stroke="${P.ink}" stroke-width=".6"/>
  <path d="M${b.felton[0]} ${b.felton[1]}L${b.aquarium[0]} ${b.aquarium[1]}" stroke="${P.red}" stroke-width=".6" stroke-dasharray="1.5 1.5"/>
  <text x="${(b.felton[0] + b.aquarium[0]) / 2 - 4}" y="${(b.felton[1] + b.aquarium[1]) / 2 + 14}" text-anchor="end" font-family="ET Book Lining" font-size="7" fill="${P.red}">${T.dist}</text>
  ${[["santacruz", "Santa Cruz", 5, -3], ["watsonville", "Watsonville", 4, 3]].map(([k2, t, dx, dy]) => `<circle cx="${b[k2][0]}" cy="${b[k2][1]}" r="1.4" fill="none" stroke="${P.ink}" stroke-width=".5"/>${lbl(b[k2], t, dx, dy, false, 7)}`).join("")}
  ${tack(b.felton[0], b.felton[1], 2.8)}${tack(b.aquarium[0], b.aquarium[1], 2.8)}
  <text x="${b.felton[0] + 6}" y="${b.felton[1] - 3}" font-family="ET Book Lining" font-size="8" fill="${P.red}">001a <tspan font-family="ET Book" font-style="italic" fill="${P.ink}" font-size="9.5">Felton</tspan></text>
  <text x="${b.aquarium[0] - 6}" y="${b.aquarium[1] + 3}" text-anchor="end" font-family="ET Book Lining" font-size="8" fill="${P.red}">001b <tspan font-family="ET Book" font-style="italic" fill="${P.ink}" font-size="9.5">Monterey Bay Aquarium</tspan></text>
  <text x="40" y="196" font-family="IM Fell English SC" font-size="7.5" letter-spacing="2.5" fill="${P.blue}">MONTEREY BAY</text>
  <text x="14" y="146" font-family="IM Fell English SC" font-size="6.5" letter-spacing="2" fill="${P.blue}">PACIFIC OCEAN</text>
  <text x="196" y="104" font-family="IM Fell English SC" font-size="6" letter-spacing="1.5" fill="#5b554b" transform="rotate(-34 196 104)">SANTA CRUZ MTS.</text>
  </g>
  <g transform="translate(14 226)" font-family="ET Book Lining" font-size="6" fill="${P.ink}"><path d="M0 0h${(pxPerMi * 10).toFixed(1)}" stroke="${P.ink}" stroke-width="1.2"/><path d="M0 0h${(pxPerMi * 5).toFixed(1)}" stroke="${P.paper}" stroke-width=".6"/><text x="0" y="9">0</text><text x="${(pxPerMi * 10).toFixed(1)}" y="9" text-anchor="middle">10 mi</text></g>
  <rect x=".5" y="50.5" width="299" height="${(300 / k - 1).toFixed(1)}" fill="none" stroke="${P.ink}" stroke-width=".7"/>
  </svg>`;
};

const days = () => {
  const w = 478 / 12;
  return `<svg width="478" height="58" viewBox="0 0 478 58" font-family="ET Book Lining">
  ${T.cal.map((c, i) => `<g transform="translate(${i * w} 0)">
    <text x="${w / 2}" y="9" text-anchor="middle" font-size="8" fill="#5b554b">${c.w}</text>
    <rect x="1" y="13" width="${w - 2}" height="20" fill="${i < 11 ? "url(#hatchA2)" : "none"}" stroke="${P.ink}" stroke-width=".5"/>
    <text x="${w / 2}" y="27" text-anchor="middle" font-size="10" fill="${P.ink}">${c.d}</text></g>`).join("")}
  <g font-family="ET Book" font-style="italic" font-size="8.5" fill="${P.ink}">
    <text x="2" y="46">arrive</text>
    <text x="${6 * w + w / 2}" y="46" text-anchor="middle">solstice</text>
    <text x="${10 * w + w / 2}" y="46" text-anchor="middle">Christmas</text>
    <text x="${12 * w - 2}" y="46" text-anchor="end">depart</text>
    <text x="${2 * w}" y="56" fill="#5b554b">aquarium day: date to confirm</text></g>
  <text x="${2 * w - 7}" y="56" font-family="ET Book" font-size="9" fill="${P.red}">◊</text>
  </svg>`;
};

export const spread = () => `<div class="a-spread">
  <div class="a-page l">
    <div class="a-rh"><span>THE MARTY SURVEY</span><span>FIELD BOOK · VOL. I</span></div>
    <div class="a-no">NO. ${T.no}</div>
    <h4 class="a-title">Felton, California</h4>
    <div class="a-sub">${T.county} · ${T.region}</div>
    ${locator()}
    <table class="a-tbl">
      <tr><th>DATES</th><td>${T.dates} · Tuesday to Saturday</td></tr>
      <tr><th>DURATION</th><td>${T.days} days, ${T.nights} nights</td></tr>
      <tr><th>MARTY’S AGE</th><td>${T.age}</td></tr>
      <tr><th>PARTY</th><td>Marty, his parents, and family in Felton ${PH}</td></tr>
      <tr><th>TRANSIT</th><td>From receipts: flight or drive ${PH}</td></tr>
      <tr><th>LODGING</th><td>${T.lodging}</td></tr>
      <tr><th>STAY · 001a</th><td>${T.felton.dms} · ${T.felton.elev}</td></tr>
      <tr><th>OUTING · 001b</th><td>${T.aq.name}, ${T.aq.addr} · ${T.aq.dms}</td></tr>
    </table>
    <div class="a-days"><div class="lab"><span>DECEMBER 2026 · NIGHTS HATCHED</span><span>${T.nights} NIGHTS</span></div>${days()}</div>
    <div class="a-folio">001 · verso</div>
  </div>
  <div class="a-page r">
    <div class="a-rh"><span>NO. ${T.no}</span><span>FELTON, CALIFORNIA</span></div>
    <div class="a-body">
      <div>
        <div class="a-lab">FIELD NOTES</div>
        <p class="a-notes"><span class="sc">Twelve days</span> with family in the Santa Cruz Mountains, under the redwoods<sup>1</sup> of the San Lorenzo Valley,<sup>2</sup> through Christmas. One day down the coast to the Monterey Bay Aquarium.<sup>3</sup></p>
        <div class="a-lines"></div>
        <dl class="a-xref">
          <dt>WALL MAP</dt><dd>Grid square <b>${T.grid}</b> · pins <b>001a</b>, <b>001b</b></dd>
          <dt>STATE PIECE</dt><dd>California, piece 1 of 51, first surveyed this entry</dd>
          <dt>GAZETTEER</dt><dd><i>Felton</i>; <i>Monterey Bay Aquarium</i></dd>
          <dt>SOURCES</dt><dd>S-001.1 transport receipt ${PH} · S-001.2 aquarium tickets ${PH} · family memory</dd>
        </dl>
        <div class="a-rec">Entry opened 15 December 2026. Drafted 22 December while the trip was under way; to be closed on return, 26 December.</div>
      </div>
      <div class="a-side">
        <div class="a-lab">&nbsp;</div>
        <p><sup>1</sup> Henry Cowell Redwoods State Park borders the town to the south.</p>
        <p><sup>2</sup> Felton sits where Zayante Creek meets the San Lorenzo River, ${T.felton.elev} above the sea.</p>
        <p><sup>3</sup> ${T.dist} (${T.distKm}) ${T.dir} of Felton as the crow flies, on Cannery Row in Monterey.</p>
        <p style="margin-top:62px"><i>Ruled lines are left blank for notes in pen.</i></p>
      </div>
    </div>
    <div class="a-folio">001 · recto</div>
  </div>
</div>`;

export const html = () => `<section class="var vA" id="survey"><div class="wrap">
  <div class="vhead"><div class="vnum">I</div><h2 class="vname">The Survey Office</h2>
  <p class="thesis">Treat Marty’s travels as a survey in progress: one true-scale engraved map, one field book, and coordinates as the only ornament.</p></div>
  <h3>STORYBOARD</h3>
  <div class="board">
    <figure class="panel wide"><div class="stage">${panelWall()}</div><figcaption><b>1 · The map on the wall.</b> A 36 × 24 in. framed survey sheet on the Albers projection. Every state is engraved blank; a visited state drops in as a laser-cut wooden piece printed with hatching. Brass tacks carry paper flags with place numbers. The lettered margin gives each spot a grid square.</figcaption></figure>
    <figure class="panel"><div class="stage">${panelPiece()}</div><figcaption><b>2 · A state piece.</b> 3 mm birch, UV-printed. The face keeps graticule, county lines and a hatched border band; pin holes are pre-drilled. The verso is a specimen label listing every entry in the state, with room to add later ones by hand.</figcaption></figure>
    <figure class="panel"><div class="stage" style="background:#cfc6b3"><div class="thumb" style="transform:scale(.3)">${spread()}</div></div><figcaption><b>3 · The journal spread.</b> One spread per trip: locator map, particulars table and a day strip on the left; field notes with Tufte sidenotes and ruled lines for pen on the right.</figcaption></figure>
    <figure class="panel"><div class="stage">${gazetteer()}</div><figcaption><b>4 · Gazetteer and register.</b> The back of the book: places A–Z with number and grid square, and small multiples of all 51 outlines, each hatched as it is surveyed. Reprinted whenever a trip is added.</figcaption></figure>
    <figure class="panel"><div class="stage">${panelChain()}</div><figcaption><b>5 · The cross-reference.</b> The entry number is the single key. It goes on the pin flag, the piece’s verso, the journal header and the gazetteer, so any one artifact leads to the other three.</figcaption></figure>
  </div>
  <h3>JOURNAL SPREAD · 7 × 10 IN. PAGES, SHOWN NEAR ACTUAL SIZE</h3>
  <div class="spread-scroll">${spread()}</div>
  <p class="spread-cap">Printed on cotton rag (e.g. Hahnemühle Museum Etching or a 100 % cotton text stock), loose spreads in a post-bound archival album so years of entries can be added in order.</p>
  <h3>SPECIFICATIONS</h3>
  <div class="specs">
    <div><h4>Palette</h4>
      ${[["Survey ivory", P.paper, "paper"], ["Iron-gall ink", P.ink, "text, outlines"], ["Copperplate blue", P.blue, "water, graticule"], ["Hachure sepia", P.sepia, "surveyed land"], ["Unsurveyed", P.blank, "blank states"], ["Tack brass", P.brass, "pins, frame fillet"], ["Seal red", P.red, "numbers only"]].map(([n, h, r]) => `<div class="sw"><i style="background:${h}"></i><span>${n} <span style="color:#8a8275;font-size:13.5px">· ${r}</span></span><code>${h}</code></div>`).join("")}
    </div>
    <div><h4>Type</h4>
      <div class="tf"><span class="spec" style="font-family:'ET Book';font-style:italic">Felton, California</span><small><b>ET Book</b>: Tufte’s own Bembo revival, from his books. Text and notes in old-style figures, tables in lining figures.</small></div>
      <div class="tf"><span class="spec" style="font-family:'IM Fell English SC';letter-spacing:.12em;font-size:21px">THE MARTY SURVEY</span><small><b>IM Fell English SC</b>: the Fell Types cut for Oxford in the 1670s, revived by Igino Marini. Map lettering and labels only.</small></div>
    </div>
    <div><h4>Cross-reference</h4>
      <table class="x"><tr><th>Key</th><th>Form</th><th>Where it appears</th></tr>
        <tr><td>Entry</td><td><code>001</code></td><td>Issued once per trip, in date order. Journal header, piece verso, gazetteer.</td></tr>
        <tr><td>Place</td><td><code>001a</code>, <code>001b</code></td><td>One letter per pinned place in a trip. Pin flag, locator map, gazetteer.</td></tr>
        <tr><td>Grid square</td><td><code>${T.grid}</code></td><td>16 lettered columns × 10 rows in the map margin. Entry header, gazetteer.</td></tr>
        <tr><td>State piece</td><td><code>CA</code> · 1 of 51</td><td>Postal code on the face; the verso lists all its entry numbers.</td></tr>
      </table>
      <p class="xnote">Strength: geographic truth, and the grid works like a road atlas. Cost: small states (RI, DE, DC) make tiny wooden pieces and pins crowd in dense areas, so the Northeast may need an inset.</p>
    </div>
  </div>
</div></section>`;
