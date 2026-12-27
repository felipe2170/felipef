import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Felipe de Carvalho Figueiredo",
    short_name: "Felipe Figueiredo",
    description:
      "Anesthesiology and critical care research, clinical AI, and curriculum vitae of Felipe de Carvalho Figueiredo, MD.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f5ef",
    theme_color: "#213c32",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
