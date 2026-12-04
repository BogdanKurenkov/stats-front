import Link from "next/link";
import styled from "styled-components";

export const SectionWrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px 0;
  width: 100%;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

export const TitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const MainTitle = styled.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.gray[100]};
  display: flex;
  align-items: center;
  gap: 12px;

  svg {
    color: ${({ theme }) => theme.colors.orange.primary};
  }
`;

export const Subtitle = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.gray[400]};
`;

export const HeaderLink = styled(Link)`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.orange.primary};
  text-decoration: none;
  transition: opacity 0.2s;

  @media (hover: hover) {
    &:hover {
      opacity: 0.8;
    }
  }
`;

export const CardsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const LockedCard = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 32px;
  background-color: ${({ theme }) => theme.colors.black.secondary};
  border: 1px solid ${({ theme }) => theme.colors.gray[800]};
  border-radius: 16px;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(255, 255, 255, 0.02) 50%,
      transparent 100%
    );
    pointer-events: none;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
    padding: 20px;
  }
`;

export const CardInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  z-index: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    align-items: flex-start;
  }
`;

export const LockIconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background-color: rgba(249, 115, 22, 0.1);
  color: ${({ theme }) => theme.colors.orange.primary};
  flex-shrink: 0;
`;

export const CardTextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const CardTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray[100]};
`;

export const CardDescription = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.gray[400]};
`;

export const ButtonWrapper = styled.div`
  z-index: 1;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    width: 100%;

    button {
      width: 100%;
      justify-content: center;
    }
  }
`;

export const BottomBanner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32px;
  margin-top: 12px;
  background: linear-gradient(
    90deg,
    rgba(249, 115, 22, 0.15) 0%,
    rgba(20, 20, 20, 0.8) 100%
  );
  border: 1px solid ${({ theme }) => theme.colors.orange.tintStrong};
  border-radius: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    padding: 24px;
  }
`;

export const BannerContent = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  svg {
    color: ${({ theme }) => theme.colors.orange.primary};
    width: 32px;
    height: 32px;
    flex-shrink: 0;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    align-items: flex-start;
  }
`;

export const BannerTextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const BannerTitle = styled.h3`
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.gray[100]};

  span {
    color: ${({ theme }) => theme.colors.orange.primary};
  }
`;

export const BannerDescription = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.gray[400]};
`;
