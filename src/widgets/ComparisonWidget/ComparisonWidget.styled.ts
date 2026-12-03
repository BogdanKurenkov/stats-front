import styled from "styled-components";

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  margin-bottom: 18px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    flex-direction: column;
  }
`;

export const TitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 800px;
`;

export const MainTitle = styled.h2`
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.gray[100]};

  span {
    color: ${({ theme }) => theme.colors.orange.primary};
  }
`;

export const Subtitle = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.gray[400]};
  line-height: 1.5;
`;

export const ClearButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.orange.primary};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  padding: 0;
  white-space: nowrap;

  @media (hover: hover) {
    &:hover {
      text-decoration: underline;
    }
  }
`;

export const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

export const CardLabel = styled.span`
  font-size: 11px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.gray[400]};
  letter-spacing: 0.5px;
`;

export const AgeBadge = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.orange.primary};
  border: 1px solid rgba(249, 115, 22, 0.3);
  padding: 2px 8px;
  border-radius: 12px;
`;

export const LogoText = styled.h3`
  margin: 0 0 12px;
  font-size: 24px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.gray[100]};
  font-style: italic;
`;

export const CardDesc = styled.p`
  margin: 0 0 16px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gray[400]};
  line-height: 1.5;
  min-height: 40px;
`;

export const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`;

export const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gray[300]};

  svg {
    color: ${({ theme }) => theme.colors.orange.primary};
    flex-shrink: 0;
  }
`;

export const CardButton = styled.button`
  width: 100%;
  padding: 12px;
  background-color: ${({ theme }) => theme.colors.orange.primary};
  color: #000;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;

  @media (hover: hover) {
    &:hover {
      opacity: 0.9;
    }
  }
`;

export const DetailPanel = styled.div`
  background-color: #0b1317;
  border: 1px solid ${({ theme }) => theme.colors.gray[800]};
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
`;

export const DetailHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

export const DetailLabel = styled.span`
  font-size: 11px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.gray[400]};
  display: block;
  margin-bottom: 8px;
`;

export const DetailTitle = styled.h4`
  margin: 0;
  font-size: 18px;
  color: ${({ theme }) => theme.colors.gray[100]};
`;

export const CloseBtn = styled.button`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  color: ${({ theme }) => theme.colors.gray[400]};
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  @media (hover: hover) {
    &:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.1);
    }
  }
`;

export const DetailText = styled.p`
  margin: 0 0 20px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gray[400]};
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

export const InfoBox = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.gray[800]};
  border-radius: 8px;
  padding: 12px;
`;

export const InfoLabel = styled.span`
  display: block;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.gray[500]};
  margin-bottom: 4px;
`;

export const InfoValue = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gray[100]};
  font-weight: 500;
`;

export const ActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const ActionBtn = styled.button`
  padding: 10px 16px;
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.orange.primary};
  color: ${({ theme }) => theme.colors.orange.primary};
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
`;

export const WarningText = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.gray[500]};
`;

export const TableWrapper = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.gray[800]};
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 24px;
`;

export const TableHeader = styled.div`
  padding: 16px 20px;
  background-color: #0b1317;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray[800]};
`;

export const TableTitle = styled.h4`
  margin: 0 0 4px;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.gray[100]};
`;

export const TableSubtitle = styled.p`
  margin: 0;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.gray[400]};
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const Th = styled.th<{ $highlight?: boolean }>`
  text-align: left;
  padding: 12px 20px;
  background-color: #081116;
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme, $highlight }) => ($highlight ? theme.colors.orange.primary : theme.colors.gray[100])};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray[800]};
`;

export const Td = styled.td`
  padding: 12px 20px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gray[300]};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray[800]};
`;

export const Tr = styled.tr`
  &:last-child ${Td} {
    border-bottom: none;
  }

  @media (hover: hover) {
    &:hover {
      background-color: rgba(255, 255, 255, 0.02);
    }
  }
`;

export const ToggleButton = styled.button<{ $isClear?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: none;
  color: ${({ theme, $isClear }) => ($isClear ? theme.colors.gray[400] : theme.colors.orange.primary)};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  padding: 0;
  white-space: nowrap;
  transition: color 0.2s;

  @media (hover: hover) {
    &:hover {
      color: ${({ theme, $isClear }) => ($isClear ? theme.colors.gray[100] : theme.colors.orange.secondary)};
    }
  }
`;

export const PlatformCard = styled.div<{
  $variant: 1 | 2 | 3;
  $isSelected?: boolean;
}>`
  display: flex;
  flex-direction: column;
  padding: 24px;
  border-radius: 12px;
  position: relative;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  background: ${({ $variant }) => {
    if ($variant === 1)
      return "linear-gradient(156.77deg, #091923 0%, #081B24 56%, #06131A 100%), radial-gradient(121.41% 111.73% at 89% 76%, rgba(8, 89, 197, 0.25) 0%, rgba(8, 89, 197, 0) 52%)";
    if ($variant === 2)
      return "linear-gradient(156.77deg, #091923 0%, #081B24 56%, #06131A 100%), radial-gradient(121.41% 111.73% at 89% 76%, rgba(4, 160, 108, 0.23) 0%, rgba(4, 160, 108, 0) 52%)";
    return "linear-gradient(156.77deg, #091923 0%, #081B24 56%, #06131A 100%), radial-gradient(121.41% 111.73% at 89% 76%, rgba(140, 72, 188, 0.2) 0%, rgba(140, 72, 188, 0) 52%)";
  }};
  border: 1px solid
    ${({ $variant, $isSelected }) => {
      if ($isSelected) return "rgba(255, 255, 255, 0.4)";
      if ($variant === 1) return "#4288AC";
      if ($variant === 2) return "#176951";
      return "#62536F";
    }};
  box-shadow: ${({ $isSelected }) =>
    $isSelected
      ? "0 0 0 1px rgba(255, 255, 255, 0.2), 0 12px 24px rgba(0,0,0,0.4)"
      : "none"};

  @media (hover: hover) {
    &:hover {
      transform: translateY(-2px);
    }
  }
`;

export const WidgetWrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 0;
  width: 100%;
`;
