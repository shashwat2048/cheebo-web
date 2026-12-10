import { contact } from "@/constants/contact";
import { getSiteUrl } from "@/lib/site-url";

/**
 * schema.org description of the company and the site, for search engines.
 * Rendered on the home page; needs SITE_URL because every id here is a full URL.
 */
export function StructuredData() {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return null;

  const [street, area, , region] = contact.address;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Cheebo",
        legalName: contact.company,
        url: siteUrl,
        logo: `${siteUrl}/icons/icon-512.png`,
        email: contact.email,
        telephone: contact.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${street} ${area}`,
          addressLocality: "New Delhi",
          addressRegion: "Delhi",
          postalCode: region.match(/\d{6}/)?.[0],
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: contact.email,
          telephone: contact.phone,
          url: `${siteUrl}/support`,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Cheebo",
        url: siteUrl,
        inLanguage: "en-IN",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
