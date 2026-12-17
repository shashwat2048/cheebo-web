import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { contact } from "@/constants/contact";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  adjustFontFallback: "Arial",
});

const siteUrl = getSiteUrl();

/**
 * Site-wide defaults. Pages set only `title` and `description`; Open Graph and
 * Twitter tags inherit both. Share images come from the `opengraph-image.jpg`
 * files next to this layout and in the route folders (scripts/share-images).
 */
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
  creator: "Cheebo",
  publisher: contact.company,
  appleWebApp: { title: "Cheebo" },
  openGraph: {
    type: "website",
    siteName: "Cheebo",
    locale: "en_IN",
    ...(siteUrl && { url: "./" }),
  },
  twitter: { card: "summary_large_image" },
};

/** Tints the mobile browser bar to match the cream page header. */
export const viewport: Viewport = { themeColor: "#faf7f0" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
