import { APP_NAME } from "@/lib/config";
import type { SchemaGraph } from "./types";
import { buildStandardPageSchema } from "./page-graph";

const PATH = "/support";
const NAME = `Contact & Support | ${APP_NAME}`;
const DESCRIPTION = `Book a quick discussion with GetSetTime for help in appointment bookings and setup, or ask about scheduling software for your business`;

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
      name: APP_NAME,
      description: DESCRIPTION,
    },
  });
}
