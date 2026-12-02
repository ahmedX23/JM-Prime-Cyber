export const STUDIO_CONFIG = {
  brandName: "JM PRIME",
  tagline: "A Great Multinational Comapny in Bangladesh",
  description:
    "An independent digital innovation studio crafting recorded technical education, modular software systems, and architectural web experiences.",
  email: "mdnafiulhossenjoy@gmail.com",
  location: "Dhaka & Remote Worldwide",
  copyrightYear: String(new Date().getFullYear()),
  marqueeItems: [
    "JM PRIME DIGITAL INNOVATION STUDIO",
    "NEW RELEASE: RECORDED ENGINEERING & DESIGN COURSES",
    "MODULAR DIGITAL PRODUCTS & ARCHITECTURE",
    "WEB ENGINEERING // UI/UX SYSTEMS // TECH CONSULTING"
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/ahmedx23" },
    { label: "LinkedIn", url: "https://linkedin.com/misilahmed" },
    { label: "X / Twitter", url: "https://x.com" },
    { label: "YouTube", url: "https://youtube.com" }
  ],
  navigation: [
    { label: "Home", href: "/", id: "home" },
    { label: "Products", href: "/products/", id: "products" },
    { label: "Projects", href: "/projects/", id: "projects" },
    { label: "About", href: "/about/", id: "about" },
    { label: "Contact", href: "/contact/", id: "contact" }
  ]
};

export const products = [
  {
    id: "001",
    title: "Complete WordPress Development",
    slug: "wordpress-development",
    description:
      "Master custom theme architecture, block engineering, performance tuning, and production deployment workflows from scratch.",
    category: "Courses",
    image: "/assets/images/products/wordpress.svg",
    price: "৳999",
    badge: "Featured",
    featured: true,
    published: true,
    url: "https://example.com/courses/wordpress-development"
  },
  {
    id: "002",
    title: "Editorial UI & Design Systems",
    slug: "editorial-design-systems",
    description:
      "Structured recorded curriculum covering typography scales, token architecture, layout grids, and scalable component libraries.",
    category: "Courses",
    image: "/assets/images/products/design-systems.svg",
    price: "৳1,499",
    badge: "Featured",
    featured: true,
    published: true,
    url: "https://example.com/courses/editorial-design-systems"
  },
  {
    id: "003",
    title: "Modern Frontend Engineering",
    slug: "modern-frontend-engineering",
    description:
      "Deep-dive recorded engineering course on semantic HTML5, modern CSS grid systems, and zero-dependency Vanilla JavaScript.",
    category: "Courses",
    image: "/assets/images/products/frontend-engineering.svg",
    price: "৳1,299",
    badge: "Featured",
    featured: true,
    published: true,
    url: "https://example.com/courses/modern-frontend-engineering"
  },
  {
    id: "004",
    title: "Prime Grid UI Kit",
    slug: "prime-grid-ui-kit",
    description:
      "A sharp, Swiss-inspired architectural Figma & CSS token system engineered for digital agencies and product studios.",
    category: "UI Kits",
    image: "/assets/images/products/editorial-kit.svg",
    price: "৳799",
    badge: "Featured",
    featured: true,
    published: true,
    url: "https://example.com/products/prime-grid-ui-kit"
  },
  {
    id: "005",
    title: "Studio Operating Blueprint",
    slug: "studio-operating-blueprint",
    description:
      "Complete documentation templates, client scoping frameworks, and technical delivery checklists for independent studios.",
    category: "Resources",
    image: "/assets/images/products/studio-ops.svg",
    price: "৳599",
    badge: "New",
    featured: true,
    published: true,
    url: "https://example.com/products/studio-operating-blueprint"
  },
  {
    id: "006",
    title: "API & System Integration Patterns",
    slug: "api-system-integration",
    description:
      "Recorded technical workshop exploring webhook architectures, headless CMS pipelines, and resilient client-side state.",
    category: "Courses",
    image: "/assets/images/products/api-patterns.svg",
    price: "৳1,199",
    badge: "",
    featured: true,
    published: true,
    url: "https://example.com/courses/api-system-integration"
  },
  {
    id: "007",
    title: "Restrained Motion & CSS Lab",
    slug: "restrained-motion-css-lab",
    description:
      "Practical guide to hardware-accelerated CSS transitions, intersection observers, and accessible reduced-motion patterns.",
    category: "Templates",
    image: "/assets/images/products/motion-lab.svg",
    price: "৳699",
    badge: "",
    featured: true,
    published: true,
    url: "https://example.com/products/restrained-motion-css-lab"
  },
  {
    id: "008",
    title: "Digital Product Launch Architecture",
    slug: "digital-product-launch",
    description:
      "End-to-end roadmap for packaging technical expertise into commercial courses, digital assets, and micro-products.",
    category: "Resources",
    image: "/assets/images/products/product-blueprint.svg",
    price: "৳899",
    badge: "Popular",
    featured: true,
    published: true,
    url: "https://example.com/products/digital-product-launch"
  }
];

