/**
 * Research publications and preprints.
 * Never add unverified DOIs, author orders, metrics, or PDF links without owner confirmation.
 */
export const publications = [
  {
    slug: "behavioral-generative-augmentation-nids",
    title:
      "Behavioral Generative Augmentation for Network Intrusion Detection under Extreme Data Scarcity",
    type: "IEEE Xplore Conference Paper",
    status: "published",
    venue:
      "2026 IEEE 2nd International Conference on Quantum Photonics, Artificial Intelligence & Networking (QPAIN)",
    shortVenue: "QPAIN 2026",
    year: "2026",
    // Confirm final author order before launch.
    authors: [
      "Sazidul Islam Hira",
      "Samiur Rahman Wasi",
      "MD. Tasin Islam",
      "Md. Saiful Chowdhury",
      "Abdullahil Kafi",
    ],
    doi: "10.1109/QPAIN69676.2026.11545987",
    doiUrl: "https://doi.org/10.1109/QPAIN69676.2026.11545987",
    publisherUrl: "",
    pdfUrl: "",
    summary:
      "Addresses extreme data scarcity and class imbalance in machine learning-based Network Intrusion Detection Systems (NIDS) by introducing an offline behavioral generative augmentation framework to synthesize minority attack traffic distributions.",
    topics: [
      "Network Intrusion Detection",
      "Generative Augmentation",
      "Data Scarcity",
      "Cybersecurity ML",
    ],
    isPlaceholder: false,
  },
  {
    slug: "ieee-xplore-paper-2",
    title: "Second IEEE Xplore Publication (Details Pending Verification)",
    type: "IEEE Xplore Paper",
    status: "placeholder",
    venue: "Venue / Conference Name (To be supplied)",
    shortVenue: "IEEE Xplore",
    year: "Pending",
    authors: [],
    doi: "",
    doiUrl: "",
    publisherUrl: "",
    pdfUrl: "",
    summary:
      "Placeholder entry for the second paper published/indexed on IEEE Xplore. Update src/data/publications.js with verified title, author order, venue, year, DOI, and abstract.",
    topics: ["Awaiting Verified Metadata"],
    isPlaceholder: true,
  },
  {
    slug: "preprints-org-preprint",
    title: "Preprint on Preprints.org (Details Pending Verification)",
    type: "Preprint",
    status: "placeholder",
    venue: "Preprints.org",
    shortVenue: "Preprints.org",
    year: "Pending",
    authors: [],
    doi: "",
    doiUrl: "",
    publisherUrl: "",
    pdfUrl: "",
    summary:
      "Placeholder entry for the preprint hosted on preprints.org. Update src/data/publications.js with the verified title, author list, date, URL, and approved summary.",
    topics: ["Awaiting Verified Metadata"],
    isPlaceholder: true,
  },
];
