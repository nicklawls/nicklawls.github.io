// Variation II · The Lodge Ledger
import { geo, S, T, PH, seal, tack, noise } from "./lib.mjs";

const P = { paper: "#E9DFC7", ink: "#261C15", ox: "#7A1F1D", wax: "#A3312A", green: "#2F3B2F", brass: "#B08D45", blue: "#8DA3B5", mred: "#B5524A", piece: "#E3CFAE" };
const fx = geo.pts.felton, aq = geo.pts.aquarium;
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII"];
const laid = `${noise(0.75, 0.12, "0.3 0.22 0.12")},repeating-linear-gradient(90deg,rgba(110,80,40,.06) 0 1px,transparent 1px 27px),repeating-linear-gradient(0deg,rgba(110,80,40,.025) 0 1px,transparent 1px 3px)`;

export const css = `
.vB{background:linear-gradient(#ece8df,#e8e2d6)}
.vB .vname{font-family:"Cormorant SC",serif;font-weight:500;letter-spacing:.06em}
.b-spread{width:1180px;height:843px;display:flex;filter:drop-shadow(0 10px 18px rgba(30,20,10,.3));margin:0 auto;font-family:"Old Standard TT",serif;color:${P.ink};font-variant-numeric:normal}
.b-page{position:relative;width:590px;height:843px;background-color:${P.paper};background-image:${laid};overflow:hidden}
.b-page.l{padding:46px 40px 40px 74px}
.b-page.r{padding:46px 74px 40px 40px}
.b-page.l:after,.b-page.r:after{content:"";position:absolute;inset:0;pointer-events:none}
.b-page.l:after{background:linear-gradient(90deg,transparent 90%,rgba(70,40,10,.16))}
.b-page.r:after{background:linear-gradient(90deg,rgba(70,40,10,.18),transparent 10%)}
.b-page.l:before{content:"";position:absolute;top:0;bottom:0;left:58px;width:4px;border-left:.8px solid ${P.mred};border-right:.8px solid ${P.mred}}
.b-page.r:before{content:"";position:absolute;top:0;bottom:0;right:58px;width:4px;border-left:.8px solid ${P.mred};border-right:.8px solid ${P.mred}}
.b-rh{display:flex;justify-content:space-between;font:500 12px/1 "Cormorant SC",serif;letter-spacing:.2em;border-bottom:1.6px double ${P.ink};padding-bottom:6px;border-bottom-style:double;border-bottom-width:3px}
.b-rh b{font-weight:500;color:${P.ox}}
.b-t1{font:400 34px/1.05 "Old Standard TT",serif;margin:22px 0 0}
.b-t2{font:italic 17px/1.3 "Old Standard TT",serif;margin:4px 0 0}
.b-t3{font-size:12.5px;margin:6px 0 16px;color:#5a4a3c}
.b-cap{font:500 11.5px/1 "Cormorant SC",serif;letter-spacing:.18em;margin:14px 0 4px;color:${P.ink};display:flex;justify-content:space-between}
.b-cap span{font:italic 10.5px "Old Standard TT",serif;letter-spacing:0;color:#6b5a48}
table.b-led{width:100%;border-collapse:collapse;font-size:12px;line-height:1}
table.b-led th{font:500 9.5px/1 "Cormorant SC",serif;letter-spacing:.14em;text-align:left;padding:5px 6px;border-bottom:.8px solid ${P.ox};border-top:.8px solid ${P.ox}}
table.b-led td{height:24px;padding:0 6px;border-bottom:.6px solid ${P.blue};vertical-align:bottom;padding-bottom:4px}
table.b-led td+td,table.b-led th+th{border-left:.6px solid ${P.mred}}
table.b-led .d{width:34px;text-align:right}
table.b-led .w{width:34px;font-style:italic;color:#6b5a48}
table.b-led .r{width:56px;text-align:center;font-size:11px}
table.b-led .pr{font-style:italic;color:#5a4a3c}
.hand{font-family:"Caveat",cursive;font-size:17px;color:#2a3550;line-height:.8;letter-spacing:.01em}
.b-acc{font-size:16.5px;line-height:1.55;text-align:justify;hyphens:auto;margin:6px 0 0}
.b-acc .sc{font:500 18px "Cormorant SC",serif;letter-spacing:.06em}
.b-loc{display:grid;grid-template-columns:282px 1fr;gap:14px;margin-top:18px;align-items:start}
.b-loc svg{width:282px;height:228px;display:block}
.b-bear{font-size:11.5px;line-height:1.35}
.b-bear dt{font:500 9.5px/1.4 "Cormorant SC",serif;letter-spacing:.14em;color:${P.ox};margin-top:7px}
.b-bear dd{margin:0}
.b-marg{position:absolute;right:6px;width:50px;text-align:center}
.b-sign{position:absolute;left:40px;right:74px;bottom:58px;display:grid;grid-template-columns:1fr 1fr;gap:26px;font:italic 11.5px "Old Standard TT",serif;color:#5a4a3c}
.b-sign div{border-top:.6px solid ${P.ink};padding-top:4px}
.b-fol{position:absolute;bottom:22px;font:500 11px "Cormorant SC",serif;letter-spacing:.2em}
.b-page.l .b-fol{left:74px}.b-page.r .b-fol{right:74px}
.b-reg{position:absolute;inset:0;background-color:${P.paper};background-image:${laid};padding:16px 20px 14px 34px;font-family:"Old Standard TT",serif;color:${P.ink};display:grid;grid-template-columns:1.35fr 1fr;gap:18px}
.b-reg:before{content:"";position:absolute;top:0;bottom:0;left:22px;width:3px;border-left:.7px solid ${P.mred};border-right:.7px solid ${P.mred}}
.b-reg h5{font:500 10.5px/1.2 "Cormorant SC",serif;letter-spacing:.16em;margin:0 0 4px;border-bottom:3px double ${P.ink};padding-bottom:3px}
.b-reg table{width:100%;border-collapse:collapse;font-size:9.5px}
.b-reg th{font:500 7.5px "Cormorant SC",serif;letter-spacing:.1em;text-align:left;padding:2px 3px;border-bottom:.6px solid ${P.ox}}
.b-reg td{white-space:nowrap;height:15.5px;border-bottom:.5px solid ${P.blue};padding:0 3px;vertical-align:bottom}
.b-reg td+td{border-left:.5px solid ${P.mred}}
.b-reg td.n{color:${P.ox};font-size:9px;width:26px;text-align:right}
.b-reg .hand{font-size:12px}
.b-con{font-size:9.5px;line-height:1.5}
.b-con p{margin:0;padding-left:10px;text-indent:-10px}
.b-con i{color:#5a4a3c}
.b-con b{font-weight:400;color:${P.ox}}
`;

