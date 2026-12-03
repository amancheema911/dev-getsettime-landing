import type { JsonLdData } from "@/app/component/JsonLd";
import type { SchemaGraph, BreadcrumbItem } from "./types";
import { getOrganizationSchema } from "./organization";
import { getWebSiteSchema } from "./website";
import { getWebPageSchema, absoluteUrl, type WebPageSchemaInput } from "./webpage";
import { getBreadcrumbSchema } from "./breadcrumb";
import { getWebApplicationSchema, getWebApplicationId } from "./webapplication";
import { getFaqPageSchema, type FaqItem } from "./faqs";

export type StandardPageSchemaInput = {
  path: string;
  name: string;
  description: string;
  /** Breadcrumb trail including the current page as the last item. */
  breadcrumbs: BreadcrumbItem[];
  /** Page FAQs — FAQPage is omitted when empty. */
  faqs?: FaqItem[];
  webPageType?: WebPageSchemaInput["type"];
  webApplication?: {
    name?: string;
    description?: string;
    featureList?: string[];
  };
  /** Extra nodes appended after the standard set (Service, BlogPosting, etc.). */
  extra?: JsonLdData[];
  /** When true, mainEntity points at WebApplication. Default true. */
  mainEntityIsApp?: boolean;
  /** Override mainEntity @id when needed (e.g. BlogPosting). */
  mainEntityId?: string;
};

/**
 * Builds the standard per-page JSON-LD graph:
 * Organization, WebSite, WebPage, BreadcrumbList, WebApplication, FAQPage (if faqs).
 */
export function buildStandardPageSchema(
  input: StandardPageSchemaInput
): SchemaGraph {
  const pageUrl = absoluteUrl(input.path);
  const breadcrumb = getBreadcrumbSchema({
    items: input.breadcrumbs,
    idUrl: input.path,
  });
  const webApplication = getWebApplicationSchema({
    path: input.path,
    name: input.webApplication?.name,
    description: input.webApplication?.description || input.description,
    featureList: input.webApplication?.featureList,
  });

  const graph: JsonLdData[] = [
    getOrganizationSchema(),
    getWebSiteSchema(),
    getWebPageSchema({
      path: input.path,
      name: input.name,
      description: input.description,
      type: input.webPageType || "WebPage",
      breadcrumbId: `${pageUrl}/#breadcrumb`,
      mainEntityId:
        input.mainEntityId ||
        (input.mainEntityIsApp === false
          ? undefined
          : getWebApplicationId(input.path)),
    }),
    breadcrumb,
    webApplication,
  ];

  if (input.faqs && input.faqs.length > 0) {
    const faqPage = getFaqPageSchema(input.path, input.faqs);
    if (faqPage) graph.push(faqPage);
  }

  if (input.extra?.length) {
    graph.push(...input.extra);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
