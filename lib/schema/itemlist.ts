import type { JsonLdData } from "@/app/component/JsonLd";
import { absoluteUrl } from "./webpage";

export type ItemListEntry = {
  name: string;
  url: string;
  position?: number;
};

export type ItemListSchemaInput = {
  name: string;
  path: string;
  items: ItemListEntry[];
  idSuffix?: string;
};

export function getItemListSchema({
  name,
  path,
  items,
  idSuffix = "itemlist",
}: ItemListSchemaInput): JsonLdData {
  const pageUrl = absoluteUrl(path);

  return {
    "@type": "ItemList",
    "@id": `${pageUrl}/#${idSuffix}`,
    name,
    numberOfItems: items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: item.position ?? index + 1,
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  };
}
