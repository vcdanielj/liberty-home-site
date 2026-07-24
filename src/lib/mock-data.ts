import type { Testimonial, Project, BlogPost } from "@/types/content";

/* ==========================================================================
   Liberty Home Construction — Mock Data
   Placeholder content for development until CMS integration (Sprint 7+)
   ========================================================================== */

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    name: "Maria G.",
    city: "Elgin, IL",
    text: "Liberty Home replaced our entire roof after a storm and the experience was incredible. From the initial inspection to the final cleanup, everything was professional and on time. Our new roof looks amazing!",
    rating: 5,
    platform: "google",
    date: "2025-11",
  },
  {
    name: "Robert & Linda K.",
    city: "Schaumburg, IL",
    text: "We had three companies quote us for siding. Liberty was the most thorough and honest. The crew was respectful of our property, and the vinyl siding transformation is stunning. Highly recommend!",
    rating: 5,
    platform: "google",
    date: "2025-09",
  },
  {
    name: "James T.",
    city: "Naperville, IL",
    text: "Called at 11pm during a bad leak. Someone answered immediately and had a crew out within 2 hours to tarp the damage. That kind of response is rare. Will use Liberty for all future roofing work.",
    rating: 5,
    platform: "yelp",
    date: "2025-10",
  },
  {
    name: "Sandra P.",
    city: "Aurora, IL",
    text: "The gutter installation was flawless. They cleaned up everything and even showed us how the new gutter guards work. Price was fair and the team was super friendly.",
    rating: 5,
    platform: "google",
    date: "2025-08",
  },
  {
    name: "Carlos M.",
    city: "Hoffman Estates, IL",
    text: "Liberty replaced our old asphalt shingles with a beautiful metal roof. The attention to detail on the flashing and trim work was exceptional. Best investment we've made in our home.",
    rating: 5,
    platform: "bbb",
    date: "2025-12",
  },
  {
    name: "Patricia W.",
    city: "Streamwood, IL",
    text: "From estimate to completion, everything was transparent. No hidden fees, no surprises. The new TPO roof on our flat section is exactly what we needed. Great team!",
    rating: 5,
    platform: "google",
    date: "2026-01",
  },
];

export const MOCK_PROJECTS: Project[] = [
  {
    title: "Complete Roof Replacement",
    slug: "complete-roof-replacement-elgin",
    service: "Roofing",
    year: 2025,
    city: "Elgin",
    description:
      "Full architectural shingle replacement on a 2-story colonial home. Included new ridge vent, ice & water shield, and upgraded flashing.",
    gallery: ["/projects/roof-replacement-real.jpeg"],
    featured: true,
    materials: ["CertainTeed Landmark", "Ice & Water Shield"],
    duration: "3 days",
  },
  {
    title: "Vinyl Siding Transformation",
    slug: "vinyl-siding-transformation-naperville",
    service: "Siding",
    year: 2025,
    city: "Naperville",
    description:
      "Complete vinyl siding installation with insulated backing. Transformed the curb appeal of this ranch-style home.",
    gallery: ["/projects/siding-real.jpeg"],
    featured: true,
    materials: ["CertainTeed Cedar Impressions"],
    duration: "5 days",
  },
  {
    title: "Storm Damage Emergency",
    slug: "storm-damage-emergency-schaumburg",
    service: "Emergency 24/7",
    year: 2025,
    city: "Schaumburg",
    description:
      "Emergency tarping and full roof repair after severe hailstorm. Insurance claim assistance included.",
    gallery: ["/projects/storm-emergency-1.jpg"],
    featured: true,
    duration: "1 day (tarp) + 4 days (repair)",
  },
  {
    title: "Seamless Gutter System",
    slug: "seamless-gutter-system-aurora",
    service: "Gutters",
    year: 2025,
    city: "Aurora",
    description:
      "6-inch seamless aluminum gutters with LeafGuard protection system. Eliminated years of water damage issues.",
    gallery: ["/projects/gutters-real.jpg"],
    featured: true,
    materials: ["6\" Seamless Aluminum", "LeafGuard Pro"],
    duration: "2 days",
  },
  {
    title: "Metal Roof Installation",
    slug: "metal-roof-installation-bartlett",
    service: "Roofing",
    year: 2024,
    city: "Bartlett",
    description:
      "Standing seam metal roof in charcoal gray. 50-year warranty with snow guards and custom trim work.",
    gallery: ["/projects/metal-roof-real.jpg"],
    featured: true,
    materials: ["Standing Seam Steel", "Snow Guards"],
    duration: "4 days",
  },
  {
    title: "Wood Siding Restoration",
    slug: "wood-siding-restoration-geneva",
    service: "Siding",
    year: 2024,
    city: "Geneva",
    description:
      "Cedar shake siding repair and staining. Preserved the historic character while improving weather resistance.",
    gallery: ["/projects/wood-siding-real.jpg"],
    featured: true,
    materials: ["Western Red Cedar", "Cabot Stain"],
    duration: "6 days",
  },
];

export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    title: "5 Signs Your Roof Needs Replacement Before Winter",
    slug: "5-signs-roof-needs-replacement-before-winter",
    excerpt:
      "Don't wait until the first snow to discover your roof needs attention. Here are the top warning signs every Illinois homeowner should watch for.",
    content: "",
    coverImage: "/blog/roof-signs-cover.jpg",
    category: "maintenance",
    author: { name: "Liberty Home Team", role: "Roofing Experts" },
    publishedAt: "2026-03-15",
    readingTime: 5,
    tags: ["roofing", "maintenance", "winter"],
    featured: true,
  },
  {
    title: "Metal vs. Asphalt Shingles: Which Is Right for Your Home?",
    slug: "metal-vs-asphalt-shingles-comparison",
    excerpt:
      "A comprehensive comparison of the two most popular roofing materials in the Chicagoland area, covering cost, durability, and energy efficiency.",
    content: "",
    coverImage: "/blog/metal-vs-asphalt-cover.jpg",
    category: "materials",
    author: { name: "Liberty Home Team", role: "Roofing Experts" },
    publishedAt: "2026-02-28",
    readingTime: 7,
    tags: ["roofing", "materials", "comparison"],
    featured: true,
  },
  {
    title: "What to Do Immediately After Storm Damage",
    slug: "what-to-do-after-storm-damage",
    excerpt:
      "Step-by-step guide for Illinois homeowners dealing with roof damage from severe weather. Insurance tips and emergency measures included.",
    content: "",
    coverImage: "/blog/storm-damage-cover.jpg",
    category: "storm-damage",
    author: { name: "Liberty Home Team", role: "Emergency Team" },
    publishedAt: "2026-01-20",
    readingTime: 4,
    tags: ["emergency", "storm-damage", "insurance"],
    featured: false,
  },
];
