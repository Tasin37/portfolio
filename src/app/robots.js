import { profile } from "@/data/profile";

export default function robots() {
  const baseUrl = (profile.seo.siteUrl || "http://localhost:3000").replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
