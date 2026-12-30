/** Site content. Keep it short: visitors skim. */

export const company = {
  name: "SM Engineering Limited",
  publicName: "SM Engineering Limited",
  tagline: "Engineered Power. Reliable Results.",
} as const;

export const brandLogo = {
  src: "/brand/sm-solar-electrical.avif",
  webp: "/brand/sm-solar-electrical.webp",
  png: "/brand/sm-solar-electrical.png",
  alt: "SM Engineering Limited",
  width: 800,
  height: 471,
} as const;

const projectImage = (path: string, alt: string) => ({
  src: `/images/${path}.avif`,
  alt,
});

export const siteImages = {
  rooftopSolarCrew: projectImage(
    "site/solar-installation-work",
    "SM Engineering Limited crew installing a commercial rooftop solar array in Kenya",
  ),
  westernFresh: projectImage(
    "projects/western-fresh/cover-solar",
    "Rooftop solar array on the Western Fresh Industries facility",
  ),
  westernFreshElectrical: projectImage(
    "projects/western-fresh/cover-electrical",
    "Electrical drive and protection equipment at Western Fresh Industries",
  ),
  westernFreshRoof: projectImage(
    "projects/western-fresh/roof",
    "Solar panels on the blue roof of the Western Fresh Industries facility",
  ),
  westernFreshDrive: projectImage(
    "projects/western-fresh/drive",
    "Drive and protection equipment mounted on the wall at Western Fresh Industries",
  ),
  distributionBoardOpen: projectImage(
    "projects/zawadi/meter-box-inside",
    "Open electrical distribution board showing busbars, meters and circuit protection",
  ),
  distributionBoardWiring: projectImage(
    "projects/zawadi/meter-box-inside",
    "Interior of a commissioned distribution board with organised power wiring",
  ),
  distributionBoardDetail: projectImage(
    "projects/zawadi/meter-box-inside",
    "Detail of an open multi-compartment distribution board",
  ),
  distributionBoardClosed: projectImage(
    "projects/zawadi/meter-box-outside",
    "Closed distribution board with status indicator lights after installation",
  ),
  siteDriveInstall: projectImage(
    "projects/western-fresh/drive",
    "Industrial drive and protection equipment installed on site",
  ),
  driveProtectionDetail: projectImage(
    "projects/western-fresh/drive",
    "Close view of installed drive controller and protection enclosure",
  ),
  cablingThroughPit: projectImage(
    "site/solar-cables",
    "Solar power cabling routed through an underground pit",
  ),
  zawadiCover: projectImage(
    "projects/zawadi/cover",
    "Zawadi Apartments residential building in Kisumu",
  ),
  zawadiApartmentBuilding: projectImage(
    "projects/zawadi/building",
    "Zawadi Apartments residential building in Kisumu",
  ),
  zawadiMeterBoxOutside: projectImage(
    "projects/zawadi/meter-box-outside",
    "Closed meter distribution board at Zawadi Apartments",
  ),
  zawadiMeterBoxInside: projectImage(
    "projects/zawadi/meter-box-inside",
    "Open meter distribution board at Zawadi Apartments",
  ),
  kikuyuCover: projectImage(
    "projects/kikuyu/cover",
    "Solar panel array above a tiled roof at the Kikuyu project",
  ),
  kikuyuArray: projectImage(
    "projects/kikuyu/array",
    "Solar panel array on a frame above a tiled roof at the Kikuyu project",
  ),
  kikuyuTeam: projectImage(
    "projects/kikuyu/team",
    "SM Engineering Limited technicians commissioning the inverter at the Kikuyu project",
  ),
  kikuyuWiring: projectImage(
    "projects/kikuyu/wiring",
    "SM technician connecting the inverter and protection wiring at the Kikuyu project",
  ),
  kikuyuInverter: projectImage(
    "projects/kikuyu/inverter",
    "Hybrid inverter with protection boxes and battery cabinet on the wall at the Kikuyu project",
  ),
  ruakaCover: projectImage(
    "projects/ruaka/cover",
    "Solar panels on the tiled roof at the Ruaka project",
  ),
  ruakaArray: projectImage(
    "projects/ruaka/array",
    "Solar panels on the tiled roof at the Ruaka project",
  ),
  ruakaInverter: projectImage(
    "projects/ruaka/inverter",
    "10 kW inverter with stacked battery mounted on the wall at the Ruaka project",
  ),
  kitengelaCover: projectImage(
    "projects/kitengela/cover",
    "Solar panels on the roof at the Kitengela project",
  ),
  kitengelaRoof: projectImage(
    "projects/kitengela/roof",
    "Solar panels on the roof beside a tall building at the Kitengela project",
  ),
  kitengelaInverters: projectImage(
    "projects/kitengela/inverters",
    "Solis inverters with protection boxes and conduit on the wall at the Kitengela project",
  ),
  kitengelaBatteries: projectImage(
    "projects/kitengela/batteries",
    "Stacked battery units mounted below the inverters at the Kitengela project",
  ),
  basangaInnCover: projectImage(
    "projects/basanga-inn/cover",
    "SM Engineering Limited mark, shown until photographs of the Basanga Inn works are added",
  ),
  transformerInspection: projectImage(
    "site/transformer-inspection",
    "Technician inspecting an outdoor power transformer and distribution enclosure",
  ),
  transformerInspectionDetail: projectImage(
    "site/transformer-terminals",
    "Inspection of transformer terminals, cooling fins and nameplate",
  ),
} as const;

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/shop", label: "Shop" },
  { href: "/faqs", label: "FAQs" },
  { href: "/about", label: "About" },
] as const;

