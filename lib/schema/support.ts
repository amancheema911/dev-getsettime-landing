import { APP_NAME } from "@/lib/config";
import type { SchemaGraph } from "./types";
import { buildStandardPageSchema } from "./page-graph";

const PATH = "/support";
const NAME = `Support Page | ${APP_NAME || "GetSetTime"}`;
const DESCRIPTION = `Book a quick discussion with ${APP_NAME || "GetSetTime"}. Speak with a product specialist about scheduling, bookings, setup, and integrations. We usually reply within 24 hours.`;

export function getSupportPageSchema(): SchemaGraph {
  return buildStandardPageSchema({
    path: PATH,
    name: NAME,
    description: DESCRIPTION,
    webPageType: "WebPage",
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Support", url: PATH },
    ],
    webApplication: {
      name: APP_NAME || "GetSetTime",
      description: DESCRIPTION,
    },
  });
}
