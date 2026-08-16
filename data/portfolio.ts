/**
 * Central content file — replace placeholder copy, links, and imagery here.
 * Layout, sections, and later project/service data all read from this module.
 */

export const site = {
  name: "John Doe",
  monogram: "JD",
  role: "Digital Designer",
  location: "Milan, Italy",
  email: "hello@johndoe.studio",
  tagline: "Crafting Digital Excellence",
  description:
    "John Doe is a digital designer crafting refined websites, brand identities, and visual systems for luxury houses and cultural institutions.",
  copyrightName: "John Doe Studio",
  year: 2026,
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://johndoe.studio",
} as const;

export const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const cta = {
  label: "Let's Talk",
  href: "#contact",
} as const;

export const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
] as const;

export const hero = {
  eyebrow: `${site.role} — ${site.location}`,
  lines: ["Crafting", "Digital Excellence"],
  subtext:
    "I shape refined digital experiences for houses that value restraint, material, and a lasting impression.",
  primaryCta: { label: "View Work", href: "#work" },
  secondaryCta: { label: "About Me", href: "#about" },
  image: {
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=80",
    alt: "Quiet luxury interior with tailored stone surfaces and warm light",
  },
} as const;

export const about = {
  eyebrow: "01 — About",
  heading: "A practice of restraint.",
  paragraphs: [
    "John Doe is a digital designer based in Milan, working at the intersection of brand, product, and culture. The studio is small by design — a quiet atelier for clients who prefer fewer, better things.",
    "For more than a decade he has partnered with luxury houses, galleries, and independent maisons to shape identities that feel inevitable: precise in detail, generous in space, and composed to last.",
    "Every commission is approached as a tailored garment — cut to the client, finished by hand, and meant to be worn for years rather than a season.",
  ],
  portrait: {
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1400&q=80",
    alt: "Portrait of John Doe in a tailored dark jacket",
  },
  stats: [
    { value: 12, suffix: "", label: "Years Experience" },
    { value: 80, suffix: "+", label: "Projects Delivered" },
    { value: 18, suffix: "", label: "Design Awards" },
  ],
} as const;

export const projectCategories = [
  "All",
  "Web Design",
  "Branding",
  "Development",
  "Photography",
] as const;

export type ProjectCategory = Exclude<(typeof projectCategories)[number], "All">;

export type ProjectImage = {
  src: string;
  alt: string;
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  role: string;
  featured?: boolean;
  excerpt: string;
  description: string;
  process: string;
  results: string;
  cover: ProjectImage;
  gallery: ProjectImage[];
};

export const work = {
  eyebrow: "02 — Selected Work",
  heading: "A quiet edit.",
  intro:
    "A considered selection of commissions — digital, identity, and image — for houses that prefer fewer, better things.",
} as const;

