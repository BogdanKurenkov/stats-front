import type { FC } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import { useDictionary } from "@/shared/lib";
import { ROUTES } from "@/shared/config";
import { Container, Button } from "@/shared/ui";

import {
  SectionWrapper,
  BannerWrapper,
  ContentWrapper,
  Overline,
  Title,
  Description,
  ActionsWrapper,
} from "./ContextBanner.styled";

export const ContextBanner: FC = () => {
  const router = useRouter();
  const { contextBanner } = useDictionary();

  return (
    <SectionWrapper>
      <Container>
        <BannerWrapper>
          <ContentWrapper>
            <Overline>{contextBanner.overline}</Overline>
            <Title>{contextBanner.title}</Title>
            <Description>{contextBanner.description}</Description>
          </ContentWrapper>

          <ActionsWrapper>
            <Button
              variant="primary"
              onClick={() => router.push(ROUTES.STATISTICS)}
            >
              {contextBanner.btnStats}{" "}
              <ArrowUpRight size={16} style={{ marginLeft: 8 }} />
            </Button>
            <Button
              variant="secondary"
              onClick={() => router.push(ROUTES.FORECASTS)}
            >
              {contextBanner.btnForecasts}{" "}
              <ArrowUpRight size={16} style={{ marginLeft: 8 }} />
            </Button>
          </ActionsWrapper>
        </BannerWrapper>
      </Container>
    </SectionWrapper>
  );
};
