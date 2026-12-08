/* The light inside the hero's objects (never the page).
   One small WebGL canvas draws a square of crystal surface: a pearl body cut into facets, with slow
   folds of the Prism's light curling through and bending at every cut. The cuts are soft bevels. home.js copies that square into each object and
   masks it to the object's shape.
   Colours come from the Prism tokens (--pz-p1..7). window.Diamond = { ok, frame(t, seed) -> canvas }. */
(function () {
  const root = document.documentElement;
  const canvas = document.createElement("canvas");
  const SIZE = 512; canvas.width = canvas.height = SIZE;
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false, preserveDrawingBuffer: true, powerPreference: "low-power" });
  window.Diamond = { ok: false };
  if (!gl) return;
  const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  const FS = `
precision highp float;
uniform vec2 uRes; uniform float uT; uniform float uSeed; uniform vec2 uPtr;
uniform vec3 uC[7];
float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 h2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h1(i), h1(i + vec2(1., 0.)), f.x), mix(h1(i + vec2(0., 1.)), h1(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.; a *= .5; } return s; }
vec3 pal(float t){ t = fract(t) * 7.; float i = floor(t), f = t - i; f = f * f * (3. - 2. * f);
  vec3 a = uC[0], b = uC[1];
  if (i > .5) { a = uC[1]; b = uC[2]; } if (i > 1.5) { a = uC[2]; b = uC[3]; } if (i > 2.5) { a = uC[3]; b = uC[4]; }
  if (i > 3.5) { a = uC[4]; b = uC[5]; } if (i > 4.5) { a = uC[5]; b = uC[6]; } if (i > 5.5) { a = uC[6]; b = uC[0]; }
  return mix(a, b, f); }
vec2 swirl(vec2 p, float t){
  vec2 q = vec2(fbm(p + vec2(0., t * .06)), fbm(p + vec2(5.2, 1.3) - t * .05));
  vec2 r = vec2(fbm(p + 3.2 * q + vec2(1.7, 9.2) + t * .04), fbm(p + 3.2 * q + vec2(8.3, 2.8) - t * .03));
  return vec2(fbm(p + 3.4 * r), length(q - .5) + r.x);
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes, p = uv - .5 + uSeed * vec2(3.1, 1.7);
  // the cut: cells, each cut again into triangles fanning from its centre, like a brilliant's crown
  vec2 g = p * 6.2;
  vec2 ic = floor(g), fc = fract(g), id = vec2(0.), ctr = vec2(0.);
  float d1 = 9., d2 = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(float(x), float(y)), c = o + .12 + .76 * h2(ic + o) - fc;
    float d = dot(c, c);
    if (d < d1) { d2 = d1; d1 = d; id = ic + o; ctr = c; } else if (d < d2) { d2 = d; }
  }
  float edge = sqrt(d2) - sqrt(d1), r = sqrt(d1);
  float hN = h1(id + 1.9), N = 5. + floor(hN * 3.);
  float aa = (atan(-ctr.y, -ctr.x) / 6.2832 + hN) * N, k = floor(aa), sfr = fract(aa);
  float spoke = min(sfr, 1. - sfr) * r * 6.2832 / N;
  vec2 fid = id + k * vec2(.37, 1.13);
  vec2 n = h2(fid + 3.7) - .5;                       // this facet's tilt
  // each facet bends the light inside by its own tilt: the swirl carries on, broken at every cut
  vec2 q = p + n * .11;
  vec2 sw = swirl(q * 2.2 + uPtr * .25, uT);
  float lit = mix(1.15, .6, clamp(uv.x * .6 + (1. - uv.y) * .4, 0., 1.));
  float face = mix(.62, 1.3, h1(fid + 7.3)) * mix(.82, 1.12, h1(fid) > .5 ? sfr : 1. - sfr);   // some faces turned to the light, some away
  vec3 pearl = vec3(.80, .78, .97);
  vec3 col = pearl * .22 * lit * face;
  float fold = pow(max(0., sin(sw.x * 12.566 + n.x * 2.5 + uT * .2)), 3.);
  vec3 hue = mix(pal(sw.y * .9 + n.y * .25 + uT * .02), vec3(1.), .1);
  col += hue * fold * .85 * lit * face;
  col += vec3(1.) * pow(fold, 6.) * .32 * face;
  vec2 sp = swirl(q * 2.0 + 4., uT * 1.2);
  float rib = pow(abs(sin(sp.x * 9.42 + sp.y * 2.)), 6.);
  col += pal(sp.y * 1.3 + .3) * rib * .34 * lit * face;
  // the cuts themselves: a soft bright bevel, not a drawn line
  float bev = max(1. - smoothstep(0., .07, edge), (1. - smoothstep(0., .04, spoke)) * .7);
  col += vec3(.92, .92, 1.) * bev * bev * .16;
  col = min(col, vec3(1.));
  float mx = max(col.r, max(col.g, col.b));
  float al = clamp(mx * 1.15 + .12, 0., 1.);
  gl_FragColor = vec4(col * (al / max(mx, al)), al);
}`;
  function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn("diamond:", gl.getShaderInfoLog(s)); return null; } return s; }
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return;
  const prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(prog, n);
  const uT = U("uT"), uSeed = U("uSeed"), uPtr = U("uPtr"), uC = U("uC");
  gl.uniform2f(U("uRes"), SIZE, SIZE); gl.viewport(0, 0, SIZE, SIZE); gl.clearColor(0, 0, 0, 0);
  function colours() {
    const cs = getComputedStyle(root), out = [];
    for (let i = 1; i <= 7; i++) { const m = /^#([0-9a-f]{6})$/i.exec(cs.getPropertyValue("--pz-p" + i).trim()), h = m ? m[1] : "ffffff"; out.push(parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255); }
    gl.uniform3fv(uC, new Float32Array(out));
  }
  colours();
  new MutationObserver(colours).observe(root, { attributes: true, attributeFilter: ["data-look", "data-theme"] });
  window.Diamond = {
    ok: true, size: SIZE,
    frame(t, seed, px, py) {
      gl.uniform1f(uT, t); gl.uniform1f(uSeed, seed || 0); gl.uniform2f(uPtr, px || 0, py || 0);
      gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return canvas;
    }
  };
})();
