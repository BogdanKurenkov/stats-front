import { Mail, Send } from "lucide-react";

import { ROUTES } from "@/shared/config";

export const FOOTER_SECTIONS = [
  {
    id: "sections",
    links: [
      { id: "home", href: ROUTES.HOME },
      { id: "forecasts", href: ROUTES.FORECASTS },
      { id: "statistics", href: ROUTES.STATISTICS },
      { id: "broadcasts", href: ROUTES.BROADCASTS },
      { id: "partners", href: ROUTES.PARTNERS },
      { id: "about", href: ROUTES.ABOUT },
      { id: "news", href: ROUTES.NEWS },
    ],
  },
  {
    id: "legal",
    links: [
      { id: "privacy", href: ROUTES.PRIVACY_POLICY },
      { id: "cookie", href: ROUTES.COOKIE_POLICY },
      { id: "terms", href: ROUTES.TERMS_OF_USE },
    ],
  },
] as const;

export const FOOTER_CONTACTS = [
  {
    id: "email",
    icon: Mail,
    href: "mailto:support@footballstats.com",
  },
  {
    id: "telegram",
    icon: Send,
    href: "https://t.me/footballstats",
  },
] as const;
