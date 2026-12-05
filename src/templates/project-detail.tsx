import { CategoryDetailTemplate } from "./detail";
import type { CategoryDetailPageModel } from "@/lib/page-model";

export function ProjectDetailTemplate({ model }: { model: CategoryDetailPageModel }) {
  return <CategoryDetailTemplate model={model} />;
}
