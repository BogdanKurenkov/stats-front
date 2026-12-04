import { useState, type FC } from "react";
import { Check, X, ListFilter } from "lucide-react";

import { useDictionary } from "@/shared";
import { Container } from "@/shared/ui";

import {
  WidgetWrapper,
  Header,
  TitleWrapper,
  MainTitle,
  Subtitle,
  ToggleButton,
  CardsGrid,
  PlatformCard,
  CardHeader,
  CardLabel,
  AgeBadge,
  LogoText,
  CardDesc,
  FeaturesList,
  FeatureItem,
  CardButton,
  DetailPanel,
  DetailHeader,
  DetailLabel,
  DetailTitle,
  CloseBtn,
  DetailText,
  InfoGrid,
  InfoBox,
  InfoLabel,
  InfoValue,
  ActionRow,
  ActionBtn,
  WarningText,
  TableWrapper,
  TableHeader,
  TableTitle,
  TableSubtitle,
  Table,
  Th,
  Td,
  Tr,
} from "./ComparisonWidget.styled";

export const ComparisonWidget: FC = () => {
  const { partners } = useDictionary();
  const dict = partners.comparison;

  const [isTableOpen, setIsTableOpen] = useState(false);

  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const toggleTable = () => {
    setIsTableOpen((prev) => !prev);
  };

  const handleDetailsClick = (platformName: string) => {
    setSelectedCard((prev) => (prev === platformName ? null : platformName));
  };

  const tableRows = [
    "legalStatus",
    "prematchLive",
    "registrationLimits",
    "depositMethods",
  ];

  return (
    <WidgetWrapper id="platforms-comparison">
      <Container>
        <Header>
          <TitleWrapper>
            <MainTitle>
              {dict.titleBefore} <span>{dict.titleAccent}</span>
            </MainTitle>
            <Subtitle>{dict.subtitle}</Subtitle>
          </TitleWrapper>

          {!isTableOpen ? (
            <ToggleButton onClick={toggleTable}>
              {dict.compareBtn} <ListFilter size={16} />
            </ToggleButton>
          ) : (
            <ToggleButton onClick={toggleTable} $isClear>
              {dict.clearBtn} <X size={16} />
            </ToggleButton>
          )}
        </Header>

        <CardsGrid>
          {[1, 2, 3].map((variant, i) => {
            const item = dict.cards[i as 0 | 1 | 2];
            const platformName = item.logo;
            const isSelected = selectedCard === platformName;

            return (
              <PlatformCard
                key={i}
                $variant={variant as 1 | 2 | 3}
                $isSelected={isSelected}
              >
                <CardHeader>
                  <CardLabel>{item.label}</CardLabel>
                  <AgeBadge>18+</AgeBadge>
                </CardHeader>
                <LogoText>{item.logo}</LogoText>
                <CardDesc>{item.desc}</CardDesc>
                <FeaturesList>
                  {item.features.map((feat, idx) => (
                    <FeatureItem key={idx}>
                      <Check size={14} /> {feat}
                    </FeatureItem>
                  ))}
                </FeaturesList>
                <CardButton onClick={() => handleDetailsClick(platformName)}>
                  {isSelected ? dict.hideBtn : dict.cardBtn}
                </CardButton>
              </PlatformCard>
            );
          })}
        </CardsGrid>

        {selectedCard && (
          <DetailPanel>
            <DetailHeader>
              <div>
                <DetailLabel>{dict.detail.label}</DetailLabel>
                <DetailTitle>
                  {selectedCard} · {dict.detail.title}
                </DetailTitle>
              </div>
              <CloseBtn onClick={() => setSelectedCard(null)}>
                <X size={16} />
              </CloseBtn>
            </DetailHeader>
            <DetailText>{dict.detail.desc}</DetailText>

            <InfoGrid>
              <InfoBox>
                <InfoLabel>{dict.detail.info.region.label}</InfoLabel>
                <InfoValue>{dict.detail.info.region.value}</InfoValue>
              </InfoBox>
              <InfoBox>
                <InfoLabel>{dict.detail.info.offers.label}</InfoLabel>
                <InfoValue>{dict.detail.info.offers.value}</InfoValue>
              </InfoBox>
              <InfoBox>
                <InfoLabel>{dict.detail.info.link.label}</InfoLabel>
                <InfoValue>{dict.detail.info.link.value}</InfoValue>
              </InfoBox>
            </InfoGrid>

            <ActionRow>
              <ActionBtn>{dict.detail.actionBtn}</ActionBtn>
              <WarningText>{dict.detail.warning}</WarningText>
            </ActionRow>
          </DetailPanel>
        )}

        {isTableOpen && (
          <TableWrapper>
            <TableHeader>
              <TableTitle>{dict.table.title}</TableTitle>
              <TableSubtitle>{dict.table.subtitle}</TableSubtitle>
            </TableHeader>
            <Table>
              <thead>
                <tr>
                  <Th>{dict.table.criteria}</Th>
                  <Th $highlight>1XBET</Th>
                  <Th $highlight>bet365</Th>
                  <Th $highlight>BetnAsia</Th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((key) => (
                  <Tr key={key}>
                    <Td>
                      {dict.table.rows[key as keyof typeof dict.table.rows]}
                    </Td>
                    <Td>{dict.table.status.check}</Td>
                    <Td>{dict.table.status.check}</Td>
                    <Td>{dict.table.status.check}</Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          </TableWrapper>
        )}
      </Container>
    </WidgetWrapper>
  );
};
