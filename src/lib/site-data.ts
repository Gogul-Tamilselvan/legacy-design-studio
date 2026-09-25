// Assets are served statically from /public/assets by Next.js.
const portraitAadesh = "/founder.webp";
const portraitFather = "/Father.webp";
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
  name: "Aadesh & Associates",
  designer: "Aadesh Prasad",
  designerRole: "Founder of Aadesh & Associates",
  designerQualification: "Master's Degree in Interior Design",
  designerExperience: "30+ years of professional experience",
  title: "Interior Design & Architecture",
  tagline: "Your wish, my design.",
  phone: "+91 93450 91873",
  phoneAlt: "+91 94437 45067",
  whatsapp: "919345091873",
  whatsappAlt: "919443745067",
  email: "aadeshamar57@gmail.com",
  address: "206, 2nd Floor, 2-A, Saravana Complex, Punniyakodi Street, R.S. Puram, Coimbatore 641002, India",
  instagram: "https://www.instagram.com/aadhudarkprince?igsi=MW5jaXA2NDZ2cDBuNg%3D%3D&utm_source=qr",
  maps: "https://www.google.com/maps?q=Saravana+Complex,R.S.+Puram,Coimbatore&output=embed",
  founded: 1997,
};

// Founder profile used on the About page.
export const founder = {
  name: "Aadesh Prasad",
  role: "Founder of Aadesh & Associates",
  qualification: "Master's Degree in Interior Design",
  experience: "30+ years of professional experience in interior design",
  achievement:
    "Recognised by his clients for creativity, trust, attention to detail and a deep understanding of their needs — designing spaces from the client's perspective and turning their ideas into interiors they truly love.",
  bio: [
    "With over 30 years of experience in interior design, Aadesh Prasad is the founder of Aadesh & Associates, with a passion for creating beautiful, functional and timeless interiors.",
    "Over the years, his work has been built on creativity, trust, attention to detail and a deep understanding of his clients' needs. His greatest strength is designing spaces from the client's perspective — understanding their wishes and turning their ideas into interiors they truly love.",
    "With three decades of experience, he continues to bring a combination of experience, creativity and personal involvement to every project.",
  ],
  quote: "Your wish, my design.",
};

// Company history / legacy used on the homepage LegacySection.
export const legacy = {
  body: [
    "Aadesh & Associates carries a legacy of over 30 years in the interior design industry, founded by Amarnath Prasad with a vision to create interiors that combine creativity, functionality and timeless elegance.",
    "What began as a passion for design has grown into a trusted name through decades of dedicated work and strong relationships with clients. With 1000+ clients placing their trust in the company, Aadesh & Associates has built its reputation through quality, personalised design and a commitment to delivering every project from the client's perspective.",
    "Today, the company continues its legacy by combining three decades of experience with fresh ideas and modern design, while staying true to the values of trust, quality and client satisfaction.",
  ],
  strapline: "30+ Years of Design. 1000+ Happy Clients. One Lasting Legacy.",
  stats: [
    { v: "30+", k: "Years of design" },
    { v: "1000+", k: "Happy clients" },
    { v: "One", k: "Lasting legacy" },
  ],
};

// Vision & mission statements used on the About / Services pages.
export const vision =
  "To create beautiful, functional and timeless spaces that reflect the personality, lifestyle and vision of every client, while maintaining the highest standards of creativity, quality and craftsmanship.";

export const mission =
  "To transform every client's idea into a thoughtfully designed space through personalised design, professional expertise, quality execution and complete client satisfaction. With over 30 years of experience, we believe great interior design is not just about creating beautiful spaces — it is about creating spaces people truly love to live and work in.";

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

export type Service = {
  n: string;
  slug: string;
  title: string;
  tagline: string;
  body: string;
  intro: string;
  image: string;
  gallery: string[];
  tags: string[];
  features: { title: string; body: string }[];
  deliverables: string[];
  // Layout variant (1–5) — controls which template the detail page renders.
  layout: 1 | 2 | 3 | 4 | 5;
};

