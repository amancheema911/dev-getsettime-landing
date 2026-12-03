import type { JsonLdData } from "@/app/component/JsonLd";
import { absoluteUrl } from "./webpage";

export type FaqItem = {
  question: string;
  answer: string;
};

/**
 * FAQPage builder kept for intentional, eligible use only.
 * Do not call this merely because a page renders an accordion —
 * follow Google's current FAQ rich-result eligibility guidelines.
 */
export function getFaqPageSchema(
  path: string,
  faqs: FaqItem[]
): JsonLdData | null {
  const eligible = faqs
    .map((faq) => ({
      question: faq.question.trim(),
      answer: faq.answer.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(),
    }))
    .filter((faq) => faq.question && faq.answer);

  if (eligible.length === 0) return null;

  const pageUrl = absoluteUrl(path);

  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}/#faqpage`,
    mainEntity: eligible.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