export const projects: Project[] = [
  {
    slug: "atelier-noir",
    title: "Atelier Noir",
    category: "Branding",
    year: "2025",
    client: "Atelier Noir",
    role: "Brand Director",
    featured: true,
    excerpt: "A menswear maison rebuilt around cloth, silence, and a single gold thread.",
    description:
      "Atelier Noir asked for an identity that could stand beside Savile Row without borrowing its clichés. The work began with the garment itself: charcoal wool, a brass button, the space between stitches. The resulting system is spare — a serif wordmark, a restrained palette, and packaging that feels like a lining rather than a billboard.",
    process:
      "We spent three weeks in the cutting room, photographing cloth under north light and tracing the geometry of a lapel. From those studies came a mark, a type pairing, and a set of rules for lookbooks, tissue, and the digital atelier. Every application was reduced until nothing decorative remained.",
    results:
      "The reissue launched to a waitlist of 4,000 and a 38% increase in made-to-measure commissions in the first season. The identity now governs boutique, film, and a forthcoming e-commerce experience.",
    cover: {
      src: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1800&q=80",
      alt: "Tailored navy suit jacket on a dark studio background",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1600&q=80",
        alt: "Close study of dark suiting fabric",
      },
      {
        src: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1600&q=80",
        alt: "Quiet menswear interior with rails of dark garments",
      },
    ],
  },
  {
    slug: "villa-solenne",
    title: "Villa Solenne",
    category: "Web Design",
    year: "2025",
    client: "Villa Solenne",
    role: "Lead Designer",
    excerpt: "A digital house for a lakeside estate — paced like a slow arrival.",
    description:
      "Villa Solenne is a private estate on Lake Como offered to a handful of guests each year. The site needed to feel like the drive through the gates: unhurried, tactile, and slightly withheld. Photography leads. Type is set large and then given room to breathe. Booking is present, never urgent.",
    process:
      "We designed the experience as a sequence of rooms rather than a brochure. Each chapter — the villa, the gardens, the table, the lake — is a full-viewport composition. Motion is limited to fades and a single parallax, so the photography remains the architecture.",
    results:
      "Average session duration rose to six minutes. Direct bookings now account for 70% of occupancy, and the estate declined a third-party listing in favor of the new site.",
    cover: {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80",
      alt: "Contemporary villa with warm interior light at dusk",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
        alt: "Double-height living space with stone and timber",
      },
      {
        src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=80",
        alt: "Minimal kitchen interior with sculptural lighting",
      },
    ],
  },
  {
    slug: "oro-sale",
    title: "Oro & Sale",
    category: "Branding",
    year: "2024",
    client: "Oro & Sale",
    role: "Identity & Art Direction",
    excerpt: "A Milanese table defined by gold, salt, and the discipline of a menu.",
    description:
      "Oro & Sale is a twelve-cover dining room in Brera. The identity had to hold the tension between generosity and precision — a place that feels inherited, not invented. We built a mark from a salt crystal and a gold leaf, then let paper, wax, and type do the rest.",
    process:
      "Menus were set in a single weight of serif, printed on uncoated stock, and bound with a brass pin. The digital presence is a one-page reservation letter. Photography is candlelit, never styled to excess. Nothing on the plate is explained twice.",
    results:
      "The room booked out six weeks in advance of opening. Press from Cereal and Monocle followed, and the identity was extended to a small line of pantry goods.",
    cover: {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80",
      alt: "Candlelit plated dish in a dark dining room",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1600&q=80",
        alt: "Seared dish finished with gold-toned garnish",
      },
      {
        src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80",
        alt: "Quiet restaurant interior with linen and low light",
      },
    ],
  },
  {
    slug: "casa-luce",
    title: "Casa Luce",
    category: "Web Design",
    year: "2024",
    client: "Casa Luce",
    role: "UX & Visual Design",
    excerpt: "An interiors atelier presented as a study in light rather than a catalogue.",
    description:
      "Casa Luce designs rooms around a single idea: light as material. Their previous site listed products. The new one sequences atmospheres. Visitors move from dawn stone to evening brass, with objects appearing only after the feeling is established.",
    process:
      "We rebuilt the information architecture around time of day, then designed a grid that can hold photography, drawings, and short films without competing. Filters are typographic, not chips. The shop is a quiet last chapter, not the front door.",
    results:
      "Enquiry quality improved markedly — fewer price-only requests, more briefs that cite a specific room. Online revenue from lighting collections increased 52% year over year.",
    cover: {
      src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=80",
      alt: "Sunlit interior with linen seating and sculptural forms",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1600&q=80",
        alt: "Warm contemporary living room with art and timber",
      },
      {
        src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
        alt: "Minimal bedroom with soft daylight",
      },
    ],
  },
  {
    slug: "north-sea-atelier",
    title: "North Sea Atelier",
    category: "Photography",
    year: "2023",
    client: "North Sea Atelier",
    role: "Photographer & Editor",
    excerpt: "A year on the northern coast, edited into forty-eight plates.",
    description:
      "A private commission to document a working studio on the North Sea — boats, weather, wool, and the people who still make by hand. The edit is slow: grey water, a red hull, a window full of sky. Nothing is captioned until the end.",
    process:
      "Shot over four seasons on medium format, then sequenced as a bound volume and a digital folio. The website is a vertical walk through the book, with type set as quietly as a colophon. Prints are offered in an edition of twenty.",
    results:
      "The folio sold through in three weeks. Two images were acquired by a design museum, and the studio now uses the work as its only public face.",
    cover: {
      src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80",
      alt: "Moody coastal landscape under a dark sky",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=80",
        alt: "Fog over a green hillside at dusk",
      },
      {
        src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
        alt: "Sun breaking through cloud over a mountain valley",
      },
    ],
  },
  {
    slug: "maison-vale",
    title: "Maison Vale",
    category: "Development",
    year: "2025",
    client: "Maison Vale",
    role: "Technical Director",
    excerpt: "A high-jewellery house given a storefront as precise as a setting.",
    description:
      "Maison Vale needed more than a theme. The digital boutique had to render stones with honesty, hold appointments, and feel as considered as a salon on Place Vendôme. We built a custom storefront — performance, accessibility, and a product canvas that treats each piece as a still life.",
    process:
      "The stack is quiet on purpose: Next.js, a headless catalogue, and a 3D viewer used only when it earns its place. Checkout is a private appointment flow rather than a cart. Every millisecond of load time was treated as a matter of manners.",
    results:
      "Core Web Vitals sit in the 99th percentile. Private-viewing requests doubled, and the house retired its previous platform after a single season.",
    cover: {
      src: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1800&q=80",
      alt: "Luxury watch photographed as a still life on dark stone",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
        alt: "Glass tower facade at dusk",
      },
      {
        src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
        alt: "Refined office interior with long perspective",
      },
    ],
  },
];

