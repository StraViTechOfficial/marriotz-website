import s from "./Elevation.module.css";

/*
  Home 5: the substation as a side elevation, one SVG, made on the server. Left to right, the way power goes:
  incoming line and terminal tower, gantry, surge arrester, CVT, line isolator, CT, SF6 breaker, transformer-side
  arrester, power transformer, 22 kV panel room, HT cable in its trench, the plant. Simplified to one bay feeding one
  transformer, as an elevation sheet would show it; equipment order and shapes follow research/04 (arrester and CVT
  tapped off the line, isolator, CT and breaker in series; CT head on top, CVT tank at the base; tall HV and short
  LV bushings; conservator highest, Buchholz pipe rising to it). Heights are drawn larger than true against the
  tower so the equipment can be read.
  Each piece is a <g data-piece>. The markup is the finished drawing; BuildMotion animates the build from it.
*/

const G = 470; // ground line
const W = 1120, H = 560;

// ---------- small path helpers (y grows downward) ----------
const L = (...p: number[]) => { let d = `M${p[0]} ${p[1]}`; for (let i = 2; i < p.length; i += 2) d += `L${p[i]} ${p[i + 1]}`; return d; };
const R = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
/** Lattice column, legs from (xl0,xr0) at y0 to (xl1,xr1) at y1, n panels, X-braced. */
function lattice(xl0: number, xr0: number, y0: number, xl1: number, xr1: number, y1: number, n: number) {
  let d = L(xl0, y0, xl1, y1) + L(xr0, y0, xr1, y1);
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const a = [xl0 + (xl1 - xl0) * t0, y0 + (y1 - y0) * t0], b = [xr0 + (xr1 - xr0) * t0, y0 + (y1 - y0) * t0];
    const c = [xl0 + (xl1 - xl0) * t1, y0 + (y1 - y0) * t1], e = [xr0 + (xr1 - xr0) * t1, y0 + (y1 - y0) * t1];
    d += L(a[0], a[1], e[0], e[1]) + L(b[0], b[1], c[0], c[1]) + L(c[0], c[1], e[0], e[1]);
  }
  return d;
}
/** Ribbed porcelain column from yb (bottom) up to yt, at x, half-width r. Returns [body, ribs]. */
function insulator(x: number, yb: number, yt: number, r: number, pitch = 4.2): [string, string] {
  const body = R(x - r * 0.45, yt, r * 0.9, yb - yt);
  let ribs = "";
  for (let y = yb - pitch * 0.6, i = 0; y > yt + 1; y -= pitch, i++) { const w = i % 2 ? r * 0.8 : r; ribs += L(x - w, y, x + w, y); }
  return [body, ribs];
}
/** A sagging conductor between two points (quadratic). */
const sag = (x0: number, y0: number, x1: number, y1: number, s: number) => `M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + s * 2} ${x1} ${y1}`;
/** Equipment support: small lattice pedestal with a cap plate. */
const support = (x: number, top: number, w = 7) => ({ steel: lattice(x - w, x + w, G, x - w + 1, x + w - 1, top, 3), cap: R(x - w - 5, top - 3, 2 * w + 10, 3) });
/** Foundation block under a point (shown from the foundations step). */
const footing = (x: number, w = 30) => R(x - w / 2, G - 2, w, 14);

type Piece = { id: string; name: string; job: string; x: number; body: React.ReactNode; base?: string[] };

function Ins({ x, yb, yt, r, pitch }: { x: number; yb: number; yt: number; r: number; pitch?: number }) {
  const [body, ribs] = insulator(x, yb, yt, r, pitch);
  return <><path className={s.porc} d={body} /><path className={s.rib} d={ribs} /></>;
}

// ---------- the pieces ----------
const TX = 80; // tower centre
const ARMS = [150, 190, 230];
const towerSteel = lattice(TX - 40, TX + 40, G, TX - 14, TX + 14, 140, 9) + lattice(TX - 14, TX + 14, 140, TX - 3, TX + 3, 98, 2)
  + ARMS.map((y) => L(TX - 14 - 4, y, TX - 30, y) + L(TX + 14 + 4, y, TX + 30, y) + L(TX - 30, y, TX - 14, y + 14) + L(TX + 30, y, TX + 14, y + 14)).join("");
const strings = ARMS.map((y) => [L(TX - 30, y, TX - 54, y), L(TX + 30, y, TX + 54, y)]).flat();

const GX = 200, GT = 184; // gantry column centre and beam height
const SUP = 412; // equipment support top