/** The three things we sell. Home and /services both read from here. */
export const services = [
  {
    id: "solar",
    title: "Solar & Backup",
    promise: "Lower bills. Lights stay on.",
    points: [
      "Rooftop solar for homes and businesses",
      "Battery, UPS and generator backup",
      "Solar water heating and heat pumps",
      "Solar water pumping",
    ],
    image: siteImages.ruakaInverter,
  },
  {
    id: "electrical",
    title: "Electrical Works",
    promise: "Wired right the first time.",
    points: [
      "Design and installation",
      "Distribution boards and switchgear",
      "Lighting, power, CCTV and data",
      "Testing and commissioning",
    ],
    image: siteImages.zawadiMeterBoxInside,
  },
  {
    id: "care",
    title: "Safety & Care",
    promise: "Find faults before they cost you.",
    points: [
      "Inspection and testing",
      "Earthing, surge and lightning protection",
      "Maintenance and repairs",
      "Feasibility studies and supervision",
    ],
    image: siteImages.transformerInspection,
  },
] as const;

export const proofPoints = [
  { value: "33 kWp", label: "Commercial solar array, Kisumu" },
  { value: "40 kWh", label: "Battery storage, Kitengela" },
  { value: "1 team", label: "Design, install and support" },
] as const;

export const steps = [
  { title: "Assess", body: "We study your bill and your site." },
  { title: "Install", body: "We design, build and test it." },
  { title: "Support", body: "We stay on for maintenance." },
] as const;