const bayMap = (w = 300) => {
  const b = geo.bay.pts;
  return `<svg viewBox="40 60 230 186" preserveAspectRatio="xMidYMid meet">
  <rect x="40" y="60" width="230" height="186" fill="url(#seaB)"/>
  <use href="#bay-land" fill="${P.paper}"/>
  <use href="#bay-sc" fill="url(#xhatchB)"/>
  <use href="#bay-lines" fill="none" stroke="${P.ink}" stroke-width=".4" stroke-dasharray="3 1.5 .6 1.5" opacity=".75"/>
  <use href="#bay-land" fill="none" stroke="${P.ink}" stroke-width=".9"/>
  <use href="#bay-land" fill="none" stroke="${P.ink}" stroke-width=".3" transform="translate(-1.2 .8)" opacity=".6"/>
  ${tack(b.felton[0], b.felton[1], 2.6)}${tack(b.aquarium[0], b.aquarium[1], 2.6)}
  <g font-family="Old Standard TT" fill="${P.ink}">
    <text x="${b.felton[0] + 5}" y="${b.felton[1] - 3}" font-size="8.5" font-style="italic">Felton</text>
    <text x="${b.felton[0] + 5}" y="${b.felton[1] + 7}" font-size="6.5" fill="${P.ox}">I · 1a</text>
    <text x="${b.aquarium[0] + 6}" y="${b.aquarium[1] + 4}" font-size="8" font-style="italic">Monterey Bay</text><text x="${b.aquarium[0] + 6}" y="${b.aquarium[1] + 13}" font-size="8" font-style="italic">Aquarium</text>
    <text x="${b.aquarium[0] + 6}" y="${b.aquarium[1] - 5}" font-size="6.5" fill="${P.ox}">I · 1b</text>
    <circle cx="${b.santacruz[0]}" cy="${b.santacruz[1]}" r="1.2" fill="${P.ink}"/><text x="${b.santacruz[0] + 3}" y="${b.santacruz[1] - 4}" font-size="6.5" font-style="italic">Santa Cruz</text>
    <text x="70" y="168" font-family="Cormorant SC" font-size="7.5" letter-spacing="2.5" fill="${P.ink}" style="paint-order:stroke" stroke="${P.paper}" stroke-width="3">BAY OF MONTEREY</text>
    <text x="182" y="128" font-family="Cormorant SC" font-size="6.5" letter-spacing="1.5" transform="rotate(-30 182 128)">SANTA CRUZ CO.</text>
  </g>
  <rect x="40.5" y="60.5" width="229" height="185" fill="none" stroke="${P.ink}" stroke-width="1.4"/>
  <rect x="43" y="63" width="224" height="180" fill="none" stroke="${P.ink}" stroke-width=".4"/>
  </svg>`;
};

