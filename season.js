// NoteShelf seasonal theme. Loaded before shop.js. December uses the visitor's local clock.
(function () {
  "use strict";
  const isChristmas = (d) => (d || new Date()).getMonth() === 11;
  const api = { isChristmas };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;
  window.NSSeason = api;

  const flakes = (size) => [[12, 18, 1.6], [68, 8, 1], [41, 52, 1.3], [88, 71, 1.8], [23, 83, 1]]
    .map(([x, y, r]) => `radial-gradient(circle at ${x}% ${y}%,rgba(255,255,255,.85) ${r}px,transparent ${r + 1}px) 0 0/${size}px ${size}px`).join(",");
  const bulbs = (a, b) => `radial-gradient(circle at 12px 8px,${a} 4px,transparent 5px) 0 0/72px 18px,radial-gradient(circle at 48px 10px,${b} 4px,transparent 5px) 0 0/72px 18px`;
  const X = 'html[data-season="xmas"]';
  const css = `
${X} { --obsidian:#06120E; --ink:#0A1C15; --ink-mid:#10261D; --ink-light:#163227; --ink-border:#2C4A3B; --ink-hover:#1D3D30; --cream:#F6F1E4; }
${X} body { background-image: radial-gradient(ellipse 90% 55% at 50% -5%,rgba(200,39,58,.22),transparent 65%),
  radial-gradient(ellipse 60% 40% at 90% 100%,rgba(46,139,87,.16),transparent 60%); }
${X} h4 { color:#F6F1E4; }
${X} .top-btn { border-color:#C8273A; }
#ns-xmas { display:none; pointer-events:none; }
${X} #ns-xmas { display:block; }
#ns-xmas > div { position:fixed; left:0; right:0; pointer-events:none; }
.ns-lights { top:env(safe-area-inset-top,0px); height:18px; z-index:1400; animation:nsBlink 2.4s ease-in-out infinite; }
.ns-lights.a { background:${bulbs("#FF4757", "#FFD700")}; }
.ns-lights.b { background:${bulbs("#3DDC84", "#5DA9FF")}; transform:translateX(36px); animation-delay:-1.2s; }
.ns-snow { z-index:1399; opacity:.55; }
.ns-snow.a { top:-260px; bottom:0; background:${flakes(260)}; animation:nsSnowA 16s linear infinite; }
.ns-snow.b { top:-170px; bottom:0; background:${flakes(170)}; opacity:.35; animation:nsSnowB 19s linear infinite; }
@keyframes nsBlink { 0%,100% { opacity:1; } 50% { opacity:.35; } }
@keyframes nsSnowA { to { transform:translate3d(0,260px,0); } }
@keyframes nsSnowB { to { transform:translate3d(0,170px,0); } }
html.ns-still #ns-xmas > div { animation-play-state:paused; }
@media (prefers-reduced-motion: reduce) { .ns-snow { display:none; } .ns-lights { animation:none; } }`;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
  const deco = document.createElement("div");
  deco.id = "ns-xmas";
  deco.setAttribute("aria-hidden", "true");
  deco.innerHTML = ["ns-snow a", "ns-snow b", "ns-lights a", "ns-lights b"].map(c => `<div class="${c}"></div>`).join("");
  document.body.appendChild(deco);

  const meta = document.querySelector('meta[name="theme-color"]');
  const baseColor = meta && meta.content;
  let current = null;
  function apply() {
    const on = isChristmas();
    if (on === current) return;
    current = on;
    if (on) document.documentElement.dataset.season = "xmas";
    else delete document.documentElement.dataset.season;
    if (meta) meta.content = on ? "#06120E" : baseColor;
    window.dispatchEvent(new CustomEvent("ns_season"));
  }
  apply();
  setInterval(apply, 60000); // tabs left open across 1 Dec / 1 Jan
  document.addEventListener("visibilitychange", apply);
})();
