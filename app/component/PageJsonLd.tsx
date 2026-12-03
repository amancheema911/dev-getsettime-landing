import { headers } from "next/headers";
import { resolvePageSchema } from "@/lib/schema/resolve-page-schema";
import JsonLd from "./JsonLd";

/**
 * Renders the active route's JSON-LD inside the root layout <head>.
 * Pathname comes from middleware (`x-pathname`).
 */
export default async function PageJsonLd() {
  const headerList = await headers();
  const pathname = headerList.get("x-pathname") || "/";
  const resolved = await resolvePageSchema(pathname);

  if (!resolved) return null;

  return <JsonLd id={resolved.id} data={resolved.data} />;
}
