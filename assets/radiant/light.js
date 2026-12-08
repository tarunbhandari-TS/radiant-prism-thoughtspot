/* Light, drawn by shaders. Two pictures.

   A. WHAT GLASS THROWS ON THE PAGE (the AI prompt and the highlight slot).
      This is the picture Vinayak approved (the first one, 19 November 2026), and it is the
      picture under the glass ThoughtSpot mark in the moodboard hero: a glass block standing on
      a white table throws

        - a pale shadow, soft, a little deeper close to the glass;
        - a fine bright line where the edge of the glass gathers light, right against the
          glass (there must be no gap between the glass and its light);
        - a soft band of the spectrum beyond it, landing in patches, never as an outline;

      and it has the detail of real light through glass, which Vinayak asked for with three
      references (a crystal's caustics, a lens flare with a fan of spectrum, a ring of light
      drawn in fine lines): "boring radial color and rays" and "rectangular color" will not do.

        - every patch has a shape of its own (it bows, it leans), so what lands is arcs and
          smears, never a band parallel to the edge;
        - the light is combed into fine streaks that run the way it travels (comb());
        - no rays, no fans, no points of light: anything straight read as a ray and ran into
          the edge of the picture.

      Round 16 (20 November 2026), how it stands now:

        - Scale. The light is large at rest and larger again with the focus (`big` in the
          shader): reach grows a lot, the distance between its colours much less, so it stays
          light with colour at its edges and never wide bands ("heat map").
        - No mask. The picture has far more room than the light uses (PAD) and is cut by
          nothing but the container the glass is in. It used to fade toward the sides of a
          small canvas, and that square showed.
        - The patches are laid out in sw, where the light set out from, which leans and sways
          a little with distance: no side of a patch and no gap between two is a straight line.
        - The rim is a picture of its own (uPart 1), small and sharp, over the light, which is
          drawn coarse. Two long shines at most, on opposite sides, each brightest in its
          middle and fading very gradually to its ends, drifting very slowly. White. On a
          light page: white in its middle (the hairline is burnt out and the colour beside it
          bleached), a little of the light's colour only at its two ends.
        - The shadow (round 17): back, but soft, faint and wide, plain grey, a touch deeper
          under the bar's two lower corners. With none at all the light was too hard to see.
          SHADOW below switches it (1 on, 0 off).
        - A shine on the rim is bright only round its middle and falls quickly to a faint
          long tail. On a light page a narrow band beside it is bleached to pure white (the
          shadow and the colour both), which is what makes it read as white light.

      The shadow is not decoration. Light cannot be whiter than a white page, so it needs
      something to light: the bright line and the rays read as light because they land on the
      shadow and lift it back to white. There is exactly one shadow, slightly cool, and light
      is added on top of it before any colour is taken away (grey under colour is "muddy").

      Do not replace this picture, and do not even it out. Rejected: no shadow at all, glows
      and veils, a smooth halo ("gradient glow"), crisp rays ("a bunch of colorful lines"), and
      a version with light all along the edge and rays laid across each other ("a heat map",
      "uniform glow"): it has to land in patches, with plain shadow between them, to look
      natural. What may be tuned is small: the patches are spaced so that there is always one
      within reach (it once drifted to one end), and the band is a real spectrum, red through
      violet, rather than three colours.

      VARIATION 2 (round 22, 23 November 2026; RN.state.variant, picked under Prism Light in
      the Test UI). The picture above is variation 1 and is not changed by it. Vinayak on
      variation 1, selected: "You got it almost correct, but the problem is in some areas
      there is no wave at all. It appears like the light is moving and filling a path,
      invisible path... there should always be some leak of light happening around. It is
      just a opacity. It will be very subtle and hardly visible... So I will always see a
      path. It won't be irregular at all." And before that: "the speed really slows and it
      feels random", "blind spots where I am not seeing light at all", worst above the bar.
      So variation 2 is the very same picture with one switch in the shader (uPath), and
      three things differ, nothing else:

        - a leak of the same light goes on all the way round the bar between the patches,
          faint and close to the glass, so the path is always there. A patch is that light
          swelling out and coming up to full strength as it travels along the path. The
          leak is about a seventh of a patch with the focus and half that at rest: at a
          fifth it was a ring of colour round the bar;
        - the patches are evenly spaced, all as strong as each other, and the light stands
          straight above without swaying: they go round at one steady pace;
        - the leak is nearly as strong above the bar as below it. The patches themselves
          land where variation 1's do: mostly below, a hint above (at full strength up
          there they sat behind the heading on Home).

      A first try at variation 2 laid the light out as waves all round the bar, drawn in
      close with the focus. He found it "very boring", "just looks like bunch of colors being
      there... I don't want that at all". Do not go back to it: variation 2 is variation 1
      with its path made visible.

      VARIATION 3 (round 23, 23 November 2026). His ask: "these kind of prism light movement
      happening only in the bottom part of the prompt bar. It should look organic. It should
      look like a drop shadow kind of a thing... maybe little bit of leak in the bottom left
      corner, right corner, maybe even in the sides, but still majority of them are going to
      be towards the bottom side. And in the top, maybe just subtle glow around the edges, so
      it will give that 3D kind of a effect. It should look like the prompt bar is boosted by
      an energy driven by this." So it is variation 2 (steady patches on a visible path) with
      a second switch (uUnder):

        - all of the light is under the bar: along the whole lower edge, round the two lower
          corners, a little up the two ends, none above;
        - under the bar it is one piece of light (more of the leak, and shorter patches, so
          two or three are always there), with the patches as its brighter, moving parts;
        - a soft glow lies on the very edge of the bar all the way round, a little more
          along the lower edge: all there is above the bar.

      On a dark page (dark mode) the same picture needs no shadow: light is simply light. The
      line, the spectrum and the rays are added to the dark, and their colours stand clear.

        const h = RN.light.attach(el, { scale: 1, rest: 0 });   // a canvas inside el
        h.set(1.3);  h.auto();  h.destroy();

      The energy follows the element by itself: `rest` at rest, 1 with the focus inside it,
      1.5 while it or an ancestor carries .is-thinking. There is no step for the pointer. The
      AI prompt rests at 0.62: its light is there and moving slowly before anyone touches it
      (so a page is never plain white), and with the focus it is fuller and moves faster.

   B. LIGHT INSIDE A BUTTON.
      Hover belongs to the two buttons that matter (the main action and the AI button). Under
      the pointer the stone lights from within: a quiet point, split a little into colour,
      with a few fine rays, and the edge of the stone catching it nearby. It follows the
      pointer. Nothing shows outside the button.

        RN.light.inside(el, clientX, clientY, { pale, gain });   // hover; call it as the pointer moves
        RN.light.outside(el);                                    // the pointer has gone

      A press is one movement, and it follows the way light behaves: a sudden bright point
      where the button was pressed, which runs ONE way, to the nearer end of the button, and
      is taken in by the edge. Light in glass splits as it travels (red runs ahead, blue falls
      behind) and is absorbed along the way, so it thins and dims as it goes. Where it was
      pressed decides which way it runs, with a little chance in it. It never runs both ways
      (a ring spreading from the point was "very unnatural") and never leaves the button.

        RN.light.press(el, clientX, clientY, { pale, gain });

      `pale` is for a button that is a light surface (white, or clear on a light page): light
      cannot make it brighter, so it shows as the faintest tint of its colours. `gain` is how
      much of it there is: 1 for the two buttons that matter, a fraction for every other
      button, where it should be felt rather than seen.

   One WebGL context serves everything. Still frames cost nothing. Reduced motion gets none of
   B, and a still picture for a focused pane. */
