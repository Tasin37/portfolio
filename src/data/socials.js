/**
 * Social profiles and public contact configuration.
 * Profile identifiers are listed below; canonical URLs should only be enabled once confirmed.
 */
export const socials = {
  // Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local or enter your verified public email here.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  github: {
    label: "GitHub",
    handle: "tasin37",
    url: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/tasin37",
  },
  linkedin: {
    label: "LinkedIn",
    handle: "md-tasin-islam",
    url:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ||
      "https://www.linkedin.com/in/md-tasin-islam/",
  },
};
