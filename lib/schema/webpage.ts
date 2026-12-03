import { BASE_URL, contactInfo } from "@/lib/config";
import type { JsonLdData } from "@/app/component/JsonLd";
import { getOrganizationId } from "./organization";
import { getWebSiteId } from "./website";

export type WebPageSchemaInput = {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "ContactPage" | "CollectionPage" | "AboutPage" | "FAQPage";
  imagePath?: string;
  breadcrumbId?: string;
  mainEntityId?: string;
};

export function absoluteUrl(path = ""): string {
  const base = (BASE_URL || "").replace(/\/$/, "");
  if (!path || path === "/") return base;
  return path.startsWith("http")
    ? path
    : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getWebPageSchema({
  path,
  name,
  description,
  type = "WebPage",
  imagePath = contactInfo.DEFAULT_IMAGE,
  breadcrumbId,
  mainEntityId,
}: WebPageSchemaInput): JsonLdData {
  const url = absoluteUrl(path);
  const imageUrl = imagePath.startsWith("http")
    ? imagePath
    : absoluteUrl(imagePath);

  const schema: JsonLdData = {
    "@type": type,
    "@id": `${url}/#webpage`,
    url,
    name,
    description,
    inLanguage: "en",
    isPartOf: {
      "@id": getWebSiteId(),
    },
    about: {
      "@id": getOrganizationId(),
    },
    publisher: {
      "@id": getOrganizationId(),
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
    },
  };

  if (breadcrumbId) {
    schema.breadcrumb = { "@id": breadcrumbId };
  }

  if (mainEntityId) {
    schema.mainEntity = { "@id": mainEntityId };
  }

  return schema;
}