const usMap = () => `
  <clipPath id="bClipUS"><rect width="975" height="610"/></clipPath>
  <g clip-path="url(#bClipUS)">
  <rect width="975" height="610" fill="url(#seaB)" opacity=".75"/>
  <use href="#us-all" fill="${P.paper}"/>
  <use href="#us-inner" fill="none" stroke="${P.ink}" stroke-width=".55" opacity=".8"/>
  <use href="#us-outer" fill="none" stroke="${P.ink}" stroke-width="1.1"/>
  </g>
  <g font-family="Cormorant SC" font-size="8" fill="#6b5a48" text-anchor="middle" letter-spacing=".5">${geo.states.filter((s) => s.id !== "CA" && !["RI", "DE", "DC", "CT", "NJ", "MD", "MA", "VT", "NH"].includes(s.id)).map((s) => `<text x="${s.c[0]}" y="${s.c[1] + 3}">${s.id}</text>`).join("")}</g>
  <g filter="url(#drop)"><use href="#st-CA" fill="${P.piece}" stroke="${P.ox}" stroke-width="1.6"/></g>
  <use href="#st-CA" fill="url(#xhatchB)" opacity=".6"/>
  ${seal(S.CA.c[0] + 10, S.CA.c[1] - 8, 21, "I", 7)}
  <path d="M${fx[0]} ${fx[1]}L22 212M${aq[0]} ${aq[1]}L22 228" stroke="${P.ink}" stroke-width=".5" fill="none"/>
  ${tack(fx[0], fx[1], 2.8)}${tack(aq[0], aq[1], 2.8)}
  <g transform="translate(6 150)" font-family="Old Standard TT" fill="${P.ink}">
    <rect width="92" height="88" fill="${P.paper}" stroke="${P.ink}" stroke-width=".7"/>
    <text x="46" y="14" text-anchor="middle" font-family="Cormorant SC" font-size="8.5" letter-spacing="1.5">KEY TO PINS</text>
    <path d="M8 19h76" stroke="${P.ox}" stroke-width=".5"/>
    <text x="8" y="34" font-size="7.5" fill="${P.ox}">I · 1a</text><text x="34" y="34" font-size="7.5" font-style="italic">Felton</text>
    <text x="8" y="50" font-size="7.5" fill="${P.ox}">I · 1b</text><text x="34" y="50" font-size="7.5" font-style="italic">Monterey</text><text x="34" y="59" font-size="7.5" font-style="italic">Bay Aq.</text>
    <path d="M8 66h76M8 78h76" stroke="${P.blue}" stroke-width=".4"/>
  </g>`;

