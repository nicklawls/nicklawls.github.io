// Builds ../index.html: a self-contained storyboard page (fonts and geometry inlined).
import fs from "node:fs";
import { defs, noise } from "./lib.mjs";
import * as A from "./vA.mjs";
import * as B from "./vB.mjs";
import * as C from "./vC.mjs";
import * as SYS from "./system.mjs";

const font = (family, file, style = "normal", weight = "400") =>
  `@font-face{font-family:"${family}";src:url(data:font/woff2;base64,${fs.readFileSync(new URL(`./fonts/${file}.woff2`, import.meta.url)).toString("base64")}) format("woff2");font-style:${style};font-weight:${weight};font-display:block}`;

const fonts = [
  font("ET Book", "et-book-roman-old-style-figures"),
  font("ET Book", "et-book-display-italic-old-style-figures", "italic"),
  font("ET Book Lining", "et-book-roman-line-figures"),
  font("IM Fell English SC", "IMFeENsc28P"),
  font("Old Standard TT", "OldStandard-Regular"),
  font("Old Standard TT", "OldStandard-Italic", "italic"),
  font("Old Standard TT", "OldStandard-Bold", "normal", "700"),
  font("Cormorant SC", "CormorantSC-Medium", "normal", "500"),
  font("Caveat", "Caveat"),
  font("Libre Caslon Text", "LibreCaslonText", "normal", "400 700"),
  font("Libre Caslon Text", "LibreCaslonText-Italic", "italic", "400 700"),
  font("Courier Prime", "CourierPrime-Regular"),
  font("Libre Franklin", "LibreFranklin", "normal", "100 900"),
].join("\n");

