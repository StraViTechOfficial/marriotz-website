// Words for /services and the four service pages (founder-approved mock-ups, 19 Dec 2026). Facts come from projects.ts and the
// research in site-factory/research/services-ui/technical/CONTENT.md. Photo sources and points the client must confirm:
// site-factory/builds/marriotz-home/services-directory/pages/README.md. Voltage: "up to 220 kV" as capability (Irfan, D-013, 21 Dec 2026); highest finished job 132 kV.
export type ServiceItem = { id: string; photo: string; pos: string; alt: string; title: string; text: string; points: string[]; for: string; project?: { slug: string; text: string } };
export type ServicePageData = {
  slug: string; name: string; short: string; sub: string;
  photo: { src: string; pos: string; alt: string };
  h1?: string; seoTitle?: string; seoDescription?: string; // SEO wording v03; fall back to name / sub
  heading: string; overview: string; coversHeading: string;
  stops?: { name: string; text: string }[]; // the work as a line with stops
  deals?: { name: string; text: string }[]; // or a table (approvals: the authorities)
  itemsHeading: string; items: ServiceItem[];
  projectsHeading: string; projects: { slug: string; photo: string; status: string; volt: string; title: string; text: string }[];
  faqHeading: string; faq: { q: string; a: string; link?: { href: string; text: string } }[];
};

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "turnkey-electrical-projects",
    name: "Turnkey Electrification",
    h1: "Turnkey HT/LT Electrical Installation",
    seoTitle: "Turnkey HT/LT Electrical Installation & Earthing",
    seoDescription: "Turnkey HT/LT electrical installation for factories, IT parks and buildings across India: transformers, panels, cabling, chemical earthing and rooftop solar.",
    short: "One contractor for the complete electrical scope of your site.",
    sub: "All the electrical work for factories, commercial buildings and housing, under one contract.",
    photo: {
      src: "/photos/stock/svc-turnkey-transformer.jpg",
      pos: "50% 45%",
      alt: "Large power transformer with its high-voltage connections"
    },
    heading: "One contractor for the complete electrical scope",
    overview: "We design, supply, install and test the complete system, and arrange the approvals it needs. Our own engineers run every stage, so you deal with one team from the first drawing to switch-on, and we can maintain it after handover.",
    coversHeading: "What the contract covers",
    stops: [
      {
        name: "Design",
        text: "Load study, drawings and BOM"
      },
      {
        name: "Approvals",
        text: "New connection, load sanction and plan approval"
      },
      {
        name: "Supply",
        text: "Transformer, panels and cables"
      },
      {
        name: "Installation",
        text: "Erection, cabling and earthing"
      },
      {
        name: "Testing",
        text: "Testing and commissioning before switch-on"
      },
      {
        name: "Handover",
        text: "Test reports and documents"
      }
    ],
    itemsHeading: "What we install",
    items: [
      {
        id: "ht-and-lt-systems",
        photo: "/photos/stock/svc-panel-hall.jpg",
        pos: "50% 50%",
        alt: "Long row of control panels in a bright switch room",
        title: "HT and LT systems",
        text: "The full power system for your site, from the incoming high-voltage supply to the last distribution board.",
        points: [
          "Transformers",
          "HT and LT panels",
          "Cables and bus duct"
        ],
        for: "Factories, offices, housing, data centres",
        project: {
          slug: "white-hills",
          text: "White Hills: 22 kV, 4000 kVA, ongoing"
        }
      },
      {
        id: "building-wiring-and-lighting",
        photo: "/services/breaker-board.webp",
        pos: "50% 50%",
        alt: "Circuit breakers with labelled wiring",
        title: "Building wiring and lighting",
        text: "Boards, wiring and lights for offices, hotels, showrooms and factories.",
        points: [
          "Distribution boards and cable trays",
          "Power, lighting and socket circuits",
          "Insulation, polarity and earth tests"
        ],
        for: "Offices, hotels, showrooms, factories, housing",
        project: {
          slug: "capgemini-hinjewadi",
          text: "Capgemini, Hinjewadi: boards, cabling, lighting"
        }
      },
      {
        id: "earthing-and-lightning-protection",
        photo: "/services/earth-pit.webp",
        pos: "50% 40%",
        alt: "Earth electrode set in its pit",
        title: "Earthing, earth pits and lightning protection",
        text: "A safe path to the ground for fault current and lightning.",
        points: [
          "Chemical (maintenance-free) earth pits and earth strips",
          "Lightning arresters, air terminals and down conductors",
          "To IS 3043 and IS/IEC 62305"
        ],
        for: "Substations, factories, buildings",
        project: {
          slug: "sharayu-toyota",
          text: "Sharayu Toyota, Bhosari"
        }
      },
      {
        id: "rooftop-solar",
        photo: "/services/solar.webp",
        pos: "50% 50%",
        alt: "Rows of solar panels on a roof",
        title: "Rooftop solar",
        text: "Panels on your roof that feed your own supply, sized to the space, direction and shade.",
        points: [
          "Roof survey",
          "Panels and inverters",
          "Cabling"
        ],
        for: "Factories, warehouses, offices"
      }
    ],
    projectsHeading: "Turnkey projects",
    projects: [
      {
        slug: "white-hills",
        photo: "/services/whitehills-transformer.webp",
        status: "Ongoing",
        volt: "22 kV",
        title: "White Hills",
        text: "4000 kVA supply with transformer, VCB panels and a 6300 A bus duct."
      },
      {
        slug: "tata-communications",
        photo: "/services/tata-panel.webp",
        status: "Completed",
        volt: "22 & 11 kV",
        title: "Tata Communications, Pune",
        text: "Two transformers, 2.5 and 2 MVA, with panels, cabling, earthing and lighting."
      },
      {
        slug: "capgemini-hinjewadi",
        photo: "/services/cable-tray.webp",
        status: "Completed",
        volt: "HT & LT",
        title: "Capgemini, Hinjewadi",
        text: "Cabling, panels, distribution boards and lighting for an office campus."
      }
    ],
    faqHeading: "Questions about turnkey work",
    faq: [
      {
        q: "What do you need to prepare a quotation?",
        a: "The single-line diagram or BOQ, the load you need and the site location. Our design and estimation team reviews them and comes back with the estimate."
      },
      {
        q: "Who arranges the power connection?",
        a: "We do: new connection, load sanction, plan approval, CEIG inspection and charging permission, with MSEDCL and the other authorities.",
        link: {
          href: "/services/approvals-and-liaisoning",
          text: "Approvals and testing"
        }
      },
      {
        q: "HT or LT connection: which does our site need, and will it need its own transformer?",
        a: "In Maharashtra, low-voltage supply normally stops at 160 kW or 200 kVA. Above that, a site takes high-voltage supply and normally needs its own transformer. We supply and install it."
      },
      {
        q: "What is tested before handover?",
        a: "Transformers, panels, cables and earthing, all before power is switched on. The test reports come to you with the handover documents."
      }
    ]
  },
  {
    slug: "ehv-substations-and-lines",
    name: "Substations & Lines",
    h1: "Substations & Lines, 11 to 220 kV",
    seoTitle: "33/11 kV, 132 kV & 220 kV Substation Contractor",
    seoDescription: "Substations and lines from 11 kV to 220 kV, across India: 33/11 kV and 132 kV substations, switchyards, tower lines, LILO, RMUs, metering kiosks and approvals.",
    short: "From the grid line to your site.",
    sub: "Substations, lines and cables that bring power from the grid to your site, at 11 kV to 220 kV.",
    photo: {
      src: "/services/substations.webp",
      pos: "50% 70%",
      alt: "High-voltage substation yard seen from above"
    },
    heading: "High-voltage supply, built and connected",
    overview: "We survey the route, build the yard and the line, install the equipment and arrange the approvals. The same team stays on the job until the supply is switched on.",
    coversHeading: "From survey to switch-on",
    stops: [
      {
        name: "Survey",
        text: "Site, route and load"
      },
      {
        name: "Design",
        text: "Layouts, foundations and earthing"
      },
      {
        name: "Approvals",
        text: "MSEDCL, MSETCL and CEIG"
      },
      {
        name: "Construction",
        text: "Civil work, steelwork and towers"
      },
      {
        name: "Installation",
        text: "Transformers, switchgear and cables"
      },
      {
        name: "Switch-on",
        text: "Testing and charging"
      }
    ],
    itemsHeading: "What we build",
    items: [
      {
        id: "ehv-substations",
        photo: "/services/ehv-yard.webp",
        pos: "40% 50%",
        alt: "High-voltage yard with its control room",
        title: "EHV substations and switchyards, 132 and 220 kV",
        text: "A fenced yard that takes power from the 132 or 220 kV grid and steps it down for your site.",
        points: [
          "Foundations, steelwork and earth mat",
          "Breakers, isolators and arresters",
          "Power transformers and control room"
        ],
        for: "Large factories, industrial parks, utilities",
        project: {
          slug: "iljin-kesurdi",
          text: "Iljin, Kesurdi: part of a 132 kV substation"
        }
      },
      {
        id: "ehv-lines",
        photo: "/services/tower-line.webp",
        pos: "50% 45%",
        alt: "Steel transmission tower against a blue sky",
        title: "EHV tower lines, 132 and 220 kV",
        text: "Steel tower lines that carry 132 or 220 kV power to a substation.",
        points: [
          "Route survey and tower foundations",
          "Tower erection",
          "Conductor stringing and testing"
        ],
        for: "Links between the grid and a large plant",
        project: {
          slug: "nipro-shirwal",
          text: "Nipro, Shirwal: 132 kV tower line"
        }
      },
      {
        id: "lilo-and-bay-extension",
        photo: "/photos/stock/svc-line-entry.jpg",
        pos: "50% 40%",
        alt: "Overhead lines coming down to a steel frame in a substation yard",
        title: "LILO and bay extension",
        text: "Loop in, loop out: an existing line is opened and run through your substation. A bay extension adds one more connection point.",
        points: [
          "Line loop and tower work",
          "Two line bays for each circuit",
          "Live yards extended in planned shutdowns"
        ],
        for: "New 132 kV connections, growing substations",
        project: {
          slug: "nipro-shirwal",
          text: "Nipro, Shirwal: 132 kV bay extension"
        }
      },
      {
        id: "ht-substations-11-to-33-kv",
        photo: "/services/ht-transformer.webp",
        pos: "40% 50%",
        alt: "Power transformer in a yard",
        title: "33/11 kV and 11 kV substations",
        text: "A smaller substation that steps 33 or 22 kV down for a factory, park or building.",
        points: [
          "Transformers, breakers and structures",
          "33 kV and 11 kV lines, cables and earthing",
          "Each feeder tested and commissioned"
        ],
        for: "Industrial parks, factories, housing",
        project: {
          slug: "khed-sez",
          text: "Khed SEZ: two 33/11 kV substations"
        }
      },
      {
        id: "ht-cable-rmu-and-metering",
        photo: "/photos/stock/svc-ht-cable-drums.jpg",
        pos: "50% 45%",
        alt: "Drums of thick red power cable beside a road",
        title: "HT cable, RMU (ring main unit) and metering kiosk",
        text: "The cable, ring main unit and meter cabinet that bring 11 to 33 kV supply onto your site.",
        points: [
          "Cable laying, jointing and termination",
          "RMU and metering kiosk",
          "High-voltage test after jointing"
        ],
        for: "Factories, offices, housing",
        project: {
          slug: "white-hills",
          text: "White Hills: 22 kV RMUs and kiosks, ongoing"
        }
      },
      {
        id: "terminal-station", // HOLD before launch: the client must say what this covers; working text
        photo: "/services/line-end.webp",
        pos: "50% 40%",
        alt: "Tower at the end of a line",
        title: "Terminal station",
        text: "The substation where an incoming line ends and the supply enters your site.",
        points: [
          "End structure",
          "Line bay",
          "Cable connection"
        ],
        for: "Sites at the end of a line"
      }
    ],
    projectsHeading: "Substation and line projects",
    projects: [
      {
        slug: "nipro-shirwal",
        photo: "/services/nipro-yard.webp",
        status: "Completed",
        volt: "132 kV",
        title: "Nipro, Shirwal",
        text: "Tower line, bay extension and approvals for a 132 kV supply."
      },
      {
        slug: "iljin-kesurdi",
        photo: "/services/iljin-gate.webp",
        status: "Completed",
        volt: "22 to 132 kV",
        title: "Iljin Global, Kesurdi",
        text: "Supply raised to 132 kV for a 16 MVA demand, with part of the line and substation."
      },
      {
        slug: "khed-sez",
        photo: "/services/khed-yard.webp",
        status: "Completed",
        volt: "33/11 kV",
        title: "Khed SEZ, Rajgurunagar",
        text: "Two substations, 20 MVA in all, with 33 kV line works."
      }
    ],
    faqHeading: "Questions about substations and lines",
    faq: [
      {
        q: "When does a site need 132 kV supply?",
        a: "When its demand is above what 22 or 33 kV supply allows. In Maharashtra the normal limit at 33 kV is 10,000 kVA, and it is higher in metropolitan areas or on an express feeder. The utility decides the final voltage."
      },
      {
        q: "What is the difference between LILO and a tee-off?",
        a: "A tee-off takes a branch from a line. With LILO, the line itself is opened and both ends are brought into your substation, so it needs two line bays."
      },
      {
        q: "Who approves a 132 kV connection?",
        a: "MSEDCL takes the load application and MSETCL handles the grid connection. The Electrical Inspector checks the plans and the finished work. We prepare the papers and follow each one up.",
        link: {
          href: "/services/approvals-and-liaisoning",
          text: "Approvals and testing"
        }
      },
      {
        q: "What do you need to start?",
        a: "The site location and a load list. A single-line diagram, layout or recent electricity bill helps if you have one."
      },
      {
        q: "What goes into a 33/11 kV substation?",
        a: "An incoming 33 kV line or cable, breakers and isolators, one or more power transformers, 11 kV switchgear for the outgoing feeders, earthing and a control room. The two 33/11 kV substations we built at Khed SEZ use 5 MVA and 10 MVA transformers."
      },
      {
        q: "Do you build 220 kV substations and lines?",
        a: "Yes. We take on substations and tower lines up to 220 kV. Our completed EHV work so far is at 132 kV, including the Nipro line and bay at Shirwal and the Iljin upgrade at Kesurdi."
      }
    ]
  },
  {
    slug: "panels-bus-duct-automation",
    name: "Panels, Bus Duct & Automation",
    h1: "HT & LT Panels, Bus Duct & Automation",
    seoTitle: "HT & LT Panels: VCB, PCC, MCC, APFC & Bus Duct",
    seoDescription: "Electrical panels supplied, installed and tested across India: HT VCB panels, LT, PCC, MCC, APFC, AMF and relay panels, and sandwich bus duct up to 6300 A.",
    short: "Power control for commercial and industrial sites.",
    sub: "Panels that receive, divide and control power, for factories and commercial buildings.",
    photo: {
      src: "/services/panels.webp",
      pos: "40% 50%",
      alt: "Long row of low-voltage panels"
    },
    heading: "Electrical panels chosen for your load, installed and tested",
    overview: "We size the panels to your load, supply and install them, and connect them with bus duct and cable. Protection is set and tested on site before anything goes live.",
    coversHeading: "From load study to handover",
    stops: [
      {
        name: "Load study",
        text: "Motors, lighting and spare capacity"
      },
      {
        name: "Design",
        text: "Ratings, protection and layout"
      },
      {
        name: "Supply",
        text: "Panels, bus duct and cable"
      },
      {
        name: "Installation",
        text: "Placing, cabling and connection"
      },
      {
        name: "Testing",
        text: "Insulation, relays and trip circuits"
      },
      {
        name: "Handover",
        text: "Test reports and documents"
      }
    ],
    itemsHeading: "What we supply and install",
    items: [
      {
        id: "ht-vcb-panels",
        photo: "/services/vcb.webp",
        pos: "50% 50%",
        alt: "Row of high-voltage breaker panels",
        title: "HT VCB panels",
        text: "The main high-voltage switch for a site. It cuts the supply when there is a fault.",
        points: [
          "11 and 22 kV, 1250 A",
          "Placed, cabled and connected",
          "Breaker and relays tested before charging"
        ],
        for: "Incoming supply and transformer feeders",
        project: {
          slug: "white-hills",
          text: "White Hills: 22 kV outdoor panels, ongoing"
        }
      },
      {
        id: "power-control-centre",
        photo: "/services/pcc.webp",
        pos: "50% 50%",
        alt: "Low-voltage main panel",
        title: "PCC panels (power control centre)",
        text: "The main low-voltage panel. It takes power from the transformer and divides it across the site.",
        points: [
          "Main breaker and outgoing feeders",
          "Feeds motor control centres and other boards",
          "Breakers set and tested"
        ],
        for: "Factories, plants, large buildings",
        project: {
          slug: "walchandnagar",
          text: "Walchandnagar: 22 MW cogeneration plant"
        }
      },
      {
        id: "motor-control-centre",
        photo: "/photos/stock/svc-mcc-panels.jpg",
        pos: "60% 50%",
        alt: "Long blue panel with a separate drawer and switch for each circuit",
        title: "MCC panels (motor control centre)",
        text: "One panel that starts, stops and protects many motors.",
        points: [
          "Starters, contactors and overload relays",
          "Wired to each motor",
          "Every starter tested"
        ],
        for: "Pumps, fans, compressors, conveyors",
        project: {
          slug: "orbittal-electromech",
          text: "Orbittal Electromech: MCC and APFC panels"
        }
      },
      {
        id: "bus-duct",
        photo: "/services/bus-duct.webp",
        pos: "50% 40%",
        alt: "Bus duct above panels in a switch room",
        title: "Bus duct (sandwich busbar trunking)",
        text: "Enclosed metal bars that carry heavy current where many cables would be needed.",
        points: [
          "Runs up to 6300 A",
          "Sandwich type, indoor and outdoor",
          "Fixed on steel supports, joined and tested"
        ],
        for: "Transformer to main panel, and factory floors",
        project: {
          slug: "white-hills",
          text: "White Hills: 6300 A outdoor run, ongoing"
        }
      },
      {
        id: "control-relay-and-metering-panels",
        photo: "/services/relay-panel.webp",
        pos: "50% 50%",
        alt: "Panel door with meters, lamps and switches",
        title: "Control, relay and metering panels",
        text: "Panels that watch the supply, trip the breaker on a fault and record energy.",
        points: [
          "Overcurrent and earth-fault relays",
          "Meters, alarms and switches",
          "Each relay and its trip circuit tested"
        ],
        for: "Substations, HT switch rooms, generator rooms",
        project: {
          slug: "bramha-multicon",
          text: "Bramha Multicon: substation control panels"
        }
      },
      {
        id: "plc-scada-and-control-desk",
        photo: "/photos/stock/svc-scada-room.jpg",
        pos: "50% 45%",
        alt: "Operator at a desk in front of a wall of control screens",
        title: "PLC panels, SCADA and control desk",
        text: "A PLC runs equipment automatically, SCADA shows it on a screen, and the desk is where the operator works.",
        points: [
          "Control logic, wiring and screens",
          "Live readings, alarms and records",
          "Every signal tested on site"
        ],
        for: "Plants, pump houses, substations"
      },
      {
        id: "capacitor-banks",
        photo: "/services/capacitor-bank.webp",
        pos: "50% 50%",
        alt: "Outdoor capacitor bank seen from above",
        title: "Capacitor banks and APFC panels",
        text: "Units that correct power factor, so the site draws less current for the same work.",
        points: [
          "Automatic (APFC) panels",
          "Sized from your measured load",
          "Reactors added where the load needs them"
        ],
        for: "Factories with motors, welders or drives",
        project: {
          slug: "tata-communications",
          text: "Tata Communications: APFC panels"
        }
      },
      {
        id: "amf-changeover-and-synchronising-panels", // PHOTO: placeholder, team to choose a DG / changeover panel photo
        photo: "/photos/stock/svc-generators-pune.jpg",
        pos: "30% 50%",
        alt: "Rows of green diesel generators in a yard",
        title: "AMF, changeover and DG synchronising panels",
        text: "Panels that start the generator when the grid fails, switch the load across, and run two or more generators together.",
        points: [
          "AMF and automatic changeover panels",
          "Synchronising panels for two or more DG sets",
          "Tested with the generators on site"
        ],
        for: "Factories, data centres, hospitals, large buildings"
      }
    ],
    projectsHeading: "Panel and bus duct projects",
    projects: [
      {
        slug: "white-hills",
        photo: "/services/whitehills-2.webp",
        status: "Ongoing",
        volt: "22 kV",
        title: "White Hills",
        text: "VCB panels, LT panels and a 6300 A outdoor bus duct."
      },
      {
        slug: "walchandnagar",
        photo: "/services/walchandnagar.webp",
        status: "Completed",
        volt: "HT & LT",
        title: "Walchandnagar Industries",
        text: "Panels and power control centres for a 22 MW cogeneration plant."
      },
      {
        slug: "sm-power-chinchwad",
        photo: "/services/chinchwad.webp",
        status: "Completed",
        volt: "LT",
        title: "S.M Power Solution, Chinchwad",
        text: "400 A bus duct, cable trays, panels and distribution boards."
      }
    ],
    faqHeading: "Questions about panels and bus duct",
    faq: [
      {
        q: "What is the difference between a PCC and an MCC?",
        a: "A PCC takes power from the transformer and divides it across the site. An MCC is usually fed from the PCC and controls the motors. Many factories need both."
      },
      {
        q: "When is bus duct better than cable?",
        a: "When the current is high, such as from the transformer to the main panel, or when a run needs many tap-off points. One bus duct then replaces many parallel cables."
      },
      {
        q: "What do you need to size a panel?",
        a: "The load list, the transformer rating and the single-line diagram. For motors, add the rating and starting method of each one."
      },
      {
        q: "What is tested before the panels go live?",
        a: "Insulation, wiring, breaker operation, relay settings and trip circuits. The results come to you with the handover documents."
      },
      {
        q: "Do you manufacture the panels?",
        a: "No. We supply panels from established makers, built to your design and ratings, and then install, wire and test them on site, so one team is responsible from the drawing to the live panel."
      }
    ]
  },
  {
    slug: "approvals-and-liaisoning",
    name: "Approvals & Testing",
    h1: "Liaisoning, Approvals & Testing",
    seoTitle: "MSEDCL Liaisoning, CEIG Approval & Testing",
    seoDescription: "MSEDCL liaisoning across Maharashtra: new connections, load sanction, name and tariff changes, CEIG approval, electrical inspection and testing.",
    short: "From load application to switch-on.",
    sub: "New MSEDCL connections, load sanction, CEIG approval, testing, inspection and permission to switch on.",
    photo: {
      src: "/services/approvals.webp",
      pos: "45% 40%",
      alt: "Engineer testing a switchgear panel"
    },
    heading: "We take your connection through every approval",
    overview: "A finished installation needs permission before it can be switched on. We prepare the applications and drawings, test the work, attend the inspection and follow each approval until your supply is live. We also handle name, tariff and load changes on existing connections.",
    coversHeading: "Who we deal with for you",
    deals: [
      {
        name: "MSEDCL",
        text: "New connections, load sanction, and name, tariff and load changes, up to 33 kV"
      },
      {
        name: "MSETCL",
        text: "Grid connection at 132 and 220 kV"
      },
      {
        name: "MIDC",
        text: "Permissions inside its industrial areas"
      },
      {
        name: "Electrical Inspector (CEIG)",
        text: "Plan approval, inspection and charging permission"
      }
    ],
    itemsHeading: "Five steps to switch-on, and care after",
    items: [
      {
        id: "load-sanction",
        photo: "/photos/stock/svc-load-papers.jpg",
        pos: "70% 50%",
        alt: "Man at a desk checking papers with a pen",
        title: "Load sanction",
        text: "The utility's written agreement to supply the load you need.",
        points: [
          "Load calculation",
          "Application and supporting papers",
          "Follow-up until the sanction is issued"
        ],
        for: "New connections, load increases, voltage upgrades",
        project: {
          slug: "iljin-kesurdi",
          text: "Iljin, Kesurdi: 16 MVA, 22 to 132 kV"
        }
      },
      {
        id: "plan-approval",
        photo: "/photos/stock/svc-plan-check.jpg",
        pos: "60% 50%",
        alt: "Engineer in a white helmet checking a large drawing",
        title: "Plan approval",
        text: "The Electrical Inspector (CEIG) checks the drawings before the work is built.",
        points: [
          "Single-line diagram and layout",
          "Earthing drawings",
          "Corrections made and resubmitted"
        ],
        for: "New, extended or changed HT and EHV work",
        project: {
          slug: "tech-mahindra",
          text: "Tech Mahindra: 22 kV, 1500 kVA"
        }
      },
      {
        id: "testing",
        photo: "/photos/stock/svc-panel-probe.jpg",
        pos: "40% 50%",
        alt: "Gloved hands testing a panel with meter probes",
        title: "Testing",
        text: "Checks that prove the equipment is safe and correct before power is switched on.",
        points: [
          "Transformer, cable and breaker testing",
          "Relay testing and earth resistance testing",
          "Signed test reports handed over"
        ],
        for: "Every new or changed installation",
        project: {
          slug: "khed-sez",
          text: "Khed SEZ: two 33/11 kV substations"
        }
      },
      {
        id: "electrical-inspection",
        photo: "/photos/stock/svc-inspection-notes.jpg",
        pos: "0% 50%",
        alt: "Man writing notes in front of an open electrical panel",
        title: "Electrical inspection",
        text: "The Electrical Inspector visits and checks the finished work.",
        points: [
          "Test reports and completion papers",
          "Our engineer present at the visit",
          "Any points raised are corrected"
        ],
        for: "HT and EHV installations, large generators, tall buildings",
        project: {
          slug: "ajutech-rajgurunagar",
          text: "Ajutech, Rajgurunagar"
        }
      },
      {
        id: "charging-permission",
        photo: "/photos/stock/svc-control-buttons.jpg",
        pos: "55% 55%",
        alt: "Control desk with green and red push buttons",
        title: "Charging permission",
        text: "Written permission to switch the installation on. It is the last step before power reaches your site.",
        points: [
          "Final papers submitted",
          "Remarks cleared",
          "Switched on in steps with the utility present"
        ],
        for: "HT and EHV installations",
        project: {
          slug: "nipro-shirwal",
          text: "Nipro, Shirwal: 132 kV substation"
        }
      },
      {
        id: "maintenance", // PHOTO: placeholder, team to choose a maintenance / thermography photo
        photo: "/photos/stock/svc-line-maintenance.jpg",
        pos: "60% 50%",
        alt: "Lineman in a helmet, face shield and harness working on high-voltage equipment",
        title: "Maintenance after switch-on",
        text: "Regular care for HT installations once they are live.",
        points: [
          "Transformer maintenance and oil filtration",
          "Thermography testing with reports",
          "HT VCB panel, RMU and breaker servicing"
        ],
        for: "Factories, IT parks and buildings with their own HT supply"
      }
    ],
    projectsHeading: "Projects where we handled approvals",
    projects: [
      {
        slug: "nipro-shirwal",
        photo: "/services/nipro-yard.webp",
        status: "Completed",
        volt: "132 kV",
        title: "Nipro, Shirwal",
        text: "Load sanction, plan approvals and charging permission."
      },
      {
        slug: "tech-mahindra",
        photo: "/services/techm.webp",
        status: "Completed",
        volt: "22 kV",
        title: "Tech Mahindra",
        text: "Approvals for a 1500 kVA transformer and a 1635 kVA generator."
      },
      {
        slug: "ajutech-rajgurunagar",
        photo: "/services/ajutech.webp",
        status: "Completed",
        volt: "HT",
        title: "Ajutech, Rajgurunagar",
        text: "Load sanction, plan approval, inspection and charging permission."
      }
    ],
    faqHeading: "Questions about approvals",
    faq: [
      {
        q: "What does liaisoning mean?",
        a: "Liaisoning (also written liasoning) means dealing with the power company and government departments on your behalf: preparing the applications and drawings, attending the inspections and following each approval until it is issued. For electrical work in Maharashtra, that means MSEDCL, MSETCL, MIDC, PWD and the Electrical Inspector (CEIG)."
      },
      {
        q: "What is CEIG approval?",
        a: "CEIG stands for Chief Electrical Inspector to Government. Before a high-voltage installation is switched on, the Electrical Inspector approves its drawings and inspects the finished work. We prepare the drawings and papers, attend the inspection and clear any remarks."
      },
      {
        q: "Can you change the name or tariff on an MSEDCL connection?",
        a: "Yes. We handle consumer name changes, tariff changes, and load reduction or extension with MSEDCL: the application, the papers and the follow-up until the change shows on your bill."
      },
      {
        q: "Which documents should we keep ready?",
        a: "Proof of ownership or lease of the site, company papers, a load list and the site layout. We check what your case needs and tell you what is missing."
      },
      {
        q: "Do small sites need an inspection too?",
        a: "It depends on the supply voltage. High-voltage installations are inspected before supply starts. At lower voltages the owner may self-certify."
      },
      {
        q: "What if our plant has been shut for a long time?",
        a: "A high-voltage installation that has been off for more than six months is inspected again before supply restarts. We can test it and arrange the inspection."
      },
      {
        q: "How do we start?",
        a: "Send us the site location, the load you need and when you want power. If you already have a connection, add a recent electricity bill."
      }
    ]
  }
];
