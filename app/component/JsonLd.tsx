export type JsonLdData = Record<string, unknown>;

type JsonLdProps = {
  /** Any JSON-serializable schema.org object or @graph document. */
  data: object;
  id?: string;
};

/** Escape characters that can break out of a JSON-LD script element. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Server-compatible JSON-LD renderer.
 * Place inside the root layout <head> so crawlers see it in head HTML.
 */
export default function JsonLd({ data, id }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
