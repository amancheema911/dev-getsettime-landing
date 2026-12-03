import type { JsonLdData } from "@/app/component/JsonLd";

export type SchemaGraph = {
  "@context": "https://schema.org";
  "@graph": JsonLdData[];
};

export type BreadcrumbItem = {
  name: string;
  url: string;
};

export type AbsoluteUrl = string;