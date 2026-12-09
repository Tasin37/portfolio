import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";

export default function sitemap() {
  const baseUrl = (profile.seo.siteUrl || "http://localhost:3000").replace(/\/$/, "");
  const lastModified = new Date();

  const projectRoutes = projects
    .filter((project) => !project.hidden)
    .map((project) => ({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  const researchRoutes = publications
    .filter((pub) => !pub.isPlaceholder)
    .map((pub) => ({
      url: `${baseUrl}/research/${pub.slug}`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.7,
    }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectRoutes,
    ...researchRoutes,
  ];
}
