import type { Metadata } from "next";
import localFont from "next/font/local";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  adjustFontFallback: "Arial",
});

const siteUrl = getSiteUrl();
const appIcon = { url: "/images/cheebo-icon.png", type: "image/png" };

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  applicationName: "Cheebo",
  title: {
    default: "Cheebo | Video Calls, Audio Calls, Chat & Live Streams",
    template: "%s | Cheebo",
  },
  description:
    "Connect one-on-one with creators through private video calls, audio calls, and chat, or join their live streams on Cheebo.",
  alternates: siteUrl ? { canonical: "./" } : undefined,
  icons: { apple: appIcon },
  openGraph: {
    type: "website",
    siteName: "Cheebo",
    ...(siteUrl && { url: "./" }),
    images: [
      {
        url: "/images/cheebo-share.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Cheebo logo",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