const PIECES: Piece[] = [
  {
    id: "tower", name: "Terminal tower", job: "Takes the pull of the incoming line and turns it into the yard.", x: TX,
    base: [footing(TX - 40, 22), footing(TX + 40, 22)],
    body: <>
      <path className={s.steel} d={towerSteel} />
      {strings.map((d, i) => <path key={i} className={s.string} d={d} />)}
      {ARMS.map((y) => <path key={y} className={s.cond} d={sag(TX - 54, y, TX + 54, y, 7)} />)}
    </>,
  },
  {
    id: "gantry", name: "Gantry", job: "Holds the line where it enters the switchyard.", x: GX,
    base: [footing(GX, 34)],
    body: <>
      <path className={s.steel} d={lattice(GX - 12, GX + 12, G, GX - 10, GX + 10, GT, 9) + lattice(GX - 10, GX + 10, GT, GX - 1, GX + 1, GT - 34, 1) + R(GX - 22, GT, 44, 8)} />
      <path className={s.string} d={L(GX - 12, GT + 8, GX - 34, GT + 8)} />
    </>,
  },
  {
    id: "la1", name: "Surge arrester", job: "Sends lightning and switching surges to earth.", x: 262,
    base: [footing(262)],
    body: (() => { const sp = support(262, SUP); return <>
      <path className={s.steel} d={sp.steel} /><path className={s.plate} d={sp.cap} />
      <path className={s.tank} d={R(270, 428, 9, 11)} />
      <path className={s.earth} d={L(274, 439, 274, G)} />
      <Ins x={262} yb={SUP - 3} yt={358} r={6} />
      <path className={s.plate} d={R(257, 353, 10, 5)} />
    </>; })(),
  },
  {
    id: "cvt", name: "CVT", job: "Gives a safe copy of the line voltage to relays and meters.", x: 310,
    base: [footing(310)],
    body: (() => { const sp = support(310, SUP); return <>
      <path className={s.steel} d={sp.steel} /><path className={s.plate} d={sp.cap} />
      <path className={s.tank} d={R(298, 393, 24, 16)} />
      <Ins x={310} yb={393} yt={322} r={8} pitch={4.6} />
      <path className={s.plate} d={R(303, 315, 14, 7)} />
    </>; })(),
  },
  {
    id: "iso", name: "Isolator", job: "Opens a visible gap so the line can be worked on safely; its earth switch earths the dead line.", x: 395,
    base: [footing(365), footing(425)],
    body: (() => { const a = support(365, SUP), b = support(425, SUP); return <>
      <path className={s.steel} d={a.steel + b.steel} /><path className={s.plate} d={R(356, SUP - 4, 78, 4)} />
      {[365, 395, 425].map((x) => <Ins key={x} x={x} yb={SUP - 4} yt={372} r={5} />)}
      <path className={s.blade} d={L(365, 369, 425, 369)} data-knife />
      <path className={s.tank} d={R(389, 428, 12, 16)} /><path className={s.thin} d={L(395, 412, 395, 428)} />
      <path className={s.plate} d={R(350, 402, 9, 5)} /><path className={s.blade} d={L(353, 402, 348, 382)} />
    </>; })(),
  },
  {
    id: "ct", name: "Current transformer", job: "Gives a safe copy of the current to the protection relays.", x: 480,
    base: [footing(480)],
    body: (() => { const sp = support(480, SUP); return <>
      <path className={s.steel} d={sp.steel} /><path className={s.plate} d={sp.cap} />
      <path className={s.tank} d={R(472, 398, 16, 11)} />
      <Ins x={480} yb={398} yt={360} r={7} />
      <rect className={s.tank} x={466} y={340} width={28} height={21} rx={7} />
    </>; })(),
  },
  {
    id: "cb", name: "Circuit breaker", job: "Switches the load and interrupts faults in a few cycles.", x: 545,
    base: [footing(545, 40)],
    body: (() => { const a = lattice(534, 541, G, 535, 540, SUP, 3), b = lattice(549, 556, G, 550, 555, SUP, 3); return <>
      <path className={s.steel} d={a + b} /><path className={s.plate} d={R(528, SUP - 3, 34, 3)} />
      <path className={s.tank} d={R(561, 420, 16, 26)} data-flag />
      <path className={s.thin} d={L(561, 430, 548, 430)} />
      <Ins x={545} yb={SUP - 3} yt={372} r={7} />
      <rect className={s.alu} x={537} y={366} width={16} height={7} rx={2} />
      <Ins x={545} yb={366} yt={330} r={9} pitch={4.8} />
      <rect className={s.alu} x={538} y={323} width={14} height={8} rx={2} />
    </>; })(),
  },
  {
    id: "la2", name: "Surge arrester", job: "Guards the transformer, close to its bushings.", x: 610,
    base: [footing(610)],
    body: (() => { const sp = support(610, SUP); return <>
      <path className={s.steel} d={sp.steel} /><path className={s.plate} d={sp.cap} />
      <path className={s.tank} d={R(618, 428, 9, 11)} /><path className={s.earth} d={L(622, 439, 622, G)} />
      <Ins x={610} yb={SUP - 3} yt={358} r={6} />
      <path className={s.plate} d={R(605, 353, 10, 5)} />
    </>; })(),
  },
  {
    id: "tr", name: "Power transformer", job: "Steps 132 kV down to 22 kV for the site.", x: 720,
    base: [R(636, G - 2, 168, 10), R(648, 452, 144, 18)],
    body: <>
      {/* radiators, tank, cover */}
      {[0, 1, 2, 3, 4].map((i) => <path key={"l" + i} className={s.fin} d={R(642 + i * 3.4, 382, 2.2, 64)} />)}
      {[0, 1, 2, 3, 4].map((i) => <path key={"r" + i} className={s.fin} d={R(783 + i * 3.4, 382, 2.2, 64)} />)}
      <path className={s.thin} d={L(640, 386, 660, 386) + L(640, 442, 660, 442) + L(780, 386, 800, 386) + L(780, 442, 800, 442)} />
      <path className={s.tank} d={R(660, 372, 120, 80)} />
      <path className={s.plate} d={R(656, 368, 128, 4)} />
      <path className={s.thin} d={L(690, 376, 690, 448) + L(720, 376, 720, 448) + L(750, 376, 750, 448)} />
      <path className={s.tank} d={R(700, 420, 16, 20)} />
      {/* HV bushings (tall) and neutral; LV bushings (short) */}
      {[672, 690, 708].map((x) => <g key={x}><Ins x={x} yb={368} yt={318} r={6} /><path className={s.plate} d={R(x - 4, 313, 8, 5)} /></g>)}
      <Ins x={724} yb={368} yt={356} r={3.5} />
      {[744, 756, 768].map((x) => <g key={x}><Ins x={x} yb={368} yt={350} r={4} /><path className={s.plate} d={R(x - 3, 346, 6, 4)} /></g>)}
      {/* conservator, its legs, the Buchholz pipe rising to it, breather */}
      <path className={s.thin} d={L(752, 368, 752, 336) + L(784, 368, 784, 336)} />
      <rect className={s.tank} x={736} y={314} width={56} height={22} rx={11} />
      <path className={s.pipe} d={L(728, 368, 738, 330)} />
      <path className={s.thin} d={L(792, 326, 798, 326, 798, 352)} /><path className={s.tank} d={R(794, 352, 8, 12)} />
    </>,
  },
  {
    id: "room", name: "22 kV panel room", job: "Indoor switchgear splits the supply into protected feeders.", x: 910,
    base: [R(856, G - 2, 110, 10)],
    body: <>
      <path className={s.wall} d={L(862, G, 862, 380) + L(958, 380, 958, G)} />
      <path className={s.roof} d={R(854, 372, 112, 9)} />
      {[872, 898, 924].map((x, i) => <g key={x}>
        <path className={s.panel} d={R(x, 398, 22, 72)} />
        <path className={s.thin} d={L(x, 420, x + 22, 420)} />
        <rect className={s.lamp} x={x + 4} y={404} width={5} height={5} />
        <rect className={s.lampOn} x={x + 4} y={404} width={5} height={5} data-lamp />
        <circle className={s.meter} cx={x + 15} cy={407} r={3.5} />
      </g>)}
      <path className={s.thin} d={L(862, 392, 958, 392)} />
    </>,
  },
  {
    id: "plant", name: "Your plant", job: "The supply your site runs on.", x: 1050,
    base: [R(984, G - 2, 132, 10)],
    body: <>
      <path className={s.wall} d={L(990, G, 990, 362, 1020, 332, 1020, 362, 1050, 332, 1050, 362, 1080, 332, 1080, 362, 1110, 332, 1110, G)} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} className={s.win} x={1002 + c * 26} y={376 + r * 26} width={16} height={14} />))}
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`o${r}${c}`} className={s.winOn} x={1002 + c * 26} y={376 + r * 26} width={16} height={14} data-win />))}
      <path className={s.panel} d={R(1062, 436, 22, 34)} />
    </>,
  },
];