export const featuredProjects = [
  {
    id: "kikuyu-project",
    title: "Kikuyu Solar Project",
    location: "Kikuyu, Kiambu County",
    category: "Residential Solar",
    sector: "Residential",
    filter: "residential" as const,
    capacity: "10 kW",
    role: "Solar PV, hybrid inverter and battery installation",
    summary: "A 10 kW solar power system at a home in Kikuyu, Kiambu County.",
    image: siteImages.kikuyuCover,
    gallery: [
      siteImages.kikuyuInverter,
      siteImages.kikuyuTeam,
      siteImages.kikuyuWiring,
    ],
    featured: true,
  },
  {
    id: "ruaka-project",
    title: "Ruaka Solar Project",
    location: "Ruaka, Kiambu County",
    category: "Residential Solar",
    sector: "Residential",
    filter: "residential" as const,
    capacity: "5 kWp",
    role: "Solar PV, hybrid inverter and battery installation",
    summary:
      "A 5 kWp solar array with a 10 kW inverter and 10.24 kWh battery at a home in Ruaka.",
    image: siteImages.ruakaCover,
    gallery: [siteImages.ruakaInverter],
    featured: true,
  },
  {
    id: "kitengela-project",
    title: "Kitengela Solar Project",
    location: "Kitengela, Kajiado County",
    category: "Commercial Solar",
    sector: "Commercial",
    filter: "commercial" as const,
    capacity: "24 kWp",
    role: "Solar PV, inverter and battery installation",
    summary:
      "A 24 kWp solar power system with 24 kW of inverters and a 40 kWh battery in Kitengela, Kajiado County.",
    image: siteImages.kitengelaCover,
    gallery: [siteImages.kitengelaInverters, siteImages.kitengelaBatteries],
    featured: true,
  },
  {
    id: "western-fresh-industries",
    title: "Western Fresh Industries",
    location: "Kisumu, Kenya",
    category: "Commercial Solar",
    sector: "Commercial",
    filter: "commercial" as const,
    capacity: "33 kWp",
    role: "Solar PV works together with associated electrical works",
    summary:
      "A 33 kWp rooftop solar installation with associated electrical works.",
    image: siteImages.westernFresh,
    gallery: [siteImages.westernFreshDrive],
    featured: true,
  },
  {
    id: "western-fresh-industries-electrical",
    title: "Western Fresh Industries: Plant Electrical",
    location: "Kisumu, Kenya",
    category: "Electrical Installation",
    sector: "Commercial",
    filter: "electrical" as const,
    capacity: undefined,
    role: "Design and installation of the plant electrical system",
    summary:
      "Design and installation of the plant electrical system, lighting, power and CCTV at Western Fresh Industries.",
    image: siteImages.westernFreshElectrical,
    gallery: [],
    featured: true,
  },
  {
    id: "zawadi-apartments",
    title: "Zawadi Apartments",
    location: "Kisumu, Kenya",
    category: "Residential Electrical Installation",
    sector: "Residential",
    filter: "electrical" as const,
    capacity: undefined,
    role: "Electrical design and installation",
    summary:
      "Electrical design and installation for lighting, power, CCTV, data, TV and electrical fence at Zawadi Apartments.",
    image: siteImages.zawadiCover,
    gallery: [
      siteImages.zawadiMeterBoxOutside,
      siteImages.zawadiMeterBoxInside,
    ],
    featured: true,
  },
  {
    id: "basanga-inn",
    title: "Basanga Inn",
    location: "Kenya",
    category: "Hospitality Electrical Installation",
    sector: "Hospitality",
    filter: "electrical" as const,
    capacity: undefined,
    role: "Electrical design and installation",
    summary:
      "Electrical design and installation for lighting, power, CCTV, data and TV at Basanga Inn.",
    image: siteImages.basangaInnCover,
    gallery: [],
    featured: false,
  },
] as const;

/** Manufacturer / technology partners shown on “Technology we trust”. */
export const technologyPartners = [
  {
    id: "jinko",
    name: "Jinko",
    fullName: "Jinko Solar",
    category: "solar panels",
    logo: "/images/partners/jinko.avif",
  },
  {
    id: "trina",
    name: "Trina",
    fullName: "Trina Solar",
    category: "solar panels",
    logo: "/images/partners/trina.avif",
  },
  {
    id: "ja",
    name: "JA",
    fullName: "JA Solar",
    category: "solar panels",
    logo: "/images/partners/ja.avif",
  },
  {
    id: "longi",
    name: "Longi",
    fullName: "LONGi Solar",
    category: "solar panels",
    logo: "/images/partners/longi.avif",
  },
  {
    id: "srne",
    name: "SRNE",
    fullName: "SRNE",
    category: "inverters",
    logo: "/images/partners/srne.avif",
  },
  {
    id: "solis",
    name: "Solis",
    fullName: "Solis",
    category: "inverters",
    logo: "/images/partners/solis.avif",
  },
  {
    id: "deye",
    name: "Deye",
    fullName: "Deye",
    category: "hybrid inverters",
    logo: "/images/partners/deye.avif",
  },
  {
    id: "growatt",
    name: "Growatt",
    fullName: "Growatt",
    category: "inverters",
    logo: "/images/partners/growatt.avif",
  },
  {
    id: "renergy",
    name: "Renergy",
    fullName: "Renergy",
    category: "inverters",
    logo: "/images/partners/renergy.avif",
  },
  {
    id: "huawei",
    name: "Huawei",
    fullName: "Huawei",
    category: "inverters",
    logo: "/images/partners/huawei.avif",
  },
  {
    id: "tbb-power",
    name: "TBB Power",
    fullName: "TBB Power",
    category: "inverters",
    logo: "/images/partners/tbb-power.avif",
  },
  {
    id: "dyness",
    name: "Dyness",
    fullName: "Dyness",
    category: "battery storage",
    logo: "/images/partners/dyness.avif",
  },
  {
    id: "davis-and-shirtliff",
    name: "Davis & Shirtliff",
    fullName: "Davis & Shirtliff",
    category: "solar pumping",
    logo: "/images/partners/davis-and-shirtliff.avif",
  },
  {
    id: "maqbul",
    name: "MAQBUL",
    fullName: "MAQBUL",
    category: "solar equipment",
    logo: "/images/partners/maqbul.avif",
  },
  {
    id: "veichi",
    name: "Veichi",
    fullName: "Veichi",
    category: "drives",
    logo: "/images/partners/veichi.avif",
  },
  {
    id: "megasun",
    name: "Megasun",
    fullName: "Megasun",
    category: "solar water heating",
    logo: "/images/partners/megasun.avif",
  },
  {
    id: "aquaheat",
    name: "AquaHeat",
    fullName: "AquaHeat",
    category: "solar water heating",
    logo: "/images/partners/aquaheat.avif",
  },
  {
    id: "suntree",
    name: "Suntree",
    fullName: "Suntree",
    category: "electrical protection",
    logo: "/images/partners/suntree.avif",
  },
  {
    id: "leader",
    name: "LEADER",
    fullName: "LEADER",
    category: "electrical protection",
    logo: "/images/partners/leader.avif",
  },
] as const;

