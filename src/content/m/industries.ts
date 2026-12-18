// Adler's five "Industries we serve" cards, mapped to the sectors on marriotz.com (docs/brief.md).
// Card text is written for the draft (listed in docs/seeded/home.md); PROOF names are real Marriotz clients.
export type Industry = { n: string; title: string; text: string; proof: string; image: string; alt: string };

export const INDUSTRIES: Industry[] = [
  {
    n: "01",
    title: "Factories & Industrial Parks",
    text: "Substations, transformers, HT/LT panels, bus duct and cabling for manufacturing plants and MIDC industrial units.",
    proof: "Nipro India · Iljin Global · Lenzing Modi",
    image: "/photos/bus-duct.jpg",
    alt: "LT panel room with overhead bus duct in a factory",
  },
  {
    n: "02",
    title: "Utilities & Power Networks",
    text: "EHV lines up to 220 kV, 33/11 kV substations, ring main units and underground HT cabling for MSEDCL network works.",
    proof: "MSEDCL Rastapeth · SMS Infrastructures (R-APDRP) · Jyoti Structures",
    image: "/photos/switchyard.jpg",
    alt: "Outdoor switchyard with gantries and insulators",
  },
  {
    n: "03",
    title: "IT, Offices & Data Centres",
    text: "Clean, reliable power distribution, transformers and LT panels for IT campuses, offices, telecom and data centre loads.",
    proof: "Tata Communications · Capgemini · Tech Mahindra",
    image: "/img/home/data-centre.jpg",
    alt: "Rows of server racks in a data centre",
  },
  {
    n: "04",
    title: "Housing, Hotels & Commercial",
    text: "HT connections, transformers, distribution boards and lighting for residential towers, hotels and showrooms.",
    proof: "Marvel Realtors · Bramha Multicon · Hyatt Pune · Sharayu Toyota",
    image: "/img/home/pune-housing.jpg",
    alt: "Residential towers across west Pune",
  },
  {
    n: "05",
    title: "Wind Power & Renewables",
    text: "33 kV and 22 kV lines that carry wind farm power to the grid, and rooftop commercial solar systems.",
    proof: "T.S Wind Power, Satara",
    image: "/img/home/wind-farm-satara.jpg",
    alt: "Wind turbines at sunset on the Chalkewadi plateau, Satara",
  },
];
