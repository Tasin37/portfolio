/**
 * Centralized profile and site identity data.
 * Edit values here without touching UI components.
 */
export const profile = {
  displayName: "Tasin Islam",
  fullName: "Muhammad Tasin Islam",
  wordmark: "TI",
  headline: "Software Engineer | Full-Stack Developer | AI/ML Researcher",
  shortHeadline: "Full-Stack Developer & AI/ML Researcher",
  heroIntro:
    "Final-year Computer Science & Engineering student at IIUC building full-stack web applications and exploring machine learning and computer vision research.",
  // Leave empty until the owner confirms exact wording (e.g. "Open to software engineering & research collaborations").
  availabilityNote: "",
  locationLabel: "Chittagong, Bangladesh",
  portrait: {
    // Replace with "/images/profile/portrait.jpg" (or .webp) once the photo is added to /public/images/profile/.
    src: "",
    alt: "Portrait of Tasin Islam",
    placeholderNote: "Add portrait image at public/images/profile/portrait.jpg",
  },
  cv: {
    // Place your CV PDF at public/cv.pdf and set `available: true` once added.
    path: "/cv.pdf",
    fileName: "Tasin_Islam_CV.pdf",
    available: false,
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
    siteTitle: "Tasin Islam — Software Engineer & AI/ML Researcher",
    description:
      "Personal portfolio of Muhammad Tasin Islam (Tasin Islam): full-stack software projects, AI/ML research publications, education, and contact.",
    // Set NEXT_PUBLIC_SITE_URL in .env.local or Vercel when a domain is ready.
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
  },
};
