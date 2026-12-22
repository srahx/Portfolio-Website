import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sofiur Rahaman — Portfolio",
    short_name: "Sofiur",
    description:
      "Software Engineer, Full-Stack Developer, and AI/ML Engineer portfolio.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
  };
}
