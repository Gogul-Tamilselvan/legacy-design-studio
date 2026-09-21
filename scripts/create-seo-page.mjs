import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

// Read .env.local
const envFile = fs.readFileSync(path.resolve(process.cwd(), ".env.local"), "utf8");
const env = {};
envFile.split("\n").forEach((line) => {
  const [k, ...v] = line.split("=");
  if (k && v.length) env[k.trim()] = v.join("=").trim();
});

const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

const newPage = {
  slug: "luxury-interior-designers-in-coimbatore",
  title: "Luxury Interior Designers in Coimbatore",
  published: true,
  seo: {
    metaTitle: "Luxury Interior Designers in Coimbatore | Aadesh & Associates",
    metaDescription:
      "Award-winning luxury interior design & architecture studio in Coimbatore with 30+ years of legacy. Bespoke residential villas, penthouses, and commercial turnkey interiors.",
    metaKeywords:
      "luxury interior designers in coimbatore, interior designers coimbatore, bespoke home interiors, architects coimbatore, modern villa interiors",
    customHeadHtml: '<meta name="robots" content="index, follow"><meta property="og:locale" content="en_IN">',
  },
  hero: {
    backgroundImage: "/projects/Coimbatore Rs Puram Full Residence Project.webp",
    heading: "Bespoke Luxury Interior Design in Coimbatore",
    subheading:
      "Crafting timeless living environments with architectural precision, master craftsmanship, and three decades of design legacy.",
    formTitle: "Schedule Private Consultation",
  },
  why_section: {
    image: "/gallery/CF08ED14-ED31-4F01-8EA8-3578E8B09089.png",
    heading: "Architectural Rigor Meets Bespoke Craftsmanship",
    content:
      "<h2>Thirty Years of Spatial Mastery</h2><p>At <strong>Aadesh & Associates</strong>, luxury is not merely an aesthetic—it is a meticulously calibrated dialogue between light, material, and spatial volume. With over 30 years of generational expertise founded by Amarnath Prasad and shaped by principal designer Aadesh, our studio brings uncompromising precision to bespoke residences across Coimbatore and Tamil Nadu.</p><ul><li><strong>End-to-End Turnkey Execution:</strong> From conceptual 3D visualization and civil alterations to custom Italian marble cladding, bespoke joinery, and curated ambient illumination.</li><li><strong>Bespoke Material Curation:</strong> Direct sourcing of European veneers, hand-finished brass hardware, artisanal fabrics, and natural stone slabs.</li><li><strong>Absolute Timeline & Cost Transparency:</strong> Dedicated on-site project management ensuring flawless delivery within guaranteed completion milestones.</li></ul>",
  },
  about_section: {
    image: "/gallery/72C278A2-F1AE-4715-8452-0C1E0884BF78.png",
    heading: "A Legacy of Quiet Sophistication",
    content:
      '<h2>Our Studio Philosophy</h2><p>Founded on principles of architectural integrity and enduring elegance, Aadesh & Associates approaches every project as a unique portrait of its inhabitants. We reject fleeting trends in favor of quiet luxury—spaces that grow richer and more comforting with time.</p><blockquote>"Great design does not demand attention; it quietly commands reverence through proportion, restraint, and tactile perfection."</blockquote><p>Whether conceiving an expansive 8,000 sq.ft. private estate in RS Puram or an avant-garde commercial flagship in Race Course, our multi-disciplinary team orchestrates every detail with obsessive dedication.</p>',
  },
  content_block1: {
    heading: "Our Comprehensive Interior Architecture & Design Spectrum",
    content:
      "<h2>Tailored Design Solutions for Discerning Clients</h2><p>We provide full-spectrum architectural interior design services for high-net-worth homeowners, developers, and premium commercial enterprises across the Kongu region.</p><h3>1. Ultra-Luxury Villa & Residential Interiors</h3><p>Complete transformation of residential architecture, featuring grand double-height living spaces, temperature-controlled wine displays, master suite sanctuaries, bespoke walk-in wardrobes, and concealed ergonomic automation systems.</p><h3>2. High-End Modular Kitchens & Wardrobe Architecture</h3><p>Custom-engineered culinary spaces combining German hardware ergonomics, heat-resistant porcelain slab countertops, integrated mood backlighting, and concealed pantry zones tailored to traditional Indian culinary demands.</p><h3>3. Commercial Showrooms & Executive Offices</h3><p>Experiential retail showrooms, boutique corporate offices, and hospitality suites designed to elevate brand authority, foster collaborative productivity, and leave an indelible impression on visitors.</p>",
  },
  projects: ["rs-puram-residence", "townhall-sanitary-showroom", "vinoth-residence", "anupparpalayam-tv-unit"],
  content_block2: {
    heading: "The Seamless 4-Stage Delivery Framework",
    content:
      "<h2>How We Bring Your Vision to Life</h2><p>Our proven turnkey methodology guarantees that every detail imagined during the initial sketch is realized on-site with zero compromise on quality or craftsmanship.</p><table><thead><tr><th>Phase</th><th>Deliverables</th><th>Timeline Focus</th></tr></thead><tbody><tr><td><strong>Phase 1: Discovery & Spatial Planning</strong></td><td>Site measurement, lifestyle audit, functional zoning, mood boards, and space-planning layouts.</td><td>Weeks 1 – 2</td></tr><tr><td><strong>Phase 2: 3D Visualization & Material Board</strong></td><td>Photorealistic 3D renders, physical veneer and marble swatch selection, lighting plans.</td><td>Weeks 3 – 4</td></tr><tr><td><strong>Phase 3: Civil & Custom Fabrication</strong></td><td>Demolition, electrical re-routing, false ceiling framing, custom millwork, and joinery.</td><td>Weeks 5 – 12</td></tr><tr><td><strong>Phase 4: Curation, Detailing & Handover</strong></td><td>Soft furnishings, art placement, deep cleaning, final styling, and turnkey keys handover.</td><td>Weeks 13 – 14</td></tr></tbody></table>",
  },
  testimonials: {
    enabled: true,
    items: [
      {
        name: "Dr. K. Senthil Nathan",
        designation: "RS Puram, Coimbatore",
        rating: 5,
        content:
          "Aadesh & Associates transformed our ancestral property into a contemporary masterpiece. Their attention to joinery details and stone selection is truly world-class.",
      },
      {
        name: "Suresh Ramakrishnan",
        designation: "Race Course, Coimbatore",
        rating: 5,
        content:
          "From 3D rendering to final execution, the team delivered exactly what was promised on schedule. The lighting design and acoustic treatment in our home theatre are exceptional.",
      },
      {
        name: "Priya & Anand Raj",
        designation: "Kovaipudur Villa",
        rating: 5,
        content:
          "The 30-year legacy of Amarnath Prasad ji and Aadesh is evident in every corner. They understood our functional needs and created an exceptionally serene home.",
      },
    ],
  },
  faq: {
    enabled: true,
    items: [
      {
        question: "What makes Aadesh & Associates unique among interior designers in Coimbatore?",
        answer:
          "With over three decades of established architectural legacy, we provide end-to-end turnkey delivery combining in-house architectural planning, bespoke joinery manufacturing, and rigorous quality control with no sub-contracting ambiguities.",
      },
      {
        question: "How long does a complete villa interior project typically take?",
        answer:
          "A complete turnkey villa project typically takes between 10 to 16 weeks depending on scale and civil scope. Every milestone is tracked transparently with weekly status updates.",
      },
      {
        question: "Do you offer design consultations outside Coimbatore?",
        answer:
          "Yes, while our primary design studio is located in Coimbatore, we undertake bespoke residential and commercial projects across Tirupur, Erode, Salem, Chennai, and Bangalore.",
      },
      {
        question: "Can we select custom materials and hardware?",
        answer:
          "Absolutely. We personally guide clients through physical material selection sessions including natural marbles, quartz, imported veneers, acoustic fabrics, and German architectural hardware.",
      },
    ],
  },
};

async function run() {
  const { data: authData, error: authError } = await sb.auth.signInWithPassword({
    email: "admin@example.com",
    password: "password",
  });
  if (authError) {
    throw new Error(`Auth failed: ${authError.message}`);
  }
  console.log("Authenticated as:", authData.user.email);

  const { data: existing } = await sb.from("seo_pages").select("id").eq("slug", newPage.slug).maybeSingle();

  if (existing) {
    const { data, error } = await sb.from("seo_pages").update(newPage).eq("id", existing.id).select().single();
    if (error) throw error;
    console.log("Updated existing SEO page:", data.id, data.slug);
  } else {
    const { data, error } = await sb.from("seo_pages").insert(newPage).select().single();
    if (error) throw error;
    console.log("Created new SEO page:", data.id, data.slug);
  }
}

run().catch((err) => {
  console.error("Failed:", err);
  process.exit(1);
});