export const services: Service[] = [
  {
    n: "01",
    slug: "residential-interior-design",
    title: "Residential Interior Design",
    tagline: "Homes designed around how you actually live.",
    body: "Complete homes designed around how a family actually lives, from planning to final styling.",
    intro:
      "We design complete homes that fit the way you live — not a template, but a space shaped around your routines, your family and the light you have. From the first layout to the final cushion, every decision is made with how the room will actually be used.",
    image: p1,
    gallery: [p1, p7, p6],
    tags: ["Homes", "Planning", "Styling"],
    features: [
      { title: "Lifestyle-led planning", body: "Layouts built around your daily routines, storage needs and how each room is really used." },
      { title: "Considered material palette", body: "Finishes chosen for how they age, hold light and feel underfoot — comfort as much as looks." },
      { title: "Full styling", body: "Furniture, textiles, lighting and the finishing details that make a house feel like home." },
    ],
    deliverables: ["Space planning", "Material & colour scheme", "Furniture layout", "Lighting design", "Styling & handover"],
    layout: 1,
  },
  {
    n: "02",
    slug: "commercial-interior-design",
    title: "Commercial Interior Design",
    tagline: "Spaces that hold attention and convert it.",
    body: "Retail, showroom and clinic environments designed to hold attention and convert it.",
    intro:
      "Retail floors, showrooms and clinics designed to work commercially — guiding people through the space, framing what matters, and leaving the right impression. Good commercial design is measured in how people move, feel and return.",
    image: p8,
    gallery: [p8, p4, p3],
    tags: ["Retail", "Showroom", "Clinics"],
    features: [
      { title: "Customer-flow planning", body: "Circulation mapped so visitors are drawn naturally to key products and zones." },
      { title: "Brand-aligned identity", body: "Materials, colour and lighting tuned to reflect the brand the moment someone walks in." },
      { title: "Durable specification", body: "Finishes selected to take heavy footfall and still look considered years later." },
    ],
    deliverables: ["Footfall & zoning study", "Brand-aligned concept", "Fixture & display design", "Lighting scheme", "Execution"],
    layout: 2,
  },
  {
    n: "03",
    slug: "office-workspace-interiors",
    title: "Office & Workspace Interiors",
    tagline: "Workplaces planned around focus and culture.",
    body: "Workplaces planned around acoustics, focus and the culture of the organisation.",
    intro:
      "Workplaces designed around how a team actually works — balancing focus and collaboration, managing acoustics, and reflecting the culture of the organisation. A good office is one people are glad to return to.",
    image: p3,
    gallery: [p3, p8, detailStudio],
    tags: ["Workplace", "Acoustics", "Culture"],
    features: [
      { title: "Zoned for the work", body: "Focus, collaboration and client-facing areas planned as distinct, calibrated bands." },
      { title: "Acoustic comfort", body: "Materials and layout tuned against real noise targets, not guesswork." },
      { title: "Culture made visible", body: "The identity of the organisation carried through every surface and detail." },
    ],
    deliverables: ["Workspace zoning", "Acoustic strategy", "Furniture & systems", "Lighting & power planning", "Phased fit-out"],
    layout: 3,
  },
  {
    n: "04",
    slug: "turnkey-interior-projects",
    title: "Turnkey Interior Projects",
    tagline: "One contract, one team, one point of accountability.",
    body: "One contract, one accountable team, from demolition to the day you move in.",
    intro:
      "The whole project delivered under one roof — design, procurement, execution and handover — so you never have to coordinate separate contractors. One contract, one accountable team, from demolition to the day you move in.",
    image: p4,
    gallery: [p4, p1, p5],
    tags: ["Turnkey", "End-to-end", "Delivery"],
    features: [
      { title: "Single point of contact", body: "One team owns design, build and delivery — no gaps between vendors to manage." },
      { title: "Fixed scope & timeline", body: "Clear deliverables and a schedule agreed before work begins." },
      { title: "Move-in ready", body: "Handover of a finished, styled, snag-free space on the agreed date." },
    ],
    deliverables: ["Complete design", "Procurement", "Civil & joinery works", "Coordination", "Snagging & handover"],
    layout: 4,
  },
  {
    n: "05",
    slug: "space-planning-layout-design",
    title: "Space Planning & Layout Design",
    tagline: "The discipline that comes before any finish.",
    body: "Rigorous zoning, circulation and ergonomics before a single finish is selected.",
    intro:
      "Before any colour or material is chosen, the plan has to work. We resolve zoning, circulation and ergonomics first — the invisible discipline that makes a finished space feel effortless to move through.",
    image: detailStudio,
    gallery: [detailStudio, p3, p7],
    tags: ["Zoning", "Circulation", "Ergonomics"],
    features: [
      { title: "Zoning", body: "Every function given the right place, size and relationship to the rooms around it." },
      { title: "Circulation", body: "Clear, natural movement through the space with no wasted or awkward paths." },
      { title: "Ergonomics", body: "Heights, clearances and reach distances resolved to human scale before design begins." },
    ],
    deliverables: ["Site & requirement study", "Zoning plan", "Circulation diagram", "Furniture layout", "Ergonomic detailing"],
    layout: 5,
  },
  {
    n: "06",
    slug: "furniture-custom-design",
    title: "Furniture & Custom Design",
    tagline: "Bespoke pieces made for a single space.",
    body: "Bespoke furniture and one-off details designed and fabricated for a single space.",
    intro:
      "When nothing off-the-shelf fits, we design and fabricate it. Bespoke furniture, joinery and one-off details drawn for a specific space and made to millimetre tolerance by craftsmen we've worked with for years.",
    image: detailMaterials,
    gallery: [detailMaterials, detailJoinery, p6],
    tags: ["Bespoke", "Furniture", "Fabrication"],
    features: [
      { title: "Designed for the space", body: "Pieces drawn to fit the exact dimensions, use and character of the room." },
      { title: "Material honesty", body: "Solid timber, stone and metal chosen to wear well and improve with age." },
      { title: "Workshop precision", body: "Prototyped and fabricated to guarantee shadow-gap and grain alignment." },
    ],
    deliverables: ["Concept sketches", "Technical drawings", "Material selection", "Prototyping", "Fabrication & install"],
    layout: 1,
  },
  {
    n: "07",
    slug: "false-ceiling-lighting-flooring",
    title: "False Ceiling, Lighting & Flooring",
    tagline: "The layers that tie a room together.",
    body: "Layered ceilings, considered lighting schemes and flooring detailed to tie every room together.",
    intro:
      "Ceiling, lighting and flooring are the three planes that quietly define a room. We design them together — layered ceilings, a considered lighting scheme and flooring detailed to the edge — so the space reads as one resolved whole.",
    image: p6,
    gallery: [p6, p1, detailJoinery],
    tags: ["Ceiling", "Lighting", "Flooring"],
    features: [
      { title: "Layered ceilings", body: "Recesses, coves and levels that shape volume and conceal services cleanly." },
      { title: "Lighting scheme", body: "Ambient, task and accent layers set to warm, comfortable levels for every use." },
      { title: "Flooring detail", body: "Materials, transitions and edges resolved so the floor grounds the whole scheme." },
    ],
    deliverables: ["Ceiling design", "Lighting layout", "Fixture selection", "Flooring specification", "Coordination"],
    layout: 2,
  },
  {
    n: "08",
    slug: "material-colour-selection",
    title: "Material & Colour Selection",
    tagline: "Palettes chosen for how they age and hold light.",
    body: "Curated materials, finishes and palettes chosen for how they age and hold light.",
    intro:
      "The palette is the personality of a space. We curate materials, finishes and colour with a designer's eye — tested in your light, chosen for how they age, and locked into a coherent scheme before execution begins.",
    image: detailJoinery,
    gallery: [detailJoinery, detailMaterials, p5],
    tags: ["Materials", "Colour", "Finishes"],
    features: [
      { title: "Tested in your light", body: "Samples viewed in the actual space, at the times of day you'll live in it." },
      { title: "Coherent palette", body: "A disciplined, limited palette that holds the whole project together." },
      { title: "Ages well", body: "Finishes chosen to improve with wear rather than date quickly." },
    ],
    deliverables: ["Palette concept", "Material sampling", "Finish specification", "Colour scheme", "Approval boards"],
    layout: 3,
  },
  {
    n: "09",
    slug: "interior-renovation-redesign",
    title: "Interior Renovation & Redesign",
    tagline: "New life for the space you already have.",
    body: "Reworking existing spaces — reimagined layouts, refreshed finishes and better flow.",
    intro:
      "Not every project starts from scratch. We rework existing spaces — opening up layouts, refreshing finishes and fixing the flow — to give a home or workplace a new life without the cost of starting over.",
    image: p7,
    gallery: [p7, p2, p1],
    tags: ["Renovation", "Redesign", "Refresh"],
    features: [
      { title: "Assess & reimagine", body: "A clear-eyed look at what works, what doesn't, and what the space could become." },
      { title: "Better flow", body: "Reworked layouts that fix the awkward corners and open up how the space is used." },
      { title: "Refreshed finishes", body: "Updated materials, colour and lighting that modernise without a full rebuild." },
    ],
    deliverables: ["Existing-condition study", "Redesign concept", "Layout changes", "Finish upgrades", "Execution"],
    layout: 4,
  },
  {
    n: "10",
    slug: "project-management-execution",
    title: "Project Management & Execution",
    tagline: "Design that actually gets built, on time.",
    body: "On-site supervision, vendor coordination, cost control and weekly progress reporting.",
    intro:
      "A design is only as good as its execution. We manage the site end to end — supervision, vendor coordination, cost control and weekly reporting — so the finished space matches the drawings exactly and lands on schedule.",
    image: p5,
    gallery: [p5, p4, detailStudio],
    tags: ["Supervision", "Coordination", "Reporting"],
    features: [
      { title: "On-site supervision", body: "Regular quality audits so the build matches the drawing, detail for detail." },
      { title: "Vendor coordination", body: "Civil, joinery, electrical and finishing teams sequenced to work without clashes." },
      { title: "Cost & time control", body: "Transparent budgeting and weekly progress reporting from start to handover." },
    ],
    deliverables: ["Project schedule", "Vendor coordination", "Quality audits", "Cost control", "Weekly reporting"],
    layout: 5,
  },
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
  { value: 30, suffix: "+", label: "Years of experience" },
  { value: 1000, suffix: "+", label: "Clients served" },
  { value: 3, suffix: "", label: "Decades of design" },
  { value: 1, suffix: "", label: "Lasting legacy" },
];

// Grouped professional credentials used by the Achievements / Credentials section.
export const credentialGroups = [
  {
    title: "Qualification",
    items: [
      "Master's Degree in Interior Design",
    ],
  },
  {
    title: "Experience",
    items: [
      "30+ years of professional experience in interior design",
      "Residential, commercial, office and turnkey interiors",
    ],
  },
  {
    title: "Recognition",
    items: [
      "Recognised by 1000+ clients as one of the best interior designers in Tamil Nadu",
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
      "Thirty years of experience on site is not something you can fake. Aadesh caught issues our contractor missed, and the handover was flawless.",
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
