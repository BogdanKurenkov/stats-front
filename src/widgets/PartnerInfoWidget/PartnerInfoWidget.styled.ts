import styled from "styled-components";

export const SectionWrapper = styled.section`
  padding: 40px 0;
  width: 100%;
`;

export const CardContainer = styled.div`
  display: flex;
  background-color: #0c171c;
  border: 1px solid #262626;
  border-radius: 16px;
  padding: 16px;
  width: 100%;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    flex-direction: column;
    padding: 8px;
  }
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;
  padding: 8px 16px;

  &:last-child {
    border-left: 1px solid rgba(255, 255, 255, 0.08);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    &:last-child {
      border-left: none;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      margin-top: 8px;
      padding-top: 16px;
    }
  }
`;

export const ItemRow = styled.div`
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
