/* The few pieces of Radiant 4.0's lab runtime (lab/system/js/ui.js) that light.js reads:
   which system and look are on screen, light or dark, and the Prism gradient as numbers for
   its shaders. Here the whole page is Prism, dark only; the look is Expressive or Prism Light. */
(function () {
  const root = document.documentElement;
  const RN = (window.RN = window.RN || {});
  RN.state = { ds: "prism", look: root.dataset.look || "expressive", theme: "dark", variant: root.dataset.variant || "1" };
  RN.dark = () => true;
  RN.expressive = () => root.dataset.look === "expressive";
  // the Prism gradient, violet to red, read from the tokens (radiant/prism.css), so there is one gradient
  RN.runStops = () => {
    const cs = getComputedStyle(root), out = [];
    for (let i = 1; i <= 7; i++) { const v = cs.getPropertyValue("--pz-p" + i).trim(); if (/^#[0-9a-f]{6}$/i.test(v)) out.push(v.toLowerCase()); }
    return out.length === 7 ? out : [];
  };
  RN.runFloats = () => { const s = RN.runStops(); return s.length ? new Float32Array(s.flatMap((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255))) : null; };
})();
