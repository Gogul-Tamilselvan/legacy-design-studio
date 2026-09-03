// Assets are served statically from /public/assets by Next.js.
const portraitAadesh = "/assets/portrait-aadesh.jpg";
const portraitFather = "/assets/portrait-father.jpg";
const legacyDuo = "/assets/legacy-duo.jpg";
const heroInterior = "/assets/hero-interior.jpg";
const p1 = "/assets/project-1.jpg";
const p2 = "/assets/project-2.jpg";
const p3 = "/assets/project-3.jpg";
const p4 = "/assets/project-4.jpg";
const p5 = "/assets/project-5.jpg";
const p6 = "/assets/project-6.jpg";
const p7 = "/assets/project-7.jpg";
const p8 = "/assets/project-8.jpg";
const detailMaterials = "/assets/detail-materials.jpg";
const detailJoinery = "/assets/detail-joinery.jpg";
const detailStudio = "/assets/detail-studio.jpg";

export const images = {
  portraitAadesh,
  portraitFather,
  legacyDuo,
  heroInterior,
  detailMaterials,
  detailJoinery,
  detailStudio,
};

export const studio = {
  name: "Aadesh Interiors",
  designer: "Aadesh",
  title: "Interior Designer | Design & Spaces",
  tagline: "Transforming spaces into timeless experiences.",
  phone: "+91 98400 12345",
  whatsapp: "919840012345",
  email: "studio@aadeshinteriors.com",
  address: "No. 14, Poes Garden Road, Teynampet, Chennai 600018, India",
  instagram: "https://instagram.com/aadeshinteriors",
  maps: "https://www.google.com/maps?q=Teynampet,Chennai&output=embed",
  founded: 1994,
};

export type Project = {
  slug: string;
  name: string;
  location: string;
  type: string;
  category: string;
  year: string;
  area: string;
  concept: string;
  description: string;
  cover: string;
  gallery: string[];
  stages: { label: string; title: string; body: string }[];
  materials: string[];
};

