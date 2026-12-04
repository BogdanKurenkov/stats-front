import styled from "styled-components";

export const HeroWrapper = styled.section`
  position: relative;
  width: 100%;
  min-height: 400px;
  display: flex;
  align-items: center;
  background-color: #0b1317;
  overflow: hidden;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding: 60px 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 40px 0;
    min-height: auto;
  }
`;

export const BackgroundImage = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 70%;
  background-image: url("/images/hero/partners-hero.png");
  background-size: cover;
  background-position: left center;
  background-repeat: no-repeat;
  z-index: 1;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background:
      linear-gradient(
        0deg,
        #041016 0%,
        rgba(4, 16, 22, 0) 25%,
        rgba(4, 16, 22, 0) 78%,
        rgba(4, 16, 22, 0.36) 100%
      ),
      linear-gradient(
        90deg,
        #041016 0%,
        rgba(4, 16, 22, 0.95) 22%,
        rgba(4, 16, 22, 0.36) 52%,
        rgba(4, 16, 22, 0) 68%
      );
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    width: 100%;
    opacity: 0.4;

    &::before {
      background: linear-gradient(
        90deg,
        #0b1317 0%,
        rgba(11, 19, 23, 0.7) 50%,
        rgba(11, 19, 23, 0.9) 100%
      );
    }
  }
`;

export const ContentWrapper = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  max-width: 600px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    max-width: 100%;
  }
`;

export const BadgesRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 6px;
  background-color: rgba(249, 115, 22, 0.1);
  border: 1px solid rgba(249, 115, 22, 0.3);
  color: ${({ theme }) => theme.colors.orange.primary};
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  svg {
    width: 14px;
    height: 14px;
  }
`;

export const AgeBadge = styled(Badge)`
  background-color: transparent;
  border-color: rgba(255, 255, 255, 0.15);
  color: ${({ theme }) => theme.colors.gray[300]};
  padding: 4px 8px;
`;

export const TitleWrapper = styled.h1`
  margin: 0;
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.1;
  font-weight: 800;
  color: #fff;

  span {
    color: ${({ theme }) => theme.colors.orange.primary};
  }
`;

export const Description = styled.p`
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.gray[300]};
  max-width: 500px;
`;

export const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
    width: 100%;
    align-items: stretch;

    button {
      width: 100%;
    }
  }
`;

export const NoteText = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.gray[500]};
  margin-top: 8px;
`;

export const ButtonContent = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
`;
