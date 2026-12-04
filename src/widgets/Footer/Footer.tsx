import type { FC, SVGProps } from "react";
import { Instagram, Send } from "lucide-react";

import { useDictionary } from "@/shared/lib";
import { Container, Logo } from "@/shared/ui";

import { FOOTER_CONTACTS, FOOTER_SECTIONS } from "./Footer.constants";

import {
  ContactItem,
  ContactLink,
  ContactsList,
  Copyright,
  Description,
  Disclaimer,
  FooterBottom,
  FooterContent,
  FooterLink,
  FooterSection,
  LinkItem,
  LinksList,
  LogoWrapper,
  SectionTitle,
  SectionWrapper,
  SocialIconLink,
  SocialList,
} from "./Footer.styled";

const WhatsAppIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M3 21l1.65-4.95A8.96 8.96 0 0 1 3 12a9 9 0 1 1 9 9 8.96 8.96 0 0 1-4.05-.95L3 21z" />
    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a5.5 5.5 0 0 1-2-2l1-1-1-2-1.5 1z" />
  </svg>
);

const SOCIAL_LINKS = [
  { key: "telegram", href: "https://t.me/predictiq_oficial", icon: Send },
  { key: "whatsapp", href: "https://wa.me/5511999999999", icon: WhatsAppIcon },
  {
    key: "instagram",
    href: "https://www.instagram.com/predictiq_official",
    icon: Instagram,
  },
] as const;

export const Footer: FC = () => {
  const { footer } = useDictionary();

  const currentYear = new Date().getFullYear();
  const copyrightText = footer.copyright.replace(
    "{year}",
    currentYear.toString(),
  );

  return (
    <SectionWrapper>
      <FooterContent>
        <FooterSection>
          <LogoWrapper>
            <Logo />
            <Description>{footer.description}</Description>
          </LogoWrapper>
          <SocialList>
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              const label =
                footer.social[social.key as keyof typeof footer.social];
              return (
                <li key={social.key}>
                  <SocialIconLink
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                  >
                    <Icon size={20} />
                  </SocialIconLink>
                </li>
              );
            })}
          </SocialList>
        </FooterSection>

        {FOOTER_SECTIONS.map((section, sectionIndex) => (
          <FooterSection key={section.id}>
            <SectionTitle as="h3" level="h3">
              {footer.sections[sectionIndex]?.title}
            </SectionTitle>
            <LinksList>
              {section.links.map((link, linkIndex) => (
                <LinkItem key={link.id}>
                  <FooterLink href={link.href} variant="default">
                    {footer.sections[sectionIndex]?.links[linkIndex]?.label}
                  </FooterLink>
                </LinkItem>
              ))}
            </LinksList>
          </FooterSection>
        ))}

        <FooterSection>
          <SectionTitle as="h3" level="h3">
            {footer.contacts.title}
          </SectionTitle>
          <ContactsList>
            {FOOTER_CONTACTS.map((contact) => {
              const Icon = contact.icon;
              const label =
                contact.id === "email"
                  ? footer.contacts.email
                  : footer.contacts.telegram;
              return (
                <ContactItem key={contact.id}>
                  <ContactLink
                    href={contact.href}
                    target={
                      contact.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      contact.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    <Icon size={16} />
                    {label}
                  </ContactLink>
                </ContactItem>
              );
            })}
          </ContactsList>
        </FooterSection>
      </FooterContent>

      <Container>
        <FooterBottom>
          <Copyright size="sm">{copyrightText}</Copyright>
          <Disclaimer size="sm">{footer.disclaimer}</Disclaimer>
        </FooterBottom>
      </Container>
    </SectionWrapper>
  );
};
