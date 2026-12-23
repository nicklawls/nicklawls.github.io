// Extracts simplified map geometry for the Marty Travel Map storyboard page.
// Output: geo.json (SVG path strings and projected points).
import fs from "node:fs";
import * as topo from "topojson-client";
import * as simp from "topojson-simplify";
import * as d3 from "d3-geo";

const r = (p) => JSON.parse(fs.readFileSync(new URL(p, import.meta.url)));
const USPS = {"Alabama":"AL","Alaska":"AK","Arizona":"AZ","Arkansas":"AR","California":"CA","Colorado":"CO","Connecticut":"CT","Delaware":"DE","District of Columbia":"DC","Florida":"FL","Georgia":"GA","Hawaii":"HI","Idaho":"ID","Illinois":"IL","Indiana":"IN","Iowa":"IA","Kansas":"KS","Kentucky":"KY","Louisiana":"LA","Maine":"ME","Maryland":"MD","Massachusetts":"MA","Michigan":"MI","Minnesota":"MN","Mississippi":"MS","Missouri":"MO","Montana":"MT","Nebraska":"NE","Nevada":"NV","New Hampshire":"NH","New Jersey":"NJ","New Mexico":"NM","New York":"NY","North Carolina":"NC","North Dakota":"ND","Ohio":"OH","Oklahoma":"OK","Oregon":"OR","Pennsylvania":"PA","Rhode Island":"RI","South Carolina":"SC","South Dakota":"SD","Tennessee":"TN","Texas":"TX","Utah":"UT","Vermont":"VT","Virginia":"VA","Washington":"WA","West Virginia":"WV","Wisconsin":"WI","Wyoming":"WY"};
const rnd = (s) => s.replace(/(\d+\.\d+)/g, (m) => (+m).toFixed(1)).replace(/\.0(?=\D)/g, "");

// National map: pre-projected Albers USA, 975×610.
let us = r("./node_modules/us-atlas/states-albers-10m.json");
us = simp.simplify(simp.presimplify(us), 1.2);
const path = d3.geoPath();
const states = topo.feature(us, us.objects.states).features
  .filter((f) => USPS[f.properties.name])
  .map((f) => ({ id: USPS[f.properties.name], name: f.properties.name, d: rnd(path(f)), c: path.centroid(f).map((v) => +v.toFixed(1)), b: path.bounds(f).flat().map((v) => +v.toFixed(1)) }));
const inner = rnd(path(topo.mesh(us, us.objects.states, (a, b) => a !== b)));
const outer = rnd(path(topo.mesh(us, us.objects.states, (a, b) => a === b)));
const albers = d3.geoAlbersUsa().scale(1300).translate([487.5, 305]);
const lower48 = d3.geoAlbers().scale(1300).translate([487.5, 305]);
const grat = rnd(d3.geoPath(lower48)(d3.geoGraticule().extent([[-126, 23], [-65, 51]]).step([5, 5])()));
const P = { felton: [-122.0733, 37.0513], aquarium: [-121.9019, 36.6182] };
const pts = Object.fromEntries(Object.entries(P).map(([k, v]) => [k, albers(v).map((x) => +x.toFixed(1))]));

// California close-up from unprojected 10m states + counties.
const raw = r("./node_modules/us-atlas/counties-10m.json");
const caF = topo.feature(raw, raw.objects.states).features.find((f) => f.properties.name === "California");
const caCounties = { type: "GeometryCollection", geometries: raw.objects.counties.geometries.filter((g) => g.id.startsWith("06")) };
const caProj = d3.geoConicEqualArea().parallels([34, 40.5]).rotate([120, 0]).fitExtent([[6, 6], [294, 354]], caF);
const caPath = d3.geoPath(caProj);
const ca = {
  d: rnd(caPath(caF)),
  counties: rnd(caPath(topo.mesh(raw, caCounties, (a, b) => a !== b))),
  grat: rnd(caPath(d3.geoGraticule().extent([[-125, 32], [-114, 42.5]]).step([2, 2])())),
  latlabels: [34, 36, 38, 40, 42].map((lat) => ({ lat, p: caProj([-124.9, lat]).map((x) => +x.toFixed(1)) })),
  pts: Object.fromEntries(Object.entries(P).map(([k, v]) => [k, caProj(v).map((x) => +x.toFixed(1))])),
};

// Monterey Bay locator: Santa Cruz + Monterey + neighbours, fitted to 300×300.
const bayIds = ["06087", "06053", "06085", "06069", "06081", "06001", "06047", "06019", "06079", "06027", "06099"];
const bayGeoms = raw.objects.counties.geometries.filter((g) => bayIds.includes(g.id));
const bayColl = { type: "GeometryCollection", geometries: bayGeoms };
const bayBox = { type: "MultiPoint", coordinates: [[-122.6, 37.42], [-121.4, 36.45]] };
const bayProj = d3.geoMercator().fitExtent([[0, 0], [300, 260]], bayBox);
const bayPath = d3.geoPath(bayProj);
const bay = {
  land: rnd(bayPath(topo.merge(raw, bayGeoms))),
  lines: rnd(bayPath(topo.mesh(raw, bayColl, (a, b) => a !== b))),
  sc: rnd(bayPath(topo.feature(raw, bayGeoms.find((g) => g.id === "06087")))),
  pts: Object.fromEntries(Object.entries({ ...P, santacruz: [-122.0308, 36.9741], sanjose: [-121.8863, 37.3382], watsonville: [-121.7568, 36.9102] }).map(([k, v]) => [k, bayProj(v).map((x) => +x.toFixed(1))])),
  grat: rnd(bayPath(d3.geoGraticule().extent([[-123, 36], [-121, 38]]).step([0.25, 0.25])())),
};

fs.writeFileSync(new URL("./geo.json", import.meta.url), JSON.stringify({ states, inner, outer, grat, pts, ca, bay }));
console.log("states", states.length, "bytes", fs.statSync(new URL("./geo.json", import.meta.url)).size, pts, ca.pts, bay.pts);
