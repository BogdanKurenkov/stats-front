import type { FC, SVGProps } from "react";

import { Container, Logo } from "@/shared";

import { FOOTER_CONTACTS, FOOTER_SECTIONS } from "./Footer.constants";

import {
  ContactItem,
  ContactLink,
  ContactsList,
  ContactText,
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

import { Instagram, Send } from "lucide-react";

export const WhatsAppIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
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
  { label: "Telegram", href: "https://t.me/predictiq_oficial", icon: Send },
  {
    label: "WhatsApp",
    href: "https://wa.me/5511999999999",
    icon: WhatsAppIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/predictiq_official?lqvp=MWo4bHlib2g1cm90eg%3D%3D&utm_source=qr",
    icon: Instagram,
  },
];

const currentYear = new Date().getFullYear();

export const Footer: FC = () => {
  return (
    <SectionWrapper>
      <FooterContent>
        <FooterSection>
          <LogoWrapper>
            <Logo />
            <Description>
              Спортивные прогнозы, статистика и трансляции — всё для
              осмысленного анализа матчей.
            </Description>
          </LogoWrapper>
          <SocialList>
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <li key={social.label}>
                  <SocialIconLink
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </SocialIconLink>
                </li>
              );
            })}
          </SocialList>
        </FooterSection>

        {FOOTER_SECTIONS.map((section) => (
          <FooterSection key={section.title}>
            <SectionTitle as="h3" level="h3">
              {section.title}
            </SectionTitle>
            <LinksList>
              {section.links.map((link) => (
                <LinkItem key={link.href}>
                  <FooterLink href={link.href} variant="default">
                    {link.label}
                  </FooterLink>
                </LinkItem>
              ))}
            </LinksList>
          </FooterSection>
        ))}

        <FooterSection>
          <SectionTitle as="h3" level="h3">
            Контакты
          </SectionTitle>
          <ContactsList>
            {FOOTER_CONTACTS.map((contact) => {
              const Icon = contact.icon;
              return (
                <ContactItem key={contact.label}>
                  {contact.href ? (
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
                      {contact.label}
                    </ContactLink>
                  ) : (
                    <ContactText>
                      <Icon size={16} />
                      {contact.label}
                    </ContactText>
                  )}
                </ContactItem>
              );
            })}
          </ContactsList>
        </FooterSection>
      </FooterContent>

      <Container>
        <FooterBottom>
          <Copyright size="sm">
            © {currentYear} PREDICTIQ. Все права защищены.
          </Copyright>
          <Disclaimer size="sm">
            18+ · Играйте ответственно · Только для совершеннолетних
          </Disclaimer>
        </FooterBottom>
      </Container>
    </SectionWrapper>
  );
};
