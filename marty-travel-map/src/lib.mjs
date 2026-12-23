// Shared data, geometry, and SVG helpers for the storyboard page.
import fs from "node:fs";

export const geo = JSON.parse(fs.readFileSync(new URL("./geo.json", import.meta.url)));
export const S = Object.fromEntries(geo.states.map((s) => [s.id, s]));

// ── The worked example: Felton, California ────────────────────────────────
const hav = ([lo1, la1], [lo2, la2]) => {
  const R = 3958.8, t = Math.PI / 180;
  const a = Math.sin(((la2 - la1) * t) / 2) ** 2 + Math.cos(la1 * t) * Math.cos(la2 * t) * Math.sin(((lo2 - lo1) * t) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
};
const bearing = ([lo1, la1], [lo2, la2]) => {
  const t = Math.PI / 180, y = Math.sin((lo2 - lo1) * t) * Math.cos(la2 * t);
  const x = Math.cos(la1 * t) * Math.sin(la2 * t) - Math.sin(la1 * t) * Math.cos(la2 * t) * Math.cos((lo2 - lo1) * t);
  return (Math.atan2(y, x) / t + 360) % 360;
};
const dms = (v, pos, neg) => {
  const a = Math.abs(v), d = Math.floor(a), m = Math.floor((a - d) * 60), s = Math.round(((a - d) * 60 - m) * 60);
  return `${d}°${String(m).padStart(2, "0")}′${String(s).padStart(2, "0")}″ ${v >= 0 ? pos : neg}`;
};
const compass = (b) => ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"][Math.round(b / 22.5) % 16];

const felton = [-122.0733, 37.0513], aquarium = [-121.9019, 36.6182];
const gridA = ([x, y]) => "ABCDEFGHIJKLMNOP"[Math.floor(x / (975 / 16))] + (Math.floor(y / 61) + 1);

export const T = {
  no: "001", place: "Felton", state: "California", st: "CA", county: "Santa Cruz County",
  region: "Santa Cruz Mountains · San Lorenzo Valley",
  dates: "15–26 December 2026", days: 12, nights: 11, age: "15 months",
  lodging: "With family, Felton",
  felton: { lat: "37.0513° N", lon: "122.0733° W", dms: `${dms(felton[1], "N", "S")} ${dms(felton[0], "E", "W")}`, elev: "87 m (287 ft)" },
  aq: { name: "Monterey Bay Aquarium", addr: "886 Cannery Row, Monterey", lat: "36.6182° N", lon: "121.9019° W", dms: `${dms(aquarium[1], "N", "S")} ${dms(aquarium[0], "E", "W")}` },
  mi: hav(felton, aquarium), dist: `${Math.round(hav(felton, aquarium))} mi`, distKm: `${Math.round(hav(felton, aquarium) * 1.609)} km`,
  dir: compass(bearing(felton, aquarium)),
  grid: gridA(geo.pts.felton),
  notes: "Twelve days with family in the Santa Cruz Mountains, under the redwoods of the San Lorenzo Valley, through Christmas. One day down the coast to the Monterey Bay Aquarium.",
  // 15 Dec 2026 is a Tuesday.
  cal: Array.from({ length: 12 }, (_, i) => ({ d: 15 + i, w: "TWTFSSMTWTFS"[i], wd: ["Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][i] })),
};
// Placeholder marker: a field still to be filled from receipts or family memory.
export const PH = `<span class="ph" title="Placeholder: confirm from receipts or memory">◊</span>`;

// Tile-grid cartogram positions [col,row] in a 12×8 tray (variation III).
export const TILES = {
  AK: [0, 0], ME: [11, 0], WI: [6, 1], VT: [10, 1], NH: [11, 1],
  WA: [1, 2], ID: [2, 2], MT: [3, 2], ND: [4, 2], MN: [5, 2], IL: [6, 2], MI: [7, 2], NY: [9, 2], MA: [10, 2],
  OR: [1, 3], NV: [2, 3], WY: [3, 3], SD: [4, 3], IA: [5, 3], IN: [6, 3], OH: [7, 3], PA: [8, 3], NJ: [9, 3], CT: [10, 3], RI: [11, 3],
  CA: [1, 4], UT: [2, 4], CO: [3, 4], NE: [4, 4], MO: [5, 4], KY: [6, 4], WV: [7, 4], VA: [8, 4], MD: [9, 4], DE: [10, 4],
  AZ: [2, 5], NM: [3, 5], KS: [4, 5], AR: [5, 5], TN: [6, 5], NC: [7, 5], SC: [8, 5], DC: [9, 5],
  OK: [4, 6], LA: [5, 6], MS: [6, 6], AL: [7, 6], GA: [8, 6], HI: [0, 7], TX: [4, 7], FL: [9, 7],
};

// viewBox that fits one state's outline with padding.
export const stateBox = (id, pad = 0.08) => {
  const [x0, y0, x1, y1] = S[id].b, w = x1 - x0, h = y1 - y0, p = Math.max(w, h) * pad;
  return `${(x0 - p).toFixed(1)} ${(y0 - p).toFixed(1)} ${(w + 2 * p).toFixed(1)} ${(h + 2 * p).toFixed(1)}`;
};
// A state's outline, fitted inside a box, as an <svg>.
export const stateMini = (id, attrs = "", cls = "") =>
  `<svg class="${cls}" viewBox="${stateBox(id)}" preserveAspectRatio="xMidYMid meet"><use href="#st-${id}" ${attrs}/></svg>`;

// Irregular wax-blob outline, deterministic.
export const blob = (cx, cy, r, seed = 3, n = 28, j = 0.09) => {
  let s = seed;
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, rr = r * (1 + (rand() - 0.5) * 2 * j);
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr];
  });
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${mid(pts[n - 1], pts[0]).map((v) => v.toFixed(1)).join(" ")}`;
  pts.forEach((p, i) => { const m = mid(p, pts[(i + 1) % n]); d += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; });
  return d + "Z";
};

// Wax seal with an embossed legend.
export const seal = (cx, cy, r, legend, seed = 5, sub = "") => `
<g class="seal">
  <path d="${blob(cx + 1.5, cy + 2.5, r * 1.04, seed)}" fill="#000" opacity=".28" filter="url(#soft)"/>
  <path d="${blob(cx, cy, r, seed)}" fill="url(#waxGrad)"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.7}" fill="none" stroke="#5c1412" stroke-width="${r * 0.05}" opacity=".7"/>
  <circle cx="${cx - 0.6}" cy="${cy - 0.6}" r="${r * 0.7}" fill="none" stroke="#e07a6c" stroke-width="${r * 0.025}" opacity=".5"/>
  <text x="${cx + 0.8}" y="${cy + r * 0.2 + 0.8}" text-anchor="middle" font-size="${r * 0.62}" fill="#4a0f0d" font-family="Cormorant SC, serif" font-weight="500">${legend}</text>
  <text x="${cx - 0.4}" y="${cy + r * 0.2 - 0.4}" text-anchor="middle" font-size="${r * 0.62}" fill="#c4554a" opacity=".55" font-family="Cormorant SC, serif" font-weight="500">${legend}</text>
  ${sub ? `<text x="${cx}" y="${cy + r * 0.5}" text-anchor="middle" font-size="${r * 0.16}" fill="#4a0f0d" letter-spacing="1" font-family="Cormorant SC, serif">${sub}</text>` : ""}
  <ellipse cx="${cx - r * 0.35}" cy="${cy - r * 0.4}" rx="${r * 0.25}" ry="${r * 0.1}" fill="#fff" opacity=".12" transform="rotate(-30 ${cx - r * 0.35} ${cy - r * 0.4})"/>
</g>`;

// Paper noise as a CSS background-image value.
export const noise = (freq = 0.85, alpha = 0.32, tint = "0 0 0") => {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${tint.split(" ")[0]} 0 0 0 0 ${tint.split(" ")[1]} 0 0 0 0 ${tint.split(" ")[2]} 0 0 0 ${alpha} 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>`;
  return `url("data:image/svg+xml;utf8,${svg.replace(/"/g, "'").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/#/g, "%23")}")`;
};

// Hidden <svg> holding every shared path, pattern, filter, and gradient.
export const defs = () => `
<svg class="defs" width="0" height="0" aria-hidden="true" style="position:absolute">
  <defs>
    ${geo.states.map((s) => `<path id="st-${s.id}" d="${s.d}" vector-effect="non-scaling-stroke"/>`).join("\n")}
    <g id="us-all">${geo.states.map((s) => `<use href="#st-${s.id}"/>`).join("")}</g>
    <path id="us-inner" d="${geo.inner}" vector-effect="non-scaling-stroke"/>
    <path id="us-outer" d="${geo.outer}"/>
    <path id="us-grat" d="${geo.grat}" vector-effect="non-scaling-stroke"/>
    <path id="ca-out" d="${geo.ca.d}"/>
    <path id="ca-cty" d="${geo.ca.counties}" vector-effect="non-scaling-stroke"/>
    <path id="ca-grat" d="${geo.ca.grat}" vector-effect="non-scaling-stroke"/>
    <path id="bay-land" d="${geo.bay.land}"/>
    <path id="bay-lines" d="${geo.bay.lines}" vector-effect="non-scaling-stroke"/>
    <path id="bay-sc" d="${geo.bay.sc}"/>
    <path id="bay-grat" d="${geo.bay.grat}" vector-effect="non-scaling-stroke"/>
    <clipPath id="clip-ca"><use href="#ca-out"/></clipPath>
    <clipPath id="clip-bay"><rect width="300" height="260"/></clipPath>
    <pattern id="hatchA" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="3" stroke="#8A6F4E" stroke-width=".7"/></pattern>
    <pattern id="hatchA2" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="#8A6F4E" stroke-width=".6"/></pattern>
    <pattern id="stipple" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".45" fill="#6b5e4b" opacity=".55"/><circle cx="4" cy="4" r=".4" fill="#6b5e4b" opacity=".4"/></pattern>
    <pattern id="seaB" width="6" height="2.4" patternUnits="userSpaceOnUse"><line x1="0" y1="1.2" x2="6" y2="1.2" stroke="#4a3a2c" stroke-width=".35" opacity=".55"/></pattern>
    <pattern id="xhatchB" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M0 0V4M0 0H4" stroke="#7A1F1D" stroke-width=".4" opacity=".45"/></pattern>
    <radialGradient id="waxGrad" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#c24236"/><stop offset=".55" stop-color="#9b2b22"/><stop offset="1" stop-color="#5e1613"/></radialGradient>
    <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3c77d"/><stop offset=".45" stop-color="#b08d45"/><stop offset="1" stop-color="#6f5524"/></linearGradient>
    <radialGradient id="tack" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f4e2a8"/><stop offset=".5" stop-color="#b08d45"/><stop offset="1" stop-color="#5a4419"/></radialGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter>
    <filter id="drop" x="-10%" y="-10%" width="130%" height="130%"><feDropShadow dx="2" dy="3" stdDeviation="2.5" flood-opacity=".35"/></filter>
    <filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale=".9"/></filter>
  </defs>
</svg>`;

// Brass map tack.
export const tack = (x, y, r = 3.2) => `<g><circle cx="${x + 0.9}" cy="${y + 1.3}" r="${r}" fill="#000" opacity=".3" filter="url(#soft)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#tack)" stroke="#4a3812" stroke-width=".4"/></g>`;
