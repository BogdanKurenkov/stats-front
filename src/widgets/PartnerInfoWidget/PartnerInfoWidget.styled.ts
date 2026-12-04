import styled from "styled-components";

export const SectionWrapper = styled.section`
  padding: 40px 0;
  width: 100%;
`;

export const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  background-color: #0c171c;
  border: 1px solid #262626;
  border-radius: 16px;
  padding: 16px;
  width: 100%;
  gap: 8px;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
    padding: 8px;
  }
`;

export const ItemRow = styled.div`
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 12px;
  border-radius: 12px;
  transition: background-color 0.2s ease;

  @media (hover: hover) {
    &:hover {
      background-color: rgba(255, 255, 255, 0.03);
    }
  }

  @media (min-width: ${({ theme }) => `calc(${theme.breakpoints.lg} + 1px)`}) {
    &:not(:nth-child(4n))::after {
      content: "";
      position: absolute;
      right: -4px;
      top: 12px;
      bottom: 12px;
      width: 1px;
      background-color: rgba(255, 255, 255, 0.08);
    }
  }

  @media (min-width: ${({ theme }) => `calc(${theme.breakpoints.sm} + 1px)`}) and (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    &:nth-child(odd)::after {
      content: "";
      position: absolute;
      right: -4px;
      top: 12px;
      bottom: 12px;
      width: 1px;
      background-color: rgba(255, 255, 255, 0.08);
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    &::after {
      display: none;
    }
  }
`;

export const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background-color: rgba(249, 115, 22, 0.15);
  color: ${({ theme }) => theme.colors.orange.primary};
  flex-shrink: 0;
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 2px;
`;

export const ItemTitle = styled.h4`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray[100]};
`;

export const ItemDesc = styled.p`
  margin: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gray[400]};
  line-height: 1.4;
`;
