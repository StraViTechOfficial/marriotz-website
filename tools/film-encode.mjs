// Turns the founder's Home film into what the site serves: public/video/film3*. Use: node tools/film-encode.mjs <film.mov> <empty work folder>
// The picture is his, untouched, but for the loop: the film ends by fading into an older opening shot, so every repeat jumped. That fade is
// remade from the held logo into this film's own first half second, and the loop starts just after it. The still is that first frame.
// A new film: check END, and give the files a new name (browsers keep them 30 days).
import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import { mkdirSync, readdirSync, statSync } from "node:fs";
import { promisify } from "node:util";
import { resolve } from "node:path";
const sharp = createRequire(import.meta.url)("sharp"), run = promisify(execFile);
const [src, work] = process.argv.slice(2).map((p) => resolve(p)), out = resolve(import.meta.dirname, "../public/video");
const FADE = 15, END = 970; // frames, at 30 a second: length of the loop's fade; the frame where the film's own last fade begins
const ff = (...a) => run("ffmpeg", ["-nostdin", "-v", "error", "-y", ...a], { maxBuffer: 1e8 });
const RGB = "scale=in_color_matrix=bt709:in_range=tv,format=rgb24";
const TAG = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"];
mkdirSync(work, { recursive: true });

const master = `${work}/master.mp4`, PIX = "setpts=PTS-STARTPTS,format=yuv420p,setsar=1";
await ff("-i", src, "-filter_complex", `[0:v]fps=30,split=3[a][b][c];[a]trim=start_frame=${FADE}:end_frame=${END},${PIX}[body];[b]trim=end_frame=${FADE},${PIX}[head];` +
  `[c]trim=start_frame=${END - 1}:end_frame=${END},${PIX},loop=loop=${FADE - 1}:size=1,setpts=N/30/TB[hold];[hold][head]blend=all_expr='A+(B-A)*(N+1)/${FADE + 1}',setpts=PTS-STARTPTS[fade];[body][fade]concat=n=2:v=1[v]`,
  "-map", "[v]", "-r", "30", "-an", "-c:v", "libx264", "-crf", "8", "-preset", "veryfast", ...TAG, master);

const PHONE = ["-vf", "scale=960:-2:flags=lanczos,setsar=1"], FAST = ["-movflags", "+faststart", ...TAG];
const av1 = (crf) => ["-an", "-c:v", "libsvtav1", "-preset", "6", "-crf", crf, "-g", "150", "-pix_fmt", "yuv420p10le", ...FAST];
const avc = (crf, rate) => ["-an", "-c:v", "libx264", "-preset", "slow", "-crf", crf, "-maxrate", `${rate}k`, "-bufsize", `${rate * 2}k`, "-profile:v", "high", "-pix_fmt", "yuv420p", ...FAST];
await Promise.all([
  ff("-i", master, ...av1("45"), `${out}/film3-av1.mp4`),
  ff("-i", master, ...avc("30", 1800), "-level", "4.0", `${out}/film3.mp4`),
  ff("-i", master, ...PHONE, ...av1("46"), `${out}/film3-phone-av1.mp4`),
  ff("-i", master, ...PHONE, ...avc("29", 1100), `${out}/film3-phone.mp4`),
  ff("-i", master, "-vf", RGB, "-frames:v", "1", "-update", "1", `${work}/still.png`),
]);
for (const n of [768, 1280, 1920]) await sharp(`${work}/still.png`).resize(n).avif({ quality: 46 }).toFile(`${out}/film3-still-${n}.avif`);
await sharp(`${work}/still.png`).resize(1600).jpeg({ quality: 70, mozjpeg: true }).toFile(`${out}/film3-still.jpg`);
for (const f of readdirSync(out).filter((f) => f.startsWith("film3"))) console.log(f, Math.round(statSync(`${out}/${f}`).size / 1024) + " KB");
