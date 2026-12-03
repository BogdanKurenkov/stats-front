import { Flame } from "lucide-react";

import { useDictionary } from "@/shared";

import {
  MatchCard,
  MatchCardHeader,
  MatchCardLabel,
  MatchCardMeta,
  Odds,
  PredictionBox,
  PredictionLabel,
  PredictionNote,
  PredictionRow,
  PredictionText,
  Team,
  TeamLogo,
  TeamsRow,
  Versus,
} from "./HeroMatchCard.styled";

const HOME_LOGO =
  "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg";
const AWAY_LOGO =
  "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg";

export const HeroMatchCard = () => {
  const dict = useDictionary();
  const match = dict.hero.matchCard;

  return (
    <MatchCard>
      <MatchCardHeader>
        <MatchCardLabel>
          <Flame size={16} />
          {match.label}
        </MatchCardLabel>
        <MatchCardMeta>
          <span>{match.date}</span>
          <span>{match.league}</span>
        </MatchCardMeta>
      </MatchCardHeader>

      <TeamsRow>
        <Team>
          <TeamLogo
            src={HOME_LOGO}
            alt={match.homeTeam}
            width={40}
            height={40}
          />
          <span>{match.homeTeam}</span>
        </Team>
        <Versus>vs</Versus>
        <Team>
          <TeamLogo
            src={AWAY_LOGO}
            alt={match.awayTeam}
            width={40}
            height={40}
          />
          <span>{match.awayTeam}</span>
        </Team>
      </TeamsRow>

      <PredictionBox>
        <PredictionLabel>{match.predictionLabel}</PredictionLabel>
        <PredictionRow>
          <PredictionText>{match.predictionText}</PredictionText>
          <Odds>{match.odds}</Odds>
        </PredictionRow>
        <PredictionNote>{match.note}</PredictionNote>
      </PredictionBox>
    </MatchCard>
  );
};