// ---------- conductors and cables (strung after erection; carry the live current at power-on) ----------
const LINE_IN = ARMS.map((y) => L(0, y - 12, TX - 54, y)); // the line arriving from the grid
const SPANS = ARMS.map((y) => sag(TX + 54, y, GX - 34, GT + 8, 10));
const YARD = [
  sag(GX - 34, GT + 8, 316, 316, 26),          // gantry down to the CVT terminal
  sag(316, 316, 365, 369, 6),                   // on to the isolator
  L(425, 369, 466, 352),                        // isolator to CT
  L(494, 352, 538, 327),                        // CT to breaker head
  sag(552, 327, 690, 314, 14),                  // breaker to the transformer HV bushing
];
const TAPS = [L(262, 295, 262, 353), L(610, 335, 610, 353)]; // points on the conductor curves above each arrester // arrester droppers (to earth, not in series)
const CABLE = L(768, 347, 812, 347, 812, 496, 909, 496, 909, 470) + L(935, 470, 935, 500, 1001, 500, 1001, 470); // LV cable via trench to panels, then to the plant

// ---------- ground, foundations, earth mat, trench ----------
const TRENCH = R(804, G, 210, 36);
const MAT = L(20, 512, 1100, 512);
const RODS = Array.from({ length: 14 }, (_, i) => L(40 + i * 78, 512, 40 + i * 78, 532)).join("");
const PEGS = PIECES.flatMap((p) => (p.id === "tower" ? [TX - 40, TX + 40] : p.id === "iso" ? [365, 425] : [p.x])).map((x) => L(x, G - 16, x, G) + L(x - 4, G - 16, x + 4, G - 16));

