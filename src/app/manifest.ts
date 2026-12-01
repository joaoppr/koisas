import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Koisas.net", short_name: "Koisas", description: "Seu melhor presente é aqui.", start_url: "/", display: "standalone", background_color: "#fffdfa", theme_color: "#381060", icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }] };
}