export function getAdjacentProjects(slug: string, list: Project[] = projects) {
  const index = list.findIndex((project) => project.slug === slug);
  if (index < 0 || list.length === 0) {
    return { prev: null, next: null };
  }

  return {
    prev: list[(index - 1 + list.length) % list.length],
    next: list[(index + 1) % list.length],
  };
}

export const services = {
  eyebrow: "03 — What I Do",
  heading: "Disciplines, not departments.",
  intro:
    "A concise set of capabilities, practiced with the same standard: fewer gestures, better materials, work that lasts.",
  items: [
    {
      icon: "Monitor" as const,
      title: "Web Development",
      description:
        "Bespoke sites and storefronts — fast, accessible, and composed with the same care as the identity they carry.",
    },
    {
      icon: "PenTool" as const,
      title: "UI/UX Design",
      description:
        "Interfaces paced like rooms: clear paths, generous space, and interaction that never raises its voice.",
    },
    {
      icon: "Palette" as const,
      title: "Brand Identity",
      description:
        "Marks, type, and systems for houses that prefer to be recognised rather than advertised.",
    },
    {
      icon: "Camera" as const,
      title: "Photography",
      description:
        "Still life, lookbook, and architecture — images that hold light and leave room around the subject.",
    },
  ],
} as const;

export const testimonials = {
  eyebrow: "04 — Kind Words",
  heading: "From the houses I work with.",
  items: [
    {
      quote:
        "John treats a website the way a cutter treats cloth. Nothing extra survives, and what remains feels inevitable.",
      name: "Elena Voss",
      title: "Creative Director, Atelier Noir",
    },
    {
      quote:
        "Guests now arrive already in the mood of the house. The site is not a brochure — it is the first room.",
      name: "Marco Bellini",
      title: "Proprietor, Villa Solenne",
    },
    {
      quote:
        "Precise, unhurried, and quietly ambitious. We have not needed to explain the brand since the work landed.",
      name: "Claire Moreau",
      title: "Founder, Maison Vale",
    },
  ],
} as const;

export const contact = {
  eyebrow: "05 — Get In Touch",
  heading: "Begin a conversation.",
  intro:
    "Selected commissions only. Share a little of the house, the brief, and the season you have in mind.",
  availability: "Accepting a limited number of projects for 2026",
  successTitle: "Message received.",
  successBody:
    "Thank you. A reply will follow within two working days — usually sooner.",
} as const;
