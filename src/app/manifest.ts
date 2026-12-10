import type { MetadataRoute } from "next";

/** Name, colours and icons used when the site is added to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cheebo",
    short_name: "Cheebo",
    description: "Private video calls, audio calls, chat and live streams with creators.",
    start_url: "/",
    display: "browser",
    background_color: "#faf7f0",
    theme_color: "#faf7f0",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
