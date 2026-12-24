// Every photo on the site. "from" says where it came from; "swap" marks stand-ins to replace before launch.
export type Photo = { src: string; width: number; height: number; alt: string; from: string; swap?: true };

const p = (name: string, width: number, height: number, alt: string, from: string, swap?: true): Photo => ({ src: `/photos/${name}.jpg`, width, height, alt, from, swap });

export const photos = {
  switchyard: p("switchyard", 2880, 1213, "Gantries, insulator strings and breakers in an outdoor switchyard under a clear sky", "marriotz.com, home banner"),
  yardControlRoom: p("yard-control-room", 1000, 1000, "Fenced switchyard with current transformers on steel supports beside a small control room", "marriotz.com, services"),
  cableTrench: p("cable-trench", 500, 500, "Two HT cables laid along a deep trench in red soil, with cover tiles stacked beside it", "marriotz.com, Iljin"),
  busDuct: p("bus-duct", 1000, 1000, "LT panels in a plant room with bus duct running overhead", "marriotz.com, services"),
  breakerBoard: p("breaker-board", 1000, 1000, "A row of circuit breakers in a distribution board, each wire ferruled and numbered", "marriotz.com, services", true),
  iljinGate: p("iljin-gate", 500, 500, "Marigold garland tied to the gate of a new substation at dusk, with the yard and control room behind", "marriotz.com, Iljin"),
  niproYard: p("nipro-yard", 500, 500, "Gantry and breakers in the outdoor yard", "marriotz.com, Nipro"),
  whiteHills: p("whitehills-transformer", 500, 500, "Crew working on top of a transformer just set on its plinth, crane in front", "marriotz.com, White Hills"),
  khedYard: p("khed-yard", 500, 500, "33 kV yard with isolators on steel structures and a coil of conductor on the gravel", "marriotz.com, Khed"),
  dctTransformer: p("dct-transformer", 500, 500, "Blue oil-filled transformer with its conservator tank", "marriotz.com, DC&T"),
  rastapeth: p("rastapeth-dtc", 500, 500, "Distribution transformer on a two-pole structure", "marriotz.com, MSEDCL Rastapeth"),
  hvBreaker: p("hv-breaker", 1000, 1000, "High-voltage circuit breaker with tall brown bushings in a gravel yard", "marriotz.com, services", true),
  menOnTransformer: p("men-on-transformer", 484, 378, "Two men in helmets sitting on top of a transformer on its concrete plinth", "marriotz.com, home"),
  unloading: p("unloading-transformer", 500, 500, "Crew steadying a transformer with ropes as a crane carries it in", "marriotz.com, Tata Communications"),
  cableTray: p("cable-tray", 500, 500, "Rows of black cable strapped down around a bend in a wide cable tray", "marriotz.com, Capgemini"),
  yardFromAbove: p("yard-from-above", 2880, 1920, "An outdoor substation seen from above, blue transformers and breakers on gravel", "Wikimedia Commons, Saiphani02, CC BY 4.0", true),
};

// Photographs in the FIRST hero video (tools/hero-video.cjs, files public/video/hero*.mp4), not shown since 24 Dec 2026: the founder supplied
// his own film (public/video/film*.mp4). Kept in case the first film returns. All allow business use and changes. None shows a Marriotz project.
// "credit" must appear on the site before launch, with a link to the licence, where the licence is CC BY.
export const videoCredits = [
  { shot: "Towers at dusk", credit: "ImagePerson", licence: "CC BY 4.0", page: "https://commons.wikimedia.org/w/index.php?curid=143531046" },
  { shot: "Switchyard, Jamshedpur", credit: "Shubham Kr Soni", licence: "CC0", page: "https://commons.wikimedia.org/wiki/File:Power_Grid_Jamsedpur.jpg" },
  { shot: "Crane lift", credit: "Savannah River Site, US Department of Energy", licence: "Public domain", page: "https://commons.wikimedia.org/wiki/File:SRR_Construction_Employees_Reach_12-Year_Milestone_of_Working_Safe_(4730838849).jpg" },
  { shot: "Breakers", credit: "High Contrast", licence: "CC BY 3.0 DE", page: "https://commons.wikimedia.org/wiki/File:Electric_insulators,_Jochenstein.jpg" },
  { shot: "Electrician at a panel", credit: "PEO ACWA", licence: "CC BY 2.0", page: "https://commons.wikimedia.org/w/index.php?curid=134544464" },
] as const;
