import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content-store";
import { SITE_URL } from "@/lib/utils";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getContent();
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/management", priority: 0.6, changeFrequency: "yearly" },
    { path: "/courses", priority: 0.9, changeFrequency: "monthly" },
    { path: "/courses/d-pharm", priority: 0.9, changeFrequency: "monthly" },
    { path: "/admissions", priority: 0.95, changeFrequency: "weekly" },
    { path: "/faculty", priority: 0.6, changeFrequency: "monthly" },
    { path: "/facilities", priority: 0.7, changeFrequency: "monthly" },
    { path: "/fees", priority: 0.85, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.6, changeFrequency: "monthly" },
    { path: "/notices", priority: 0.8, changeFrequency: "weekly" },
    { path: "/results", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  ];

  const noticeRoutes = content.notices.map((notice) => ({
    url: `${SITE_URL}/notices/${notice.id}`,
    lastModified: new Date(notice.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const courseRoutes = content.courses
    .filter((course) => course.published && course.slug !== "d-pharm")
    .map((course) => ({
      url: `${SITE_URL}/courses/${course.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...noticeRoutes,
    ...courseRoutes,
  ];
}
