import { APP_NAME, BASE_URL, contactInfo, socialLinks } from "@/lib/config";
import type { JsonLdData } from "@/app/component/JsonLd";

const ORG_DESCRIPTION =
  "Appointment scheduling software for service-based businesses.";

/**
 * Verified Organization facts only.
 * Omits foundingDate, employee counts, awards, and fabricated addresses.
 */
export function getOrganizationSchema(): JsonLdData {
  const name = APP_NAME || "GetSetTime";
  const base = BASE_URL || "";
  const logoUrl = `${base}${contactInfo.logo}`;

  return {
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name,
    url: base,
    logo: {
      "@type": "ImageObject",
      "@id": `${base}/#logo`,
      url: logoUrl,
      contentUrl: logoUrl,
    },
    image: {
      "@id": `${base}/#logo`,
    },
    description: ORG_DESCRIPTION,
    email: contactInfo.email,
    sameAs: socialLinks.map((item) => item.link),
  };
}

export function getOrganizationId(): string {
  return `${BASE_URL || ""}/#organization`;
}