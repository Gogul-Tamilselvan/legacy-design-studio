import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

const envFile = fs.readFileSync(path.resolve(process.cwd(), ".env.local"), "utf8");
const env = {};
envFile.split("\n").forEach((line) => {
  const [k, ...v] = line.split("=");
  if (k && v.length) env[k.trim()] = v.join("=").trim();
});

const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

async function run() {
  const { error: authErr } = await sb.auth.signInWithPassword({
    email: "admin@example.com",
    password: "password",
  });
  if (authErr) throw authErr;

  const updateData = {
    why_section: {
      heading: "Tailored Architecture for High-End Living",
      image: "/gallery/3F8C72A1-D4CE-4E40-99D7-969F4F6E11AC.png",
      content:
        "<h2>Architectural Rigor &amp; Spatial Harmony</h2><p>Modern villa interiors require a seamless dialogue between interior spaces and exterior landscape. Our studio brings over 30 years of generational expertise to craft bespoke living spaces tailored for Coimbatore's climate and lifestyle.</p><ul><li>Bespoke double-height living room layouts</li><li>Concealed smart home automation &amp; architectural lighting</li><li>Direct European sourcing for natural stones and veneers</li></ul>",
    },
    about_section: {
      heading: "Generational Excellence in Private Residences",
      image: "/gallery/9166935B-DB1B-4894-B733-4F6A07C2840C.png",
      content:
        '<h2>Three Decades of Master Joinery</h2><p>Founded by Amarnath Prasad and led by Aadesh, our design team combines traditional architectural wisdom with clean, modern minimalism.</p><blockquote><p>"A luxury villa should feel effortlessly calm, where every material was chosen with intent."</p></blockquote>',
    },
    content_block1: {
      heading: "Bespoke Villa Spaces We Master",
      content:
        '<h2>Comprehensive Residence Transformations</h2><p>From grand entry foyers to private spa-inspired master suites, we design every square foot to deliver both aesthetic grandeur and functional longevity.</p><figure class="image"><img src="/gallery/CF08ED14-ED31-4F01-8EA8-3578E8B09089.png" alt="Bespoke Villa Joinery"><figcaption>Custom fluted paneling and Italian marble accents</figcaption></figure>',
    },
  };

  const { data, error } = await sb
    .from("seo_pages")
    .update(updateData)
    .eq("slug", "modern-villa-interior-designers-in-coimbatore")
    .select()
    .single();

  if (error) {
    console.error("Update error:", error);
  } else {
    console.log("Successfully updated images for page:", data.slug);
  }
}

run().catch((err) => {
  console.error("Failed:", err);
  process.exit(1);
});
