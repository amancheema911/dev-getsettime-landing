import { APP_NAME } from "@/lib/config";
import type { JsonLdData } from "@/app/component/JsonLd";
import type { SchemaGraph } from "./types";
import type { FaqItem } from "./faqs";
import { buildStandardPageSchema } from "./page-graph";
import { getOrganizationId } from "./organization";
import { absoluteUrl } from "./webpage";
import { SOLUTION_FAQS } from "./solutions-faqs";

export type SolutionPageInput = {
  path: string;
  name: string;
  description: string;
  /** Industry-specific WebApplication featureList for this solution page. */
  featureList: string[];
  /** When set, adds a Service node for an industry solution that is actively offered. */
  service?: {
    name: string;
    description: string;
  };
  faqs?: FaqItem[];
};

export function getSolutionsIndexSchema(): SchemaGraph {
  const path = "/solutions";
  const name = `All Business Types | ${APP_NAME || "GetSetTime"}`;
  const description = "All-in-one appointment scheduling software for clinics, dentists, therapists, and salons—featuring online booking, WhatsApp reminders, and sync.";

  return buildStandardPageSchema({
    path,
    name,
    description,
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Solutions", url: path },
    ],
    webApplication: {
      name: `${APP_NAME || "GetSetTime"} for every business type`,
      description,
      featureList: [
        "Industry-ready online booking pages",
        "WhatsApp, SMS, and email reminders",
        "Two-way Google Calendar sync",
        "Multi-staff and multi-location scheduling",
        "Custom branding and public booking links",
        "Shared availability across service teams",
      ],
    },
  });
}

function getServiceSchema(
  path: string,
  service: { name: string; description: string }
): JsonLdData {
  const url = absoluteUrl(path);

  return {
    "@type": "Service",
    "@id": `${url}/#service`,
    name: service.name,
    description: service.description,
    url,
    provider: {
      "@id": getOrganizationId(),
    },
    areaServed: "Worldwide",
    serviceType: "Appointment scheduling software",
  };
}

export function getSolutionPageSchema(input: SolutionPageInput): SchemaGraph {
  const faqs = input.faqs || SOLUTION_FAQS[input.path] || [];

  return buildStandardPageSchema({
    path: input.path,
    name: input.name,
    description: input.description,
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Solutions", url: "/solutions" },
      { name: input.name, url: input.path },
    ],
    faqs,
    webApplication: {
      name: input.service?.name || input.name,
      description: input.description,
      featureList: input.featureList,
    },
    extra: input.service
      ? [getServiceSchema(input.path, input.service)]
      : undefined,
  });
}

