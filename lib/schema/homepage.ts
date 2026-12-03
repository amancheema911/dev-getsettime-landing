import { APP_NAME } from "@/lib/config";
import type { SchemaGraph } from "./types";
import { buildStandardPageSchema } from "./page-graph";
import type { FaqItem } from "./faqs";

const PATH = "/";
const NAME = "Appointment Scheduling Software for Online Booking";
const DESCRIPTION = "GetSetTime is scheduling software designed for service-based professionals for whom appointment booking matters. Claim to Start Free Now.";

/** Homepage FAQs — shared by page UI and FAQPage schema. */
export const homePageFaqs: FaqItem[] = [
  {
    question: "What is GetSetTime?",
    answer: `GetSetTime is appointment scheduling software built for businesses and professionals seeking automation solutions to manage bookings and routine tasks and to optimize resources.

The best part is its centralized dashboard, which lets you handle key tasks in one place: calendar sync, operational tool integrations, booking confirmations, reminder sending, and staff allocations.`,
  },
  {
    question: "Can GetSetTime integrate with Google Calendar?",
    answer:
      "It integrates easily with Google Calendar and also supports real-time synchronisation of availability updates and every appointment booking across devices and platforms.",
  },
  {
    question: "Does GetSetTime reduce no-shows and manual scheduling work?",
    answer: `Yes. GetSetTime automates the entire booking process—from appointment booking to client visits. No phone calls, no chasing clients, no manual confirmations. It allows customers to book their own appointments on your terms.

It allows reminders to be sent via email, WhatsApp, and SMS. For a reason, the client can reschedule or cancel their booking. Then, the empty slot becomes available for booking instantly. That leads to fewer no-shows.`,
  },
  {
    question: "Does GetSetTime support customisation for different practices?",
    answer:
      "Yes. GetSetTime allows customisation of booking settings, availability slots, services, buffer times, notifications, and reminder preferences.",
  },
  {
    question: "Is GetSetTime affordable?",
    answer:
      "Whether you are an independent professional or run your business with multiple practitioners, you will find GetSetTime much more affordable compared to others. You can use its free plan to get started, then upgrade to the basic, professional, or enterprise plans as needed.",
  },
  {
    question: "Does GetSetTime offer a demo or trial?",
    answer:
      "Yes, A free demo and trial are available with 250 bookings per month, which is enough to understand how the appointment scheduling software works.",
  },
];

/**
 * Homepage schema graph:
 * Organization, WebSite, WebPage, BreadcrumbList, WebApplication, FAQPage.
 */
export function getHomePageSchema(): SchemaGraph {
  return buildStandardPageSchema({
    path: PATH,
    name: `${NAME} | ${APP_NAME || "GetSetTime"}`,
    description: DESCRIPTION,
    breadcrumbs: [{ name: "Home", url: PATH }],
    faqs: homePageFaqs,
    webApplication: {
      name: APP_NAME || "GetSetTime",
      description: `${APP_NAME || "GetSetTime"} is scheduling software that meets the routine requirements of professionals and businesses for managing appointment booking.`,
      featureList: [
        "Easy to set up with email or Google sign-up",
        "Complete access to the dashboard to customise booking link, branding, set availability",
        "Support Google Calendar with automate Sync and management",
        "Allow adding staff/service providers with their own calendar",
        "Make your own booking rules/terms e.g. duration, date, time, payment options, etc.",
        "Allow self-booking to customers 24/7 from your own booking link",
        "Confirmations and reminders via email, text, and WhatsApp",
        "Support appointment rescheduling and cancellation for customers",
        "WhatsApp booking confirmations and reminders",
        "Booking analytics and reporting: completed, rescheduled, canceled, and no-shows",
        "Custom booking forms to your needs",
        "Multi-location support",
      ],
    },
  });
}

/** @deprecated Prefer getHomePageSchema — now includes Organization + WebSite. */
export function getHomePageGraph(): SchemaGraph {
  return getHomePageSchema();
}
