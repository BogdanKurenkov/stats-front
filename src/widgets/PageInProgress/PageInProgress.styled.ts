import styled, { keyframes } from "styled-components";

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

const pulseGlow = keyframes`
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.8; }
`;

export const Wrapper = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  min-height: 60vh;
  padding: 64px 24px;
  text-align: center;
  overflow: hidden;
`;

export const GlowBackdrop = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(
    600px circle at 50% 40%,
    ${({ theme }) => theme.colors.orange.tintStrong},
    transparent 70%
  );
  animation: ${pulseGlow} 4s ease-in-out infinite;
  pointer-events: none;
  z-index: 0;
`;

export const Content = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 560px;
`;

export const IconWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.orange.tintStrong};
  border: 1px solid ${({ theme }) => theme.colors.orange.primary};
  color: ${({ theme }) => theme.colors.orange.secondary};
  box-shadow: 0 0 32px ${({ theme }) => theme.colors.orange.glow};
  animation: ${float} 3s ease-in-out infinite;

  svg {
    width: 32px;
    height: 32px;
  }
`;

export const Title = styled.h1`
  margin: 0;
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.gray[100]};
`;

export const Subtitle = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.gray[400]};
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-top: 8px;
`;
