import { type FC, useState } from "react";
import { useRouter } from "next/router";
import { Menu, X } from "lucide-react";

import { LanguageSwitcher } from "@/features/languageSwitcher";

import { useDictionary } from "@/shared/lib/localization";
import { ROUTES } from "@/shared/config";
import {
  HeaderContainer,
  HeaderContent,
  NavMenu,
  NavLink,
  RightSection,
  AuthButton,
  Avatar,
  MobileMenuButton,
  MobileMenu,
  MobileCloseButton,
  MobileNavLink,
  Overlay,
  Logo,
} from "@/shared/ui";

import { MENU_ITEMS } from "./Header.constants";

// TODO убрать моковые данные и привязаться к реальному юзеру
const isAuthenticated = false;
const userInitials = "JD";

export const Header: FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const router = useRouter();

  const { header } = useDictionary();

  const handleAuth = () => {
    if (!isAuthenticated) {
      router.push(ROUTES.LOGIN);
    }
  };

  const handleAvatarClick = () => {
    router.push("/profile");
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const openMobileMenu = () => setIsMobileMenuOpen(true);

  return (
    <>
      <HeaderContainer>
        <HeaderContent>
          <Logo />
          <NavMenu>
            {MENU_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                $active={router.pathname === item.href}
              >
                {header.menuItems[item.key]}
              </NavLink>
            ))}
          </NavMenu>

          <RightSection>
            {isAuthenticated ? (
              <Avatar
                onClick={handleAvatarClick}
                aria-label={header.profileAriaLabel}
              >
                {userInitials}
              </Avatar>
            ) : (
              <AuthButton variant="primary" size="medium" onClick={handleAuth}>
                {header.authButton}
              </AuthButton>
            )}

            <LanguageSwitcher />

            <MobileMenuButton
              onClick={openMobileMenu}
              aria-label={header.mobileMenuAriaLabel}
            >
              <Menu size={24} />
            </MobileMenuButton>
          </RightSection>
        </HeaderContent>
      </HeaderContainer>

      <Overlay isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />

      <MobileMenu $isOpen={isMobileMenuOpen}>
        <MobileCloseButton
          onClick={closeMobileMenu}
          aria-label={header.closeMenuAriaLabel}
        >
          <X size={24} />
        </MobileCloseButton>

        {MENU_ITEMS.map((item) => (
          <MobileNavLink
            key={item.href}
            href={item.href}
            $active={router.pathname === item.href}
            onClick={closeMobileMenu}
          >
            {header.menuItems[item.key]}
          </MobileNavLink>
        ))}

        {!isAuthenticated && (
          <AuthButton
            variant="primary"
            size="medium"
            onClick={() => {
              handleAuth();
              closeMobileMenu();
            }}
          >
            {header.authButton}
          </AuthButton>
        )}
      </MobileMenu>
    </>
  );
};