const css = `
${fonts}
:root{--ink:#26231f;--mute:#77706500;--rule:#d8d0c0;--bg:#f7f4ed}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg) ${noise(0.9, 0.05)};color:var(--ink);font:18px/1.5 "ET Book",Palatino,Georgia,serif;font-variant-numeric:oldstyle-nums}
a{color:inherit}
.wrap{max-width:1260px;margin:0 auto;padding:0 28px}
header.top{padding:64px 0 28px;border-bottom:1px solid var(--rule)}
.kicker{font:13px/1 "IM Fell English SC",serif;letter-spacing:.14em;color:#8a6f4e}
h1{font-weight:400;font-size:46px;line-height:1.08;margin:.3em 0 .25em;letter-spacing:-.005em}
h1 i{color:#9B2B22}
.lede{max-width:760px;font-size:20px;color:#3d3832}
nav.toc{display:flex;flex-wrap:wrap;gap:6px 22px;margin-top:22px;font-size:16px}
nav.toc a{text-decoration:none;border-bottom:1px solid #c9bfa9}
nav.toc a:hover{border-color:#9B2B22}
.note{font-size:15px;color:#6a6357;max-width:820px}
.ph{color:#9B2B22;font-family:"ET Book",serif;font-style:normal;font-weight:400}
section.var{padding:70px 0 40px;border-bottom:1px solid var(--rule)}
.vhead{display:grid;grid-template-columns:120px 1fr;gap:0 24px;align-items:baseline;margin-bottom:30px}
.vnum{font:64px/1 "ET Book",serif;color:#b9ad95}
.vname{font-size:38px;line-height:1.1;margin:0}
.thesis{grid-column:2;font-size:21px;font-style:italic;color:#4a443c;margin:.35em 0 0;max-width:820px}
h3{font:14px/1 "IM Fell English SC",serif;letter-spacing:.16em;color:#8a6f4e;margin:46px 0 14px;font-weight:400}
.board{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.panel{margin:0;display:flex;flex-direction:column;min-width:0}
.panel.wide{grid-column:span 2}
.stage{position:relative;overflow:hidden;border-radius:2px;aspect-ratio:4/3;box-shadow:0 1px 0 rgba(0,0,0,.05)}
.panel.wide .stage{aspect-ratio:auto;height:100%;min-height:380px}
.stage>svg{display:block;width:100%;height:100%}
figcaption{font-size:15.5px;line-height:1.4;color:#4a443c;padding:10px 2px 0}
figcaption b{font-weight:400;font-variant:small-caps;letter-spacing:.06em;color:var(--ink);font-size:16.5px}
.spread-scroll{overflow-x:auto;padding:6px 0 18px;margin:0 -28px;padding-left:28px;padding-right:28px}
.spread-cap{font-size:15px;color:#6a6357;margin:4px 0 0;max-width:900px}
.thumb{position:absolute;left:50%;top:50%;transform-origin:center;width:1180px;height:843px;margin:-421.5px 0 0 -590px}
.specs{display:grid;grid-template-columns:1fr 1fr 1.25fr;gap:34px;margin-top:8px}
.specs h4{font-weight:400;font-variant:small-caps;letter-spacing:.08em;font-size:17px;margin:0 0 10px;border-bottom:1px solid var(--rule);padding-bottom:4px}
.sw{display:grid;grid-template-columns:38px 1fr auto;gap:2px 10px;align-items:center;font-size:15px;margin:0 0 6px}
.sw i{display:block;width:38px;height:26px;border-radius:2px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}
.sw code{font:13px "ET Book Lining",serif;color:#6a6357;letter-spacing:.04em}
.tf{margin:0 0 14px}
.tf .spec{font-size:25px;line-height:1.15;display:block;color:#2b2724}
.tf small{font-size:14.5px;color:#6a6357;display:block;line-height:1.35;margin-top:2px}
table.x{border-collapse:collapse;width:100%;font-size:15px;line-height:1.35}
table.x th{font-weight:400;font-variant:small-caps;letter-spacing:.06em;text-align:left;color:#6a6357;border-bottom:1px solid #bdb39f;padding:3px 8px 3px 0}
table.x td{border-bottom:1px solid #e4ddcf;padding:5px 8px 5px 0;vertical-align:top}
table.x td:first-child{white-space:nowrap}
table.x code{font:14px "ET Book Lining",serif;color:#9B2B22;letter-spacing:.03em}
.xnote{font-size:14.5px;color:#6a6357;margin-top:8px}
section.plain{padding:70px 0 40px;border-bottom:1px solid var(--rule)}
section.plain h2{font-weight:400;font-size:34px;margin:0 0 6px}
section.plain p{max-width:820px}
.cols2{display:grid;grid-template-columns:1fr 1fr;gap:40px}
ol.steps{padding-left:1.2em;max-width:860px}
ol.steps li{margin:0 0 8px}
footer{padding:40px 0 80px;font-size:14px;color:#6a6357}
@media (max-width:980px){.board{grid-template-columns:1fr 1fr}.panel.wide{grid-column:span 2}.specs{grid-template-columns:1fr 1fr}.specs>div:last-child{grid-column:span 2}.cols2{grid-template-columns:1fr}}
@media (max-width:640px){body{font-size:17px}.wrap{padding:0 16px}h1{font-size:34px}.board{grid-template-columns:1fr}.panel.wide{grid-column:auto}.panel.wide .stage{min-height:0;aspect-ratio:4/3}.specs{grid-template-columns:1fr}.specs>div:last-child{grid-column:auto}.vhead{grid-template-columns:1fr}.vnum{font-size:40px}.thesis{grid-column:1}.spread-scroll{margin:0 -16px;padding-left:16px}}
${A.css}
${B.css}
${C.css}
${SYS.css}
`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Marty Travel Map · Three design variations</title>
<meta name="description" content="Storyboards for a printed travel journal and a puzzle-piece US map recording Marty's travels.">
<style>${css}</style>
</head>
<body>
${defs()}
<div class="wrap">
<header class="top">
  <div class="kicker">Marty Travel Map · Design stage · December 2026</div>
  <h1>Three ways to keep the record of <i>every place Marty has been</i></h1>
  <p class="lede">One Notion database feeds two printed objects: a journal with a spread for every trip, and a wall map of the United States whose states are added as pieces, one by one, as Marty visits them. Each variation below is the same system with its own look and its own numbering scheme, shown as a storyboard, a full journal spread, and its specifications.</p>
  <p class="note">The worked example is the real trip to Felton, California, 15–26 December 2026. Places, dates, coordinates, distances, and calendar facts are real. Field notes are draft copy written from the trip summary. A red <span class="ph">◊</span> marks anything still to come from receipts or family memory, such as who travelled and how. California is the only state shown as visited; any other filled state is labelled hypothetical.</p>
  <nav class="toc">
    <a href="#survey">I · The Survey Office</a>
    <a href="#ledger">II · The Lodge Ledger</a>
    <a href="#cabinet">III · The Specimen Cabinet</a>
    <a href="#compare">Side by side</a>
    <a href="#schema">Notion schema &amp; flow</a>
    <a href="#print">To print-ready</a>
  </nav>
</header>
</div>
${A.html()}
${B.html()}
${C.html()}
${SYS.html()}
<div class="wrap"><footer>Built as one static file: plain HTML and CSS, inline SVG, fonts embedded (all SIL Open Font License). Map geometry: US Census boundaries via <i>us-atlas</i>, Albers equal-area projection. Source and build script live beside this page in <code>marty-travel-map/src/</code>.</footer></div>
</body>
</html>`;

fs.writeFileSync(new URL("../index.html", import.meta.url), html);
console.log("wrote index.html", (html.length / 1024).toFixed(0), "KB");
