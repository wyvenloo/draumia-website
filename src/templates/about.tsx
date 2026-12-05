import { BrandTemplate } from "./brand";
import type { AboutPageModel } from "@/lib/page-model";

export function AboutTemplate({ model }: { model: AboutPageModel }) {
  return <BrandTemplate model={model} />;
}
