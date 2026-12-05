import { CategoryDetailTemplate } from "./detail";
import type { CategoryDetailPageModel } from "@/lib/page-model";

export function FurnitureDetailTemplate({ model }: { model: CategoryDetailPageModel }) {
  return <CategoryDetailTemplate model={model} />;
}
