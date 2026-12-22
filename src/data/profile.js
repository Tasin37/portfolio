/**
 * Centralized profile and site identity data.
 * Edit values here without touching UI components.
 */
export const profile = {
  displayName: "MD. Tasin Islam",
  fullName: "MD. Tasin Islam",
  wordmark: "MTI",
  headline: "Software Engineer | Full-Stack Developer | AI/ML Researcher",
  shortHeadline: "Full-Stack Developer & AI/ML Researcher",
  heroIntro:
    "Finished Bachelors in Computer Science & Engineering student from IIUC, Building full-stack web applications and exploring Machine Learning and Computer Vision research.",
  // Leave empty until the owner confirms exact wording (e.g. "Open to software engineering & research collaborations").
  availabilityNote: "",
  locationLabel: "Feni, Bangladesh",
  portrait: {
    src: "/images/profile/portrait.jpg",
    alt: "Portrait of MD. Tasin Islam",
    placeholderNote: "",
  },
  cv: {
    path: "/CV.pdf",
    fileName: "MD_Tasin_Islam_CV.pdf",
    available: true,
  },
  about: {
    title: "Building practical software, studying systems, and researching applied AI.",
    paragraphs: [
      "I am a Computer Science and Engineering undergraduate at the International Islamic University Chittagong (IIUC), graduating in 2026. My work sits at the intersection of full-stack web development and applied artificial intelligence.",
      "On the engineering side, I enjoy designing responsive interfaces and full-stack applications using JavaScript, React, Node.js, and MongoDB—and I am currently expanding my toolkit with Next.js.",
      "Alongside software development, I actively work on machine learning and computer vision research, including generative augmentation for network intrusion detection and visual classification problems. Looking ahead, I plan to pursue a master's degree in Germany to deepen my research and engineering foundations.",
    ],
    focusAreas: [
      {
        label: "Full-Stack Web",
        description: "Modern JavaScript, React.js, Node.js, MongoDB, Tailwind CSS, and Next.js.",
      },
      {
        label: "Applied AI & Vision",
        description: "Machine learning experiments, NLP/RAG workflows, and computer vision models.",
      },
      {
        label: "Academic Path",
        description: "BSc in CSE at IIUC (2026), planning graduate study in Germany.",
      },
    ],
  },
  seo: {
    siteTitle: "MD. Tasin Islam — Software Engineer & AI/ML Researcher",
    description:
      "Personal portfolio of MD. Tasin Islam: full-stack software projects, AI/ML research publications, education, and contact.",
    // Set NEXT_PUBLIC_SITE_URL in .env.local or Vercel when a domain is ready.
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
  },
};