const panelWall = () => {
  const s = 0.74, mw = 975 * s, mh = 610 * s, pad = 22, top = 52, fr = 22;
  const iw = mw + 2 * pad, ih = mh + pad + top, fw = iw + 2 * fr, fh = ih + 2 * fr, x0 = (1100 - fw) / 2, y0 = (720 - fh) / 2;
  return `<svg viewBox="0 0 1100 720" preserveAspectRatio="xMidYMid slice">
  <defs><pattern id="bStripe" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="${P.green}"/><rect width="1" height="10" fill="#3a4a3a"/><rect x="7" width=".5" height="10" fill="#263026"/></pattern>
  <linearGradient id="bWal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a4129"/><stop offset=".5" stop-color="#4a2b19"/><stop offset="1" stop-color="#2e1a0e"/></linearGradient>
  <radialGradient id="bLamp" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".28"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>
  <rect width="1100" height="720" fill="url(#bStripe)"/><rect width="1100" height="720" fill="url(#bLamp)"/>
  <rect x="${x0 + 8}" y="${y0 + 14}" width="${fw}" height="${fh}" fill="#000" opacity=".45" filter="url(#soft)"/>
  <rect x="${x0}" y="${y0}" width="${fw}" height="${fh}" fill="url(#bWal)"/>
  <rect x="${x0 + fr - 3}" y="${y0 + fr - 3}" width="${iw + 6}" height="${ih + 6}" fill="url(#brass)"/>
  <rect x="${x0 + fr}" y="${y0 + fr}" width="${iw}" height="${ih}" fill="${P.paper}"/>
  <g transform="translate(${x0 + fr} ${y0 + fr})">
    <text x="${iw / 2}" y="24" text-anchor="middle" font-family="Cormorant SC" font-size="17" letter-spacing="5" fill="${P.ink}">A RECORD OF THE TRAVELS OF MARTY</text>
    <text x="${iw / 2}" y="40" text-anchor="middle" font-family="Old Standard TT" font-style="italic" font-size="10.5" fill="#5a4a3c">with his family · each State admitted in its order and set under its seal</text>
    <rect x="${pad - 6}" y="${top - 6}" width="${mw + 12}" height="${mh + 12}" fill="none" stroke="${P.ink}" stroke-width="1.6"/>
    <rect x="${pad - 3}" y="${top - 3}" width="${mw + 6}" height="${mh + 6}" fill="none" stroke="${P.ink}" stroke-width=".5"/>
    <g transform="translate(${pad} ${top}) scale(${s})">${usMap()}</g>
  </g>
  </svg>`;
};

