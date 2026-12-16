export interface NavigationItem {
  label: string;
  path: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  year?: string;
  role: string;
  category: "client" | "app";
  description: string;
  highlights: string[];
  technologies: string[];
  image?: string;
  logo?: string;
  githubUrl?: string;
  liveUrl?: string;
  download?: {
    url: string;
    label: string;
    meta: string;
  };
  featured?: boolean;
}

export interface Experience {
  id: string;
  type: "work" | "leadership";
  role: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
  highlights: string[];
  stack?: string[];
  image?: string;
  logo?: string;
  links?: { label: string; url: string }[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}
