import { ROUTES } from "@/shared";

export const MENU_ITEMS = [
  { key: "home", href: ROUTES.HOME },
  { key: "forecasts", href: ROUTES.FORECASTS },
  { key: "results", href: ROUTES.STATISTICS },
  { key: "broadcasts", href: ROUTES.BROADCASTS },
  { key: "partners", href: ROUTES.PARTNERS },
  { key: "about", href: ROUTES.ABOUT },
  { key: "news", href: ROUTES.NEWS },
] as const;

export type MenuItemKey = (typeof MENU_ITEMS)[number]["key"];