(function () {
  const RN = (window.RN = window.RN || {});
  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const darkPage = () => !!(RN.dark && RN.dark());

  const VS = "attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }";

  /* ---------- A: what glass throws on the page ---------- */
  const FS_PAGE = `
precision highp float;
uniform vec2 uRes;      // size of this picture, device px
uniform vec4 uBox;      // the glass: x, y (top left, y down), width, height, CSS px
uniform float uRad;     // its corner radius
uniform float uTime;
uniform float uEnergy;
uniform float uSeed;
uniform float uDpr;
uniform float uScale;   // 1 for a prompt bar; smaller glass throws a smaller picture
uniform vec2 uL;        // the way the light travels (unit): the picture lands on that side
uniform float uPatch;   // 1: the light lands in patches along the edge; 0: all along it
uniform float uShade;   // how much of the shadow is there (a resting pane keeps a little)
uniform float uDark;    // 1 on a dark page: no shadow, the light is added to the dark
uniform float uEven;    // 1: spread evenly all round the glass (a highlight); 0: it falls below, with a hint above
uniform vec3 uPad;      // how far the picture may reach beyond the glass: beside it, above it, below it (CSS px)
uniform float uPart;    // 0: the light on the page. 1: only the shine on the rim of the glass, which is a small sharp picture of its own
uniform float uKnot;    // how long a stretch of edge each patch is (CSS px at scale 1): 520 for a pane; less for a small glass that must throw several (C)
uniform float uComb;    // how much of the comb shows: 1 for a pane; less for light thrown across a page, where its lines read as streaks (C)
uniform float uVivid;   // 0 for a pane; more for light thrown across a page (C), which has room for its colours: they land farther apart, purer, and stronger on a light page
uniform float uPath;    // 0: variation 1, the light lands in patches and there is nothing between them. 1: variation 2, the same patches at a regular beat, and a faint leak of the light all the way round the bar between them
uniform float uUnder;   // 1: variation 3. All of the light is under the bar, as a drop shadow is; a soft glow lies on the bar's edges all the way round
uniform float uReach;   // how far the light is thrown, beyond what the energy gives: 1 for a pane; more for light thrown across a whole page (C)
uniform vec4 uRim;      // the shine on the rim: how fast it goes round, how bright, how wide (1, 1, 1: Prism Light's. Expressive Prism's prompt asks for more of all three); w 1: on a light page only the shines, no stroke round the bar (Expressive Prism)
uniform float uWall;    // a light page whose wall is darker than white (Expressive Prism): drawn as a dark page, and laid over the wall as light (see the dark page's end)
uniform float uBloom;   // (uWall) how strong the broad white light is that floods in from the glass: the light itself, the grey wall only the shade round it
uniform vec3 uRun[7];   // the Prism gradient, violet to red: the tokens --pz-p1 to --pz-p7, for the mode the page is in

const float PI = 3.14159265;
float sdRR(vec2 p, vec2 c, vec2 h, float r) { vec2 d = abs(p - c) - h + r; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r; }
float hash1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash1(i), hash1(i + 1.0), f); }
// The same along a closed edge: after N knots it repeats, so a pattern laid round the glass has no seam.
float ring1(float x, float N) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash1(mod(i, N)), hash1(mod(i + 1.0, N)), f); }
// Where the spectrum lands round the edge. Every other knot is a strong one and the ones
// between are weak: there is always a patch within reach and plain shadow between patches, so
// the light can never gather at one end. N is even, so strong and weak still alternate where
// the edge closes.
float patchy(float x, float N) {
  float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  float odd = mod(i, 2.0);
  float a = mix(0.62 + 0.38 * hash1(mod(i, N)), 0.4 * hash1(mod(i, N)), odd);
  float b = mix(0.62 + 0.38 * hash1(mod(i + 1.0, N)), 0.4 * hash1(mod(i + 1.0, N)), 1.0 - odd);
  return mix(a, b, f);
}
// Light that has crossed glass is never smooth: it is combed into fine streaks that run the
// way it travels, as if through the cuts of a crystal. Three layers of narrow lines at unlike
// spacings; x counts lines. Returns 0..1 around 0.5.
float comb(float x, float seed) {
  float s = 0.58 * noise1(x + seed) + 0.3 * noise1(x * 2.3 - seed * 1.7) + 0.12 * noise1(x * 4.1 + seed * 0.6);
  return smoothstep(0.24, 0.78, s);
}
// The spectrum, seven colours from red to violet, each landing a little farther out than the
// one before and all of them wide, so where they overlap it is plain light and the colour is
// the fringe of it: warm (red, orange, yellow) toward the glass, cool (cyan, blue, violet)
// away from it. Each colour arrives with a firm edge on the side of the glass and trails off
// softly beyond, the way light thrown by glass does. x is the distance from where red lands,
// st the step from one colour to the next, sn and sf how wide each is, near side and far.
float lobe(float u, float sn, float sf) { float s = u < 0.0 ? sn : sf; return exp(-0.5 * u * u / (s * s)); }
vec3 spectrum(float x, float st, float sn, float sf) {
  vec3 c = vec3(1.00, 0.00, 0.00) * lobe(x, sn, sf);
  c += vec3(1.00, 0.42, 0.00) * lobe(x - st, sn, sf);
  c += vec3(0.86, 0.86, 0.00) * lobe(x - 2.0 * st, sn, sf);
  c += vec3(0.08, 1.00, 0.18) * lobe(x - 3.0 * st, sn, sf);
  c += vec3(0.00, 0.80, 0.92) * lobe(x - 4.0 * st, sn, sf);
  c += vec3(0.10, 0.22, 1.00) * lobe(x - 5.0 * st, sn, sf);
  c += vec3(0.46, 0.00, 0.92) * lobe(x - 6.0 * st, sn, sf);
  return c / vec3(3.50, 3.30, 3.02);
}
// Where round the edge of the glass a point is nearest to: s, the distance round it from the
// middle of its lower edge (0..per, going right, up, across the top and back down the left),
// and n, the way the edge faces there. Everything that lands round the glass is laid out in
// s, so it follows the edge round the corners the same way on every side.
void edge(vec2 q, vec2 h, float r, out float s, out vec2 n, out float per) {
  vec2 a = h - r, w = abs(q), u = w - a;
  float quarter = a.x + a.y + 0.5 * PI * r;
  per = 4.0 * quarter;
  float t;
  vec2 m;
  if (u.x > 0.0 && u.y > 0.0) { t = a.x + r * (0.5 * PI - atan(u.y, u.x)); m = normalize(u); }
  else if (u.y >= u.x) { t = min(w.x, a.x); m = vec2(0.0, 1.0); }
  else { t = a.x + 0.5 * PI * r + (a.y - min(w.y, a.y)); m = vec2(1.0, 0.0); }
  n = m * vec2(q.x < 0.0 ? -1.0 : 1.0, q.y < 0.0 ? -1.0 : 1.0);
  if (q.y >= 0.0) s = q.x >= 0.0 ? t : per - t;
  else s = q.x >= 0.0 ? 2.0 * quarter - t : 2.0 * quarter + t;
}

// The Prism gradient laid across, 0 to 1: violet through blue, cyan, green, yellow and orange
// to red. Its seven colours are the tokens --pz-p1 to --pz-p7 (uRun), never numbers written here.
vec3 across(float t) {
  float x = clamp(t, 0.0, 1.0) * 6.0;
  vec3 c = uRun[0];
  for (int i = 1; i < 7; i++) c = mix(c, uRun[i], clamp(x - float(i - 1), 0.0, 1.0));
  return c;
}
// The same closed into a ring (t wraps), for a stroke that runs all the way round the glass.
vec3 around(float t) {
  float x = fract(t) * 7.0;
  vec3 c = uRun[0];
  for (int i = 1; i < 7; i++) c = mix(c, uRun[i], clamp(x - float(i - 1), 0.0, 1.0));
  return mix(c, uRun[0], clamp(x - 6.0, 0.0, 1.0));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 c = uBox.xy + 0.5 * uBox.zw, h = 0.5 * uBox.zw;
  float e = uEnergy, S = uScale;
  vec2 L = uL, Lp = vec2(L.y, -L.x);
  vec2 q = p - c;
  float d0 = sdRR(p, c, h, uRad);
  float dd = d0 / S;                                            // how far out from the glass, at scale 1

  float s, per; vec2 n;
  edge(q, h, min(uRad, min(h.x, h.y)), s, n, per);

  // How much lands on each side. The light comes from above, so it lands below the glass;
  // above it there is only a hint. A highlight is lit evenly all round instead.
  float under = smoothstep(-0.55, 0.75, dot(n, L));
  float side = mix(mix(0.1 + 0.07 * e, 1.0, under), 1.0, uEven);
  float near_ = mix(mix(0.6, 1.0, under), 0.8, uEven);          // and what lands above lands closer in
  // Variation 3 (uUnder): the light is under the bar and nowhere else, the way a drop shadow
  // lies. All of it along the lower edge, most of it still round the two lower corners, a
  // little up the two ends, none above. (low: 1 below the bar, about a quarter at its ends, 0 above.)
  float low = smoothstep(-0.35, 0.8, n.y);
  side = mix(side, low, uUnder);

  // The shadow. Soft, faint and wide: it is there to give the light something to be
  // brighter than, not to be seen itself. Most of it lies below the bar, and it is a touch
  // deeper under the bar's two lower corners, where a thing standing on a table is darkest.
  // No dark band close to the glass (that was the heavy shadow, the one that looked muddy),
  // and no tint: plain grey. Only on the page, never on the glass.
  // eg: the energy as far as SHAPE goes. It hardly moves between rest and focus, so choosing
  // the bar does not make everything round it grow and shift at once ("too much movement"):
  // the light gets stronger and quicker, and stays where it was.
  float eg = mix(0.84, min(e, 1.2), 0.22);
  // big: how far the light is thrown. It is large at rest and larger again with the focus,
  // so choosing the bar makes the light open outward (it does not slide: see the phases
  // below), and the two states can be told apart at a glance.
  float focus = smoothstep(0.62, 1.0, e);
  float big = (mix(1.45, 2.2, focus) + 0.2 * max(e - 1.0, 0.0)) * uReach;
  float d1 = sdRR(p - L * (6.0 + 1.5 * eg) * S * (1.0 - uEven), c, h, uRad) / S;
  float poolG = 1.0 - smoothstep(-8.0, (84.0 + 36.0 * eg) * big, d1);          // where the soft glow of colour lies
  float pool = 1.0 - smoothstep(-10.0, (150.0 + 40.0 * eg) * mix(1.0, big, 0.5), d1);
  float ends_ = smoothstep(0.3, 0.95, abs(q.x) / h.x);                         // toward either end of the bar
  float shade = (0.046 + 0.012 * e) * pow(pool, 2.2) * mix(mix(mix(0.3, 1.0, under), low, uUnder), 0.7, uEven) * (0.8 + 0.3 * ends_) * uShade * mix(1.0, 0.55, uEven) * smoothstep(-0.4, 0.8, d0);

  // The rim. The edge of the glass itself catches the light: a shine drawn on its very rim,
  // over the hairline, thin and white. There are two of them at most, long ones, on opposite
  // sides of the bar as far as they can be, and each is brightest in its middle and falls
  // away very gradually toward its ends, so it has no beginning and no end to see. They drift
  // slowly (once round in well over a minute) and each breathes a little by itself. It reads
  // as the light shifting on the glass, not as something running round its edge. With the
  // focus they are brighter and a little longer.
  float turn = uTime * 0.012 * uRim.x + uSeed;
  float sn = s / per;
  float w1 = fract(sn - turn + 0.5) - 0.5;
  float w2 = fract(sn - turn - 0.5 - 0.06 * sin(uTime * 0.05 + uSeed * 7.0) + 0.5) - 0.5;
  float len = 0.1 + 0.03 * focus;                               // as a share of the way round
  float g1 = exp(-0.5 * w1 * w1 / (len * len)), b1 = 0.66 + 0.34 * sin(uTime * 0.09 + uSeed * 3.0);
  float g2 = exp(-0.5 * w2 * w2 / (len * len)), b2 = 0.66 + 0.34 * sin(uTime * 0.07 + uSeed * 5.0 + 2.0);
  // A shine is bright only round its middle. From there it drops quickly to a faint, long
  // tail: bright all the way along, it was too much ("the brighter spot should be only around the center").
  float p1 = 0.74 * pow(g1, 2.6) + 0.26 * g1, p2 = 0.74 * pow(g2, 2.6) + 0.26 * g2;
  float cover = max(p1 * b1, p2 * b2);
  bool first = p1 * b1 >= p2 * b2;
  float shape = first ? p1 : p2, bell = first ? g1 : g2, breath_ = first ? b1 : b2;   // the nearer shine: how bright here, where along it, how bright now
  float rimK = cover * mix(mix(0.7, 1.0, under), 0.9, uEven) * (0.32 + 0.9 * focus + 0.3 * max(e - 1.0, 0.0)) * smoothstep(0.0, 0.25, e) * uRim.y;
  // and with the focus a very little of it spills on the page, right against the glass
  // (more of it on a light page, where it is what lifts the colour under the bar back to white beside the shine)
  float spill = exp(-max(dd, 0.0) / mix(4.6, 2.6, uDark)) * smoothstep(-0.5, 0.5, dd) * cover * focus * mix(0.3, 0.14, uDark) * mix(mix(0.4, 1.0, under), 0.8, uEven);
  if (uPart > 0.5) {
    float fo = dd + 0.45;                                       // from the middle of the line; outward is positive
    if (uDark > 0.5) {
      float rimW = (0.46 + 0.1 * focus) * uRim.z;
      vec3 rim = exp(-pow((vec3(fo) + vec3(-0.2, 0.0, 0.2)) / rimW, vec3(2.0))) * rimK;
      vec3 col = vec3(1.0) - exp(-rim * 1.9);                   // the brightest thing on a dark page, and white
      gl_FragColor = vec4(col, max(col.r, max(col.g, col.b)));
      return;
    }
    // On a light page. At rest: a faint white leak along a shine, and a trace of colour where
    // it ends. With the focus: a thin stroke of the Prism gradient all round the bar, on its
    // hairline and no wider (the selected state), and in that stroke the two shines. Where a
    // shine passes, the stroke comes up to full colour, swells by a fraction of a pixel, and
    // at its heart turns white: bright light inside a stroke of prism colour, moving round.
    // Nothing is drawn beside the bar. (Three earlier tries at a white shine alone did not
    // show on a white bar, and the band of white bleached beside it read as "a white glow
    // moving around": both are gone.)
    float kk = rimK / max(cover, 0.0001);
    if (uRim.w > 0.5) {
      // Expressive Prism: glass in daylight. No stroke round the bar (its hairline, in CSS, is a
      // fine graphite edge); only the two shines running along it, each a short length of the
      // spectrum with white at its heart, as an edge of glass catches the sun. The colour is
      // the look's, grounded (a little greyed).
      float line2 = exp(-pow((dd + 0.5) / ((0.55 + 0.3 * pow(bell, 3.0)) * uRim.z), 2.0));
      vec3 hue = around(sn + uTime * 0.005 + uSeed);
      hue = mix(vec3(dot(hue, vec3(0.3, 0.59, 0.11))), hue, 0.72);
      // (no brighter while AI reasons than when selected: a little softer, round 19)
      float kkL = kk * (1.0 - 0.3 * smoothstep(1.0, 1.5, e));
      float ca = clamp(line2 * pow(bell, 1.5) * breath_ * kkL * 0.5, 0.0, 0.9);
      float w = clamp(line2 * pow(bell, 22.0) * kkL * 0.45, 0.0, 0.9);
      gl_FragColor = vec4(hue * ca * (1.0 - w) + vec3(w), ca * (1.0 - w) + w);
      return;
    }
    float lineS = exp(-pow((dd + 0.5) / 0.8, 2.0));
    float restW = clamp(lineS * shape * breath_ * kk * 1.5, 0.0, 1.0) * (1.0 - focus);
    float ends = smoothstep(0.2, 0.36, bell) * (1.0 - smoothstep(0.36, 0.6, bell));
    float restC = clamp(lineS * ends * breath_ * kk * 0.42, 0.0, 1.0) * (1.0 - focus);
    // Along a shine: round it the stroke comes up to full colour and swells by a fraction of a
    // pixel (vivid); at its heart, for a short stretch only, it is white (heart). A long white
    // stretch on a white bar read as a gap in the stroke; a short one between two lengths of
    // full colour reads as a glint on it.
    float vivid = pow(bell, 3.0);
    float heart = pow(bell, 40.0) * (0.72 + 0.28 * breath_);
    float line = exp(-pow((dd + 0.5) / (0.5 + 0.22 * vivid + 0.2 * heart), 2.0));
    vec3 hue = around(sn + uTime * 0.005 + uSeed);
    vec3 C = mix(mix(vec3(1.0), hue, 0.52), hue, vivid);          // quiet away from a shine, full where one passes
    float ca = clamp(line * mix(0.55, 1.0, vivid) * focus + restC, 0.0, 1.0);
    float w = clamp(line * heart * focus + restW, 0.0, 0.97);
    gl_FragColor = vec4(C * ca * (1.0 - w) + vec3(w), ca * (1.0 - w) + w);
    return;
  }

  // Round the edge, in knots about a hand apart. An even number of them, so the pattern closes.
  // Few of them, and large: a handful of small patches crowded the bar and read as a repeated texture.
  float N = max(4.0, 2.0 * floor(per / (uKnot * S) + 0.5));
  float along = s / per * N;
  // On a light page the light is thrown a little farther and a little stronger: close in, and
  // as faint as it is on a dark page, white swallows it.
  float reachK = mix(1.32, 1.0, uDark);

  // 1. The spectrum: light that crossed the glass comes out bent, each colour by a little more.
  //    It lands in patches, never as an outline, and drifts slowly round the edge. Each patch
  //    has a shape of its own: it bows toward the glass or away from it, leans one way or
  //    the other and is wider or narrower, so what lands is a set of arcs and smears and never
  //    a band that runs parallel to the edge.
  // Light that leaves the glass does not travel straight out from the edge: each stretch of
  // the edge throws it a little to one side or the other, and it sways on the way. sw is
  // where along the edge the light at this point set out from, and the patches are laid out
  // in it, so the sides of a patch lean and curve. (Laid out in s, the side of every patch
  // was a straight line square to the bar and the gap between two patches a straight column:
  // they read as rays and as a mask.) The lean is kept small enough that the pattern never
  // folds over itself: a stronger one drew arches.
  float out_ = max(dd, 0.0);
  float leanP = (ring1(along + uSeed * 23.0, N) - 0.5) * 0.4;
  float swayP = 20.0 * sin(out_ / (80.0 * big) + ring1(along + uSeed * 31.0, N) * 3.0) * smoothstep(0.0, 40.0, out_);
  float sw = s / S + leanP * out_ + swayP;
  float alongW = sw * S / per * N;
  // (the pace is the clock's: a phase of time x energy swept the whole pattern sideways whenever the energy changed)
  float pat = alongW + uSeed * 3.1 + uTime * 0.2;
  // (Variation 2 leaves the patches evenly spaced: bunched and spread like this, they
  // quicken and slow as they go round, which read as a pace with no reason to it.)
  float patW = pat + 0.33 * (1.0 - uPath) * sin(pat * 2.0 * PI * 2.0 / N + uSeed * 6.0);
  float knot = floor(patW + 0.5), u = patW - knot, kn = mod(knot, N);
  float own = smoothstep(0.5, 0.22, abs(u));
  float bend = (hash1(kn * 7.31 + uSeed * 11.0) - 0.5) * 2.0, lean = (hash1(kn * 3.17 + uSeed * 5.0) - 0.5) * 2.0;
  float wob = ((ring1(alongW * 2.0 + uSeed * 9.0 + uTime * 0.05, 2.0 * N) - 0.5) * 36.0 + own * (bend * u * u * 170.0 + lean * u * 58.0)) * big;
  // With the focus each patch is wider as well as longer: the same patches, opened up. And
  // light spreads as it travels, so a patch is wider far from the glass than against it: the
  // dark between two patches is a notch that closes, never a column.
  float far = clamp(dd / (150.0 * big), 0.0, 1.0);
  float lo = mix(0.38, 0.3, focus) - 0.1 * far, hi = mix(0.95, 0.88, focus) - 0.08 * far;
  // How much of a patch is here: 0 between two patches, 1 in the middle of one.
  // (Variation 2: every patch is as strong as the next and they are evenly spaced, so they
  // pass at a regular beat. In variation 1 every other one is strong, each by chance.)
  float gate = smoothstep(lo, hi, mix(patchy(patW, N), 0.5 + 0.5 * cos(PI * patW), uPath));
  // Variation 2: the light never stops between two patches. A leak of it goes on all the way
  // round the bar, faint and close to the glass, so the path the patches travel along is
  // always there to see. A patch is that same light swelling out and coming up to strength.
  // (faint: about a seventh of a patch with the focus, half that at rest. At a fifth it was a ring of colour round the bar.)
  // (Variation 3 keeps more of it: there the light under the bar is one piece, with the
  // patches as the brighter, moving parts of it, never a row of separate lights.)
  float leak = uPath * mix(mix(0.07, 0.14, focus), mix(0.24, 0.3, focus), uUnder) * mix(1.2, 1.0, uDark);
  float thin = mix(1.0, mix(0.6, 1.0, gate), uPath);
  // How far the light reaches grows with big; how far apart its colours land grows much
  // less. Spread in step with the reach, each colour became a wide band of its own and the
  // whole read as a heat map; kept close, they overlap into plain light with colour at its edges.
  // (On a white page the colours are all there is to see, so they keep more of their
  // distance there; on a dark page they close up into white light with colour at its edges.)
  float grow = (0.9 + 0.35 * eg) * reachK * near_ * 1.7 * mix(1.0, big, mix(0.5, 0.45, uDark));
  float sig = (13.0 + 7.0 * eg) * reachK * near_ * 1.9 * big * (0.84 + 0.42 * hash1(kn * 5.9 + uSeed * 2.0) * own);
  grow *= mix(1.0, thin, 0.5); sig *= thin;
  // (On a dark page the colours are added to black, where each would stand alone as a stripe:
  // there they land closer together, so the body of the light is white and colour is its edge.)
  vec3 bow = spectrum(dd + wob - (5.0 + 2.0 * grow), mix(4.4, 3.1, uDark) * grow * (1.0 + 0.9 * uVivid), mix(0.31, 0.36, uDark) * sig, mix(0.65, 0.8, uDark) * sig) * mix(1.35, 1.12, uDark);
  // (the leak is nearly as strong above the bar as below it: it is the path, and a path with a side missing is not one)
  bow *= mix(mix(1.0, gate, uPatch) * side, leak * mix(mix(0.7, 1.0, under), low, uUnder) + (1.0 - leak) * gate * side, uPath) * smoothstep(-1.0, 3.0, dd);

  // The comb: fine lines along the way the light travels. It does not slide (that read as a
  // glitch): two still combs fade slowly into one another, so the light shimmers in place.
  // The lines follow the light (sw), each stretch with a small lean of its own on top. Kept
  // small: now that the light reaches far, lines that bent enough to cross over one another
  // drew arches under the bar.
  float leanF = (ring1(along * 2.0 + uSeed * 17.0, 2.0 * N) - 0.5) * 0.16;
  float sf = (sw + leanF * out_) / 9.0;
  float breath = 0.5 + 0.5 * sin(uTime * 0.27 + uSeed * 9.0);
  vec3 fibre = mix(vec3(comb(sf - 0.09, uSeed * 40.0), comb(sf, uSeed * 40.0), comb(sf + 0.09, uSeed * 40.0)),
                   vec3(comb(sf - 0.09, uSeed * 40.0 + 71.3), comb(sf, uSeed * 40.0 + 71.3), comb(sf + 0.09, uSeed * 40.0 + 71.3)), breath);
  // a soft comb: enough to read as light through glass, not enough to be a pattern. On a
  // white page it shows a little more, because there the light has only its colour to be seen by.
  // The comb is of the glass: clear near it, and smoothed away far out.
  bow *= mix(vec3(1.0), mix(0.72 + 0.56 * fibre, 0.82 + 0.36 * fibre, uDark), (0.3 + 0.7 * exp(-out_ / (170.0 * big))) * uComb);

  // (There are no rays and no fans. Anything straight thrown out from the bar read as a
  // ray, and a ray is what ran into the edge of the picture and showed where it ended.)

  float ee = e * min(e, 1.15);
  // A soft glow of the light's own colours lies under the bar, with the shadow: blue at one
  // end through violet and pink to amber at the other, drifting a little. It is what makes
  // the grey of the shadow read as light held there rather than as dirt, and on a dark page
  // it is the only thing between the patches.
  float gt_ = clamp(q.x / (2.0 * h.x) + 0.5 + 0.12 * sin(uTime * 0.07 + uSeed * 5.0), 0.0, 1.0);
  vec3 glowC = across(gt_);
  float glowA = poolG * poolG * smoothstep(-0.4, 0.8, d0) * mix(0.5 + 0.5 * under, low, uUnder) * (1.0 - uEven) * smoothstep(0.0, 0.25, e);
  // (on a white page with no shadow, the light at rest needs a little more to be seen at all)
  float gainL = mix(1.8 * mix(1.5, 1.0, focus) * (1.0 + 0.7 * uVivid), 1.0, uDark);
  vec3 light = bow * (0.03 + 0.26 * ee) * gainL * mix(1.0, 0.6, uEven);
  light += vec3(spill);
  // Variation 3: a soft glow on the very edge of the bar, all the way round and a little
  // more along the lower edge. It is what is left of the light above the bar, and it is why
  // the bar reads as a solid thing lit from below and lifted by it. Plain light on a dark
  // page; on a white page, where plain light cannot show, a breath of the light's colours.
  float rimG = uUnder * exp(-max(dd, 0.0) / mix(9.0, 7.0, uDark)) * smoothstep(-0.5, 0.6, dd) * mix(0.55, 1.0, low) * (0.5 + 0.5 * focus);
  light += mix(vec3(1.0), across(gt_), mix(0.8, 0.3, uDark)) * rimG * mix(0.12, 0.07, uDark);
  light *= smoothstep(0.0, 0.25, e);                          // with no energy at all: the shadow, and no light

  // The picture fades out before its own edges, and the only thing drawn on the glass is the
  // shine on its rim.
  // Nothing cuts the light but the container it is in. The picture has far more room than
  // the light needs, so the light ends by itself; this only makes sure the last trace of it
  // is gone where the room ends, on a rounded outline. (It used to fade toward the four
  // sides of a much smaller canvas, and that square showed.)
  vec2 off_ = vec2(max(abs(q.x) - h.x, 0.0) / uPad.x, q.y > 0.0 ? max(q.y - h.y, 0.0) / uPad.z : max(-q.y - h.y, 0.0) / uPad.y);
  float fade = (1.0 - smoothstep(0.8, 1.0, sqrt(length(off_ * off_)))) * smoothstep(-2.4, -1.0, d0);
  float grain = (hash2(gl_FragCoord.xy) - 0.5) / 255.0;       // no banding in the soft parts

  if (uDark > 0.5) {
    // A dark page. Nothing has to be shaded for the light to show: it is added to the dark.
    // Each colour is drawn a little clear of the others, so the fringes read as red, gold,
    // green, blue and violet rather than as a pale wash, and the brightest parts stay white.
    float top = max(light.r, max(light.g, light.b));
    vec3 col = light * 3.0 - (top - light) * (0.5 + 1.1 * uVivid);
    col += glowC * glowA * (0.05 + 0.05 * e);
    col = max(col, vec3(0.0));
    col = (vec3(1.0) - exp(-col * 1.35)) * fade;               // bright, never flat white
    if (uWall > 0.5) {
      // A light page whose wall is darker than white (Expressive Prism; drawn as a dark page, so
      // the picture is the dark page's own). Composited as a light page is, over white, the light
      // is white where it is strongest, and white laid over a grey wall is the wall: the light
      // vanished and only its shade and a little colour were left. So the dark page's picture
      // (white light, its comb, hints of the spectrum) is laid over the wall as light: white where
      // it is strongest, its colours where one part of the spectrum lands alone, and round it the
      // pale shadow, so the light is brighter than the wall it lands on.
      float lW = max(col.r, max(col.g, col.b));
      vec3 hW = lW > 0.0 ? col / lW : vec3(1.0);
      // no blue (round 19: a blue tint read as "muddiness"; "Let's just avoid blue"): where the
      // light's colour leans blue or violet it is white light; the warm hues and green stay as hints
      hW = mix(hW, vec3(1.0), clamp(max(hW.b - max(hW.r, hW.g), (hW.b - hW.g) * 0.8) * 6.0, 0.0, 1.0));   // (violet and lavender too)
      hW = mix(vec3(1.0), hW, 0.74);              // bright white light with hints of the spectrum, never a tint
      float aL = clamp(lW * 2.8, 0.0, 1.0);
      // The bloom (round 20: "I can't see bright light... no white light at all... It feels like
      // muddy along with the existing gray background"). A broad wash of pure white floods in
      // from the glass the way the light goes, brightest where it comes in and fading across the
      // page; the textured light and its colours lie over it, and the grey of the wall is left
      // only as the shade round it ("use the gray to give a shadow so that you can make light
      // possibly visible there by throwing light at it").
      float reachB = 230.0 * S * uReach * (0.85 + 0.3 * focus);
      float bloom = exp(-max(d0, 0.0) / reachB) * (0.4 + 0.6 * under) * smoothstep(-2.0, 6.0, d0) * fade;
      float aB = clamp(bloom * uBloom, 0.0, 0.96);
      vec3 rgb = hW * aL + vec3(1.0) * aB * (1.0 - aL);
      float aA = aL + aB * (1.0 - aL);
      float sW = clamp(shade * 2.8, 0.0, 0.32) * fade * (1.0 - aA);
      float aW = aA + sW;
      gl_FragColor = vec4(rgb + vec3(0.17) * sW + grain * aW, aW);
      return;
    }
    col = max(col + grain, vec3(0.0));
    gl_FragColor = vec4(col, max(col.r, max(col.g, col.b)));
    return;
  }

  // The shadow is clean and a touch cool. Light is added on top of it first, so the rim and
  // the rays lift it back to white; only then, where one part of the spectrum lands alone, are
  // the others held back so that it reads as that colour.
  float top = max(light.r, max(light.g, light.b));
  float depth = 1.15 + 0.7 * uVivid;
  vec3 T = vec3(1.0) - (vec3(shade) + (vec3(1.0) - glowC) * glowA * (0.05 + 0.04 * e) + (top - light) * depth) + light * 1.14;
  T = clamp(T, 0.0, 1.0);
  T = mix(vec3(1.0), T, fade);
  T = min(T + grain, vec3(1.0));
  // Composited over white this is exactly T (premultiplied).
  float m = min(T.r, min(T.g, T.b));
  gl_FragColor = vec4(T - m, 1.0 - m);
}`;

  /* ---------- B: light inside a button ---------- */
  const FS_STONE = `
precision highp float;
uniform vec2 uRes;      // size of this picture, device px
uniform float uDpr;
uniform vec2 uSize;     // the button, CSS px
uniform float uRad;
uniform vec2 uPtr;      // where the pointer is on it (or where it was pressed), CSS px
uniform float uEnergy;  // the hover light
uniform float uTime;
uniform float uSeed;
uniform float uPress;   // 0..1: pressed, the light runs to the edge and is taken in
uniform vec2 uDir;      // the way it runs (unit)
uniform float uLen;     // how far it is to the edge that way, CSS px
uniform float uPale;    // 1: the button is a light surface, so light shows as a tint
uniform float uGain;    // 1 for the buttons that matter; a fraction for the others

const float PI = 3.14159265;
float sdRR(vec2 q, vec2 h, float r) { vec2 d = abs(q) - h + r; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r; }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// Fine rays around a point: a few thin ones, unevenly spaced, with no seam.
float spikes(float a, float ph) { return 0.6 * pow(0.5 + 0.5 * sin(a * 5.0 + ph), 10.0) + 0.4 * pow(0.5 + 0.5 * sin(a * 8.0 - ph * 1.3 + 1.7), 14.0); }

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 h = 0.5 * uSize;
  float d = sdRR(p - h, h, min(uRad, min(h.x, h.y)));          // below zero inside the button

  vec2 v = p - uPtr;
  float r = length(v);

  // HOVER: a quiet point of light under the pointer. It is there to be noticed, not watched:
  // Vinayak found a brighter one "very distracting".
  // the glass splits it a little: red to one side, blue to the other (more on a pale stone,
  // where the split is all there is to see)
  float split = 1.8 + 3.4 * uPale;
  vec3 core = exp(-0.5 * (pow(vec3(v.x) + vec3(-split, 0.0, split), vec3(2.0)) + vec3(v.y * v.y)) / 56.0);
  float bloom = exp(-r / 24.0);
  // a few fine rays around it, each a little split, turning slowly as the pointer moves
  float ang = atan(v.y, v.x);
  float ph = uSeed * 6.2832 + uPtr.x * 0.045 + uPtr.y * 0.06 + uTime * 0.06;
  vec3 ray = vec3(spikes(ang - 0.045, ph), spikes(ang, ph), spikes(ang + 0.045, ph)) * exp(-r / 20.0) * smoothstep(2.0, 10.0, r);
  // combed into fine lines, like every light in this system, and with one thin level streak
  // through the point, the mark a hard light leaves on polished stone
  float grainA = 0.5 * fract(sin(floor(ang * 38.0) * 12.9898 + uSeed * 31.0) * 43758.5453) + 0.5 * fract(sin(floor(ang * 91.0) * 78.233 + uSeed * 17.0) * 43758.5453);
  ray *= 0.55 + 0.9 * grainA;
  float glintS = exp(-abs(v.y) / 0.8) * exp(-abs(v.x) / 26.0);
  // and the edge of the stone catches it where it is near
  float rim = smoothstep(-3.0, -0.3, d) * exp(-r / 26.0);
  // (on a pale stone light shows as a tint, and a tint is far easier to see than light on black: there the hover is cut right down)
  vec3 hover = (core * 0.26 + vec3(0.86, 0.93, 1.0) * (bloom * 0.05 + glintS * 0.1) + ray * 0.14 + vec3(rim) * 0.2) * uEnergy * mix(1.0, 0.3, uPale * step(0.5, uGain));

  // PRESS: one pulse of light, from where it was pressed to the edge, one way.
  float pr = uPress, live = step(0.0005, pr) * step(pr, 0.9995);
  float go = 1.0 - pow(1.0 - pr, 2.6);                         // quick off the mark, slowing as it is taken in
  float al = dot(v, uDir), ac = dot(v, vec2(-uDir.y, uDir.x));
  // Glass slows blue more than red, so the pulse opens into its colours as it travels: red
  // runs ahead, blue falls behind, and the farther it goes the wider they stand apart.
  // (on a light surface they stay closer: far apart, each colour was a blob of its own)
  vec3 headAt = uLen * go * mix(vec3(1.0, 0.87, 0.74), vec3(1.0, 0.95, 0.9), uPale);
  float flight = sin(PI * go);                                 // it is longest in mid-flight
  float sA = 4.5 + (3.0 + 0.07 * uLen) * flight;
  float sC = mix(6.0, 3.4, go);                                // and thins as it is absorbed
  vec3 dA = (vec3(al) - headAt) / sA;
  vec3 pulse = exp(-0.5 * (dA * dA + vec3(ac * ac / (sC * sC))));
  // the pulse is a brush of fine lines that run the way it travels, with one bright thread at its heart
  float thread = 0.5 * fract(sin(floor(ac * 1.6 + 40.0) * 12.9898 + uSeed * 23.0) * 43758.5453) + 0.5 * fract(sin(floor(ac * 3.7 + 90.0) * 78.233 + uSeed * 7.0) * 43758.5453);
  pulse *= 0.6 + 0.8 * thread;
  pulse += exp(-abs(ac) / 0.7) * exp(-0.5 * dA * dA / 3.0) * 0.5;
  float absorb = exp(-0.8 * go) * pow(1.0 - pr, 0.8);          // the stone takes it in as it goes
  // the sudden point where it was pressed
  float ps = 6.5 + 5.0 * pr;
  float point = exp(-0.5 * r * r / (ps * ps)) * pow(1.0 - pr, 4.5) * 1.1;
  // for a moment the stone stays lit along the way it went
  float trail = exp(-0.5 * ac * ac / (sC * sC * 3.2)) * smoothstep(-7.0, 2.0, al) * (1.0 - smoothstep(headAt.g - 14.0, headAt.g + 2.0, al)) * pow(1.0 - pr, 2.2) * 0.15;
  // and the edge that takes it in catches it as it arrives
  vec2 e2 = p - (uPtr + uDir * uLen);
  float arrive = smoothstep(0.22, 0.52, pr) * (1.0 - smoothstep(0.58, 1.0, pr));
  float taken = exp(-0.5 * dot(e2, e2) / 90.0) * smoothstep(-5.0, -0.5, d) * arrive * 0.85;
  vec3 press = (pulse * absorb * 1.25 + vec3(point) + vec3(0.9, 0.95, 1.0) * (trail + taken)) * live;

  float inside = 1.0 - smoothstep(-0.6, 0.4, d);               // only inside the button
  float grain = (hash2(gl_FragCoord.xy) - 0.5) / 255.0;

  if (uPale > 0.5) {
    // A LIGHT SURFACE. It cannot be made brighter than it is, and drawn as a tint the pulse
    // was three blobs of colour drifting across ("it doesn't look like flash"). So here the
    // press is what it is on the dark stone, a flash of light that shoots to the edge and is
    // taken in, shown the only way white can show light: for the length of the press the
    // surface dips a shade, as a pressed thing does, and the pulse runs through that shade
    // as white, lifting it back, with a fine edge of colour where it leads and where it
    // trails. On a grey surface (the track of a segmented control) the white shows by itself.
    // How much of each is the surface's strength (uGain): a button most, a row or a card less.
    vec3 raw = (hover + press) * inside;
    float top = max(raw.r, max(raw.g, raw.b)), low = min(raw.r, min(raw.g, raw.b));
    float w = clamp(low * 2.6 + top * 0.35, 0.0, 1.0) * clamp(uGain * 3.2, 0.0, 1.0);      // the light itself
    vec3 hueP = (raw - low) / max(top - low, 0.0001);
    float af = clamp((top - low) * 1.6, 0.0, 1.0) * clamp(uGain * 2.0, 0.0, 0.7);          // its edge of colour
    float dip = 0.3 * uGain * smoothstep(0.0, 0.07, pr) * (1.0 - smoothstep(0.5, 1.0, pr)) * live * inside;
    vec3 Cf = mix(vec3(1.0), hueP, 0.8);
    gl_FragColor = vec4(vec3(w) + (1.0 - w) * Cf * af, w + (1.0 - w) * (af + (1.0 - af) * dip));
    return;
  }
  vec3 light = (hover + press) * uGain * inside;
  // the label on a dark stone is white: only the first instant of a press may outshine it
  light = min(light + grain, vec3(0.6 + 0.32 * pow(1.0 - pr, 4.0) * live));
  light = max(light, vec3(0.0));
  // premultiplied: over the dark stone it simply adds itself
  gl_FragColor = vec4(light, max(light.r, max(light.g, light.b)));
}`;

  let gl = null, glc = null, broken = false;
  const progs = {};
  function ready() {
    if (gl || broken) return !!gl;
    glc = document.createElement("canvas");
    gl = glc.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false });
    if (!gl) { broken = true; return false; }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    glc.addEventListener("webglcontextlost", (e) => { e.preventDefault(); broken = true; gl = null; });
    return true;
  }
  function program(kind) {
    if (progs[kind] !== undefined) return progs[kind];
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn("light:", gl.getShaderInfoLog(s)); return null; } return s; };
    const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, kind === "stone" ? FS_STONE : FS_PAGE);
    const prog = vs && fs && gl.createProgram();
    if (prog) { gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.bindAttribLocation(prog, 0, "a"); gl.linkProgram(prog); }
    if (!prog || !gl.getProgramParameter(prog, gl.LINK_STATUS)) { progs[kind] = null; return null; }
    const U = {};
    ["uRes", "uBox", "uRad", "uTime", "uEnergy", "uSeed", "uDpr", "uScale", "uL", "uPatch", "uShade", "uDark", "uEven", "uPad", "uPart", "uReach", "uPath", "uUnder", "uKnot", "uVivid", "uComb", "uRim", "uWall", "uBloom", "uRun", "uSize", "uPtr", "uPress", "uDir", "uLen", "uPale", "uGain"].forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });
    progs[kind] = { prog: prog, U: U };
    return progs[kind];
  }
  /* Draw one picture W by H CSS px with program `kind`, and copy it into cv. `set` sets the
     uniforms that are the picture's own. */
  function paint(kind, cv, ctx, W, H, o, set) {
    if (!ready()) return false;
    const pr = program(kind);
    if (!pr) return false;
    // a very large picture is drawn a little coarser, so its cost stays about the same
    const dpr = Math.min(2, window.devicePixelRatio || 1, o.maxPx ? Math.max(1, Math.sqrt(o.maxPx / (W * H))) : 2);
    const pw = Math.max(1, Math.round(W * dpr)), ph = Math.max(1, Math.round(H * dpr));
    if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; cv.style.width = W + "px"; cv.style.height = H + "px"; }
    if (glc.width < pw || glc.height < ph) { glc.width = Math.max(glc.width, pw); glc.height = Math.max(glc.height, ph); }
    const U = pr.U;
    gl.useProgram(pr.prog);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.viewport(0, 0, pw, ph);
    gl.uniform2f(U.uRes, pw, ph);
    gl.uniform1f(U.uDpr, dpr);
    gl.uniform1f(U.uTime, still() ? 4 : o.time);
    gl.uniform1f(U.uEnergy, o.e);
    gl.uniform1f(U.uSeed, o.seed);
    gl.uniform1f(U.uRad, o.radius);
    if (U.uRun) gl.uniform3fv(U.uRun, runNow());
    set(U);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    ctx.clearRect(0, 0, pw, ph);
    ctx.drawImage(glc, 0, glc.height - ph, pw, ph, 0, 0, pw, ph);
    return true;
  }
  // The Prism gradient for the page as it is now, read from the tokens (RN.runFloats, ui.js)
  // and kept until the system or the mode changes. The numbers below are only what is drawn
  // if the tokens cannot be read (a page with no Prism styles): the light-mode tokens.
  const RUN_FALLBACK = new Float32Array([0.663, 0.482, 1, 0.435, 0.529, 1, 0.247, 0.784, 0.894, 0.31, 0.816, 0.439, 0.941, 0.788, 0.235, 1, 0.588, 0.333, 1, 0.435, 0.451]);
  let runKept = null;
  const runNow = () => runKept || (runKept = (RN.runFloats && RN.runFloats()) || RUN_FALLBACK);
  const radiusOf = (el) => parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  const unit = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  const t0 = performance.now();

  /* ---------- A: panes that keep their light ---------- */
  // How much room the picture has beyond the glass at scale 1: some above, a lot beside and
  // below. It is more than the light ever uses, so the light is never seen to end at the
  // picture's edge. Where the container is nearer than this, the container is the edge.
  const PAD = { t: 160, x: 470, b: 580 };
  // The shadow under the glass: 1 is the soft one, 0 none at all. (It was switched off for a
  // round, to see the light with no grey under it; the light was too hard to see, so it is
  // back, soft and well spread: round 17, 20 November 2026.)
  const SHADOW = 1;
  const RIM = 8;       // room round the glass in the rim's own picture
  // Which variation of the light a pane throws (Prism Light has three, picked in the Test UI:
  // RN.state.variant). 1: patches, with nothing between them. 2: the same patches at a regular
  // beat, and a faint leak of the light all the way round the bar (uPath in the shader).
  // 3: variation 2's steady patches and leak, but all of it under the bar, like a drop shadow,
  // with a soft glow on the bar's edges (uUnder). Its patches are shorter, so that two or
  // three of them are always under the bar.
  const variantOf = () => (RN.state && +RN.state.variant) || 1;
  const items = new Set();
  // The nearest ancestor that cuts off whatever leaves it.
  function clipOf(el) {
    for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      const o = getComputedStyle(p);
      if (o.overflowY !== "visible" || o.overflowX !== "visible") return p;
    }
    return null;
  }
  function drawPage(cv, ctx, W, H, pl, pt, w, h, o) {
    return paint("page", cv, ctx, W, H, o, (U) => {
      gl.uniform4f(U.uBox, pl, pt, w, h);
      gl.uniform1f(U.uScale, o.scale);
      gl.uniform2f(U.uL, o.lx, o.ly);
      gl.uniform1f(U.uPatch, o.patch);
      gl.uniform1f(U.uShade, o.shade);
      gl.uniform1f(U.uDark, o.dark || o.wall ? 1 : 0);
      gl.uniform1f(U.uEven, o.even ? 1 : 0);
      gl.uniform3f(U.uPad, o.padX, o.padT, o.padB);
      gl.uniform1f(U.uPart, o.part || 0);
      gl.uniform1f(U.uReach, o.reach || 1);
      gl.uniform1f(U.uPath, o.path || 0);
      gl.uniform1f(U.uUnder, o.under || 0);
      gl.uniform1f(U.uKnot, o.knot || 520);
      gl.uniform1f(U.uVivid, o.vivid || 0);
      gl.uniform1f(U.uComb, o.comb == null ? 1 : o.comb);
      gl.uniform4f(U.uRim, o.spin || 1, o.rimK || 1, o.rimW || 1, o.rimMode || 0);
      gl.uniform1f(U.uWall, o.wall ? 1 : 0);
      gl.uniform1f(U.uBloom, o.bloom || 0);
    });
  }
  function drawPane(it) {
    const el = it.el, cw = el.offsetWidth, ch = el.offsetHeight;
    if (!cw || !ch) return;
    const s = it.scale, px = PAD.x * s, pt = PAD.t * s, pb = PAD.b * s;
    // The light stands straight above and sways a little to either side, slowly. (It used to
    // lean one way, which wrapped the picture round the right end of the glass and never the
    // left: that is where the "weird lines" and "sharp corners" were.)
    // (In variations 2 and 3 it stands still: there the only movement is the light going along its path.)
    const vr = variantOf(), v2 = vr >= 2;
    const L = v2 ? [0, 1] : unit(0.13 * Math.sin(it.clock * 0.37) + 0.05 * Math.sin(it.clock * 0.83 + 1), 1);
    // The only thing that cuts the light is the container the glass is in (the page's panel,
    // a card): the picture is drawn as far as that and no farther, and the container's own
    // rounded edge does the cutting. No mask of its own.
    let l = px, r = px, t = pt, b = pb;
    if (it.clip === undefined || (it.clip && !it.clip.isConnected)) it.clip = clipOf(el);
    if (it.clip) {
      const a = el.getBoundingClientRect(), k = a.width / cw || 1, c = it.clip.getBoundingClientRect();
      l = Math.min(l, Math.max(0, Math.ceil((a.left - c.left) / k)));
      r = Math.min(r, Math.max(0, Math.ceil((c.right - a.right) / k)));
      t = Math.min(t, Math.max(0, Math.ceil((a.top - c.top) / k)));
      b = Math.min(b, Math.max(0, Math.ceil((c.bottom - a.bottom) / k)));
    }
    it.cv.style.left = -l + "px"; it.cv.style.top = -t + "px";
    const dark = darkPage();
    const o = {
      radius: Math.min(it.radius != null ? it.radius : radiusOf(el), cw / 2, ch / 2), e: it.e, seed: it.seed, scale: s, lx: L[0], ly: L[1], patch: s < 0.7 ? 0.3 : 1,
      shade: SHADOW * (0.45 + 0.55 * Math.min(1, it.e)), spin: it.spin, rimK: it.rimK, rimW: it.rimW, rimMode: it.rimMode, time: it.clock, dark: dark, even: it.even, padX: px, padT: pt, padB: pb, path: v2 ? 1 : 0, under: vr === 3 ? 1 : 0, knot: vr === 3 ? 380 : 520
    };
    // The light is soft and very large, so it is drawn coarse. The shine on the rim is a
    // hair's width, so it is drawn alone, sharp, on a picture that is hardly larger than the glass.
    // (rimOnly: a pane in Expressive Prism throws no light of its own, the page has one source
    // already; it keeps the stroke and the shine of a selected bar)
    if (it.rimOnly) { if (it.cv.width > 1) { it.cv.width = 1; it.cv.height = 1; } }
    else drawPage(it.cv, it.ctx, cw + l + r, ch + t + b, l, t, cw, ch, Object.assign({ maxPx: 1.9e6 }, o));
    it.rim.style.left = -RIM + "px"; it.rim.style.top = -RIM + "px";
    drawPage(it.rim, it.rctx, cw + RIM * 2, ch + RIM * 2, RIM, RIM, cw, ch, Object.assign({ part: 1 }, o));
    it.drawn = it.e; it.size = sizeOf(it); it.dark = dark;
  }
  // what the picture's size depends on: the glass and the container round it
  const sizeOf = (it) => it.el.offsetWidth + "x" + it.el.offsetHeight + (it.clip ? ":" + it.clip.clientWidth + "x" + it.clip.clientHeight : "");
  // The energy a pane asks for by itself.
  function wanted(it) {
    if (it.held != null) return it.held;
    const el = it.el;
    if (el.closest(".is-thinking")) return 1.5;
    if (el.matches(":focus-within") || el.classList.contains("is-focus")) return 1.0;
    // No step for the pointer: Vinayak found the change between rest and hover "a lot of
    // movement". A pane has its light at rest, and more of it, moving faster, with the focus.
    return it.rest;
  }

  /* ---------- B: light in a button ---------- */
  const stones = new Map();    // el -> { cv, ctx, e, want, x, y, tx, ty, seed, press, drift, pale, gain }
  function stoneFor(el, o) {
    let it = stones.get(el);
    if (!it) {
      const cv = document.createElement("canvas");
      cv.className = "pz-inner";
      cv.setAttribute("aria-hidden", "true");
      // under the label, over the button's own colour, and cut to its shape
      cv.style.cssText = "position:absolute;z-index:-1;pointer-events:none;max-width:none;border-radius:inherit;left:" + -el.clientLeft + "px;top:" + -el.clientTop + "px;";
      // the button has to hold it: its own layer, and a place to measure from
      const kept = { position: el.style.position, isolation: el.style.isolation };
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      el.style.isolation = "isolate";
      el.insertBefore(cv, el.firstChild);
      it = { cv: cv, ctx: cv.getContext("2d"), e: 0, want: 0, x: null, y: null, tx: 0, ty: 0, seed: Math.random(), press: null, drift: false, pale: false, gain: 1, kept: kept };
      stones.set(el, it);
    }
    if (o) { if (o.pale != null) it.pale = !!o.pale; if (o.gain != null) it.gain = o.gain; }
    return it;
  }
  function dropStone(el, it) {
    it.cv.remove();
    el.style.position = it.kept.position; el.style.isolation = it.kept.isolation;
    stones.delete(el);
  }
  function local(el, cx, cy) {
    const r = el.getBoundingClientRect(), k = el.offsetWidth ? r.width / el.offsetWidth : 1;   // a zoomed or scaled page
    return [(cx - r.left) / k, (cy - r.top) / k];
  }
  /* Which way a pressed light runs, and how far it is to the edge that way. It takes the
     nearer end: pressed left of the middle it runs left, pressed right it runs right, and it
     leans up or down with where it was pressed. Pressed on the middle itself, chance decides.
     A long button sends it along its length; a round one, straight out from its centre. */
  function route(el, x, y) {
    const w = el.offsetWidth, h = el.offsetHeight, long = w > h * 1.5;
    let nx = (x - w / 2) / (w / 2), ny = (y - h / 2) / (h / 2);
    let dx, dy;
    if (long) {
      if (Math.abs(nx) < 0.14) nx = Math.random() < 0.5 ? -0.5 : 0.5;
      dx = nx * w; dy = ny * h * 0.45;
    } else if (Math.hypot(nx, ny) < 0.2) {
      const a = Math.random() * Math.PI * 2; dx = Math.cos(a); dy = Math.sin(a);
    } else { dx = nx * w; dy = ny * h; }
    const a = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.5;       // a little chance in it
    dx = Math.cos(a); dy = Math.sin(a);
    const rad = Math.min(radiusOf(el), w / 2, h / 2);
    const sd = (px, py) => { const qx = Math.abs(px - w / 2) - w / 2 + rad, qy = Math.abs(py - h / 2) - h / 2 + rad; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad; };
    let len = 0;
    while (len < 800 && sd(x + dx * len, y + dy * len) < -1) len += 1;
    return { dx: dx, dy: dy, len: Math.max(len, 8) };
  }
  function drawStone(el, it, now) {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !h) return false;
    let press = 0, dx = 1, dy = 0, len = 8;
    if (it.press) {
      // quick: a short way is over in a third of a second, the longest in two thirds
      press = Math.min(1, (now - it.press.born) / it.press.ms);
      dx = it.press.dx; dy = it.press.dy; len = it.press.len;
      if (press >= 1) it.press = null;
    }
    return paint("stone", it.cv, it.ctx, w, h, { radius: Math.min(radiusOf(el), w / 2, h / 2), e: it.e, seed: it.seed, time: (now - t0) / 1000 }, (U) => {
      gl.uniform2f(U.uSize, w, h);
      gl.uniform2f(U.uPtr, it.x, it.y);
      gl.uniform1f(U.uPress, press);
      gl.uniform2f(U.uDir, dx, dy);
      gl.uniform1f(U.uLen, len);
      gl.uniform1f(U.uPale, it.pale ? 1 : 0);
      gl.uniform1f(U.uGain, it.gain);
    });
  }

  let raf = 0, lastFrame = 0;
  function frame(now) {
    raf = 0;
    const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;
    let moving = false;
    const dark = darkPage();
    items.forEach((it) => {
      if (!it.el.isConnected) { items.delete(it); return; }
      if (!it.seen) return;
      const want = wanted(it);
      const d = want - it.e;
      it.e = Math.abs(d) < 0.004 ? want : it.e + d * 0.085;
      // A resting pane is still. An awake one drifts slowly; a working one moves.
      const alive = !still() && (it.e !== want || it.e > 0.5);
      // slow at rest, about twice as quick with the focus, quicker again while AI works
      // (Expressive Prism's prompt, rimOnly: while AI reasons its shines run several times as fast,
      // so it is seen to work, and ease back as the energy settles: round 18. On a light page far
      // less: there it was "too intense and it's too fast", round 19)
      if (alive) it.clock += dt * (0.6 + 0.86 * Math.max(0, it.e - 0.6)) * (it.rimOnly ? 1 + (dark ? 5 : 1.6) * Math.max(0, it.e - 1) : 1);
      // Expressive Prism's prompt (rimOnly): the angle its glow's colours stand at (--px-turn, read
      // by prism.x.css), going round slowly with the focus and clearly while AI reasons, easing
      // between the two with the energy, as Gemini's does (round 20)
      if (it.rimOnly && alive) { it.turn = ((it.turn == null ? it.seed * 360 : it.turn) + dt * (10 + 130 * Math.max(0, it.e - 1))) % 360; it.el.style.setProperty("--px-turn", it.turn.toFixed(2) + "deg"); }
      const resized = it.size !== sizeOf(it);
      // at rest it is slow and always on screen, so it is drawn every other frame
      it.skip = alive && it.e === want && it.e < 0.8 && !resized && it.dark === dark ? !it.skip : false;
      if ((alive && !it.skip) || resized || it.drawn !== it.e || it.dark !== dark) drawPane(it);
      if (alive) moving = true;
    });
    stones.forEach((it, el) => {
      if (it.drift) { const w = el.offsetWidth, t = (now - t0) / 1000; it.tx = w * (0.5 + 0.34 * Math.sin(t * 1.1)); it.ty = el.offsetHeight * (0.5 + 0.12 * Math.sin(t * 1.7)); }
      if (it.x == null) { it.x = it.tx; it.y = it.ty; }
      if (!it.press) { it.x += (it.tx - it.x) * 0.3; it.y += (it.ty - it.y) * 0.3; }                // it follows the pointer, a breath behind
      it.e += (it.want - it.e) * (it.want > it.e ? 0.14 : 0.1);
      const gone = !el.isConnected || (!it.press && it.want === 0 && it.e < 0.012) || !drawStone(el, it, now);
      if (gone) { dropStone(el, it); return; }
      moving = true;
    });
    if (moving && !document.hidden) raf = requestAnimationFrame(frame); else lastFrame = 0;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  const seen = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { items.forEach((it) => { if (it.el === en.target) it.seen = en.isIntersecting; }); });
    kick();
  }, { rootMargin: "160px" }) : null;
  const sized = "ResizeObserver" in window ? new ResizeObserver(kick) : null;
  ["pointerover", "pointerout", "focusin", "focusout"].forEach((t) => document.addEventListener(t, () => { if (items.size) kick(); }, { passive: true }));
  document.addEventListener("visibilitychange", kick);

  RN.light = {
    attach(el, o) {
      o = o || {};
      let it = null;
      items.forEach((x) => { if (x.el === el) it = x; });
      if (!it) {
        const mk = (cls) => { const c = document.createElement("canvas"); c.className = cls; c.setAttribute("aria-hidden", "true"); c.style.cssText = "position:absolute;z-index:-1;pointer-events:none;max-width:none;"; return c; };
        const cv = mk("pz-light"), rim = mk("pz-light pz-light-rim");
        el.insertBefore(rim, el.firstChild);
        el.insertBefore(cv, rim);                                   // the light, then the shine on the rim over it
        it = { el: el, cv: cv, ctx: cv.getContext("2d"), rim: rim, rctx: rim.getContext("2d"), e: 0, clock: Math.random() * 30, drawn: -1, size: "", seen: !seen, held: null, seed: Math.random() };
        items.add(it);
        if (seen) seen.observe(el);
        if (sized) sized.observe(el);
      }
      it.radius = o.radius != null ? o.radius : null;
      it.rest = o.rest != null ? o.rest : 0;
      it.scale = o.scale != null ? o.scale : 1;
      it.even = !!o.even;
      if (it.rimOnly !== !!o.rimOnly) { it.rimOnly = !!o.rimOnly; it.drawn = -1; }
      // the shine on the rim: how fast it goes round, how bright and how wide (1 each: Prism Light's)
      it.spin = o.spin || 1; it.rimK = o.rimK || 1; it.rimW = o.rimW || 1; it.rimMode = o.rimMode || 0;
      if (o.seed != null) it.seed = o.seed;
      kick();
      return {
        set(v) { it.held = v; kick(); },
        auto() { it.held = null; kick(); },
        destroy() { items.delete(it); if (seen) seen.unobserve(el); if (sized) sized.unobserve(el); it.cv.remove(); it.rim.remove(); }
      };
    },
    has(el) { let yes = false; items.forEach((x) => { if (x.el === el) yes = true; }); return yes; },
    // Take the light off one pane (Expressive Prism's prompt has a light of its own, in CSS).
    detach(el) { items.forEach((it) => { if (it.el === el) { items.delete(it); if (seen) seen.unobserve(el); if (sized) sized.unobserve(el); it.cv.remove(); it.rim.remove(); } }); },
    /* C. LIGHT THROWN ACROSS A WHOLE PAGE (Expressive Prism, system/js/scene.js). The very
       picture of A, thrown by a round piece of glass (a crystal) much larger than a prompt
       bar, onto the page behind the app, drawn into `cv` (a 2D canvas the size of the window).
       The scene says where the glass is and how far its light goes; the patches, the comb,
       the spectrum, the drift and the opening with the energy are A's own.
         o: { W, H (CSS px), x, y (the glass's centre), w, h, r (its size and corner radius;
              with no w and h it is a disc of radius r), lx, ly (the way the light travels),
              scale, reach, e (energy), time (seconds), seed, shade } */
    throwOn(cv, o) {
      if (!cv || !o) return false;
      const ctx = cv._lightCtx || (cv._lightCtx = cv.getContext("2d"));
      const far = 1e5, w = o.w || 2 * o.r, h = o.h || 2 * o.r;
      return drawPage(cv, ctx, o.W, o.H, o.x - w / 2, o.y - h / 2, w, h, {
        radius: Math.min(o.r, w / 2, h / 2), e: o.e, seed: o.seed, scale: o.scale || 1, reach: o.reach || 1, knot: o.knot || 520, vivid: o.vivid || 0, comb: o.comb == null ? 1 : o.comb, lx: o.lx, ly: o.ly, patch: 1,
        shade: o.shade == null ? 0.5 : o.shade, time: o.time, dark: darkPage(), wall: !!o.wall && !darkPage(), bloom: o.bloom || 0, even: false, padX: far, padT: far, padB: far, maxPx: o.maxPx || 1.6e6
      });
    },
    // B. The pointer is over one of the buttons that matter: the stone lights from within,
    // under the pointer. With no position, the light drifts across by itself (an AI button
    // that is working). o: { pale, gain }.
    inside(el, cx, cy, o) {
      if (still() || !el) return;
      const it = stoneFor(el, o);
      if (cx == null) it.drift = true;
      else { const p = local(el, cx, cy); it.tx = p[0]; it.ty = p[1]; it.drift = false; }
      it.want = 1;
      kick();
    },
    outside(el) { const it = stones.get(el); if (it) { it.want = 0; it.drift = false; kick(); } },
    // Pressed: a sudden bright point where it was pressed, which runs one way to the nearer
    // end of the button and is taken in by its edge. Nothing leaves the button. o: { pale, gain }.
    press(el, cx, cy, o) {
      if (still() || !el) return;
      const it = stoneFor(el, o), p = local(el, cx, cy);
      it.x = it.tx = p[0]; it.y = it.ty = p[1];
      const way = route(el, p[0], p[1]);
      it.press = { born: performance.now(), dx: way.dx, dy: way.dy, len: way.len, ms: Math.max(340, Math.min(660, 300 + way.len * 3.2)) * (RN.light.slow || 1) };      // RN.light.slow = 10 to watch one frame by frame
      kick();
    },
    // Take the light off everything (a page does this when Prism is switched off).
    clear() {
      items.forEach((it) => { if (seen) seen.unobserve(it.el); if (sized) sized.unobserve(it.el); it.cv.remove(); it.rim.remove(); });
      items.clear();
      stones.forEach((it, el) => dropStone(el, it));
    },
    // Light or dark has changed: every picture is drawn again for the page it now lands on.
    refresh() { runKept = null; items.forEach((it) => { it.drawn = -1; }); kick(); },
    kick: kick
  };
})();
