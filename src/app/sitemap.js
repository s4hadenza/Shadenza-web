export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://shadenza.com";

  const staticRoutes = [
    "",
    "/internships",
    "/jobs",
    "/freelance",
    "/about",
    "/contact",
    "/faq",
    "/student-registration",
    "/organizations",
    "/privacy",
    "/terms",
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: "2026-12-13",
    changeFrequency: route === "/internships" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route === "/internships" ? 0.9 : 0.7,
  }));
}
