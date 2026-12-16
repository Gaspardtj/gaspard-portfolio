import type { Experience } from "../types";
import { images } from "./images";

export const experiences: Experience[] = [
  {
    id: "selit",
    type: "work",
    role: "Software Engineering Intern (Joint Developer in Charge)",
    organization: "SELIT.africa",
    period: "Sep 2026 – Oct 2026",
    location: "Uganda (Remote)",
    logo: images.selitLogo,
    description:
      "Co-led technical delivery of an English/Kiswahili marketplace connecting refugees and host communities in Kyangwali Refugee Settlement with verified local vendors, across responsive web and native Android, optimised for low-cost devices and limited connectivity.",
    highlights: [
      "Authored the complete SDLC documentation set: project initiation document, software requirements specification, use-case, data and process models, system architecture, UI design and rollout plan.",
      "Engineered Django REST backend modules for identity and access (registration, sign-in, email verification, password recovery), product catalogue, orders, cash-on-pickup payments, reviews and service bookings.",
      "Delivered buyer and vendor onboarding with identity and product-photo uploads, transactional email over SMTP, and order discovery and filtering APIs, integrated with the web and Android clients.",
      "Containerised the platform with Docker Compose, maintained GitHub Actions CI, and prepared the stakeholder demo and technical handover; authored about 70% of repository commits.",
    ],
    stack: [
      "Python",
      "Django REST Framework",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Android",
      "Docker",
      "GitHub Actions",
    ],
    links: [{ label: "selit.africa", url: "https://selit.africa" }],
  },
  {
    id: "freelance",
    type: "work",
    role: "Freelance Web Developer",
    organization: "CTAYO and Hope Band",
    period: "Nov 2026 – Dec 2026",
    location: "Uganda (Remote)",
    description:
      "Designed, built and launched production websites for two community-based organisations in Kyangwali Refugee Settlement, managing each engagement from requirements to deployment.",
    highlights: [
      "CTAYO: a multi-page site presenting the organisation's mission, leadership and programmes, with football-academy and poultry-project galleries and a get-involved contact form.",
      "Hope Band: a site showcasing WASH and livelihood projects, services and partners, with a mobile-first menu and WhatsApp enquiry channels.",
      "Improved search visibility with prerendered pages, per-page meta tags, JSON-LD and sitemaps, and centralised content in one data file so clients can update it themselves.",
    ],
    stack: ["React", "Vite", "React Router", "Node.js", "Cloudflare Pages"],
    links: [
      { label: "ctayo.org", url: "https://ctayo.org" },
      { label: "hopeband.org", url: "https://hopeband.org" },
    ],
  },
  {
    id: "nzuri",
    type: "work",
    role: "Co-Founder",
    organization: "Nzuri Tech Solutions",
    period: "2025 – Present",
    location: "Uganda & Kenya",
    description:
      "Co-founding a venture that drives digital transformation for SMEs, NGOs, schools and agricultural enterprises.",
    highlights: [
      "Contribute to product strategy, technical planning and investor documentation.",
      "Work within a five-person founding team.",
    ],
  },
  {
    id: "angaza",
    type: "leadership",
    role: "Digital Skills Trainer (Volunteer)",
    organization: "ANGAZA",
    period: "2025",
    location: "Kenya",
    description:
      "Trained 200+ secondary school students across four schools in computer literacy over six months, with lesson plans and hands-on labs designed for mixed-ability classrooms.",
    highlights: [],
    image: images.angaza,
  },
  {
    id: "millennium",
    type: "leadership",
    role: "Millennium Fellow",
    organization: "UN Academic Impact & MCN",
    period: "2025",
    description:
      "Selected for a competitive six-month SDG leadership programme focused on project management and stakeholder engagement.",
    highlights: [],
    image: images.millennium,
  },
  {
    id: "gaylis",
    type: "leadership",
    role: "Delegate",
    organization: "German-African Young Leaders in Sustainability",
    period: "2025",
    description:
      "Solved real corporate sustainability challenges with German and African peers using design thinking.",
    highlights: [],
    image: images.sustainability,
  },
  {
    id: "educate",
    type: "leadership",
    role: "Youth Mentor",
    organization: "Educate!",
    period: "2024",
    description:
      "Mentored secondary students in leadership, entrepreneurship and goal setting.",
    highlights: [],
  },
  {
    id: "ciyota",
    type: "leadership",
    role: "Biology Tutor",
    organization: "CIYOTA",
    period: "2020 – 2021",
    description: "Tutored secondary learners in biology and exam preparation.",
    highlights: [],
  },
];