export const projects: Project[] = [
  {
    slug: "the-quiet-penthouse",
    name: "The Quiet Penthouse",
    location: "Boat Club Road, Chennai",
    type: "Luxury Residential",
    category: "Residential",
    year: "2025",
    area: "6,400 sq.ft",
    concept: "Warm minimalism held together by light, stone and shadow.",
    description:
      "A four-bedroom penthouse reimagined as a single continuous volume. Walls were pulled back, ceilings recessed and the entire palette reduced to plaster, walnut and travertine so the evening light becomes the loudest element in the room.",
    cover: p1,
    gallery: [p1, p7, p6, detailJoinery],
    materials: ["Lime plaster", "American walnut", "Roman travertine", "Antique bronze", "Wool bouclé"],
    stages: [
      {
        label: "01",
        title: "Concept",
        body: "The clients wanted calm after long working days. We designed around a single idea — a home with no visual noise, where every surface either absorbs light or reflects it gently.",
      },
      {
        label: "02",
        title: "Planning",
        body: "Three partition walls were removed to create one uninterrupted living volume. Services were re-routed into a walnut spine that runs the length of the apartment.",
      },
      {
        label: "03",
        title: "Materials",
        body: "A five-material palette was locked before any drawing was finalised, keeping the execution disciplined and the interiors coherent from entrance to bedroom.",
      },
      {
        label: "04",
        title: "Execution",
        body: "Nine months on site with a dedicated project manager, weekly quality audits and full coordination between civil, joinery and lighting teams.",
      },
      {
        label: "05",
        title: "Final Result",
        body: "A residence that reads as one composed gesture — warm, quiet and entirely built around how this family actually lives.",
      },
    ],
  },
  {
    slug: "casa-terra-villa",
    name: "Casa Terra",
    location: "ECR, Chennai",
    type: "Villa Interiors",
    category: "Villas",
    year: "2025",
    area: "9,200 sq.ft",
    concept: "An earthen villa where the threshold is the architecture.",
    description:
      "A sea-facing villa organised around a sculptural stair and a double-height foyer. Travertine underfoot, hand-applied plaster on the walls and a single dark oak pivot door set the tone before you enter the house.",
    cover: p2,
    gallery: [p2, p5, p7, detailMaterials],
    materials: ["Travertine", "Hand-troweled plaster", "Dark oak", "Blackened steel", "Terracotta"],
    stages: [
      { label: "01", title: "Concept", body: "The brief asked for a house that felt cool, quiet and grounded even in coastal heat." },
      { label: "02", title: "Planning", body: "The foyer was widened and the stair rebuilt as a free-flowing curve to open the sightline from door to garden." },
      { label: "03", title: "Materials", body: "Porous, breathable finishes were chosen for the humidity — plaster, stone and solid timber, no laminates." },
      { label: "04", title: "Execution", body: "Fourteen months, with an on-site plaster artisan team trained specifically for the wall finish." },
      { label: "05", title: "Final Result", body: "A villa that feels older and calmer than its age — exactly what the family wanted." },
    ],
  },
  {
    slug: "meridian-workspace",
    name: "Meridian Workspace",
    location: "Guindy, Chennai",
    type: "Commercial Interiors",
    category: "Commercial",
    year: "2024",
    area: "18,000 sq.ft",
    concept: "A workplace with the warmth of a residence and the rigour of an office.",
    description:
      "Headquarters for a financial services firm. Slatted oak ceilings soften the acoustics, steel-framed glass keeps sightlines open, and a single stone boardroom table anchors the leadership floor.",
    cover: p3,
    gallery: [p3, p8, detailStudio, p6],
    materials: ["Oak slat acoustic ceiling", "Blackened steel glazing", "Grey stone", "Tan leather", "Linen drapery"],
    stages: [
      { label: "01", title: "Concept", body: "Move away from the corporate grey box — build a workplace people are happy to return to." },
      { label: "02", title: "Planning", body: "Zoning split the floor into focus, collaboration and client-facing bands, each with its own light temperature." },
      { label: "03", title: "Materials", body: "Acoustic performance drove the material selection; every soft surface was specified against a measured reverberation target." },
      { label: "04", title: "Execution", body: "Delivered in phases over seven months with zero business downtime for the client." },
      { label: "05", title: "Final Result", body: "A headquarters that now doubles as the company's strongest client presentation." },
    ],
  },
  {
    slug: "sera-hotel-lobby",
    name: "Sera Hospitality",
    location: "Pondicherry",
    type: "Hospitality",
    category: "Hospitality",
    year: "2024",
    area: "11,500 sq.ft",
    concept: "Arrival as theatre — dark timber, stone and pooled bronze light.",
    description:
      "A boutique hotel lobby and lounge designed as a slow decompression from street to suite, using fluted timber walls, a monolithic stone reception and warm low-level lighting.",
    cover: p4,
    gallery: [p4, p8, p3, detailJoinery],
    materials: ["Fluted rosewood", "Split-face stone", "Aged brass", "Cognac leather", "Herringbone oak"],
    stages: [
      { label: "01", title: "Concept", body: "Guests should feel the temperature of the building change the moment they enter." },
      { label: "02", title: "Planning", body: "Circulation was re-planned so check-in, lounge and lift lobby never visually collide." },
      { label: "03", title: "Materials", body: "Dark, tactile finishes with brass reflectors to keep the space warm rather than heavy." },
      { label: "04", title: "Execution", body: "Ten months, executed around a live property with phased handovers." },
      { label: "05", title: "Final Result", body: "An arrival sequence the operator now uses as its signature brand image." },
    ],
  },
  {
    slug: "linen-house-apartment",
    name: "Linen House",
    location: "Alwarpet, Chennai",
    type: "Apartment Interiors",
    category: "Apartments",
    year: "2023",
    area: "2,850 sq.ft",
    concept: "A soft, tactile apartment built entirely from natural fibre and oak.",
    description:
      "A compact apartment for a young family, where storage disappears into fluted oak and every textile was chosen for how it ages.",
    cover: p5,
    gallery: [p5, p7, detailMaterials, p1],
    materials: ["Fluted oak", "Washed linen", "Jute", "Matte black metal", "Lime wash"],
    stages: [
      { label: "01", title: "Concept", body: "Maximum calm in a modest footprint." },
      { label: "02", title: "Planning", body: "Every wall was audited for storage potential before a single piece of furniture was specified." },
      { label: "03", title: "Materials", body: "Only finishes that improve with wear — solid oak, linen, jute, lime wash." },
      { label: "04", title: "Execution", body: "Five months, delivered turnkey with furniture and styling." },
      { label: "05", title: "Final Result", body: "A family apartment that feels twice its size and ages beautifully." },
    ],
  },
  {
    slug: "walnut-kitchen-residence",
    name: "The Walnut Kitchen",
    location: "Nungambakkam, Chennai",
    type: "Custom Interiors",
    category: "Residential",
    year: "2023",
    area: "1,100 sq.ft",
    concept: "One room, one material, executed to millimetre tolerance.",
    description:
      "A kitchen and dining renovation built around handleless walnut cabinetry and a single honed stone island with a waterfall edge.",
    cover: p6,
    gallery: [p6, detailMaterials, p7, p1],
    materials: ["American walnut", "Honed limestone", "Matte black tapware", "Concealed LED", "Smoked oak floor"],
    stages: [
      { label: "01", title: "Concept", body: "The client cooks daily — the room had to be beautiful and genuinely usable." },
      { label: "02", title: "Planning", body: "Ergonomics were set first: work triangle, counter heights, drawer depths, then aesthetics." },
      { label: "03", title: "Materials", body: "Walnut veneer sequenced across all doors so the grain runs continuously." },
      { label: "04", title: "Execution", body: "Cabinetry prototyped in the workshop before installation to guarantee shadow-gap alignment." },
      { label: "05", title: "Final Result", body: "A kitchen with no visible hardware and no wasted movement." },
    ],
  },
  {
    slug: "atrium-apartments",
    name: "Atrium Residence",
    location: "Adyar, Chennai",
    type: "Modern Homes",
    category: "Apartments",
    year: "2022",
    area: "3,600 sq.ft",
    concept: "Light-first planning for a north-facing home.",
    description:
      "A north-facing apartment rebalanced with pale plaster, oak flooring and a bronze pendant that acts as the room's single ornament.",
    cover: p7,
    gallery: [p7, p5, p1, detailStudio],
    materials: ["Pale plaster", "European oak", "Aged bronze", "Bouclé", "Raw silk"],
    stages: [
      { label: "01", title: "Concept", body: "Compensate for weak daylight without resorting to bright artificial light." },
      { label: "02", title: "Planning", body: "Openings were widened and reflective pale surfaces placed opposite every window." },
      { label: "03", title: "Materials", body: "Warm-toned neutrals only, to counteract the cool northern light." },
      { label: "04", title: "Execution", body: "Six months including full furniture procurement." },
      { label: "05", title: "Final Result", body: "A home that reads bright at every hour of the day." },
    ],
  },
  {
    slug: "aurelia-boutique",
    name: "Aurelia Boutique",
    location: "Khader Nawaz Khan Road, Chennai",
    type: "Commercial Interiors",
    category: "Commercial",
    year: "2022",
    area: "2,200 sq.ft",
    concept: "Curved plaster niches that turn merchandise into sculpture.",
    description:
      "A luxury accessories boutique where curved plaster niches, bronze shelving and layered warm lighting frame each product individually.",
    cover: p8,
    gallery: [p8, p4, p3, detailJoinery],
    materials: ["Curved plaster", "Brushed bronze", "Limestone floor", "Warm spot lighting", "Suede lining"],
    stages: [
      { label: "01", title: "Concept", body: "Fewer products, better framed — retail as gallery." },
      { label: "02", title: "Planning", body: "Sightlines mapped from the shopfront so three key niches are visible from the street." },
      { label: "03", title: "Materials", body: "Plaster curves built on CNC formwork, finished by hand." },
      { label: "04", title: "Execution", body: "Four months, delivered ahead of the festive retail season." },
      { label: "05", title: "Final Result", body: "Footfall conversion improved measurably in the first quarter." },
    ],
  },
];

