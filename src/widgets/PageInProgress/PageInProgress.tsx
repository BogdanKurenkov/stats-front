import type { FC, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Construction, ArrowLeft } from "lucide-react";

import { useDictionary } from "@/shared";
import { Button } from "@/shared/ui";
import { ROUTES } from "@/shared/config";

import {
  Wrapper,
  GlowBackdrop,
  Content,
  IconWrapper,
  Title,
  Subtitle,
  Actions,
} from "./PageInProgress.styled";

type PageInProgressProps = {
  title?: string;
  subtitle?: string;
  extraActions?: ReactNode;
  withHomeButton?: boolean;
};

export const PageInProgress: FC<PageInProgressProps> = ({
  title,
  subtitle,
  extraActions,
  withHomeButton = true,
}) => {
  const router = useRouter();

  const { pageInProgress } = useDictionary();

  return (
    <Wrapper>
      <GlowBackdrop />
      <Content>
        <IconWrapper aria-hidden="true">
          <Construction />
        </IconWrapper>

        <Title>{title ?? pageInProgress.title}</Title>
        <Subtitle>{subtitle ?? pageInProgress.subtitle}</Subtitle>

        <Actions>
          {withHomeButton && (
            <Button variant="primary" onClick={() => router.push(ROUTES.HOME)}>
              <ArrowLeft size={16} />
              {pageInProgress.backHome}
            </Button>
          )}
          {extraActions}
        </Actions>
      </Content>
    </Wrapper>
  );
};