export const partnerBrandNames = technologyPartners.map(
  (partner) => partner.fullName,
);

export const partnerBrandLine = partnerBrandNames.join(", ");

/** Distinctive phrases from every public section — used in metadata and schema. */
export const topicKeywords = [
  "power",
  "engineered power",
  "reliable power",
  "reliable results",
  "power systems",
  "power solutions",
  "energy",
  "energy solutions",
  "solar",
  "solar energy",
  "solar energy solutions",
  "solar technology",
  "solar solutions",
  "solar PV",
  "solar photovoltaic",
  "solar photovoltaic systems",
  "residential solar",
  "commercial solar",
  "hybrid solar",
  "hybrid solar systems",
  "grid-tied solar",
  "off-grid solar",
  "rooftop solar",
  "ground-mounted solar",
  "solar water pumping",
  "solar water heating",
  "solar thermal",
  "solar installation",
  "solar engineering",
  "solar company",
  "solar companies",
  "battery energy storage",
  "battery storage",
  "lithium battery",
  "backup power",
  "energy storage",
  "load shifting",
  "critical loads",
  "critical power",
  "critical power solutions",
  "UPS",
  "UPS systems",
  "standby generators",
  "automatic transfer systems",
  "voltage stabilisation",
  "voltage management",
  "power quality",
  "power factor correction",
  "surge protection",
  "electrical engineering",
  "electrical infrastructure",
  "electrical contractor",
  "electrical installation",
  "building electrical systems",
  "power distribution",
  "lighting systems",
  "distribution boards",
  "switchgear",
  "electrical safety",
  "electrical compliance",
  "electrical safety and compliance",
  "electrical inspection",
  "electrical testing",
  "installation verification",
  "earthing",
  "grounding",
  "earthing and grounding",
  "lightning protection",
  "compliance",
  "fault investigation",
  "operations and maintenance",
  "preventive maintenance",
  "corrective maintenance",
  "solar maintenance",
  "engineering consultancy",
  "renewable energy consultancy",
  "feasibility studies",
  "project supervision",
  "testing and commissioning",
  "engineering-led",
  "engineering company",
  "engineering companies",
  "engineering contractors",
  "engineering solutions",
  "contractor",
  "constructions",
  "construction company",
  "quality equipment",
  "professional delivery",
  "safety-first",
  "long-term support",
  "solar equipment",
  "solar panels",
  "inverters",
  "hybrid inverters",
  "solar pumps",
  "mounting systems",
  "electrical protection",
  "Home Plus",
  "Elite solar package",
  "5 kW hybrid solar",
  "10 kW hybrid solar",
  "Western Fresh Industries",
  "Tatu City solar",
  "Zawadi Apartments",
  "Basangas Inn",
  "commercial solar Kenya",
  "industrial solar Kenya",
  "hospitality solar Kenya",
  "institutional solar Kenya",
  "agricultural solar Kenya",
  ...partnerBrandNames,
] as const;

