import type { NavigationId } from "@/content/routes";

export type MenuId = NavigationId;

export type MenuState = {
  activeId: MenuId | null;
  desktopOpen: boolean;
  mobileOpen: boolean;
  mobileSection: MenuId | null;
};

export type MenuAction =
  | { type: "open"; id: MenuId }
  | { type: "close" }
  | { type: "toggle-mobile" }
  | { type: "toggle-section"; id: MenuId };

export const initialMenuState: MenuState = {
  activeId: null,
  desktopOpen: false,
  mobileOpen: false,
  mobileSection: null,
};

export function reduceMenuState(state: MenuState, action: MenuAction): MenuState {
  if (action.type === "open") {
    return { ...state, activeId: action.id, desktopOpen: true };
  }

  if (action.type === "close") {
    return initialMenuState;
  }

  if (action.type === "toggle-mobile") {
    return { ...initialMenuState, mobileOpen: !state.mobileOpen };
  }

  return {
    ...state,
    mobileSection: state.mobileSection === action.id ? null : action.id,
  };
}
