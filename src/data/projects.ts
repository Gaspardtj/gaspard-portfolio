import type { Project } from "../types";
import { images } from "./images";

export const projects: Project[] = [
  {
    id: "dailynotes",
    title: "DailyNotes",
    tagline: "Secure diary and planner for Android",
    year: "2026",
    role: "Android Developer",
    category: "app",
    featured: true,
    description:
      "A privacy-first diary app with password and biometric unlock, scheduled activities synced to the phone's calendar, and reminders that survive restarts.",
    highlights: [
      "Password and biometric unlock, auto-lock whenever you leave the app, progressive lockout and screenshot protection.",
      "Activity scheduling with device-calendar and Google Calendar integration, plus Done and Snooze reminders.",
      "MVVM architecture on Room, with core flows and reminder timing covered by Robolectric tests.",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Room",
      "AndroidX Biometric",
      "Robolectric",
    ],
    download: {
      url: `${import.meta.env.BASE_URL}downloads/DailyNotes.apk`,
      label: "Download APK",
      meta: "Android 8.0+ · 7.7 MB",
    },
  },
  {
    id: "ctayo",
    title: "CTAYO",
    tagline: "Website for a youth organisation in Kyangwali",
    year: "2026",
    role: "Freelance · Client website",
    category: "client",
    featured: true,
    description:
      "A multi-page site presenting CTAYO's mission, leadership and programmes, with football-academy and poultry-project galleries and a get-involved contact form.",
    highlights: [
      "Took the engagement from requirements to a live deployment.",
      "Prerendered pages, per-page meta tags, JSON-LD and a sitemap for search visibility.",
      "All content lives in one data file so the organisation can update it without a developer.",
    ],
    technologies: ["React", "Vite", "React Router", "Cloudflare Pages"],
    image: images.ctayo,
    logo: images.ctayoLogo,
    liveUrl: "https://ctayo.org",
  },
  {
    id: "hopeband",
    title: "Hope Band",
    tagline: "Website for a WASH and livelihoods organisation",
    year: "2026",
    role: "Freelance · Client website",
    category: "client",
    featured: true,
    description:
      "A site showcasing Hope Band's WASH and livelihood projects, services and partners, with a mobile-first navigation menu and WhatsApp enquiry channels.",
    highlights: [
      "Mobile-first layout built for visitors on low-cost phones.",
      "WhatsApp enquiry channels so supporters can reach the team directly.",
      "SEO groundwork: prerendering, structured data and a sitemap.",
    ],
    technologies: ["React", "Vite", "React Router", "Cloudflare Pages"],
    image: images.hopeband,
    logo: images.hopebandLogo,
    liveUrl: "https://hopeband.org",
  },
  {
    id: "selit",
    title: "SELIT.africa",
    tagline: "Bilingual marketplace for Kyangwali Refugee Settlement",
    year: "2026",
    role: "Internship · Joint Developer in Charge",
    category: "app",
    featured: true,
    description:
      "An English/Kiswahili marketplace connecting refugees and host communities with verified local vendors, on web and Android. I built its Django REST backend and wrote its full SDLC documentation.",
    highlights: [],
    technologies: ["Django REST", "PostgreSQL", "React", "Android", "Docker"],
    liveUrl: "https://selit.africa",
  },
  {
    id: "meditrack",
    title: "Meditrack",
    tagline: "Pharmacy sales and business tracker",
    role: "Developer",
    category: "app",
    featured: true,
    description:
      "Helps drug-shop and pharmacy owners record sales and monitor business performance, bringing day-to-day operational data into one place.",
    highlights: [
      "Sales recording built around a pharmacy's daily routine.",
      "A single view of business performance for owners.",
    ],
    technologies: [],
    githubUrl: "https://github.com/Gaspardtj/meditrack",
  },
  {
    id: "agrilink",
    title: "AgriLink",
    tagline: "Agricultural marketplace PWA",
    year: "2025",
    role: "Co-developer",
    category: "app",
    description:
      "A Progressive Web App connecting Kenyan smallholder farmers directly with buyers, with AI-driven price predictions.",
    highlights: [
      "Built responsive React components.",
      "Integrated Supabase authentication and data services.",
      "Added AI-driven price predictions with the Gemini API.",
    ],
    technologies: ["React", "TypeScript", "Supabase", "Gemini API", "Vercel"],
    image: images.agrilink,
  },
  {
    id: "library",
    title: "Library Management System",
    tagline: "Java desktop application",
    year: "2024",
    role: "Developer",
    category: "app",
    description:
      "A Java desktop application that automates book cataloguing, member registration and borrowing records.",
    highlights: [
      "Modular object-oriented class design.",
      "Applied inheritance and encapsulation.",
    ],
    technologies: ["Java", "OOP"],
    image: images.library,
  },
];