const panelPiece = () => {
  const ca = geo.ca.pts;
  return `<svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice">
  <defs><pattern id="bCloth" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#33402f"/><path d="M0 0h4M0 2h4" stroke="#2a3527" stroke-width=".6"/><path d="M1 0v4M3 0v4" stroke="#3b4a37" stroke-width=".4"/></pattern></defs>
  <rect width="640" height="480" fill="url(#bCloth)"/>
  <g transform="translate(30 44) scale(1.04)">
    <use href="#ca-out" transform="translate(5 8)" fill="#000" opacity=".45" filter="url(#soft)"/>
    <use href="#ca-out" transform="translate(1.3 2.2)" fill="#b9a585"/>
    <use href="#ca-out" fill="${P.piece}"/>
    <g clip-path="url(#clip-ca)">
      <use href="#ca-out" fill="none" stroke="url(#xhatchB)" stroke-width="22"/>
      <use href="#ca-out" fill="none" stroke="${P.ox}" stroke-width="7" opacity=".9"/>
      <use href="#ca-cty" fill="none" stroke="${P.ink}" stroke-width=".35" opacity=".45"/>
    </g>
    <use href="#ca-out" fill="none" stroke="${P.ink}" stroke-width=".9"/>
    <text x="150" y="112" font-family="Cormorant SC" font-size="13" letter-spacing="4" fill="${P.ink}" transform="rotate(57 150 112)">CALIFORNIA</text>
    ${tack(ca.felton[0], ca.felton[1], 3.4)}${tack(ca.aquarium[0], ca.aquarium[1], 3.4)}
    ${seal(165, 238, 40, "I", 11)}
  </g>
  <g transform="translate(372 96)" font-family="Old Standard TT" fill="#efe5cf">
    <text font-family="Cormorant SC" font-size="13" letter-spacing="3" fill="${P.brass}">STATE THE FIRST</text>
    <text y="36" font-size="27">California</text>
    <path d="M0 52h200" stroke="${P.brass}" stroke-width=".6"/>
    <g font-size="13"><text y="76" font-style="italic" fill="#cbbf9f">admitted</text><text x="80" y="76">15 December 2026</text>
    <text y="98" font-style="italic" fill="#cbbf9f">Marty aged</text><text x="80" y="98">15 months</text>
    <text y="120" font-style="italic" fill="#cbbf9f">folios</text><text x="80" y="120">1</text>
    <text y="142" font-style="italic" fill="#cbbf9f">pins</text><text x="80" y="142">I · 1a, I · 1b</text></g>
    <path d="M0 160h200" stroke="${P.brass}" stroke-width=".6"/>
    <text y="184" font-size="11.5" font-style="italic" fill="#cbbf9f">Printed on 1.5 mm museum board; the</text>
    <text y="200" font-size="11.5" font-style="italic" fill="#cbbf9f">seal is real wax, pressed on the day</text>
    <text y="216" font-size="11.5" font-style="italic" fill="#cbbf9f">the piece goes up.</text>
  </g>
  </svg>`;
};

const register = () => `<div class="b-reg">
  <div><h5>REGISTER OF STATES ADMITTED</h5>
  <table><tr><th></th><th>STATE</th><th>ADMITTED</th><th>AGED</th><th>FOLIOS</th></tr>
  ${ROMAN.slice(0, 13).map((r, i) => `<tr><td class="n">${r}</td>${i === 0 ? `<td><span class="hand">California</span></td><td><span class="hand">15 Dec 2026</span></td><td><span class="hand">15 mo.</span></td><td><span class="hand">1</span></td>` : "<td></td><td></td><td></td><td></td>"}</tr>`).join("")}
  </table></div>
  <div><h5>CONCORDANCE</h5><div class="b-con">
    <p><i>Aquarium, Monterey Bay,</i> <b>I · 1b</b></p>
    <p><i>California,</i> State <b>I</b>; folio 1</p>
    <p><i>Felton,</i> <b>I · 1a</b></p>
    <p><i>Monterey Bay Aquarium,</i> see <i>Aquarium</i></p>
    <p><i>Santa Cruz Mountains,</i> <b>I · 1a</b></p>
    <p><i>Santa Cruz County,</i> <b>I · 1a</b></p>
    <p style="margin-top:8px;color:#6b5a48;font-style:italic">The register is pre-printed with numerals I–LI and filled in by hand at each sealing. The concordance is typeset and reprinted.</p>
  </div></div>
</div>`;

