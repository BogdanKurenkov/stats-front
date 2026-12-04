import styled from "styled-components";

export const SectionWrapper = styled.section`
  padding: 40px 0;
  width: 100%;
`;

export const BannerWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 32px 40px;
  background-color: #141414;
  border-radius: 12px;
  border-left: 4px solid ${({ theme }) => theme.colors.orange.primary};
  width: 100%;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 700px;
`;

export const Overline = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.orange.primary};
  text-transform: uppercase;
  letter-spacing: 1px;
`;

export const Title = styled.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.gray[100]};
`;

export const Description = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.gray[400]};
  white-space: pre-line;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    br {
      display: none;
    }
  }
`;

export const ActionsWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    width: 100%;
    flex-direction: column;

    button {
      width: 100%;
    }
  }
`;