export const categories = ["All", "Residential", "Villas", "Apartments", "Commercial", "Hospitality"];

export const services = [
  { n: "01", title: "Residential Interior Design", body: "Complete homes designed around how a family actually lives, from planning to final styling.", image: p1, tags: ["Homes", "Planning", "Styling"] },
  { n: "02", title: "Luxury Home Interiors", body: "High-specification residences with bespoke joinery, curated materials and layered lighting design.", image: p5, tags: ["Bespoke", "Materials", "Lighting"] },
  { n: "03", title: "Villa Interiors", body: "Large-format homes where architecture, landscape and interior are resolved as one composition.", image: p2, tags: ["Villas", "Architecture", "Landscape"] },
  { n: "04", title: "Apartment Interiors", body: "Space-efficient, tactile apartments that feel generous regardless of footprint.", image: p7, tags: ["Apartments", "Compact", "Tactile"] },
  { n: "05", title: "Commercial Interiors", body: "Retail, showroom and clinic environments designed to hold attention and convert it.", image: p8, tags: ["Retail", "Showroom", "Clinics"] },
  { n: "06", title: "Office Design", body: "Workplaces planned around acoustics, focus and the culture of the organisation.", image: p3, tags: ["Workplace", "Acoustics", "Culture"] },
  { n: "07", title: "Space Planning", body: "Rigorous zoning, circulation and ergonomics before a single finish is selected.", image: detailStudio, tags: ["Zoning", "Circulation", "Ergonomics"] },
  { n: "08", title: "3D Visualization", body: "Photoreal walkthroughs so clients experience the space fully before execution begins.", image: p6, tags: ["Renders", "Walkthroughs", "Preview"] },
  { n: "09", title: "Furniture & Material Selection", body: "Curated procurement across Indian and international makers, sourced and quality-checked by us.", image: detailMaterials, tags: ["Procurement", "Curation", "QC"] },
  { n: "10", title: "Turnkey Interior Solutions", body: "One contract, one accountable team, from demolition to the day you move in.", image: p4, tags: ["Turnkey", "End-to-end", "Delivery"] },
  { n: "11", title: "Project Management", body: "On-site supervision, vendor coordination, cost control and weekly progress reporting.", image: detailJoinery, tags: ["Supervision", "Coordination", "Reporting"] },
  { n: "12", title: "Custom Interior Concepts", body: "Bespoke pieces and one-off details designed and fabricated for a single space.", image: p6, tags: ["Custom", "One-off", "Fabrication"] },
];

