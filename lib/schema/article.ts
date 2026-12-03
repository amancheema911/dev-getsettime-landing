import { APP_NAME, BASE_URL, contactInfo } from "@/lib/config";
import type { BlogPost } from "@/lib/blog-data";
import type { JsonLdData } from "@/app/component/JsonLd";
import type { SchemaGraph } from "./types";
import { absoluteUrl } from "./webpage";
import { getItemListSchema } from "./itemlist";
import { getOrganizationId } from "./organization";
import { buildStandardPageSchema } from "./page-graph";

const BLOG_PATH = "/blog";

export function getBlogIndexSchema(posts: BlogPost[]): SchemaGraph {
  const name = `Blog | Scheduling Tips, Best Practices & Industry Insights`;
  const description = `Explore the ${APP_NAME || "GetSetTime"} blog for expert scheduling tips, industry best practices, product updates, and insights to help you manage appointments more efficiently.`;
  const itemList = getItemListSchema({
    name: "Blog Articles",
    path: BLOG_PATH,
    idSuffix: "bloglist",
    items: posts.map((post) => ({
      name: post.title,
      url: `/blog/${post.slug}`,
    })),
  });

  const blog: JsonLdData = {
    "@type": "Blog",
    "@id": `${absoluteUrl(BLOG_PATH)}/#blog`,
    name,
    description,
    url: absoluteUrl(BLOG_PATH),
    publisher: {
      "@id": getOrganizationId(),
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${absoluteUrl(`/blog/${post.slug}`)}/#article`,
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: post.publishedAt,
    })),
  };

  return buildStandardPageSchema({
    path: BLOG_PATH,
    name: `Blog | ${APP_NAME || "GetSetTime"}`,
    description,
    webPageType: "CollectionPage",
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Blog", url: BLOG_PATH },
    ],
    webApplication: {
      name: APP_NAME || "GetSetTime",
      description,
    },
    extra: [blog, itemList],
  });
}

export type ArticleSchemaInput = {
  post: BlogPost;
};

/**
 * Builds standard page graph + BlogPosting from real blog post fields.
 * dateModified falls back to datePublished when a separate modified date is unavailable.
 */
export function getArticleSchema({ post }: ArticleSchemaInput): SchemaGraph {
  const path = `/blog/${post.slug}`;
  const pageUrl = absoluteUrl(path);
  const imageUrl = absoluteUrl(`/${post.coverImage}`);
  const logoUrl = absoluteUrl(contactInfo.logo);
  const publisherName = APP_NAME || "GetSetTime";
  const description = post.excerpt || post.metaDescription;

  const article: JsonLdData = {
    "@type": "BlogPosting",
    "@id": `${pageUrl}/#article`,
    headline: post.title,
    description,
    image: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
    },
    author: {
      "@type": "Person",
      name: post.author.name,
      ...(post.author.role ? { jobTitle: post.author.role } : {}),
      ...(post.author.avatar
        ? { image: absoluteUrl(`/${post.author.avatar}`) }
        : {}),
    },
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${pageUrl}/#webpage`,
    },
    publisher: {
      "@type": "Organization",
      "@id": getOrganizationId(),
      name: publisherName,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
      },
    },
    inLanguage: "en",
  };

  if (post.category) {
    article.articleSection = post.category;
  }

  if (post.keywords) {
    article.keywords = post.keywords;
  }

  const faqs = (post.faq ?? []).map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  return buildStandardPageSchema({
    path,
    name: `${post.title} | Blog | ${publisherName}`,
    description,
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Blog", url: BLOG_PATH },
      { name: post.title, url: path },
    ],
    faqs,
    webApplication: {
      name: publisherName,
      description,
    },
    mainEntityIsApp: false,
    mainEntityId: `${pageUrl}/#article`,
    extra: [article],
  });
}

export function getBlogPostingUrl(slug: string): string {
  return `${BASE_URL || ""}/blog/${slug}`;
}
