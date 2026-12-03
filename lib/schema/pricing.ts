import { APP_NAME, BASE_URL, REGISTER_GOOGLE_URL, contactInfo } from "@/lib/config";
import { loadPublicPlans } from "@/lib/load-public-plans";
import type { JsonLdData } from "@/app/component/JsonLd";
import type { SchemaGraph } from "./types";
import { buildStandardPageSchema } from "./page-graph";

const PATH = "/pricing";
const DESCRIPTION =
  "Plans from ₹999/month. 250 bookings included on Starter. Scale with WhatsApp reminders, branding, and multi-location support.";

const pricingFaqs = [
  {
    question: "Which plan is best for me?",
    answer:
      "Our price plans are tailored to meet everyone's requirements. Solo practitioners can start for free for the first 250 bookings and upgrade at any time. For handling appointments across 2 providers sheets with automated scheduling, the Professional plan is perfect. For a team of more than two service providers across multiple locations with full automation, the Enterprise plan is best.",
  },
  {
    question: "What happens when I hit my booking limit?",
    answer:
      "In the free plan, your first 250 bookings are included at no fee for a single Provider sheet. Either you hit the limit before the month ends, or you complete three months of subscription; then you have to choose a paid plan to keep scheduling appointments.",
  },
  {
    question: "Can I try GetSetTime before committing to a paid plan?",
    answer:
      "Yes — the Free plan requires no card and gives you a live booking page to test with real clients. You can also book a demo or start Professional for free and decide once you've seen the automation and branding in action",
  },
  {
    question: "What if I need to add more providers than my plan's seat limit?",
    answer:
      "You're not locked into a tier by team size. You can add extra seats at any time for an additional per-seat monthly fee (plus taxes). You don't need to upgrade your plan.",
  },
  {
    question: "Which payment method can I use to pay?",
    answer:
      "We accept payments from MasterCard, Visa, Visa Debit, American Express, and PayPal. Remember, you don't need to provide card details to start your free trial.",
  },
];

export async function getPricingPageSchema(): Promise<SchemaGraph> {
  const pageUrl = `${BASE_URL}${PATH}`;
  const catalog = await loadPublicPlans("INR");

  const product: JsonLdData = {
    "@type": "Product",
    "@id": `${pageUrl}/#product`,
    name: `${APP_NAME}`,
    description: DESCRIPTION,
    brand: { "@type": "Brand", name: `${APP_NAME}` },
    offers: catalog?.plans.map((plan) => ({
      "@type": "Offer",
      "@id": `${pageUrl}/#offer-${plan.slug}`,
      name: `${APP_NAME} ${plan.name}`,
      price: String(plan.price),
      priceCurrency: catalog.priceCurrency,
      description: plan.description,
      url: pageUrl,
    })),
  };

  return buildStandardPageSchema({
    path: PATH,
    name: `Pricing | ${APP_NAME || "GetSetTime"}`,
    description: DESCRIPTION,
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Pricing", url: PATH },
    ],
    faqs: pricingFaqs,
    webApplication: {
      name: APP_NAME || "GetSetTime",
      description: `${APP_NAME || "GetSetTime"} gives service businesses a unified system for online bookings, WhatsApp reminders, calendar sync, customer records, staff scheduling, and performance insights.`,
      featureList: [
        "Online appointment booking for clients",
        "WhatsApp booking confirmations and reminders",
        "Automated email reminders and follow-ups",
        "Two-way Google Calendar sync",
        "Custom branding and booking page",
        "Staff and multi-resource management",
        "Payment processing",
        "Multi-location support",
      ],
    },
    extra: [product],
  });
}
