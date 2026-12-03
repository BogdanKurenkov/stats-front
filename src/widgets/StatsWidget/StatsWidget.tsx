import type { FC } from "react";
import {
  ChartNoAxesColumn,
  Diamond,
  Zap,
  Target,
  Ticket,
  Trophy,
  XCircle,
  BarChart3,
  Percent,
} from "lucide-react";

import { Container } from "@/shared/ui";
import { useDictionary } from "@/shared/lib";

import {
  WidgetContainer,
  FeaturesGrid,
  FeatureCard,
  FeatureIconWrapper,
  FeatureTextWrapper,
  FeatureTitle,
  FeatureDesc,
  StatsGrid,
  StatCard,
  StatIconWrapper,
  StatTextWrapper,
  StatLabel,
  StatValue,
} from "./StatsWidget.styled";

export const StatsWidget: FC = () => {
  const { stats } = useDictionary();

  const features = [
    {
      icon: ChartNoAxesColumn,
      title: stats.features.analytics.title,
      desc: stats.features.analytics.desc,
    },
    {
      icon: Diamond,
      title: stats.features.predictions.title,
      desc: stats.features.predictions.desc,
    },
    {
      icon: Zap,
      title: stats.features.types.title,
      desc: stats.features.types.desc,
    },
    {
      icon: Target,
      title: stats.features.transparency.title,
      desc: stats.features.transparency.desc,
    },
  ];

  return (
    <Container>
      <WidgetContainer>
        <FeaturesGrid>
          {features.map((feature, idx) => (
            <FeatureCard key={idx}>
              <FeatureIconWrapper>
                <feature.icon size={20} />
              </FeatureIconWrapper>
              <FeatureTextWrapper>
                <FeatureTitle>{feature.title}</FeatureTitle>
                <FeatureDesc>{feature.desc}</FeatureDesc>
              </FeatureTextWrapper>
            </FeatureCard>
          ))}
        </FeaturesGrid>

        <StatsGrid>
          <StatCard>
            <StatIconWrapper $variant="default">
              <Ticket size={20} />
            </StatIconWrapper>
            <StatTextWrapper>
              <StatLabel>{stats.totalBets.label}</StatLabel>
              <StatValue>{stats.totalBets.value}</StatValue>
            </StatTextWrapper>
          </StatCard>

          <StatCard>
            <StatIconWrapper $variant="success">
              <Trophy size={20} />
            </StatIconWrapper>
            <StatTextWrapper>
              <StatLabel>{stats.wins.label}</StatLabel>
              <StatValue $variant="success">{stats.wins.value}</StatValue>
            </StatTextWrapper>
          </StatCard>

          <StatCard>
            <StatIconWrapper $variant="danger">
              <XCircle size={20} />
            </StatIconWrapper>
            <StatTextWrapper>
              <StatLabel>{stats.losses.label}</StatLabel>
              <StatValue $variant="danger">{stats.losses.value}</StatValue>
            </StatTextWrapper>
          </StatCard>

          <StatCard>
            <StatIconWrapper $variant="success">
              <BarChart3 size={20} />
            </StatIconWrapper>
            <StatTextWrapper>
              <StatLabel>{stats.profit.label}</StatLabel>
              <StatValue $variant="success">{stats.profit.value}</StatValue>
            </StatTextWrapper>
          </StatCard>

          <StatCard>
            <StatIconWrapper $variant="success">
              <Percent size={20} />
            </StatIconWrapper>
            <StatTextWrapper>
              <StatLabel>{stats.roi.label}</StatLabel>
              <StatValue $variant="success">{stats.roi.value}</StatValue>
            </StatTextWrapper>
          </StatCard>
        </StatsGrid>
      </WidgetContainer>
    </Container>
  );
};
