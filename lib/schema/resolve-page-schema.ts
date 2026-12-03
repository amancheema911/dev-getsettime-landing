import { blogPosts, getBlogBySlug } from "@/lib/blog-data";
import {
  getArticleSchema,
  getBlogIndexSchema,
  getFeaturesPageSchema,
  getSupportPageSchema,
  getHomePageSchema,
  getSolutionPageSchema,
  getSolutionsIndexSchema,
  SOLUTION_PAGES,
} from "@/lib/schema";
import { getHelpCenterPageSchema } from "@/lib/schema/help-center";
import { getPricingPageSchema } from "@/lib/schema/pricing";

export type ResolvedPageSchema = {
  id: string;
  data: object;
};

/**
 * Resolve page-specific JSON-LD for a pathname.
 * Organization / WebSite stay in the root layout global graph.
 */
export async function resolvePageSchema(
  pathname: string
): Promise<ResolvedPageSchema | null> {
  const path = pathname.replace(/\/$/, "") || "/";

  if (path === "/") {
    return { id: "homepage-schema", data: getHomePageSchema() };
  }

  if (path === "/features") {
    return { id: "features-schema", data: getFeaturesPageSchema() };
  }

  if (path === "/support") {
    return { id: "support-page-schema", data: getSupportPageSchema() };
  }

  if (path === "/blog") {
    return { id: "blog-page-schema", data: getBlogIndexSchema(blogPosts) };
  }

  if (path.startsWith("/blog/")) {
    const slug = path.slice("/blog/".length);
    const post = getBlogBySlug(slug);
    if (!post) return null;
    return { id: "blog-detail-schema", data: getArticleSchema({ post }) };
  }

  if (path === "/solutions") {
    return { id: "solutions-page-schema", data: getSolutionsIndexSchema() };
  }

  if (path.startsWith("/solutions/")) {
    const solution = SOLUTION_PAGES.find((item) => item.path === path);
    if (!solution) return null;
    return {
      id: `solution-schema-${path.split("/").pop()}`,
      data: getSolutionPageSchema(solution),
    };
  }

  if (path === "/help-center") {
    return { id: "help-center-schema", data: getHelpCenterPageSchema() };
  }

  if (path === "/pricing") {
    return { id: "pricing-schema", data: await getPricingPageSchema() };
  }

  if (path === "/claim-now-free-appointment-scheduling-software") {
    const { getClaimNowPageSchema } = await import(
      "@/app/claim-now-free-appointment-scheduling-software/page"
    );
    return { id: "claim-now-schema", data: getClaimNowPageSchema() };
  }

  return null;
}
