/* Drawn assets shared by the Agents and Pricing pages: crystal glyphs, leader stones,
   the customer wordmark strip and a quadrant graphic. Copy never lives here. */
document.addEventListener("ts:ready", function () {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const NS = "http://www.w3.org/2000/svg";
  const RUN = '<stop offset="0" stop-color="var(--s1)"/><stop offset=".17" stop-color="var(--s2)"/><stop offset=".34" stop-color="var(--s3)"/><stop offset=".5" stop-color="var(--s4)"/><stop offset=".67" stop-color="var(--s5)"/><stop offset=".84" stop-color="var(--s6)"/><stop offset="1" stop-color="var(--s7)"/>';
  if (!document.getElementById("wh-run")) {
    const defs = document.createElementNS(NS, "svg");
    defs.setAttribute("width", 0); defs.setAttribute("height", 0); defs.style.position = "absolute";
    defs.innerHTML = '<defs><linearGradient id="hx-run" x1="0" x2="1" y1="0" y2="1">' + RUN + '</linearGradient><linearGradient id="wh-run" x1="0" x2="1">' + RUN + '</linearGradient>' +
      '<radialGradient id="gl-glass" cx=".3" cy=".25" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".6" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></radialGradient></defs>';
    document.body.appendChild(defs);
  }

  // a crystal holding each idea
  const GL = {
    users: '<circle cx="0" cy="-8" r="9"/><path d="M-16 18a16 16 0 0 1 32 0"/>',
    shield: '<path d="M0-20-16-13v11c0 10 7 17 16 20 9-3 16-10 16-20v-11Z"/><path d="m-6 0 4 4 8-8"/>',
    lock: '<rect x="-14" y="-4" width="28" height="22" rx="5"/><path d="M-8-4v-6a8 8 0 0 1 16 0v6"/>',
    cpu: '<rect x="-13" y="-13" width="26" height="26" rx="5"/><path d="M-6-20v7M6-20v7M-6 13v7M6 13v7M-20-6h7M-20 6h7M13-6h7M13 6h7"/>',
    plug: '<path d="M-7-20v10M7-20v10M-13-10h26v6a13 13 0 0 1-26 0Z"/><path d="M0 9v11"/>',
    eye: '<path d="M-22 0s8-14 22-14S22 0 22 0 14 14 0 14-22 0-22 0Z"/><circle r="6"/>',
    bolt: '<path d="M3-22-14 4h13l-2 18 17-26H1Z"/>',
    gem: '<path d="M-12-14h24l8 11L0 20-20-3Z"/><path d="M-2-14-7-3 0 20 7-3 2-14M-20-3h40"/>'
  };
  $$(".glyph").forEach((g, gi) => {
    const k = g.dataset.glyph;
    const hex = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 3 * i - Math.PI / 2; return (Math.cos(a) * 46).toFixed(1) + "," + (Math.sin(a) * 46).toFixed(1); }).join(" ");
    g.innerHTML = '<svg viewBox="-150 -75 300 150" aria-hidden="true"><g class="gl-run"><ellipse cx="0" cy="54" rx="90" ry="10" fill="url(#wh-run)" opacity=".35" style="filter:blur(8px)"/>' +
      '<path d="M46 -10 L150 ' + (-30 + gi * 8) + ' L150 ' + (10 + gi * 8) + ' Z" fill="url(#wh-run)" opacity=".28" style="filter:blur(4px)"/></g>' +
      '<circle r="62" fill="none" stroke="rgb(var(--pz-k) / .08)"/><circle r="74" fill="none" stroke="rgb(var(--pz-k) / .05)" stroke-dasharray="2 5"/>' +
      '<polygon points="' + hex + '" fill="url(#gl-glass)" stroke="rgb(255 255 255 / .35)"/><path d="M-40 -23 0 -46" stroke="#fff" stroke-width="1.6" opacity=".8"/>' +
      '<g fill="none" stroke="var(--pz-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (GL[k] || GL.gem) + "</g></svg>";
  });

  // leader stones
  $$(".medal-gem").forEach((svg) => {
    const pts = Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 3 * k - Math.PI / 2; return [60 + Math.cos(a) * 52, 66 + Math.sin(a) * 58]; });
    const inner = pts.map((p) => [60 + (p[0] - 60) * 0.55, 66 + (p[1] - 66) * 0.55]);
    const f = (p) => p.map((v) => v.toFixed(1)).join(",");
    let g = '<polygon points="' + pts.map(f).join(" ") + '" fill="url(#gl-glass)" stroke="rgb(255 255 255 / .28)"/>';
    pts.forEach((p, k) => { g += '<line x1="' + p[0].toFixed(1) + '" y1="' + p[1].toFixed(1) + '" x2="' + inner[k][0].toFixed(1) + '" y2="' + inner[k][1].toFixed(1) + '" stroke="rgb(255 255 255 / .1)"/>'; });
    g += '<polygon points="' + inner.map(f).join(" ") + '" fill="rgb(255 255 255 / .05)" stroke="rgb(255 255 255 / .18)"/>';
    g += '<path d="M' + f(pts[5]).replace(",", " ") + " L" + f(pts[0]).replace(",", " ") + '" stroke="#fff" stroke-width="1.8"/>';
    g += '<path d="M' + f(pts[1]).replace(",", " ") + " L" + f(pts[2]).replace(",", " ") + '" stroke="url(#hx-run)" stroke-width="2.4"/>';
    g += '<g transform="translate(46 52)"><rect width="28" height="28" rx="8" fill="#e9eaee"/><path d="M7 8.5h14M14 8.5v11" stroke="#0b0c0f" stroke-width="2.8" stroke-linecap="round"/><circle cx="20" cy="18" r="2.1" fill="#0b0c0f"/></g>';
    svg.innerHTML = g;
  });

  // customer wordmarks, drifting past
  const track = $("#logo-track");
  if (track && !track.children.length) {
    const L = [["Sephora", "caps"], ["Huel", ""], ["Keyloop", "light"], ["Worldpay", ""], ["Cona Services", "serif"], ["Mattel", "caps"], ["Verisk", "serif"], ["Lyft", ""], ["Cisco", "light"], ["BD", "caps"], ["Brambles", "light"], ["Truist", "serif"]];
    track.innerHTML = [...L, ...L].map((l) => '<span class="logo-word ' + l[1] + '">' + l[0] + "</span>").join("");
  }

  // a quadrant, one point lit at the top right
  $$("svg.mq").forEach((svg) => {
    let g = '<line x1="100" y1="8" x2="100" y2="122" stroke="rgb(var(--pz-k) / .14)"/><line x1="20" y1="65" x2="180" y2="65" stroke="rgb(var(--pz-k) / .14)"/>';
    [[48, 92], [70, 100], [62, 80], [132, 96], [120, 84], [58, 44], [76, 52]].forEach((p) => { g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="rgb(var(--pz-k) / .3)"/>'; });
    g += '<circle cx="152" cy="28" r="12" fill="url(#wh-run)" opacity=".35" style="filter:blur(5px)"/><path d="M152 20 160 28 152 36 144 28Z" fill="#fff"/>';
    svg.innerHTML = g;
  });
});
