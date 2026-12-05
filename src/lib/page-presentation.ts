import { getLocalizedPath, getRouteById } from "@/content/routes";
import { getDictionary } from "@/i18n/dictionaries";
import type { EditorialPageModel } from "@/lib/page-model";

export function getPagePresentation(model: EditorialPageModel) {
  const dictionary = getDictionary(model.locale);
  const currentCopy = dictionary.routes[model.route.id];
  const parent = model.route.parentId ? getRouteById(model.route.parentId) : null;
  return {
    breadcrumb: [
      { label: "Draumia", href: getLocalizedPath("home", model.locale) },
      ...(parent ? [{ label: dictionary.routes[parent.id].title, href: getLocalizedPath(parent.id, model.locale) }] : []),
      { label: currentCopy.title },
    ],
    currentHref: getLocalizedPath(model.route.id, model.locale),
    relatedKicker: dictionary.routePage.continueExploring,
    contactTitle: dictionary.routePage.contactTitle,
    contactLink: {
      label: dictionary.routePage.contactStudio,
      href: getLocalizedPath("contact", model.locale),
    },
  };
}
