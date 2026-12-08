/* Homepage: the hero carousel and every drawn asset. Copy lives in index.html, word for word
   from thoughtspot.com; this file only draws and moves. */
document.addEventListener("ts:ready", function () {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const NS = "http://www.w3.org/2000/svg";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RUN = '<stop offset="0" stop-color="var(--s1)"/><stop offset=".17" stop-color="var(--s2)"/><stop offset=".34" stop-color="var(--s3)"/><stop offset=".5" stop-color="var(--s4)"/><stop offset=".67" stop-color="var(--s5)"/><stop offset=".84" stop-color="var(--s6)"/><stop offset="1" stop-color="var(--s7)"/>';

  // shared gradients for every drawn asset
  const defs = document.createElementNS(NS, "svg");
  defs.setAttribute("width", 0); defs.setAttribute("height", 0); defs.style.position = "absolute";
  defs.innerHTML = '<defs><linearGradient id="hx-run" x1="0" x2="1" y1="0" y2="1">' + RUN + '</linearGradient><linearGradient id="wh-run" x1="0" x2="1">' + RUN + '</linearGradient>' +
    '<linearGradient id="hx-vert" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="var(--s2)"/><stop offset=".5" stop-color="var(--s1)"/><stop offset="1" stop-color="var(--s7)"/></linearGradient>' +
    '<linearGradient id="hx-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s2)" stop-opacity=".35"/><stop offset="1" stop-color="var(--s2)" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="hx-grey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgb(255 255 255)" stop-opacity=".14"/><stop offset="1" stop-color="rgb(255 255 255)" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="gl-glass" cx=".3" cy=".25" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".6" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></radialGradient></defs>';
  document.body.appendChild(defs);

  /* ---------- announcement: two notices take turns ---------- */
  const anns = $$(".ann");
  let ai = 0;
  const showAnn = (i) => { ai = (i + anns.length) % anns.length; anns.forEach((a, k) => a.classList.toggle("on", k === ai)); };
  $$("[data-ann]").forEach((b) => b.addEventListener("click", () => showAnn(ai + +b.dataset.ann)));
  setInterval(() => !document.hidden && showAnn(ai + 1), 6000);

  /* ---------- small charts inside the assets ---------- */
  function area(svg) {
    const d = svg.dataset.area.split(",").map(Number), W = 200, H = 60, mx = Math.max(...d), mn = Math.min(...d);
    const p = d.map((v, i) => [i / (d.length - 1) * W, H - 4 - (v - mn) / (mx - mn || 1) * (H - 12)]);
    const line = p.map((q, i) => (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1)).join("");
    const grey = svg.classList.contains("grey");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("preserveAspectRatio", "none");
    svg.innerHTML = '<path d="' + line + "L" + W + " " + H + "L0 " + H + 'Z" fill="url(#' + (grey ? "hx-grey" : "hx-fade") + ')"/><path d="' + line + '" fill="none" stroke="' + (grey ? "rgb(var(--pz-k) / .45)" : "url(#hx-run)") + '" stroke-width="1.6" vector-effect="non-scaling-stroke"/>';
  }
  function bars(svg) {
    const d = svg.dataset.bars.split(",").map(Number), lead = svg.dataset.lead != null ? +svg.dataset.lead : d.indexOf(Math.max(...d));
    const W = 200, H = 120, n = d.length, gap = 6, bw = (W - gap * (n - 1)) / n, mx = Math.max(...d);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("preserveAspectRatio", "none");
    svg.innerHTML = d.map((v, i) => { const h = v / mx * (H - 4), x = i * (bw + gap);
      return '<rect x="' + x + '" y="' + (H - h) + '" width="' + bw + '" height="' + h + '" rx="3" fill="' + (i === lead ? "url(#hx-vert)" : "rgb(var(--pz-k) / .16)") + '" style="transform-origin:' + (x + bw / 2) + "px " + H + "px;animation:grow-y 1s cubic-bezier(.3,1.16,.4,1) " + (i * 0.05) + 's both"/>'; }).join("");
  }
  const st = document.createElement("style"); st.textContent = "@keyframes grow-y{from{transform:scaleY(0)}}"; document.head.appendChild(st);
  $$("svg[data-area]").forEach(area);
  $$("svg[data-bars]").forEach(bars);
  $$("svg[data-spark]").forEach((s) => {
    const d = s.dataset.spark.split(",").map(Number), W = 100, H = 30, mx = Math.max(...d), mn = Math.min(...d);
    const pts = d.map((v, i) => [i / (d.length - 1) * W, H - 3 - (v - mn) / (mx - mn || 1) * (H - 6)]);
    s.setAttribute("viewBox", "0 0 " + W + " " + H); s.setAttribute("preserveAspectRatio", "none");
    s.innerHTML = '<polyline points="' + pts.map((p) => p.join(",")).join(" ") + '" fill="none" stroke="url(#wh-run)" stroke-width="1.8" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>';
  });

  // a map of hexagons: grey at rest, a few lit
  (function hexmap() {
    const svg = $("#hexmap"); if (!svg) return;
    const r = 7, w = Math.sqrt(3) * r, out = [];
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let row = 0; row < 11; row++) for (let col = 0; col < 18; col++) {
      const x = col * w + (row % 2) * w / 2 + 10, y = row * r * 1.5 + 10;
      const nx = (x - 135) / 130, ny = (y - 80) / 78;
      if (nx * nx + ny * ny * 1.4 + (rnd() - 0.5) * 0.35 > 1) continue;
      const pts = Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 180 * (60 * k - 30); return (x + (r - .8) * Math.cos(a)).toFixed(1) + "," + (y + (r - .8) * Math.sin(a)).toFixed(1); }).join(" ");
      const v = rnd();
      out.push('<polygon points="' + pts + '" fill="' + (v > 0.9 ? "url(#hx-run)" : "rgb(var(--pz-k) / " + (0.07 + v * 0.28).toFixed(2) + ")") + '"/>');
    }
    svg.setAttribute("viewBox", "0 0 280 170"); svg.innerHTML = out.join("");
  })();
  // the Nucleus mark, redrawn: a burst of fine lines in the gradient
  (function burst() {
    const svg = $("#burst"); if (!svg) return;
    let g = "";
    for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, r0 = 10 + (i % 3) * 3, r1 = 26 + ((i * 7) % 11); g += '<line x1="' + (40 + Math.cos(a) * r0).toFixed(1) + '" y1="' + (40 + Math.sin(a) * r0).toFixed(1) + '" x2="' + (40 + Math.cos(a) * r1).toFixed(1) + '" y2="' + (40 + Math.sin(a) * r1).toFixed(1) + '" stroke="url(#hx-run)" stroke-width="1.1" stroke-linecap="round"/>'; }
    svg.innerHTML = g + '<circle cx="40" cy="40" r="4" fill="#fff"/>';
  })();

  /* ---------- the hero: one industry at a time. Each object is a piece of glass that takes in
     white light and parts it into the Prism's cool arc; Spotter's note is pinned to it. ---------- */
  const OBJ = (function () {
    const P = (pts) => "M" + pts.map((p) => p[0] + " " + p[1]).join(" L") + " Z";
    const pol = (a, r, cx, cy, ry) => [cx + Math.cos(a * Math.PI / 180) * r, cy + Math.sin(a * Math.PI / 180) * (ry || r)];
    const o = {};
    // aerospace: a rocket climbing to the right, its exhaust the parted light
    o.aerospace = {
      t: "translate(232 206) rotate(42)",
      body: ["M0 -150 C38 -110 48 -50 44 40 L40 80 L-40 80 L-44 40 C-48 -50 -38 -110 0 -150 Z",
             "M-44 6 L-88 66 L-82 104 L-40 80 Z", "M44 6 L88 66 L82 104 L40 80 Z", "M-26 80 L-32 102 L32 102 L26 80 Z"],
      shade: [["M0 -150 C-38 -110 -48 -50 -44 40 L-40 80 L0 80 Z", .17], ["M0 -150 L0 80 L40 80 L44 40 C48 -50 38 -110 0 -150 Z", .04],
              ["M-44 6 L-88 66 L-60 66 Z", .22], ["M44 6 L88 66 L60 66 Z", .05], ["M-26 80 L-32 102 L0 102 L0 80 Z", .2]],
      spec: [["M-50 -8 L50 -8 L50 14 L-50 14 Z", .75]],
      lines: ["M0 -150 L0 102", "M-44 40 L44 40", "M-38 -96 Q0 -88 38 -96", "M-88 66 L-60 66 L-40 80", "M88 66 L60 66 L40 80"],
      rim: "M-44 40 C-48 -50 -38 -110 0 -150",
      extra: '<circle cx="0" cy="-48" r="17" fill="rgb(8 10 24 / .55)" stroke="rgb(255 255 255 / .7)" stroke-width="1.4"/><path d="M-10 -56 A12 12 0 0 1 4 -61" stroke="#fff" stroke-opacity=".8" stroke-width="2" fill="none" stroke-linecap="round"/>',
      box: [-90, -150, 180, 254],
      hot: [34, 3], glints: [[0, -150], [-88, 66], [44, 40]],
      plume: true
    };
    // finance: three coins of glass, the top one cut like a gem
    (function () {
      const cs = [[212, 270], [228, 234], [220, 198]], rx = 118, ry = 38, t = 24, body = [], shade = [], lines = [], spec = [];
      cs.forEach(([cx, cy], n) => {
        body.push("M" + (cx - rx) + " " + cy + " L" + (cx - rx) + " " + (cy + t) + " A" + rx + " " + ry + " 0 0 0 " + (cx + rx) + " " + (cy + t) + " L" + (cx + rx) + " " + cy + " A" + rx + " " + ry + " 0 0 0 " + (cx - rx) + " " + cy + " A" + rx + " " + ry + " 0 0 0 " + (cx + rx) + " " + cy + " Z");
        shade.push(["M" + (cx - rx) + " " + cy + " L" + (cx - rx) + " " + (cy + t) + " A" + rx + " " + ry + " 0 0 0 " + cx + " " + (cy + ry + t) + " L" + cx + " " + (cy + ry) + " A" + rx + " " + ry + " 0 0 1 " + (cx - rx) + " " + cy + " Z", .16]);
        for (let k = 1; k < 24; k++) { const a = k / 24 * Math.PI, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a); lines.push("M" + x.toFixed(1) + " " + y.toFixed(1) + " l0 " + t); }
        if (n === 2) {
          const v = Array.from({ length: 8 }, (_, i) => pol(i * 45 + 22.5, rx * .6, cx, cy, ry * .6)), w = Array.from({ length: 8 }, (_, i) => pol(i * 45 + 22.5, rx, cx, cy, ry));
          v.forEach((p, i) => {
            const q = v[(i + 1) % 8], f = P([[cx, cy], p, q]);
            if (i === 5 || i === 6) spec.push([f, .55]); else shade.push([f, [.05, .1, .2, .24, .18, 0, 0, .08][i]]);
            lines.push("M" + p[0].toFixed(1) + " " + p[1].toFixed(1) + " L" + w[i][0].toFixed(1) + " " + w[i][1].toFixed(1));
          });
          lines.push(P(v));
        }
      });
      // soft coin edges: the front rim of each coin, a shadow under it, and a ring on the top face
      const form = cs.map(([cx, cy], n) =>
        '<path d="M' + (cx - rx) + " " + (cy + t) + " A" + rx + " " + ry + " 0 0 0 " + (cx + rx) + " " + (cy + t) + '" fill="none" stroke="rgb(6 6 24 / .5)" stroke-width="7" filter="url(#hx-finance-glow)"/>' +
        (n === 2 ? '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="rgb(255 255 255 / .10)" stroke="rgb(255 255 255 / .7)" stroke-width="1.6"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx * .66 + '" ry="' + ry * .66 + '" fill="none" stroke="rgb(255 255 255 / .35)" stroke-width="1.2"/>'
                 : '<path d="M' + (cx - rx) + " " + cy + " A" + rx + " " + ry + " 0 0 0 " + (cx + rx) + " " + cy + '" fill="none" stroke="rgb(255 255 255 / .6)" stroke-width="1.6"/>')).join("");
      o.finance = { t: "", body, shade: shade.slice(0, 0), spec, lines: [], form, rim: "M" + (220 - rx) + " 198 A" + rx + " " + ry + " 0 0 1 220 160", box: [96, 156, 252, 158], hot: [262, 190], glints: [[102, 198], [338, 198], [228, 258]],
        ray: [-30, 70, 116, 194], fan: { o: [344, 262], a: 20, s: 24, len: 150, w: 30 } };
    })();
    // gaming: a twenty-sided die
    (function () {
      const cx = 220, cy = 214, R = 150, H = Array.from({ length: 6 }, (_, k) => pol(-90 + 60 * k, R, cx, cy)), T = [pol(-90, R * .46, cx, cy), pol(30, R * .52, cx, cy), pol(150, R * .52, cx, cy)];
      const F = [[[H[5], H[0], T[0]], .24], [[H[0], H[1], T[0]], .14], [[T[0], T[1], T[2]], .09], [[H[1], T[1], T[0]], .06], [[H[1], H[2], T[1]], -1], [[H[2], H[3], T[1]], .04],
                 [[H[3], T[2], T[1]], .03], [[H[3], H[4], T[2]], .12], [[H[4], H[5], T[2]], .22], [[H[5], T[0], T[2]], .17]];
      o.gaming = { t: "rotate(-8 220 214)", body: [P(H)], shade: F.filter((f) => f[1] > 0).map((f) => [P(f[0]), f[1]]), spec: F.filter((f) => f[1] < 0).map((f) => [P(f[0]), .6]),
        lines: F.map((f) => P(f[0])), rim: "M" + H[3].join(" ") + " L" + H[4].join(" ") + " L" + H[5].join(" ") + " L" + H[0].join(" "), box: [cx - R, cy - R, 2 * R, 2 * R],
        extra: '<text x="' + cx + '" y="' + (cy + 12) + '" text-anchor="middle" font-family="Geist Mono, ui-monospace, monospace" font-size="34" font-weight="600" fill="#fff" fill-opacity=".95" style="paint-order:stroke" stroke="rgb(10 10 24 / .55)" stroke-width="5">20</text>',
        glints: [H[0], H[2], H[4]], hot: [(H[1][0] + T[1][0] + T[0][0]) / 3, (H[1][1] + T[1][1] + T[0][1]) / 3], ray: [-40, 110, 104, 150], fan: { o: [352, 262], a: 24, s: 24, len: 150, w: 30 } };
    })();
    // retail: a shopping bag
    o.retail = {
      t: "",
      body: ["M146 176 L298 176 L318 360 L126 360 Z", "M298 176 L338 156 L354 336 L318 360 Z", "M146 176 L186 156 L338 156 L298 176 Z"],
      shade: [["M146 176 L222 268 L126 360 Z", .2], ["M146 176 L298 176 L222 268 Z", .1], ["M298 176 L318 360 L222 268 Z", .05], ["M126 360 L222 268 L318 360 Z", .13], ["M146 176 L186 156 L338 156 L298 176 Z", .02]],
      spec: [["M298 176 L338 156 L354 336 L318 360 Z", .5]],
      lines: ["M146 176 L222 268 L298 176", "M126 360 L222 268 L318 360", "M298 176 L318 360"],
      rim: "M126 360 L146 176 L186 156",
      extra: '<path d="M214 156 C214 84 290 84 290 156" fill="none" stroke="rgb(255 255 255 / .3)" stroke-width="4"/><path d="M186 176 C186 98 258 98 258 176" fill="none" stroke="rgb(255 255 255 / .8)" stroke-width="5" stroke-linecap="round"/><rect x="152" y="196" width="30" height="40" rx="5" fill="rgb(255 255 255 / .12)" stroke="rgb(255 255 255 / .5)" transform="rotate(-10 167 216)"/>',
      box: [126, 156, 228, 204], hot: [262, 232], glints: [[146, 176], [338, 156], [318, 360]], ray: [-20, 250, 132, 300], fan: { o: [352, 300], a: 14, s: 22, len: 140, w: 30 }
    };
    // healthcare: a heart cut in facets
    (function () {
      const A = [220, 180], L = [190, 140], LL = [140, 130], L2 = [100, 160], L3 = [95, 210], L4 = [130, 270], B = [220, 350], R4 = [310, 270], R3 = [345, 210], R2 = [340, 160], RR = [300, 130], R = [250, 140], C = [220, 240], CL = [175, 190], CR = [270, 190];
      const F = [[[A, L, CL], .2], [[L, LL, CL], .24], [[LL, L2, CL], .2], [[L2, L3, CL], .16], [[L3, L4, CL], .12], [[L4, C, CL], .08], [[CL, C, A], .1],
                 [[A, R, CR], .08], [[R, RR, CR], .05], [[RR, R2, CR], -1], [[R2, R3, CR], -1], [[R3, R4, CR], .04], [[R4, C, CR], .03], [[CR, C, A], .06], [[L4, B, C], .1], [[B, R4, C], .03]];
      o.healthcare = { t: "translate(220 240) scale(1.1) translate(-220 -240)", body: [P([A, L, LL, L2, L3, L4, B, R4, R3, R2, RR, R])],
        shade: F.filter((f) => f[1] > 0).map((f) => [P(f[0]), f[1]]), spec: F.filter((f) => f[1] < 0).map((f) => [P(f[0]), .55]), lines: F.map((f) => P(f[0])),
        rim: "M" + [L4, L3, L2, LL, L, A].map((p) => p.join(" ")).join(" L"), box: [95, 130, 250, 220], glints: [LL, RR, B], hot: CR, ray: [-30, 120, 104, 176], fan: { o: [342, 222], a: 18, s: 22, len: 140, w: 28 } };
    })();
    return o;
  })();
  // Each object is a cut stone: the diamond surface (assets/diamond.js) fills its shape, and the
  // drawing over it gives the form, the bright edge and the glints. No beams: the object itself shines.
  const texes = [];
  function drawObj(svg, n) {
    const k = svg.dataset.obj, d = OBJ[k]; if (!d) return;
    const id = (x) => "hx-" + k + "-" + x;
    let seed = k.length * 97 + 13; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const wrap = document.createElement("div"), bob = document.createElement("div"), tex = document.createElement("canvas");
    wrap.className = "hx-obj"; wrap.dataset.z = svg.dataset.z || 14; bob.className = "hx-bob";
    tex.className = "hx-tex"; tex.width = tex.height = 512;
    // the silhouette with its corners melted round (blur, then harden the edge again)
    const GOO = '<filter id="goo" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 16 -7"/><feGaussianBlur stdDeviation=".6"/></filter>';
    const shape = '<g filter="url(#goo)"><g transform="' + d.t + '" fill="#fff">' + d.body.map((b) => '<path d="' + b + '"/>').join("") + "</g></g>";
    const mask = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 440"><defs>' + GOO + "</defs>" + shape + "</svg>") + '")';
    tex.style.webkitMaskImage = mask; tex.style.maskImage = mask;
    svg.replaceWith(wrap); svg.removeAttribute("data-z"); svg.setAttribute("class", "hx-svg"); bob.append(tex, svg); wrap.append(bob);
    texes[n] = { ctx: tex.getContext("2d"), seed: n * 0.37 + 0.11 };
    // the rocket's burn: plain white heat thinning to nothing
    const plume = d.plume ? '<path d="M-24 102 L24 102 Q42 180 30 252 Q0 280 -30 252 Q-42 180 -24 102 Z" fill="url(#' + id("plume") + ')" filter="url(#' + id("soft") + ')"/><path d="M-11 102 L11 102 Q15 150 0 196 Q-15 150 -11 102 Z" fill="#fff" fill-opacity=".9" filter="url(#' + id("glow") + ')"/>' : "";
    svg.setAttribute("viewBox", "0 0 440 440");
    svg.innerHTML = '<defs>' + GOO.replace('id="goo"', 'id="' + id("goo") + '"') +
      '<linearGradient id="' + id("glass") + '" gradientUnits="userSpaceOnUse" x1="60" y1="40" x2="380" y2="400"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".5" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>' +
      '<linearGradient id="' + id("plume") + '" gradientUnits="userSpaceOnUse" x1="0" y1="102" x2="0" y2="270"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".4" stop-color="#e9e2ff" stop-opacity=".35"/><stop offset="1" stop-color="#e9e2ff" stop-opacity="0"/></linearGradient>' +
      '<filter id="' + id("soft") + '" x="-80%" y="-30%" width="260%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>' +
      '<filter id="' + id("glow") + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.8"/></filter>' +
      '<filter id="' + id("vol") + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>' +
      '<mask id="' + id("m") + '" maskUnits="userSpaceOnUse" x="-100" y="-100" width="640" height="640">' + shape.replace("url(#goo)", "url(#" + id("goo") + ")") + "</mask></defs>" +
      '<g transform="' + d.t + '">' + plume + "</g>" +
      // everything that gives the form sits inside the rounded silhouette, and is soft
      '<g mask="url(#' + id("m") + ')">' +
        '<rect x="-100" y="-100" width="640" height="640" fill="url(#' + id("glass") + ')"/>' +
        '<g transform="' + d.t + '">' +
          '<g filter="url(#' + id("vol") + ')">' + d.shade.map((s) => '<path d="' + s[0] + '" fill="#fff" fill-opacity="' + (s[1] * 0.7).toFixed(3) + '"/>').join("") + "</g>" +
          '<g fill="none" stroke="rgb(255 255 255 / .2)" stroke-width="1.4" stroke-linejoin="round" filter="url(#' + id("glow") + ')">' + d.lines.map((l) => '<path d="' + l + '"/>').join("") + "</g>" +
          (d.form || "") +
          '<path d="' + d.rim + '" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="7" stroke-linecap="round" filter="url(#' + id("vol") + ')"/>' +
        "</g>" +
      "</g>" +
      '<g transform="' + d.t + '">' + (d.extra || "") +
        '<circle class="hot-ring" cx="' + d.hot[0] + '" cy="' + d.hot[1] + '" r="5"/><circle class="hot hx-hot" cx="' + d.hot[0] + '" cy="' + d.hot[1] + '" r="3.4"/>' +
      "</g>";
  }
  let ptrX = 0, ptrY = 0;
  function paintTex(n, t) {
    const x = texes[n], Dm = window.Diamond; if (!x || !Dm || !Dm.ok) return;
    x.ctx.clearRect(0, 0, 512, 512); x.ctx.drawImage(Dm.frame(t, x.seed, ptrX, ptrY), 0, 0, 512, 512);
  }
  $$("svg.hx-obj").forEach(drawObj);
  texes.forEach((_, n) => paintTex(n, 20 + n));


  const scene = $(".hx-scene"), slides = $$(".hx-slide"), htabs = $$(".hx-tab"), lead = $(".hx-lead");
  let texT = 0, hi = Math.max(0, slides.findIndex((s) => s.classList.contains("on"))), ht0 = performance.now(), paused = false, swT = 0;
  const HD = 8000;
  function showHero(i) {
    hi = i; ht0 = performance.now();
    slides.forEach((s, k) => s.classList.toggle("on", k === i));
    htabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.lastChild.style.transform = "scaleX(0)"; t.dataset.p = 0; });
    scene.classList.add("switching"); clearTimeout(swT); swT = setTimeout(() => scene.classList.remove("switching"), 650);
  }
  htabs.forEach((t, i) => t.addEventListener("click", () => showHero(i)));
  scene.addEventListener("pointerenter", () => { paused = true; });
  scene.addEventListener("pointerleave", () => { paused = false; });
  // Spotter's note is pinned to the object with a dotted thread
  function pin() {
    const s = slides[hi], hot = $(".hx-hot", s), card = $(".hx-insight", s); if (!hot || !card) return;
    const r = scene.getBoundingClientRect(), h = hot.getBoundingClientRect(), c = card.getBoundingClientRect();
    const x0 = h.left + h.width / 2 - r.left, y0 = h.top + h.height / 2 - r.top;
    const side = c.left - r.left > x0 + 24, x1 = side ? c.left - r.left : c.left + c.width / 2 - r.left, y1 = side ? c.top + c.height / 2 - r.top : c.top - r.top;
    $("path", lead).setAttribute("d", "M" + x0.toFixed(1) + " " + y0.toFixed(1) + " L" + x1.toFixed(1) + " " + y1.toFixed(1));
    const dot = $("circle", lead); dot.setAttribute("cx", x1.toFixed(1)); dot.setAttribute("cy", y1.toFixed(1));
  }
  (function tick(now) {
    requestAnimationFrame(tick);
    pin();
    if (!reduce && !document.hidden && now - texT > 32 && scrollY < innerHeight) { texT = now; paintTex(hi, now / 2600); }
    const t = htabs[hi];
    if (paused || document.hidden) { ht0 = now - parseFloat(t.dataset.p || 0) * HD; return; }
    const p = Math.min((now - ht0) / HD, 1); t.lastChild.style.transform = "scaleX(" + p + ")"; t.dataset.p = p;
    if (p >= 1) showHero((hi + 1) % slides.length);
  })(performance.now());
  if (!reduce) $("#hero").addEventListener("pointermove", (e) => {
    const r = scene.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    ptrX = px; ptrY = -py;
    $$("[data-z]", slides[hi]).forEach((el) => { const z = +el.dataset.z; el.style.translate = (-px * z).toFixed(1) + "px " + (-py * z * 0.6).toFixed(1) + "px"; });
  });

  /* ---------- trusted by: the wordmarks drift past ---------- */
  const LOGOS = [["Sephora", "caps"], ["Huel", ""], ["Keyloop", "light"], ["Worldpay", ""], ["Cona Services", "serif"], ["Mattel", "caps"], ["Verisk", "serif"], ["Lyft", ""], ["Cisco", "light"], ["BD", "caps"], ["Brambles", "light"], ["Truist", "serif"]];
  $("#logo-track").innerHTML = [...LOGOS, ...LOGOS].map((l) => '<span class="logo-word ' + l[1] + '">' + l[0] + "</span>").join("");

  /* ---------- the four illustrations: a crystal holding each idea ---------- */
  const GL = {
    users: '<circle cx="0" cy="-8" r="9"/><path d="M-16 18a16 16 0 0 1 32 0"/>',
    search: '<path d="M-14 6a10 10 0 0 1 2-19 13 13 0 0 1 25 2 9 9 0 0 1-1 17Z"/><circle cx="6" cy="10" r="7"/><path d="m11 15 6 6"/>',
    flow: '<rect x="-30" y="-8" width="16" height="16" rx="4"/><rect x="-8" y="-8" width="16" height="16" rx="4"/><rect x="14" y="-8" width="16" height="16" rx="4"/><path d="m-26 0 3 3 5-6M-4 0l3 3 5-6M18 0l3 3 5-6"/>',
    shield: '<path d="M0-20-16-13v11c0 10 7 17 16 20 9-3 16-10 16-20v-11Z"/><path d="m-6 0 4 4 8-8"/>'
  };
  $$(".glyph").forEach((g, gi) => {
    const k = g.dataset.glyph;
    const hex = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 3 * i - Math.PI / 2; return (Math.cos(a) * 46).toFixed(1) + "," + (Math.sin(a) * 46).toFixed(1); }).join(" ");
    g.innerHTML = '<svg viewBox="-150 -75 300 150" aria-hidden="true">' +
      '<g class="gl-run"><ellipse cx="0" cy="54" rx="90" ry="10" fill="url(#wh-run)" opacity=".35" style="filter:blur(8px)"/>' +
      '<path d="M46 -10 L150 ' + (-30 + gi * 8) + ' L150 ' + (10 + gi * 8) + ' Z" fill="url(#wh-run)" opacity=".28" style="filter:blur(4px)"/></g>' +
      '<circle r="62" fill="none" stroke="rgb(var(--pz-k) / .08)"/><circle r="74" fill="none" stroke="rgb(var(--pz-k) / .05)" stroke-dasharray="2 5"/>' +
      '<polygon points="' + hex + '" fill="url(#gl-glass)" stroke="rgb(255 255 255 / .35)" stroke-width="1"/>' +
      '<path d="M0-46 0 46M-40-23 40 23M40-23-40 23" stroke="rgb(255 255 255 / .06)"/>' +
      '<path d="M-40 -23 0 -46" stroke="#fff" stroke-width="1.6" opacity=".8"/>' +
      '<g fill="none" stroke="var(--pz-text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + GL[k] + "</g></svg>";
  });

  /* ---------- experiences: tabs advance on their own while on screen ---------- */
  const tabs = $$(".xp-tab"), panes = $$(".pane");
  let cur = 0, t0 = performance.now(), visible = false; const drawn = {};
  const DUR = 7000;
  function show(i) {
    cur = i; tabs.forEach((t, k) => t.setAttribute("aria-selected", k === i));
    const key = tabs[i].dataset.pane;
    panes.forEach((p) => p.classList.toggle("on", p.dataset.pane === key));
    if (!drawn[key]) { drawn[key] = 1; draw(key); }
    if (key === "semantic") links();
    t0 = performance.now();
  }
  function draw(key) {
    if (key === "answers") TS.lineChart($("#xp-ans"), [{ data: [380, 402, 396, 421, 437, 452, 440, 466] }, { data: [372, 388, 390, 401, 412, 420, 418, 425], dash: true }], { w: 320, h: 150 });
    if (key === "liveboards") TS.lineChart($("#lb-line"), [{ data: [80, 120, 170, 230, 310, 420, 560, 700, 860, 921] }], { w: 640, h: 150 });
    if (key === "embedded") TS.lineChart($("#emb-line"), [{ data: [32, 38, 35, 44, 49, 47, 58, 63] }, { data: [30, 31, 33, 35, 36, 38, 40, 41], dash: true }], { w: 520, h: 140 });
  }
  function links() {
    const m = $("#model"), r = m.getBoundingClientRect(), n = $$(".node", m).map((e) => e.getBoundingClientRect());
    if (!r.width) return;
    const c = (b, s) => [s === "r" ? b.right - r.left : s === "l" ? b.left - r.left : b.left - r.left + b.width / 2, s === "b" ? b.bottom - r.top : b.top - r.top + b.height / 2];
    const cv = (a, b) => "M" + a[0] + " " + a[1] + " C" + (a[0] + b[0]) / 2 + " " + a[1] + " " + (a[0] + b[0]) / 2 + " " + b[1] + " " + b[0] + " " + b[1];
    $("#model-links").innerHTML = '<path d="' + cv(c(n[0], "r"), c(n[1], "l")) + '"/><path d="' + cv(c(n[0], "b"), c(n[2], "l")) + '"/><path d="' + cv(c(n[2], "r"), c(n[3], "l")) + '"/>';
  }
  addEventListener("resize", links);
  tabs.forEach((t, i) => t.addEventListener("click", () => show(i)));
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.3 }).observe($(".xp"));
  (function tick(now) {
    requestAnimationFrame(tick);
    const bar = tabs[cur].querySelector(".xp-bar i");
    if (!visible) { t0 = now - parseFloat(bar.dataset.p || 0) * DUR; return; }
    const p = Math.min((now - t0) / DUR, 1); bar.style.transform = "scaleX(" + p + ")"; bar.dataset.p = p;
    if (p >= 1) { bar.dataset.p = 0; show((cur + 1) % tabs.length); }
  })(performance.now());
  show(0);
  document.fonts && document.fonts.ready.then(links);

  /* ---------- the agentic platform, as a wheel of glass ---------- */
  (function wheel() {
    const svg = $("#wheel"), cx = 450, cy = 392, r0 = 150, r1 = 318;
    const P = (a, r) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
    const sector = (a0, a1, ra, rb) => { const p0 = P(a0, rb), p1 = P(a1, rb), p2 = P(a1, ra), p3 = P(a0, ra);
      return "M" + p0 + " A" + rb + " " + rb + " 0 0 1 " + p1 + " L" + p2 + " A" + ra + " " + ra + " 0 0 0 " + p3 + "Z"; };
    const SEG = ["Conversational|Insights", "AI Augmented|Dashboards", "Guided|Actions", "Embedded|Analytics", "Data Apps|& Stories", "Goal-Based|Agents", "Autonomous|Workflows", "Decision|Governance"];
    let g = '<defs><path id="arc-l" d="M' + P(176, 340) + " A340 340 0 0 1 " + P(116, 340) + '"/><path id="arc-t" d="M' + P(114, 340) + " A340 340 0 0 1 " + P(66, 340) + '"/><path id="arc-r" d="M' + P(64, 340) + " A340 340 0 0 1 " + P(4, 340) + '"/>' +
      '<radialGradient id="core-g" cx=".5" cy=".9" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></radialGradient></defs>';
    g += '<path d="' + sector(180, 0, r1 + 8, r1 + 52) + '" fill="rgb(var(--pz-k) / .03)" stroke="var(--pz-line)"/>';
    g += '<text class="ring-label"><textPath href="#arc-l" startOffset="50%" text-anchor="middle">Agentic Analytics</textPath></text>';
    g += '<text class="ring-label"><textPath href="#arc-t" startOffset="50%" text-anchor="middle">Intelligent Experiences</textPath></text>';
    g += '<text class="ring-label"><textPath href="#arc-r" startOffset="50%" text-anchor="middle">Agentic Enterprise</textPath></text>';
    SEG.forEach((s, i) => {
      const a0 = 180 - i * 22.5, a1 = a0 - 22.5, am = (a0 + a1) / 2, m = P(am, (r0 + r1) / 2 + 8);
      const rot = am > 90 ? 180 - am : -am, lines = s.split("|");
      g += '<g class="wseg" data-i="' + i + '"><path d="' + sector(a0, a1, r0, r1) + '"/><path class="lit-fill" d="' + sector(a0, a1, r0, r1) + '"/>' +
        '<text transform="translate(' + m + ") rotate(" + rot + ')" text-anchor="middle">' + lines.map((l, k) => '<tspan x="0" dy="' + (k ? 15 : -4) + '">' + l + "</tspan>").join("") + "</text></g>";
    });
    g += '<path d="' + sector(180, 0, 0, r0 - 10) + '" fill="url(#core-g)" stroke="rgb(255 255 255 / .18)"/>';
    g += '<path d="M' + P(150, r0 - 10) + " A" + (r0 - 10) + " " + (r0 - 10) + " 0 0 1 " + P(30, r0 - 10) + '" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/>';
    g += '<text class="trust" x="' + cx + '" y="' + (cy - 98) + '">Trust</text>';
    g += '<g transform="translate(' + (cx - 22) + " " + (cy - 78) + ')"><rect width="44" height="44" rx="12" fill="var(--pz-stone)"/><rect width="44" height="44" rx="12" fill="#e9eaee"/><path d="M11 13h22M22 13v18" stroke="#0b0c0f" stroke-width="4.4" stroke-linecap="round"/><circle cx="31" cy="28" r="3.3" fill="#0b0c0f"/></g>';
    // the base: data & semantics, and what the agents stand on
    const bx = 40, bw = 820, by = cy + 6;
    g += '<g class="wbase"><rect class="bar" x="' + bx + '" y="' + by + '" width="' + bw + '" height="66" rx="16"/>';
    g += '<rect x="' + (cx - 120) + '" y="' + (by - 4) + '" width="240" height="74" rx="18" fill="var(--pz-surface)" stroke="rgb(255 255 255 / .25)"/>';
    g += '<text class="core-t" x="' + cx + '" y="' + (by + 31) + '">Data &amp; Semantics</text><text class="core-s" x="' + cx + '" y="' + (by + 50) + '">Any Data, Anywhere</text>';
    const L = ["Memory &|Reasoning", "Skills &|Tools", "MCP|Host", "Agentic|Core"], R = ["Relational|Search", "Semantics|& Context", "Structured &|Unstructured", "Analyst|Studio"];
    const item = (s, x) => '<text x="' + x + '" y="' + (by + 30) + '">' + s.split("|").map((l, k) => '<tspan x="' + x + '" dy="' + (k ? 14 : 0) + '">' + l + "</tspan>").join("") + "</text>";
    L.forEach((s, i) => { g += item(s, bx + 38 + i * 75); });
    R.forEach((s, i) => { g += item(s, cx + 160 + i * 75); });
    g += "</g>";
    for (let i = 0; i < 30; i++) g += '<rect class="chip-dot' + (i % 7 === 3 ? " lit" : "") + '" x="' + (bx + 36 + i * 26) + '" y="' + (by + 84) + '" width="16" height="16" rx="5"/>';
    svg.innerHTML = g;
    // the light passes from one segment to the next
    const segs = $$(".wseg", svg);
    let k = 0, hover = false;
    segs.forEach((s) => { s.addEventListener("pointerenter", () => { hover = true; segs.forEach((x) => x.classList.toggle("on", x === s)); }); s.addEventListener("pointerleave", () => { hover = false; }); });
    setInterval(() => { if (hover || document.hidden) return; segs.forEach((x, j) => x.classList.toggle("on", j === k)); k = (k + 1) % segs.length; }, 1400);
  })();

  /* ---------- the data stack: tiles of glass, a few lit at a time ---------- */
  (function stack() {
    const host = $("#stackgrid"), ICONS = ["db", "layers", "plug", "chart", "cpu", "globe", "model", "bolt", "code", "board"];
    const cols = 10, cells = [];
    for (let row = 0; row < 4; row++) for (let col = 0; col < cols; col++) {
      if (row >= 1 && row <= 2 && col >= 2 && col <= 7) continue;
      cells.push('<span class="sg-tile' + (col === 0 || col === cols - 1 ? " faint" : "") + '" style="grid-row:' + (row + 1) + ";grid-column:" + (col + 1) + '">' + TS.icon(ICONS[(row * 3 + col) % ICONS.length]) + "</span>");
    }
    host.insertAdjacentHTML("beforeend", cells.join(""));
    const tiles = $$(".sg-tile", host);
    setInterval(() => {
      if (document.hidden) return;
      tiles.forEach((t) => t.classList.remove("lit"));
      for (let i = 0; i < 3; i++) tiles[Math.floor(Math.random() * tiles.length)].classList.add("lit");
    }, 1600);
  })();

  /* ---------- the leader marks: five cut stones ---------- */
  $$(".medal-gem").forEach((svg, i) => {
    const pts = Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 3 * k - Math.PI / 2; return [60 + Math.cos(a) * 52, 66 + Math.sin(a) * 58]; });
    const inner = pts.map((p) => [60 + (p[0] - 60) * 0.55, 66 + (p[1] - 66) * 0.55]);
    let g = '<polygon points="' + pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ") + '" fill="url(#gl-glass)" stroke="rgb(255 255 255 / .28)"/>';
    pts.forEach((p, k) => { const q = inner[k]; g += '<line x1="' + p[0].toFixed(1) + '" y1="' + p[1].toFixed(1) + '" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '" stroke="rgb(255 255 255 / .1)"/>'; });
    g += '<polygon points="' + inner.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ") + '" fill="rgb(255 255 255 / .05)" stroke="rgb(255 255 255 / .18)"/>';
    g += '<path d="M' + pts[5].map((v) => v.toFixed(1)).join(" ") + " L" + pts[0].map((v) => v.toFixed(1)).join(" ") + '" stroke="#fff" stroke-width="1.8"/>';
    g += '<path d="M' + pts[1].map((v) => v.toFixed(1)).join(" ") + " L" + pts[2].map((v) => v.toFixed(1)).join(" ") + '" stroke="url(#hx-run)" stroke-width="2.4" style="filter:blur(.6px)"/>';
    g += '<g transform="translate(46 52)"><rect width="28" height="28" rx="8" fill="#e9eaee"/><path d="M7 8.5h14M14 8.5v11" stroke="#0b0c0f" stroke-width="2.8" stroke-linecap="round"/><circle cx="20" cy="18" r="2.1" fill="#0b0c0f"/></g>';
    svg.innerHTML = g;
  });

  /* ---------- proven at scale: the logos choose ---------- */
  const picks = $$(".quote-pick"), qs = $$(".quote-slide"), prog = $(".quote-prog i");
  let qi = 0, qt0 = performance.now(), qVisible = false; const QD = 8000;
  const q = (i) => { qi = i; picks.forEach((p, k) => p.setAttribute("aria-selected", k === i)); qs.forEach((s, k) => s.classList.toggle("on", k === i)); qt0 = performance.now(); };
  picks.forEach((p, i) => p.addEventListener("click", () => q(i)));
  new IntersectionObserver((e) => { qVisible = e[0].isIntersecting; }, { threshold: 0.3 }).observe($("#quotes"));
  (function qtick(now) {
    requestAnimationFrame(qtick);
    if (!qVisible) { qt0 = now - parseFloat(prog.dataset.p || 0) * QD; return; }
    const p = Math.min((now - qt0) / QD, 1); prog.style.transform = "scaleX(" + p + ")"; prog.dataset.p = p;
    if (p >= 1) { prog.dataset.p = 0; q((qi + 1) % picks.length); }
  })(performance.now());
});