export const process = [
  { n: "01", title: "Consultation", body: "We listen first. Lifestyle, routines, budget and ambitions are mapped before any design work begins." },
  { n: "02", title: "Concept", body: "A clear design direction with spatial narrative, mood, palette and reference imagery." },
  { n: "03", title: "Design Development", body: "Layouts, materials, colour, lighting, furniture and every technical detail resolved on drawing." },
  { n: "04", title: "3D Visualization", body: "Photoreal renders and walkthroughs so you experience the space before a wall is touched." },
  { n: "05", title: "Execution", body: "Site supervision, vendor coordination and uncompromising quality control, week after week." },
  { n: "06", title: "Final Reveal", body: "Styling, snagging and handover — the day the drawings become the place you live in." },
];

export const achievements = [
  { value: 31, suffix: "+", label: "Years of experience" },
  { value: 248, suffix: "", label: "Major projects delivered" },
  { value: 190, suffix: "+", label: "Clients served" },
  { value: 11, suffix: "", label: "Design awards won" },
];

// Grouped professional credentials used by the Achievements / Credentials section.
export const credentialGroups = [
  {
    title: "Qualifications",
    items: [
      "B.Sc. Interior Design, Chennai School of Architecture",
      "Advanced Diploma in Spatial Design, Milan (short residency)",
    ],
  },
  {
    title: "Certifications",
    items: [
      "Registered member, Institute of Indian Interior Designers (IIID)",
      "Certified in AutoCAD, 3ds Max, V-Ray and SketchUp workflows",
    ],
  },
  {
    title: "Awards & Recognition",
    items: [
      "South India Design Review — Emerging Designer, 2024",
      "IIID Southern Chapter — Residential Project of the Year, 2025",
    ],
  },
];

// Kept for backwards compatibility with anything still importing the flat list.
export const credentials = credentialGroups.flatMap((g) => g.items);

export const testimonials = [
  {
    quote:
      "We had spoken to four studios. Aadesh was the only one who asked how we spend our evenings before he showed us a single image. The house is exactly what we described but never could have drawn.",
    name: "Meera & Rahul Iyer",
    project: "The Quiet Penthouse",
    date: "05 Jan, 2026",
    avatar: p1,
  },
  {
    quote:
      "Thirty years of experience on site is not something you can fake. Mr. Ramanathan caught structural issues our contractor missed, and the handover was flawless.",
    name: "Dr. S. Krishnan",
    project: "Casa Terra",
    date: "18 Nov, 2025",
    avatar: p2,
  },
  {
    quote:
      "Our headquarters was delivered in phases without a single day of downtime. Clients now comment on the office before they comment on the pitch.",
    name: "Vikram Menon",
    project: "Meridian Workspace",
    date: "27 Aug, 2025",
    avatar: p3,
  },
  {
    quote:
      "Every material sample was brought to our home, in our light, before we approved it. That level of care is rare.",
    name: "Anjali Prasad",
    project: "Linen House",
    date: "14 May, 2025",
    avatar: p4,
  },
];

export const gallery = [
  { src: p1, alt: "Warm minimal penthouse living room with travertine table and bronze lamp", tall: true },
  { src: detailJoinery, alt: "Close detail of fluted oak joinery meeting a bronze reveal", tall: true },
  { src: p6, alt: "Walnut kitchen with honed stone waterfall island" },
  { src: detailMaterials, alt: "Flat lay of oak, walnut, travertine, marble and bronze material samples" },
  { src: p5, alt: "Minimal bedroom with fluted timber headboard wall and linen bedding", tall: true },
  { src: p7, alt: "Dining area with round oak table and sculptural bronze pendant" },
  { src: detailStudio, alt: "Interior design studio desk with floor plans, fabric swatches and timber samples" },
  { src: p4, alt: "Hotel lobby with fluted timber wall, stone reception desk and brass pendants", tall: true },
  { src: p2, alt: "Villa foyer with curved stair, travertine floor and dark oak pivot door" },
  { src: p8, alt: "Boutique interior with curved plaster niches and bronze shelving" },
  { src: legacyDuo, alt: "Aadesh and his father in the studio beside an architectural model" },
  { src: p3, alt: "Corporate boardroom with oak slat ceiling and stone table" },
];
