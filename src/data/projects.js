/**
 * Centralized project inventory.
 * - Set `hidden: true` to hide an entry without deleting it.
 * - Set `featured: true` to highlight an entry in the larger editorial layout.
 * - Only add `liveUrl`, `repoUrl`, `videoUrl`, or `metrics` once verified.
 */
export const projects = [
  {
    slug: "travelsky",
    title: "TravelSky",
    category: "Web Development",
    featured: true,
    hidden: false,
    status: "completed",
    statusNote: "Developed locally with backend API integration",
    shortSummary:
      "Full-stack travel booking web application featuring tour packages, testimonials, blog, and contact workflows.",
    overview:
      "TravelSky is a full-stack travel booking website designed around browsing travel packages, reading customer testimonials and editorial blog content, and submitting travel inquiries.",
    motivation:
      "Built to practice end-to-end full-stack web architecture with separate frontend views and backend API integration.",
    role: "Confirm exact role/contribution before final launch.",
    technologies: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"],
    features: [
      "Packages showcase and structured browsing experience",
      "Testimonials and editorial blog sections",
      "Contact and inquiry submission flow",
      "Backend API integration tested via local development server",
    ],
    challengesAndLearnings: [],
    screenshot: {
      src: "",
      alt: "TravelSky web application preview",
      placeholderLabel: "Add screenshot at public/images/projects/travelsky.png",
    },
    gallery: [],
    repoUrl: "",
    liveUrl: "",
    videoUrl: "",
  },
  {
    slug: "bangla-rag-application",
    title: "Bangla RAG Application",
    category: "AI & ML",
    featured: true,
    hidden: false,
    status: "in-progress",
    statusNote: "Details and architecture awaiting final documentation",
    shortSummary:
      "Bangla-language retrieval-augmented generation application focused on grounded question answering.",
    overview:
      "An applied NLP project exploring retrieval-augmented generation workflows for Bangla-language queries and document context.",
    motivation:
      "Exploring practical retrieval and generation pipelines for Bangla text where standard workflows often underperform.",
    role: "Confirm exact role, data sources, and model stack before launch.",
    technologies: ["Python"],
    features: [
      "Bangla document indexing and retrieval pipeline (details to be confirmed)",
      "Context-grounded response generation workflow",
    ],
    challengesAndLearnings: [],
    screenshot: {
      src: "",
      alt: "Bangla RAG application interface preview",
      placeholderLabel: "Add screenshot at public/images/projects/bangla-rag.png",
    },
    gallery: [],
    repoUrl: "",
    liveUrl: "",
    videoUrl: "",
  },
  {
    slug: "spam-email-detection",
    title: "Spam Email Detection",
    category: "AI & ML",
    featured: true,
    hidden: false,
    status: "completed",
    statusNote: "Dataset and evaluation summary pending final confirmation",
    shortSummary:
      "Streamlit-based email spam classifier built with TF-IDF vectorization and Multinomial Naive Bayes.",
    overview:
      "A machine learning web application built with Streamlit that classifies email messages as spam or non-spam using TF-IDF feature extraction (max_features=3000) and a Multinomial Naive Bayes classifier.",
    motivation:
      "Practical exploration of classical text preprocessing, vectorization, and lightweight interactive ML deployment.",
    role: "Confirm dataset details, repository link, and final evaluation notes.",
    technologies: ["Python", "Streamlit", "TF-IDF", "Multinomial Naive Bayes"],
    features: [
      "Text vectorization pipeline using TF-IDF with max_features=3000",
      "Multinomial Naive Bayes classification model",
      "Interactive Streamlit interface for testing sample email text",
    ],
    challengesAndLearnings: [],
    screenshot: {
      src: "",
      alt: "Spam Email Detection Streamlit interface preview",
      placeholderLabel: "Add screenshot at public/images/projects/spam-email.png",
    },
    gallery: [],
    repoUrl: "",
    liveUrl: "",
    videoUrl: "",
  },
  {
    slug: "vegetable-freshness-classification",
    title: "Vegetable Freshness Classification",
    category: "AI & ML",
    featured: true,
    hidden: false,
    status: "in-progress",
    statusNote: "Evaluation setup & final metrics awaiting confirmation",
    shortSummary:
      "Computer vision experiment classifying vegetable type and freshness across 14 combined classes using CNN architectures.",
    overview:
      "A computer-vision classification project investigating custom CNN modeling alongside established convolutional backbones—ResNet, VGG, GoogLeNet, and DenseNet—across 14 combined vegetable and freshness classes.",
    motivation:
      "Comparing how different CNN model families generalize on multi-attribute visual inspection tasks.",
    role: "Confirm final evaluation split, methodology, and reproducible metrics before publishing results.",
    technologies: ["Python", "CNN", "ResNet", "VGG", "GoogLeNet", "DenseNet"],
    features: [
      "14-class combined vegetable type and freshness formulation",
      "Comparative experimentation across ResNet, VGG, GoogLeNet, and DenseNet families",
      "Custom CNN exploration for joint classification",
    ],
    challengesAndLearnings: [],
    screenshot: {
      src: "",
      alt: "Vegetable Freshness Classification experiment preview",
      placeholderLabel: "Add screenshot at public/images/projects/vegetable-freshness.png",
    },
    gallery: [],
    repoUrl: "",
    liveUrl: "",
    videoUrl: "",
  },
  {
    slug: "driver-drowsiness-detection",
    title: "Driver Drowsiness Detection",
    category: "AI & ML",
    featured: false,
    hidden: false,
    status: "in-progress",
    statusNote: "Research manuscript & final metrics pending confirmation",
    shortSummary:
      "Computer-vision research project studying driver drowsiness detection with ViT-B/16 baseline comparison.",
    overview:
      "A computer-vision research effort examining automated driver drowsiness detection and benchmarking model performance against a ViT-B/16 baseline.",
    motivation:
      "Evaluating deep visual representations for drowsiness cues under controlled experimental protocols.",
    role: "Confirm manuscript status, methodology wording, and approved metrics before publication.",
    technologies: ["Python", "Computer Vision", "ViT-B/16"],
    features: [
      "Visual drowsiness classification pipeline",
      "Experimental comparison against Vision Transformer (ViT-B/16) baseline",
    ],
    challengesAndLearnings: [],
    screenshot: {
      src: "",
      alt: "Driver Drowsiness Detection visual preview",
      placeholderLabel: "Add screenshot at public/images/projects/driver-drowsiness.png",
    },
    gallery: [],
    repoUrl: "",
    liveUrl: "",
    videoUrl: "",
  },
  {
    slug: "bdt-digital",
    title: "BDT Digital",
    category: "Web Development",
    featured: false,
    hidden: false,
    status: "in-progress",
    statusNote: "Features, stack, and role awaiting confirmation",
    shortSummary:
      "Product-selling web storefront designed for browsing digital offerings and product details.",
    overview:
      "BDT Digital is a product-selling website focused on clean product presentation and straightforward user browsing. Specific features, final stack, and deployment status will be updated once confirmed.",
    motivation: "",
    role: "Confirm exact features, stack, and personal contribution.",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: [
      "Product catalog and detail presentation (confirm exact feature list)",
    ],
    challengesAndLearnings: [],
    screenshot: {
      src: "",
      alt: "BDT Digital storefront preview",
      placeholderLabel: "Add screenshot at public/images/projects/bdt-digital.png",
    },
    gallery: [],
    repoUrl: "",
    liveUrl: "",
    videoUrl: "",
  },
  {
    slug: "academy-pro",
    title: "Academy Pro",
    category: "Web Development",
    featured: false,
    hidden: false,
    status: "in-progress",
    statusNote: "Platform concept; implementation status pending confirmation",
    shortSummary:
      "Academic assistance platform concept connecting students with writers through structured request and submission workflows.",
    overview:
      "Academy Pro is a platform concept designed to connect students and writers: students submit assignment requests, writers complete and submit work, and payments are handled through the service flow.",
    motivation: "",
    role: "Confirm implementation status, stack, and personal contribution.",
    technologies: ["JavaScript", "React.js", "Node.js"],
    features: [
      "Student request submission workflow",
      "Writer task completion and delivery flow",
      "Service payment concept",
    ],
    challengesAndLearnings: [],
    screenshot: {
      src: "",
      alt: "Academy Pro platform preview",
      placeholderLabel: "Add screenshot at public/images/projects/academy-pro.png",
    },
    gallery: [],
    repoUrl: "",
    liveUrl: "",
    videoUrl: "",
  },
  {
    slug: "numerical-methods-visualizer",
    title: "Numerical Methods Visualizer",
    category: "Other",
    featured: false,
    hidden: false,
    status: "completed",
    statusNote: "Algorithms and screenshots pending confirmation",
    shortSummary:
      "Educational visualization tool built to help students explore and understand numerical methods step by step.",
    overview:
      "An educational visualization project created to illustrate numerical analysis algorithms and iterative approximations clearly.",
    motivation:
      "Making abstract root-finding and numerical approximation steps easier to inspect visually.",
    role: "Confirm implemented algorithms, stack, and screenshots.",
    technologies: ["JavaScript", "HTML", "CSS"],
    features: [
      "Interactive educational visualization for numerical methods (confirm exact algorithms)",
    ],
    challengesAndLearnings: [],
    screenshot: {
      src: "",
      alt: "Numerical Methods Visualizer preview",
      placeholderLabel: "Add screenshot at public/images/projects/numerical-methods.png",
    },
    gallery: [],
    repoUrl: "",
    liveUrl: "",
    videoUrl: "",
  },
  {
    slug: "employee-management-system",
    title: "Employee Management System",
    category: "Web Development",
    featured: false,
    hidden: false,
    status: "completed",
    statusNote: "Frontend/full-stack scope awaiting confirmation",
    shortSummary:
      "React-based employee management application for organizing employee records and workflows.",
    overview:
      "A React-based employee management interface designed for managing employee entries and structured record views.",
    motivation: "",
    role: "Confirm full feature set and whether backend persistence is connected.",
    technologies: ["React.js", "JavaScript", "CSS"],
    features: [
      "React component architecture for employee record views",
    ],
    challengesAndLearnings: [],
    screenshot: {
      src: "",
      alt: "Employee Management System preview",
      placeholderLabel: "Add screenshot at public/images/projects/employee-management.png",
    },
    gallery: [],
    repoUrl: "",
    liveUrl: "",
    videoUrl: "",
  },
  {
    slug: "flutter-quiz-application",
    title: "Flutter Quiz Application",
    category: "Other",
    featured: false,
    hidden: false,
    status: "completed",
    statusNote: "Final feature set pending confirmation",
    shortSummary:
      "Cross-platform Flutter quiz app featuring dedicated admin and student user experiences.",
    overview:
      "A mobile quiz application developed with Flutter supporting separate workflows for administrators and students.",
    motivation: "",
    role: "Confirm final feature set and repository details.",
    technologies: ["Flutter", "Dart"],
    features: [
      "Separate admin and student role experiences",
      "Interactive quiz flow built in Flutter",
    ],
    challengesAndLearnings: [],
    screenshot: {
      src: "",
      alt: "Flutter Quiz Application preview",
      placeholderLabel: "Add screenshot at public/images/projects/flutter-quiz.png",
    },
    gallery: [],
    repoUrl: "",
    liveUrl: "",
    videoUrl: "",
  },
  {
    slug: "dart-calculator",
    title: "Dart Calculator",
    category: "Other",
    featured: false,
    hidden: false,
    status: "archived",
    statusNote: "Foundational Dart project; platform details pending confirmation",
    shortSummary:
      "Foundational calculator application implemented using Dart.",
    overview:
      "An early software development exercise building calculator logic and interface structure in Dart.",
    motivation: "",
    role: "Confirm target platform and repository URL.",
    technologies: ["Dart"],
    features: [
      "Core arithmetic operations implemented in Dart",
    ],
    challengesAndLearnings: [],
    screenshot: {
      src: "",
      alt: "Dart Calculator preview",
      placeholderLabel: "Add screenshot at public/images/projects/dart-calculator.png",
    },
    gallery: [],
    repoUrl: "",
    liveUrl: "",
    videoUrl: "",
  },
];

export const projectCategories = ["All", "Web Development", "AI & ML", "Other"];
