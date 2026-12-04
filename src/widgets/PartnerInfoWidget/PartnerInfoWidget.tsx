import type { FC } from "react";
import { ShieldCheck, Scale, BarChart3, Lock } from "lucide-react";

import { useDictionary } from "@/shared/lib";
import { Container } from "@/shared/ui";

import {
  SectionWrapper,
  CardContainer,
  ItemRow,
  IconWrapper,
  TextWrapper,
  ItemTitle,
  ItemDesc,
} from "./PartnerInfoWidget.styled";

export const PartnerInfoWidget: FC = () => {
  const { partners } = useDictionary();
  const dict = partners.infoWidget;

  return (
    <SectionWrapper>
      <Container>
        <CardContainer>
          <ItemRow>
            <IconWrapper>
              <ShieldCheck size={20} />
            </IconWrapper>
            <TextWrapper>
              <ItemTitle>{dict.criteria.title}</ItemTitle>
              <ItemDesc>{dict.criteria.desc}</ItemDesc>
            </TextWrapper>
          </ItemRow>

          <ItemRow>
            <IconWrapper>
              <Scale size={20} />
            </IconWrapper>
            <TextWrapper>
              <ItemTitle>{dict.conditions.title}</ItemTitle>
              <ItemDesc>{dict.conditions.desc}</ItemDesc>
            </TextWrapper>
          </ItemRow>

          <ItemRow>
            <IconWrapper>
              <BarChart3 size={20} />
            </IconWrapper>
            <TextWrapper>
              <ItemTitle>{dict.markets.title}</ItemTitle>
              <ItemDesc>{dict.markets.desc}</ItemDesc>
            </TextWrapper>
          </ItemRow>

          <ItemRow>
            <IconWrapper>
              <Lock size={20} />
            </IconWrapper>
            <TextWrapper>
              <ItemTitle>{dict.disclosure.title}</ItemTitle>
              <ItemDesc>{dict.disclosure.desc}</ItemDesc>
            </TextWrapper>
          </ItemRow>
        </CardContainer>
      </Container>
    </SectionWrapper>
  );
};