// Routes the pulses run along at power-on: each phase from the grid over the tower to the gantry; the yard chain
// through every piece in series to the transformer; the cable to the panels and on to the plant.
const chain = (segs: string[]) => segs.map((d, i) => (i ? d.replace(/^M/, "L") : d)).join("");
const ROUTES = [
  ...ARMS.map((y, i) => ({ d: chain([LINE_IN[i], sag(TX - 54, y, TX + 54, y, 7), SPANS[i]]), flow: 0.9 })),
  { d: chain([...YARD.slice(0, 2), L(365, 369, 425, 369), YARD[2], L(466, 352, 494, 352), YARD[3], L(538, 327, 552, 327), YARD[4]]), flow: 0.9 },
  { d: chain([CABLE]), flow: 0.9 },
];

export function Elevation() {
  return (
    <svg className={s.svg} viewBox={`0 84 ${W} ${H - 84 - 18}`} role="img" data-elev
      aria-label="Side elevation of a 132/22 kV substation: incoming line and terminal tower, gantry, surge arrester, CVT, isolator, current transformer, circuit breaker, power transformer, 22 kV panel room, HT cable trench and the plant">
      <defs>
        <linearGradient id="elev-earth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#17191c" /><stop offset="1" stopColor="#17191c" stopOpacity="0" /></linearGradient>
      </defs>

      {/* Ground, cement yard; survey pegs (stage 1) */}
      <rect fill="url(#elev-earth)" x={0} y={G} width={W} height={H - G} />
      <g>
        <path className={s.trench} d={TRENCH} data-trench />
        <path className={s.mat} d={MAT + RODS} data-mat />
      </g>
      <path className={s.yard} d={R(0, G, W, 7)} />
      <g className={s.pegs} data-pegs>{PEGS.map((d, i) => <path key={i} d={d} data-peg />)}</g>
      {/* Stage 3: foundations */}
      <g>{PIECES.flatMap((p) => p.base ?? []).map((d, i) => <path key={i} className={s.footing} d={d} data-footing />)}</g>

      {/* Stage 2: the design, every piece in dashed outline */}
      <g className={s.ghost} aria-hidden="true" data-ghost>{PIECES.map((p) => <g key={p.id}>{p.body}</g>)}</g>

      {/* Stage 4: the equipment, each piece rising from its footing, left to right; the transformer comes down on a hoist */}
      {PIECES.map((p) => <g key={p.id} data-piece={p.id}>{p.body}</g>)}
      <g className={s.hoist} aria-hidden="true" data-hoist>
        <path d={L(720, 84, 720, 286) + L(662, 368, 720, 300, 778, 368)} />
        <path d={`M716 286h8v8q0 8 -8 8`} />
      </g>

      {/* Stage 5: earth wire, conductors and cable strung, in the order they are pulled */}
      <g data-strung>
        <path className={s.earthwire} d={sag(0, 104, TX, 98, 4) + sag(TX, 98, GX, GT - 34, 12)} pathLength={1} data-draw />
        {[...LINE_IN.map((d, i) => [d, SPANS[i]]).flat(), ...YARD, ...TAPS].map((d, i) => <path key={i} className={s.cond} d={d} pathLength={1} data-draw />)}
        <path className={s.cable} d={CABLE} pathLength={1} data-draw />
      </g>
      {/* Stage 6: power on. The current runs each route in turn, then keeps flowing along it. */}
      <g className={s.glow}>{ROUTES.map((r, i) => <path key={i} d={r.d} pathLength={1} data-route={i} />)}</g>
      <g className={s.live}>{ROUTES.map((r, i) => <path key={i} d={r.d} pathLength={1} data-route={i} />)}</g>
      <g className={s.flow} aria-hidden="true">{ROUTES.map((r, i) => <path key={i} d={r.d} style={{ ["--d" as string]: `${r.flow}s` } as React.CSSProperties} />)}</g>
      <line className={s.ground} x1={0} y1={G} x2={W} y2={G} />
    </svg>
  );
}
