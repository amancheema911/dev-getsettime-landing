import { APP_NAME, BASE_URL, contactInfo } from "@/lib/config";
import type { JsonLdData } from "@/app/component/JsonLd";
import { getOrganizationId } from "./organization";
import { absoluteUrl } from "./webpage";

export type SoftwareApplicationInput = {
  path?: string;
  name?: string;
  description?: string;
  featureList?: string[];
};

const DEFAULT_DESCRIPTION =
  "Appointment scheduling software for online booking, calendar sync, staff scheduling, and automated reminders.";

const DEFAULT_FEATURES = [
  "Online appointment booking",
  "Google Calendar sync",
  "Automated email and WhatsApp reminders",
  "Staff and multi-resource management",
  "Custom branding and booking page",
  "Buffer time and availability controls",
];

export function getSoftwareApplicationSchema(
  input: SoftwareApplicationInput = {}
): JsonLdData {
  const name = input.name || APP_NAME || "GetSetTime";
  const url = absoluteUrl(input.path || "/");
  const imageUrl = absoluteUrl(contactInfo.DEFAULT_IMAGE);

  return {
    "@type": "SoftwareApplication",
    "@id": `${url}/#softwareapplication`,
    name,
    url,
    description: input.description || DEFAULT_DESCRIPTION,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Appointment Scheduling Software",
    operatingSystem: "Web",
    browserRequirements: "Requires a modern web browser with JavaScript enabled.",
    inLanguage: "en",
    image: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
    },
    author: {
      "@id": getOrganizationId(),
    },
    publisher: {
      "@id": getOrganizationId(),
    },
    featureList: input.featureList || DEFAULT_FEATURES,
  };
}

export function getSoftwareApplicationId(path = "/"): string {
  return `${absoluteUrl(path)}/#softwareapplication`;
}

/** Keep BASE_URL reference available for callers that need the global app id. */
export function getGlobalSoftwareApplicationId(): string {
  return `${BASE_URL || ""}/#softwareapplication`;
}
