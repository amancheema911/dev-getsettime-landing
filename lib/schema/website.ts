import { APP_NAME, BASE_URL } from "@/lib/config";
import type { JsonLdData } from "@/app/component/JsonLd";
import { getOrganizationId } from "./organization";

const WEBSITE_DESCRIPTION =
  "GetSetTime is appointment scheduling software for service-based professionals and businesses, with online booking, calendar sync, and automated reminders.";

/**
 * Sitewide WebSite schema.
 * SearchAction is intentionally omitted — no working site search exists.
 */
export function getWebSiteSchema(): JsonLdData {
  const name = APP_NAME || "GetSetTime";
  const base = BASE_URL || "";

  return {
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name,
    url: base,
    description: WEBSITE_DESCRIPTION,
    inLanguage: "en",
    publisher: {
      "@id": getOrganizationId(),
    },
  };
}

export function getWebSiteId(): string {
  return `${BASE_URL || ""}/#website`;
}