export const brandAliases = [
  "San Marina",
  "San Marina Engineering",
  "San Marina Engineering Limited",
  "San Marina Engineering Ltd",
  "San Marina Solar",
  "San Marina Electrical",
  "San Marina Engineering Kenya",
  "San Marina Kisumu",
  "Sanmarina",
  "Sanmarina Engineering",
  "SM",
  "SM Engineering",
  "SM Engineering Limited",
  "SM Engineering Kenya",
  "SM Engineering Kisumu",
  "SM Solar",
  "SM Solar & Electrical",
  "SM Solar and Electrical",
  "SM Solar Electrical",
  "SM Solar Ltd",
  "SM Solar LTD",
  "SM Solar Engineering",
  "SM Solar Kenya",
  "SM Electrical",
] as const;

export const serviceRegions = [
  {
    region: "Nyanza",
    towns: [
      "Kisumu",
      "Kisii",
      "Homa Bay",
      "Siaya",
      "Migori",
      "Nyamira",
      "Bondo",
      "Oyugis",
    ],
  },
  {
    region: "Western Kenya",
    towns: ["Kakamega", "Bungoma", "Busia", "Vihiga", "Webuye", "Mumias"],
  },
  {
    region: "Rift Valley",
    towns: [
      "Nakuru",
      "Eldoret",
      "Kericho",
      "Kitale",
      "Naivasha",
      "Narok",
      "Bomet",
      "Nanyuki",
    ],
  },
  {
    region: "Nairobi & Central",
    towns: [
      "Nairobi",
      "Thika",
      "Kiambu",
      "Machakos",
      "Nyeri",
      "Embu",
      "Murang'a",
      "Kajiado",
    ],
  },
  {
    region: "Coast",
    towns: ["Mombasa", "Malindi", "Kilifi", "Mtwapa", "Diani"],
  },
  {
    region: "Eastern & North",
    towns: ["Meru", "Kitui", "Garissa", "Isiolo"],
  },
] as const;

export const kenyanServiceTowns = [
  "Kisumu",
  "Nairobi",
  "Mombasa",
  "Nakuru",
  "Eldoret",
  "Kakamega",
  "Kisii",
  "Homa Bay",
  "Siaya",
  "Migori",
  "Nyamira",
  "Bondo",
  "Oyugis",
  "Bungoma",
  "Busia",
  "Vihiga",
  "Webuye",
  "Mumias",
  "Kericho",
  "Kitale",
  "Naivasha",
  "Narok",
  "Bomet",
  "Nanyuki",
  "Thika",
  "Kiambu",
  "Machakos",
  "Nyeri",
  "Embu",
  "Murang'a",
  "Kajiado",
  "Malindi",
  "Kilifi",
  "Mtwapa",
  "Diani",
  "Meru",
  "Kitui",
  "Garissa",
  "Isiolo",
] as const;

export const contactProjectTypes = [
  ...services.map((service) => service.title),
  "Other",
] as const;

export const pageSeo = {
  home: {
    title: "SM Engineering Limited | Solar & Electrical Kenya",
    description:
      "Solar, battery backup and electrical works for homes and businesses in Kisumu, Nairobi and across Kenya. Call +254 717 411 822.",
  },
  about: {
    title: "About SM Engineering Limited | Solar & Electrical Kenya",
    description:
      "A Kisumu-based solar and electrical engineering company working across Kenya.",
  },
  services: {
    title: "Solar & Electrical Services Kenya | SM Engineering Limited",
    description:
      "Solar and battery backup, electrical installation, safety inspection and maintenance across Kenya.",
  },
  projects: {
    title: "Solar & Electrical Projects Kenya | SM Engineering Limited",
    description:
      "Solar and electrical projects delivered in Kisumu, Kiambu, Kajiado and elsewhere in Kenya.",
  },
  faqs: {
    title: "Solar & Electrical FAQs Kenya | SM Engineering Limited",
    description:
      "Short answers on solar cost and sizing, batteries, water heating, electrical safety and maintenance.",
  },
  contact: {
    title: "Get a Quote | SM Engineering Limited Kenya",
    description:
      "Call, WhatsApp or send your details for a solar or electrical quote. +254 717 411 822.",
  },
  "service-areas": {
    title: "Where We Work in Kenya | SM Engineering Limited",
    description:
      "Based in Kisumu, serving Nairobi, Mombasa, Nakuru, Eldoret and towns across Kenya.",
  },
} as const;

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/smengineeringco/",
  },
] as const;

export function getProjectBySlug(slug: string) {
  return featuredProjects.find((project) => project.id === slug);
}
