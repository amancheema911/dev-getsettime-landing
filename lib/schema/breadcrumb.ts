import type { JsonLdData } from "@/app/component/JsonLd";
import type { BreadcrumbItem } from "./types";
import { absoluteUrl } from "./webpage";

export type BreadcrumbSchemaInput = {
  items: BreadcrumbItem[];
  /** Absolute page URL used for @id; defaults to the last item URL. */
  idUrl?: string;
};

/**
 * Builds a BreadcrumbList with absolute canonical URLs.
 * Always include Home as the first item when calling from page helpers.
 */
export function getBreadcrumbSchema({
  items,
  idUrl,
}: BreadcrumbSchemaInput): JsonLdData {
  const resolvedItems = items.map((item) => ({
    name: item.name,
    url: absoluteUrl(item.url),
  }));

  const pageUrl = idUrl
    ? absoluteUrl(idUrl)
    : resolvedItems[resolvedItems.length - 1]?.url || absoluteUrl("/");

  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}/#breadcrumb`,
    itemListElement: resolvedItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function breadcrumbHomeToPage(
  pageName: string,
  pagePath: string,
  parents: BreadcrumbItem[] = []
): JsonLdData {
  return getBreadcrumbSchema({
    items: [
      { name: "Home", url: "/" },
      ...parents,
      { name: pageName, url: pagePath },
    ],
    idUrl: pagePath,
  });
}