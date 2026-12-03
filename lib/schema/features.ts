import { APP_NAME } from "@/lib/config";
import type { SchemaGraph } from "./types";
import { buildStandardPageSchema } from "./page-graph";

const PATH = "/features";
const NAME = `Appointment Features | ${APP_NAME || "GetSetTime"}`;
const DESCRIPTION = "Discover the scheduling tools that help your business manage online bookings, coordinate teams, control availability and keep customers informed.";

export function getFeaturesPageSchema(): SchemaGraph {
  return buildStandardPageSchema({
    path: PATH,
    name: NAME,
    description: DESCRIPTION,
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Features", url: PATH },
    ],
    webApplication: {
      name: `${APP_NAME || "GetSetTime"} Features`,
      description: DESCRIPTION,
    },
  });
}
