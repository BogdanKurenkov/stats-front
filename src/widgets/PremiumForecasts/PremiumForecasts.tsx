import type { FC } from "react";
import { Lock, Crown, ArrowRight } from "lucide-react";

import { useDictionary } from "@/shared";
import { Button, Container } from "@/shared/ui";

import {
  SectionWrapper,
  Header,
  TitleWrapper,
  MainTitle,
  Subtitle,
  HeaderLink,
  CardsList,
  LockedCard,
  CardInfo,
  LockIconWrapper,
  CardTextWrapper,
  CardTitle,
  CardDescription,
  ButtonWrapper,
  BottomBanner,
  BannerContent,
  BannerTextWrapper,
  BannerTitle,
  BannerDescription,
} from "./PremiumForecasts.styled";

export const PremiumForecasts: FC = () => {
  const { premium } = useDictionary();

  const cards = Array.from({ length: 4 });

  return (
    <Container>
      <SectionWrapper>
        <Header>
          <TitleWrapper>
            <MainTitle>
              <Crown size={24} />
              {premium.title}
            </MainTitle>
            <Subtitle>{premium.subtitle}</Subtitle>
          </TitleWrapper>
          <HeaderLink href="#">{premium.detailsLink}</HeaderLink>
        </Header>

        <CardsList>
          {cards.map((_, index) => (
            <LockedCard key={index}>
              <CardInfo>
                <LockIconWrapper>
                  <Lock size={24} />
                </LockIconWrapper>
                <CardTextWrapper>
                  <CardTitle>{premium.cardTitle}</CardTitle>
                  <CardDescription>{premium.cardDescription}</CardDescription>
                </CardTextWrapper>
              </CardInfo>
              <ButtonWrapper>
                <Button variant="primary">
                  {premium.subscribeBtn}{" "}
                  <ArrowRight size={16} style={{ marginLeft: 8 }} />
                </Button>
              </ButtonWrapper>
            </LockedCard>
          ))}
        </CardsList>

        {/* Нижний баннер */}
        <BottomBanner>
          <BannerContent>
            <Crown />
            <BannerTextWrapper>
              <BannerTitle>
                {premium.banner.titleBefore}{" "}
                <span>{premium.banner.titleAccent}</span>
              </BannerTitle>
              <BannerDescription>
                {premium.banner.description}
              </BannerDescription>
            </BannerTextWrapper>
          </BannerContent>
          <ButtonWrapper>
            <Button variant="primary">
              {premium.banner.aboutBtn}{" "}
              <ArrowRight size={16} style={{ marginLeft: 8 }} />
            </Button>
          </ButtonWrapper>
        </BottomBanner>
      </SectionWrapper>
    </Container>
  );
};