/** Known solution routes discovered in the App Router. */
export const SOLUTION_PAGES: SolutionPageInput[] = [
  {
    path: "/solutions/doctor-appointment-scheduling-software",
    name: `Doctor Appointment Scheduling Software | ${APP_NAME || "GetSetTime"}`,
    description: "GetSetTime is an automated scheduling system that lets patients book online, sends automatic reminders, and keeps your day organized — no tech skills needed.",
    featureList: [
      "Simple patient booking flow by department and doctor",
      "WhatsApp and SMS appointment reminders",
      "Self-organised clinic calendar with live availability",
      "Patient visit history and records at a glance",
      "Availability control with buffers and break times",
      "Cross-device access for doctors and reception staff",
    ],
    service: {
      name: "Doctor appointment scheduling software",
      description: "Online booking, reminders, and calendar tools for doctors and clinics.",
    },
  },
  {
    path: "/solutions/tutor-appointment-booking-software",
    name: `Tutor Appointment Booking Software | ${APP_NAME || "GetSetTime"}`,
    description: "Appointment booking software for tutors and educators — online scheduling, reminders, and calendar sync.",
    featureList: [
      "Student self-booking with live tutor availability",
      "Recurring class and course series scheduling",
      "Automated class reminders without chasing students",
      "Staff and multi-tutor management in one workspace",
      "Subject and session-type booking pages",
      "Google Meet meeting options for online lessons",
    ],
    service: {
      name: "Tutor appointment booking software",
      description: "Scheduling and booking tools for tutors and education professionals.",
    },
  },
  {
    path: "/solutions/dentist-appointment-scheduling-software",
    name: `Dental Clinic Appointment Booking Software | ${APP_NAME || "GetSetTime"}`,
    description: "The easiest dentist scheduling software - Book clients online 24/7, send auto WhatsApp reminders & reduce no-shows — no tech skills needed. Try free today.",
    featureList: [
      "24/7 dental appointment booking for patients",
      "Automatic WhatsApp reminders to cut no-shows",
      "Clinic calendar that updates without manual entry",
      "Reschedule and cancellation handling for dental visits",
      "Front-desk relief from phone booking overload",
      "Shareable booking link for website and Google profile",
    ],
    service: {
      name: "Dentist appointment scheduling software",
      description: "Online booking and reminder tools for dental practices.",
    },
  },
  {
    path: "/solutions/salon-appointment-scheduling-software",
    name: `Salon Appointment Booking Software | ${APP_NAME || "GetSetTime"}`,
    description: "Advanced salon scheduling software. Let clients book online 24/7, send automated WhatsApp reminders, and reduce no-shows easily. Start free today.",
    featureList: [
      "24/7 online salon appointment booking",
      "Automated WhatsApp reminders for clients",
      "Multi-stylist schedules with assigned services",
      "No double-booking across chairs and staff",
      "Personal branding on the public booking page",
      "Break times and availability rules per stylist",
    ],
    service: {
      name: "Salon appointment scheduling software",
      description: "Booking and scheduling tools for salons and beauty businesses.",
    },
  },
  {
    path: "/solutions/physiotherapist-appointment-booking-software",
    name: `Physiotherapist Appointment Booking Software | ${APP_NAME || "GetSetTime"}`,
    description: "Physiotherapy appointment booking software — online scheduling, reminders, and calendar management.",
    featureList: [
      "Online physio appointment booking",
      "Automated session scheduling and follow-ups",
      "Patient reminders before every visit",
      "Patient records management for clinics",
      "Quick account setup with custom session lengths",
      "Works for solo therapists and multi-therapist clinics",
    ],
    service: {
      name: "Physiotherapist appointment booking software",
      description: "Scheduling tools for physiotherapy clinics and therapists.",
    },
  },
  {
    path: "/solutions/dermatology-appointment-scheduling-software",
    name: `Dermatology Appointment Scheduling Software | ${APP_NAME || "GetSetTime"}`,
    description: "Dermatology appointment scheduling software for clinics — online booking and patient reminders.",
    featureList: [
      "Procedure-aware dermatology appointment booking",
      "Provider-specific scheduling by treatment type",
      "Online booking for consultations and cosmetic visits",
      "Patient reminders before skin clinic appointments",
      "Shared booking link across dermatologists and injectors",
      "Duration and room-aware availability controls",
    ],
    service: {
      name: "Dermatology appointment scheduling software",
      description: "Online booking tools for dermatology clinics and practices.",
    },
  },
  {
    path: "/solutions/gym-appointment-booking-software",
    name: `Gym Scheduling Software | ${APP_NAME || "GetSetTime"}`,
    description: `${APP_NAME || "GetSetTime"} is gym scheduling software for fitness studios and gyms — manage class timetables, trainer availability, PT sessions, and member bookings online with automated reminders and no double-booking.`,
    featureList: [
      "24/7 class and PT session online booking",
      "Recurring gym class timetables",
      "Trainer and staff scheduling with capacity limits",
      "WhatsApp and SMS reminders for members",
      "No double-booking of coaches or overfilled classes",
      "Multi-location timetable management",
    ],
    service: {
      name: "Gym appointment booking software",
      description: "Scheduling tools for gyms, studios, and fitness professionals.",
    },
  },
  {
    path: "/solutions/immigration-appointment-booking-software",
    name: `Immigration Appointment Booking Software | ${APP_NAME || "GetSetTime"}`,
    description: `${APP_NAME || "GetSetTime"} helps immigration consultants and law firms schedule client consultations, document reviews, and case appointments online — with automated reminders, document checklists, and multi-consultant calendars.`,
    featureList: [
      "Case-type aware consultation booking",
      "Client self-service intake without phone tag",
      "Document checklists attached to case types",
      "Multi-consultant and multi-office calendars",
      "Automated SMS and email appointment reminders",
      "Independent hours per consultant and location",
    ],
    service: {
      name: "Immigration appointment booking software",
      description: "Booking and scheduling tools for immigration consultants and agencies.",
    },
  },
  {
    path: "/solutions/real-estate-appointment-booking-software",
    name: `Real Estate Appointment Booking Software | ${APP_NAME || "GetSetTime"}`,
    description: "GetSetTime helps real-estate consultants, brokers, and agencies automate booking for site visits, buyer calls, rental meetings, and remote property demos — all in one premium scheduling workflow.",
    featureList: [
      "Property viewing and site-visit booking",
      "Lead routing by location, project, or agent",
      "Microsoft Teams consultation booking",
      "Multi-agent workspaces for broker teams",
      "WhatsApp and email reminders for viewings",
      "Synced agent calendars without double-booking",
    ],
    service: {
      name: "Real estate appointment booking software",
      description: "Scheduling tools for property viewings and real estate consultations.",
    },
  },
];