const panelRitual = () => `<svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice">
  <rect width="640" height="480" fill="${P.paper}"/><rect width="640" height="480" fill="url(#seaB)" opacity=".18"/>
  <text x="320" y="44" text-anchor="middle" font-family="Cormorant SC" font-size="16" letter-spacing="4.5" fill="${P.ink}">ADMITTING A STATE</text>
  <path d="M120 54h400" stroke="${P.ink}" stroke-width=".5"/>
  <g transform="translate(36 100) scale(.42)"><use href="#ca-out" fill="${P.piece}" stroke="${P.ox}" stroke-width="2"/></g>
  <g>${seal(320, 190, 46, "I", 13)}</g>
  <g transform="translate(450 150)" font-family="Old Standard TT"><path d="M0 0h150M0 28h150M0 56h150" stroke="${P.blue}" stroke-width=".7"/><path d="M26 -16v86" stroke="${P.mred}" stroke-width=".6"/>
    <text x="20" y="22" text-anchor="end" font-size="11" fill="${P.ox}">I</text><text x="32" y="22" font-family="Caveat" font-size="17" fill="#2a3550">California, 15 Dec</text>
    <text x="20" y="50" text-anchor="end" font-size="11" fill="${P.ox}">II</text></g>
  <path d="M190 190h70M386 190h56" stroke="${P.ox}" stroke-width=".8" marker-end="none" stroke-dasharray="2 3"/>
  <g font-family="Old Standard TT" fill="${P.ink}" text-anchor="middle">
    <text x="108" y="320" font-family="Cormorant SC" font-size="13" letter-spacing="2">I · PRINT</text>
    <text x="108" y="340" font-size="12" font-style="italic">The piece is printed when</text><text x="108" y="356" font-size="12" font-style="italic">Marty first enters the state.</text>
    <text x="320" y="320" font-family="Cormorant SC" font-size="13" letter-spacing="2">II · SEAL</text>
    <text x="320" y="340" font-size="12" font-style="italic">Wax pressed with the numeral</text><text x="320" y="356" font-size="12" font-style="italic">of its order of admission.</text>
    <text x="525" y="320" font-family="Cormorant SC" font-size="13" letter-spacing="2">III · ENTER</text>
    <text x="525" y="340" font-size="12" font-style="italic">Written into the register</text><text x="525" y="356" font-size="12" font-style="italic">and the folio, in pen.</text>
  </g>
  <text x="320" y="428" text-anchor="middle" font-family="Old Standard TT" font-style="italic" font-size="12.5" fill="#6b5a48">Return visits add pins and folios, never a second seal.</text>
</svg>`;

const ledgerRows = () => T.cal.map((c, i) => {
  let pr = "", ref = "";
  if (i === 0) pr = `<span class="pr">Arrived Felton; by — ${PH}</span>`, ref = "V. 1";
  if (i === 6) pr = `<span class="pr">Winter solstice</span>`;
  if (i === 10) pr = `<span class="pr">Christmas Day</span>`;
  if (i === 11) pr = `<span class="pr">Departed ${PH}</span>`, ref = "V. 1";
  if (i === 3) pr = `<span class="hand">Down to the Monterey Bay Aquarium</span> ${PH}`, ref = `<span class="hand" style="font-size:15px">V. 2</span>`;
  return `<tr><td class="d">${c.d}</td><td class="w">${c.wd}</td><td>${pr}</td><td class="r">${ref}</td></tr>`;
}).join("");

