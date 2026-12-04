import styled from "styled-components";

export const WidgetContainer = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  margin: 24px 0;
`;

const BaseCard = styled.div`
  display: flex;
  align-items: center;
  background-color: rgba(20, 20, 20, 0.72);
  border: 1px solid ${({ theme }) => theme.colors.gray[800]};
  border-radius: 12px;
  padding: 16px;
  gap: 12px;
  transition: border-color 0.2s ease;

  @media (hover: hover) {
    &:hover {
      border-color: ${({ theme }) => theme.colors.orange.tintStrong};
    }
  }
`;

export const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

export const FeatureCard = styled(BaseCard)`
  padding: 12px 16px;
`;

export const FeatureIconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  color: #f59e0b;
  flex-shrink: 0;
`;

export const FeatureTextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const FeatureTitle = styled.h4`
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray[100]};
`;

export const FeatureDesc = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.gray[400]};
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.xl}) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled(BaseCard)`
  padding: 20px 16px;
`;

export const StatIconWrapper = styled.div<{
  $variant: "default" | "success" | "danger" | "primary";
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  flex-shrink: 0;
  background-color: ${({ $variant }) => {
    if ($variant === "success") return "rgba(16, 185, 129, 0.1)";
    if ($variant === "danger") return "rgba(244, 63, 94, 0.1)";
    if ($variant === "primary") return "rgba(249, 115, 22, 0.1)";
    return "rgba(255, 255, 255, 0.05)";
  }};
  color: ${({ theme, $variant }) => {
    if ($variant === "success") return "#10b981";
    if ($variant === "danger") return "#f43f5e";
    if ($variant === "primary") return "#f97316";
    return theme.colors.gray[400];
  }};
`;

export const StatTextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const StatLabel = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gray[400]};
`;

export const StatValue = styled.span<{
  $variant?: "success" | "danger" | "primary";
}>`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme, $variant }) => {
    if ($variant === "success") return "#10b981";
    if ($variant === "danger") return "#f43f5e";
    if ($variant === "primary") return "#f97316";
    return theme.colors.gray[100];
  }};
`;
