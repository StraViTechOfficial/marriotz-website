// Makes the hero's background video from the photographs in source/hero-video (each with a .depth.png beside it).
// A camera moves slowly through each photo: near things move more than far ones.
// Shots with steel lattice use "plane" in place of the depth picture: the camera moves past a tilted plane, which keeps every straight line straight. The last shot fades into the first, so it loops.
// Run: LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu node tools/hero-video.cjs <out.mp4> [test: frame times in seconds, e.g. 1,5,9]
const { chromium } = require("/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright");
const fs = require("fs"), path = require("path"), { spawn } = require("child_process");
const exe = "/home/muqsit/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const SRC = path.join(__dirname, "../source/hero-video");
const FPS = 30, HOLD = 4.2, FADE = 0.7, W = 1920, H = 1080;
// x, y: centre of the crop (0 to 1) · zoom: crop tightness · move: sideways and up camera travel · push: travel forward · sat, gain: grade · plane: depth at the centre, change left to right, change top to bottom
const SHOTS = [
  { f: "1-towers", x: 0.5, y: 0.5, zoom: 1.12, move: [0.06, 0.02], push: 0.13, sat: 0.7, gain: 0.85, plane: [0.5, 0.35, 0.3] },
  { f: "2-yard", x: 0.5, y: 0.42, zoom: 1.12, move: [-0.06, 0], push: 0.12, sat: 0.55, gain: 0.64, plane: [0.5, 0.45, 0.3] },
  { f: "3-crane", x: 0.5, y: 0.47, zoom: 1.08, move: [0.025, 0.012], push: 0.04, sat: 0.6, gain: 0.66 },
  { f: "4-breakers", x: 0.5, y: 0.5, zoom: 1.12, move: [-0.07, 0], push: 0.12, sat: 0.5, gain: 0.58, plane: [0.5, 0.5, 0.3] },
  { f: "5-panel", x: 0.5, y: 0.5, zoom: 1.08, move: [0.025, 0], push: 0.05, sat: 0.65, gain: 0.68 },
];
const TOTAL = HOLD * SHOTS.length;

const setup = async ({ shots, W, H }) => {
  const c = document.createElement("canvas"); c.width = W; c.height = H; document.body.append(c);
  const gl = c.getContext("webgl2", { preserveDrawingBuffer: true, antialias: false, alpha: false });
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, `#version 300 es
in vec2 a; out vec2 v; void main(){ v=a; gl_Position=vec4(a,0.,1.); }`));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D img, dep; uniform vec2 centre, span, shift; uniform float push, alpha, sat, gain; uniform vec4 plane;
float depth(vec2 q){ return plane.w>.5 ? clamp(plane.x+dot(plane.yz,q-.5),0.,1.) : texture(dep,q).r; }
vec2 src(float d){ vec2 q=(v*vec2(1.,-1.)*.5 - shift*(d-.35)) / (1.+push*(.35+d)); return centre + q*span; }
void main(){
  const float N=48.; float s=1., prev=1.; vec2 q=src(0.);
  for(float i=0.;i<=N;i++){ s=1.-i/N; if(depth(src(s))>=s){ float a=s,b=prev; for(int k=0;k<5;k++){ float m=(a+b)*.5; if(depth(src(m))>=m) a=m; else b=m; } s=a; break; } prev=s; }
  q=src(s);
  vec3 c=texture(img,q).rgb;
  float l=dot(c,vec3(.2126,.7152,.0722));
  c=mix(vec3(l),c,sat)*gain;
  c=mix(c, c*c*(3.-2.*c), .35);                    // a little contrast
  c=mix(c*vec3(.90,.98,1.08), c, smoothstep(.0,.55,l)); // cool shadows, so five cameras look like one
  o=vec4(c,alpha);
}`));
  gl.linkProgram(p); gl.useProgram(p);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(p, "a"), 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  const load = async (u) => { const i = new Image(); i.src = u; await i.decode(); return i; };
  const tex = (i) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); return t; };
  const S = [];
  for (const s of shots) {
    const i = await load(s.img), d = await load(s.dep), ar = i.width / i.height, out = W / H;
    const span = ar > out ? [out / ar, 1] : [1, ar / out];
    S.push({ ...s, t: tex(i), d: tex(d), span: span.map((n) => n / s.zoom) });
  }
  const u = (n) => gl.getUniformLocation(p, n);
  window.draw = (list) => {
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    for (const { i, k, a } of list) { // k runs from 0 to 1 over the shot
      const s = S[i];
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, s.t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, s.d);
      gl.uniform1i(u("img"), 0); gl.uniform1i(u("dep"), 1);
      gl.uniform2f(u("centre"), s.x, s.y); gl.uniform2f(u("span"), ...s.span); gl.uniform2f(u("shift"), s.move[0] * (k - 0.5) * 2, s.move[1] * (k - 0.5) * 2);
      gl.uniform4f(u("plane"), ...(s.plane || [0, 0, 0]), s.plane ? 1 : 0); gl.uniform1f(u("push"), s.push * k); gl.uniform1f(u("alpha"), a); gl.uniform1f(u("sat"), s.sat); gl.uniform1f(u("gain"), s.gain);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    return c.toDataURL("image/jpeg", 0.96).slice(23);
  };
};

const at = (t) => {
  const n = SHOTS.length, i = Math.floor(t / HOLD) % n, into = t - Math.floor(t / HOLD) * HOLD, len = HOLD + FADE;
  const list = [{ i, k: (into + 0) / len, a: 1 }]; // each shot starts at its own cut and runs on under the next one's fade
  if (into < FADE) { const x = into / FADE; list.unshift({ i: (i - 1 + n) % n, k: (into + HOLD) / len, a: 1 }); list[1].a = x * x * (3 - 2 * x); }
  return list;
};

(async () => {
  const [, , out, test] = process.argv;
  const url = (f) => `data:image/${f.endsWith("png") ? "png" : "jpeg"};base64,` + fs.readFileSync(path.join(SRC, f)).toString("base64");
  const browser = await chromium.launch({ executablePath: exe, args: ["--use-gl=angle", "--use-angle=swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage();
  await page.evaluate(setup, { W, H, shots: SHOTS.map((s) => ({ ...s, img: url(s.f + ".jpg"), dep: url(s.f + ".depth.png") })) });
  if (test) {
    for (const t of test.split(",")) fs.writeFileSync(`${out}-${t}.jpg`, Buffer.from(await page.evaluate((l) => window.draw(l), at(+t)), "base64"));
  } else {
    const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", FPS, "-i", "-", "-c:v", "libx264", "-crf", "14", "-preset", "medium", "-pix_fmt", "yuv420p", out], { stdio: ["pipe", "inherit", "inherit"] });
    for (let f = 0; f < Math.round(TOTAL * FPS); f++) {
      const ok = ff.stdin.write(Buffer.from(await page.evaluate((l) => window.draw(l), at(f / FPS)), "base64"));
      if (!ok) await new Promise((r) => ff.stdin.once("drain", r));
    }
    ff.stdin.end(); await new Promise((r) => ff.on("close", r));
  }
  await browser.close();
})().catch((e) => { console.error(String(e).slice(0, 900)); process.exit(1); });
