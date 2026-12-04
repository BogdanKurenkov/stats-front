import type { FC } from "react";
import { Sparkles, ArrowRight, ArrowUpRight } from "lucide-react";

import { useDictionary, scrollToSection } from "@/shared/lib";
import { Container, Button } from "@/shared/ui";

import {
  HeroWrapper,
  BackgroundImage,
  ContentWrapper,
  BadgesRow,
  Badge,
  AgeBadge,
  TitleWrapper,
  Description,
  ActionsRow,
  NoteText,
  ButtonContent,
} from "./PartnersHero.styled";

export const PartnersHero: FC = () => {
  const { partners } = useDictionary();
  const dict = partners.hero;

  return (
    <HeroWrapper>
      <BackgroundImage />
      <Container>
        <ContentWrapper>
          <BadgesRow>
            <Badge>
              <Sparkles size={14} /> {dict.badge}
            </Badge>
            <AgeBadge>18+</AgeBadge>
          </BadgesRow>

          <TitleWrapper>
            {dict.titleBefore} <br />
            <span>{dict.titleAccent}</span>
          </TitleWrapper>

          <Description>{dict.description}</Description>

          <ActionsRow>
            <Button
              variant="primary"
              onClick={() => scrollToSection("platforms-comparison")}
            >
              <ButtonContent>
                {dict.btnCatalog}
                <ArrowRight size={16} />
              </ButtonContent>
            </Button>
            <Button
              variant="secondary"
              onClick={() => scrollToSection("how-to-choose")}
            >
              <ButtonContent>
                {dict.btnHow}
                <ArrowUpRight size={16} />
              </ButtonContent>
            </Button>
          </ActionsRow>

          <NoteText>{dict.note}</NoteText>
        </ContentWrapper>
      </Container>
    </HeroWrapper>
  );
};
