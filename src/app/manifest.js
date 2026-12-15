export default function manifest() {
  return {
    name: "SHADENZA — Student Opportunities & Internships",
    short_name: "SHADENZA",
    description:
      "SHADENZA connects students with genuine internships, jobs, and freelance opportunities from verified organizations.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
