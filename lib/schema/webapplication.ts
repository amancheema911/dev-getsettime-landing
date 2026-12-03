import { APP_NAME, contactInfo } from "@/lib/config";
import type { JsonLdData } from "@/app/component/JsonLd";
import { getOrganizationId } from "./organization";
import { absoluteUrl } from "./webpage";

export type WebApplicationInput = {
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

/** Product WebApplication schema tailored per page URL/description. */
export function getWebApplicationSchema(
  input: WebApplicationInput = {}
): JsonLdData {
  const name = input.name || APP_NAME || "GetSetTime";
  const url = absoluteUrl(input.path || "/");
  const imageUrl = absoluteUrl(contactInfo.logo);

  return {
    "@type": "WebApplication",
    "@id": `${url}/#software`,
    name,
    alternateName: APP_NAME || "GetSetTime",
    url,
    description: input.description || DEFAULT_DESCRIPTION,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Appointment Scheduling Software",
    operatingSystem: "Web",
    browserRequirements:
      "Requires a modern web browser with JavaScript enabled.",
    availableOnDevice: ["Desktop", "Mobile", "Tablet"],
    isAccessibleForFree: true,
    inLanguage: "en",
    image: {
      "@type": "ImageObject",
      url: imageUrl,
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

export function getWebApplicationId(path = "/"): string {
  return `${absoluteUrl(path)}/#software`;
}