export const spread = () => `<div class="b-spread">
  <div class="b-page l">
    <div class="b-rh"><span>FOLIO <b>1</b></span><span>STATE <b>I</b> · CALIFORNIA</span></div>
    <h4 class="b-t1">Felton,</h4>
    <div class="b-t2">in the County of Santa Cruz, California</div>
    <div class="b-t3">A stay of twelve days with family, ${T.dates}. Marty aged ${T.age}.</div>
    <div class="b-cap">PARTICULARS OF THE JOURNEY <span>printed lines are from the record; the rest is for pen</span></div>
    <table class="b-led"><tr><th class="d">DEC.</th><th class="w">DAY</th><th>PARTICULARS</th><th class="r">REF.</th></tr>${ledgerRows()}</table>
    <div class="b-cap" style="margin-top:18px">VOUCHERS</div>
    <table class="b-led"><tr><th class="d">NO.</th><th>PARTICULARS</th><th style="width:150px">KEPT AS</th></tr>
      <tr><td class="d">1</td><td>Passage to and from Felton ${PH}</td><td>email receipt · S-001.1</td></tr>
      <tr><td class="d">2</td><td>Admission, Monterey Bay Aquarium ${PH}</td><td>email receipt · S-001.2</td></tr>
      <tr><td class="d">3</td><td>Lodging with family</td><td>family recollection</td></tr>
    </table>
    <div class="b-fol">FOLIO 1 · VERSO</div>
  </div>
  <div class="b-page r">
    <div class="b-rh"><span>FELTON, CALIFORNIA</span><span>FOLIO <b>1</b></span></div>
    <div class="b-cap" style="margin-top:20px">ACCOUNT OF THE STAY</div>
    <p class="b-acc"><span class="sc">Twelve days</span> with family in the Santa Cruz Mountains, under the redwoods of the San Lorenzo Valley, through Christmas. One day down the coast to the Monterey Bay Aquarium.</p>
    <div class="b-loc">${bayMap()}
      <dl class="b-bear">
        <dt>FELTON · I · 1a</dt><dd>${T.felton.dms}<br>${T.felton.elev}</dd>
        <dt>AQUARIUM · I · 1b</dt><dd>${T.aq.dms}<br>${T.aq.addr}</dd>
        <dt>BEARING</dt><dd>${T.dist} ${T.dir} of Felton, as the crow flies</dd>
        <dt>PARTY</dt><dd>Marty, his parents, family in Felton ${PH}</dd>
      </dl>
    </div>
    <div class="b-cap" style="margin-top:20px">REMARKS</div>
    <div style="height:264px;background:repeating-linear-gradient(transparent 0 21px,${P.blue} 21px 21.6px)"></div>
    <div class="b-marg" style="top:62px"><svg width="50" height="50" viewBox="0 0 50 50">${seal(25, 25, 20, "I", 17)}</svg><div style="font:italic 8.5px 'Old Standard TT';color:#6b5a48;margin-top:2px">seal of State I</div></div>
    <div class="b-marg hand" style="top:182px;font-size:13.5px;line-height:1;transform:rotate(-4deg)">cf. Register, State I</div>
    <div class="b-marg hand" style="top:300px;font-size:13.5px;line-height:1;transform:rotate(3deg)">see voucher 2 for the tickets</div>
    <div class="b-sign"><div>Entered by</div><div>Attested by</div></div>
    <div class="b-fol">FOLIO 1 · RECTO</div>
  </div>
</div>`;

