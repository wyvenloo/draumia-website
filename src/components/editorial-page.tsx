import type { EditorialPageModel } from "@/lib/page-model";
import {
  AboutTemplate,
  CategoryLandingTemplate,
  ContactTemplate,
  FurnitureDetailTemplate,
  MaterialDetailTemplate,
  ProjectDetailTemplate,
  ServiceDetailTemplate,
  getTemplateForRoute,
} from "@/templates";

export interface EditorialPageProps {
  model: EditorialPageModel;
}

export function EditorialPage({ model }: EditorialPageProps) {
  switch (getTemplateForRoute(model.route.id)) {
    case "category-landing": return <CategoryLandingTemplate model={model as Extract<EditorialPageModel, { pageKind: "landing" }>} />;
    case "furniture-detail": return <FurnitureDetailTemplate model={model as Extract<EditorialPageModel, { pageKind: "detail" }>} />;
    case "service-detail": return <ServiceDetailTemplate model={model as Extract<EditorialPageModel, { pageKind: "detail" }>} />;
    case "project-detail": return <ProjectDetailTemplate model={model as Extract<EditorialPageModel, { pageKind: "detail" }>} />;
    case "material-detail": return <MaterialDetailTemplate model={model as Extract<EditorialPageModel, { pageKind: "detail" }>} />;
    case "about": return <AboutTemplate model={model as Extract<EditorialPageModel, { pageKind: "about" }>} />;
    case "contact": return <ContactTemplate model={model as Extract<EditorialPageModel, { pageKind: "contact" }>} />;
    case "home":
      throw new Error("Home is rendered by the root page, not EditorialPage");
  }
}