export const productCategories = [
  {
    index: "01",
    name: "Courses",
    description: "Self-paced, studio-grade recorded technical and design curricula built for practical mastery.",
    filterValue: "Courses"
  },
  {
    index: "02",
    name: "UI Kits",
    description: "Architectural interface systems, typography scales, and modular tokens ready for production.",
    filterValue: "UI Kits"
  },
  {
    index: "03",
    name: "Templates",
    description: "Clean, high-speed static starters engineered with semantic markup and zero bloat.",
    filterValue: "Templates"
  },
  {
    index: "04",
    name: "Resources",
    description: "Operational frameworks, technical specs, and strategic playbooks for digital builders.",
    filterValue: "Resources"
  }
];

export const studioServices = [
  {
    symbol: "01",
    title: "Website Development",
    description:
      "High-performance, bespoke web platforms engineered with clean architecture, strict accessibility, and modern frontend standards.",
    tags: ["Static & Jamstack", "Custom Architecture", "Performance Tuning"]
  },
  {
    symbol: "02",
    title: "UI/UX Design",
    description:
      "Editorial visual identities, systematic design languages, and intuitive user interfaces crafted for clarity and distinction.",
    tags: ["Design Systems", "Interface Architecture", "Prototyping"]
  },
  {
    symbol: "03",
    title: "Digital Solutions",
    description:
      "Tailored internal tools, automated content workflows, and modular digital products built to solve concrete operational needs.",
    tags: ["Workflow Automation", "Headless Integrations", "Product Engineering"]
  },
  {
    symbol: "04",
    title: "Technology Consulting",
    description:
      "Strategic technical direction, stack audits, and architectural guidance for founders, educators, and digital teams.",
    tags: ["Stack Audits", "Product Strategy", "Technical Roadmaps"]
  }
];

export const studioProjects = [
  {
    id: "PRJ-01",
    title: "Kinetix OS — Modular Workspace",
    category: "Digital Product",
    year: "2026",
    image: "/assets/images/projects/project-kinetix.svg",
    description:
      "An architectural browser-based command workspace designed for distributed engineering teams to organize technical documentation and sprints.",
    url: "https://example.com/projects/kinetix-os"
  },
  {
    id: "PRJ-02",
    title: "Monolith Static Engine",
    category: "Web Engineering",
    year: "2026",
    image: "/assets/images/projects/project-monolith.svg",
    description:
      "A zero-dependency static publishing framework built for ultra-fast editorial publications and technical knowledge bases.",
    url: "https://example.com/projects/monolith-engine"
  },
  {
    id: "PRJ-03",
    title: "Verve Labs Brand & Design System",
    category: "UI/UX Design",
    year: "2025",
    image: "/assets/images/projects/project-verve.svg",
    description:
      "Complete visual identity, grid specification, and multi-platform component library for an independent hardware research collective.",
    url: "https://example.com/projects/verve-labs"
  },
  {
    id: "PRJ-04",
    title: "Aether Learning Portal",
    category: "Online Education",
    year: "2026",
    image: "/assets/images/projects/project-aether.svg",
    description:
      "Distraction-free recorded course delivery interface prioritizing structured curricula, code sandboxes, and rapid navigation.",
    url: "https://example.com/projects/aether-portal"
  }
];

export const SITE_URL = "https://jmprimecompany.vercel.app";
export const publishedProducts = products.filter((p) => p.published === true);
export const priceNumber = (p) => (p ? p.replace(/[^\d.]/g, "") : "");