export const html = () => `<section class="var vB" id="ledger"><div class="wrap">
  <div class="vhead"><div class="vnum">II</div><h2 class="vname">The Lodge Ledger</h2>
  <p class="thesis">Keep the record the way a lodge keeps its minute book: states admitted in order under a wax seal, folios ruled like a ledger, and the family’s own pen as part of the design.</p></div>
  <h3>STORYBOARD</h3>
  <div class="board">
    <figure class="panel wide"><div class="stage">${panelWall()}</div><figcaption><b>1 · The map on the wall.</b> A copperplate-style outline map on laid paper in a walnut frame. The sea is engraved in horizontal line; unvisited states stay outlines with their postal codes. An admitted state is a printed board piece laid in register, sealed with its Roman numeral. A key in the Pacific names every pin.</figcaption></figure>
    <figure class="panel"><div class="stage">${panelPiece()}</div><figcaption><b>2 · A state piece.</b> Museum board with an oxblood border band and crosshatching, county lines faint. The seal is real sealing wax. Its numeral records the order Marty entered the state, which becomes the state’s name in the whole system.</figcaption></figure>
    <figure class="panel"><div class="stage" style="background:#2f3b2f"><div class="thumb" style="transform:scale(.3)">${spread()}</div></div><figcaption><b>3 · The journal folio.</b> The left page is a ledger: one ruled line per day with printed facts and room for pen, then the vouchers (receipts). The right page holds the account, an engraved locator and the bearings.</figcaption></figure>
    <figure class="panel"><div class="stage">${register()}</div><figcaption><b>4 · Register and concordance.</b> The register is pre-printed I to LI and filled in by hand on the day each state is sealed. The concordance is a typeset index of places, reprinted as folios are added.</figcaption></figure>
    <figure class="panel"><div class="stage">${panelRitual()}</div><figcaption><b>5 · Admitting a state.</b> The ritual is the point: print the piece, press the seal, write the line. It turns a new state into a small family occasion Marty can take part in when he is older.</figcaption></figure>
  </div>
  <h3>JOURNAL FOLIO · 7 × 10 IN. PAGES, SHOWN NEAR ACTUAL SIZE</h3>
  <div class="spread-scroll">${spread()}</div>
  <p class="spread-cap">Blue handwriting stands in for the family’s pen and is not printed. Printed on laid cotton paper (e.g. Arches Ingres or Fabriano Ingres) and bound as a screw-post ledger in green buckram, so folios and reprinted index pages slot in.</p>
  <h3>SPECIFICATIONS</h3>
  <div class="specs">
    <div><h4>Palette</h4>
      ${[["Laid paper", P.paper, "pages, base map"], ["Oak-gall ink", P.ink, "text, engraving"], ["Oxblood", P.ox, "borders, numerals"], ["Seal wax", P.wax, "seals only"], ["Lodge green", P.green, "binding, wall"], ["Brass", P.brass, "tacks, frame lip"], ["Ledger blue", P.blue, "ruled lines"], ["Margin red", P.mred, "ledger rules"]].map(([n, h, r]) => `<div class="sw"><i style="background:${h}"></i><span>${n} <span style="color:#8a8275;font-size:13.5px">· ${r}</span></span><code>${h}</code></div>`).join("")}
    </div>
    <div><h4>Type</h4>
      <div class="tf"><span class="spec" style="font-family:'Old Standard TT'">Felton, <i>in the County of Santa Cruz</i></span><small><b>Old Standard TT</b>: Alexey Kryukov’s revival of the “Modern” faces in late-19th-century reference books. Text, ledgers, figures.</small></div>
      <div class="tf"><span class="spec" style="font-family:'Cormorant SC';letter-spacing:.1em;font-size:22px">STATE THE FIRST</span><small><b>Cormorant SC</b>: Christian Thalmann’s Garamond-derived display face. Headings and engraved labels.</small></div>
      <div class="tf"><span class="spec" style="font-family:'Caveat';font-size:26px;color:#2a3550">cf. Register, State I</span><small><b>Caveat</b> stands in for the family’s handwriting in these mockups only.</small></div>
    </div>
    <div><h4>Cross-reference</h4>
      <table class="x"><tr><th>Key</th><th>Form</th><th>Where it appears</th></tr>
        <tr><td>State numeral</td><td><code>I</code></td><td>Order Marty first entered the state. Seal, piece, register, folio header.</td></tr>
        <tr><td>Folio</td><td><code>1</code></td><td>One per trip, in date order. Journal, register’s folio column, concordance.</td></tr>
        <tr><td>Pin</td><td><code>I · 1a</code></td><td>State numeral · folio · place letter. Tag on the tack, key on the map, locator.</td></tr>
        <tr><td>Concordance</td><td>A–Z</td><td>Places, counties and states with pin codes and <i>see</i> references.</td></tr>
      </table>
      <p class="xnote">A trip crossing several states keeps one folio and takes each state’s numeral, so a later folio 7 touching new states II and III would give pins <code>II · 7a</code> and <code>III · 7b</code>. Strength: ritual and handwriting make it feel inherited. Cost: real wax and hand entry need care, and the numeral order is permanent once sealed.</p>
    </div>
  </div>
</div></section>`;
