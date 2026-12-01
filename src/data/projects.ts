export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  year: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    category: "Web Development",
    description:
      "A personal digital space showcasing my engineering work and approach to UI development.",
    year: "2026",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/images/projects/portfolio.webp",
  },
  {
    slug: "slider-auth-form",
    title: "Slider Auth Form",
    category: "UI Engineering",
    description:
      "An interactive authentication interface built with reusable UI components.",
    year: "2025",
    technologies: ["React", "TypeScript", "CSS"],
    image: "/images/projects/slider-auth.webp",
    githubUrl: "https://github.com/YOUR_USERNAME/slider-auth-form",
  },
];