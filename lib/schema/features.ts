import { APP_NAME } from "@/lib/config";
import type { SchemaGraph } from "./types";
import { buildStandardPageSchema } from "./page-graph";

const PATH = "/features";
const NAME = `Appointment Scheduling Software Features | ${APP_NAME}`;
const DESCRIPTION = "How GetSetTime’s online booking pages, availability controls, booking forms and team scheduling tools support appointment-based businesses and service";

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
      name: APP_NAME,
      description: DESCRIPTION,
    },
  });
}
