import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "မြန်မာ ရိုးရာ သူရိယသိဒ္ဓန္တ ဇာတာတော် (Myanmar Horoscope)",
    short_name: "ဇာတာတော်",
    description:
      "Surya Siddhanta Astronomical Horoscope Calculator & Traditional Myanmar Zata Chart Generator",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#78350f",
    orientation: "portrait",
    categories: ["lifestyle", "utilities"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
