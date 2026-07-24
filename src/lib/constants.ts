/* ==========================================================================
   Liberty Home Construction — Application Constants
   Single source of truth for business data and configuration
   ========================================================================== */

export const SITE = {
  name: "Liberty Home Construction Inc.",
  tagline: "Your Trusted Roofing & Siding Experts.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://libertyhomeconstructioninc.com",
  description:
    "Family-owned roofing & siding experts serving Elgin, IL and the Chicagoland area. Licensed & insured with 8+ years of experience. Free estimates, 24/7 emergency service.",
} as const;

export const CONTACT = {
  phone: "(773) 739-4196",
  phoneRaw: "+17737394196",
  email: "libertyhome2400@gmail.com",
  address: {
    street: "1560 W Highland Ave",
    city: "Elgin",
    state: "IL",
    zip: "60123",
    full: "1560 W Highland Ave, Elgin, IL 60123",
    country: "US",
  },
  emergencyLine: "(773) 739-4196",
} as const;

export const SOCIAL = {
  facebook: "https://www.facebook.com/share/19uSCaqQ5e/",
  instagram: "https://www.instagram.com/libertyhomeroofing",
  tiktok: "https://www.tiktok.com/@libertyhome0",
} as const;

export const BUSINESS = {
  yearsExperience: 8,
  foundedYear: 2018,
  hours: {
    weekday: "Mon-Fri: 7:00 AM - 6:00 PM",
    saturday: "Sat: 8:00 AM - 4:00 PM",
    sunday: "Sun: Emergency Only",
    emergency: "24/7 Emergency Service Available",
  },
  stats: {
    projectsCompleted: "500+",
    satisfactionRate: "100%",
    yearsLabel: "8+",
    emergencyResponse: "24/7",
  },
} as const;

export const SERVICES = [
  {
    title: "Roofing",
    slug: "roofing",
    shortDescription: "Metal, asphalt, and TPO roofing solutions for every home.",
    icon: "roof",
    image: "/projects/roofing-real.jpeg",
  },
  {
    title: "Siding",
    slug: "siding",
    shortDescription: "Wood and vinyl siding installation and repair.",
    icon: "siding",
    image: "/projects/siding-real.jpeg",
  },
  {
    title: "Gutters",
    slug: "gutters",
    shortDescription: "Seamless gutters, repairs, cleaning, and gutter guards.",
    icon: "gutter",
    image: "/projects/gutters-real.jpg",
  },
  {
    title: "Emergency 24/7",
    slug: "emergency-24-7",
    shortDescription: "Immediate response for leaks, storm damage, and tarping.",
    icon: "emergency",
    image: "/projects/storm-emergency-1.jpg",
  },
] as const;

export const SERVICE_AREAS = [
  "Elgin",
  "Schaumburg",
  "Naperville",
  "Aurora",
  "Hoffman Estates",
  "Palatine",
  "Arlington Heights",
  "Streamwood",
  "Bartlett",
  "Hanover Park",
  "Carol Stream",
  "Wheaton",
  "Geneva",
  "St. Charles",
  "South Elgin",
] as const;

export const NAV_ITEMS = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Roofing", href: "/services/roofing" },
      { label: "Siding", href: "/services/siding" },
      { label: "Gutters", href: "/services/gutters" },
      { label: "Emergency 24/7", href: "/services/emergency-24-7" },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Referrals", href: "/referrals" },
] as const;

export const REFERRAL_AMOUNT = 200;
