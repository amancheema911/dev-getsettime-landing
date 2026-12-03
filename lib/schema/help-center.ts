import { APP_NAME } from "@/lib/config";
import { helpSections } from "@/lib/help-center-data";
import type { SchemaGraph } from "./types";
import { buildStandardPageSchema } from "./page-graph";

const PATH = "/help-center";

export function getHelpCenterPageSchema(): SchemaGraph {
  const name = `Help Center | ${APP_NAME || "GetSetTime"}`;
  const description = `Guides, tutorials, and answers to help you get the most out of ${APP_NAME || "GetSetTime"}.`;

  return buildStandardPageSchema({
    path: PATH,
    name,
    description,
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Help Center", url: PATH },
    ],
    faqs: helpSections.map((section) => ({
      question: section.title,
      answer: section.steps.map((s) => `${s.title}: ${s.description}`).join(" "),
    })),
    webApplication: {
      name: APP_NAME || "GetSetTime",
      description,
    },
  });
}
