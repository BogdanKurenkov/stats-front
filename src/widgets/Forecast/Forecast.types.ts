export interface ForecastTeam {
  name: string;
  logo: string;
}

export type LeagueKey =
  | "epl"
  | "laliga"
  | "seriea"
  | "bundesliga"
  | "ligue1"
  | "brazil"
  | "argentina"
  | "libertadores";

export type TeamKey =
  | "manCity"
  | "arsenal"
  | "chelsea"
  | "everton"
  | "tottenham"
  | "astonVilla"
  | "liverpool"
  | "brighton"
  | "realMadrid"
  | "barcelona"
  | "atletico"
  | "sevilla"
  | "villarreal"
  | "valencia"
  | "inter"
  | "milan"
  | "juventus"
  | "napoli"
  | "roma"
  | "lazio"
  | "bayern"
  | "dortmund"
  | "leipzig"
  | "leverkusen"
  | "stuttgart"
  | "frankfurt"
  | "psg"
  | "marseille"
  | "lyon"
  | "monaco"
  | "flamengo"
  | "palmeiras"
  | "corinthians"
  | "saoPaulo"
  | "bocaJuniors"
  | "riverPlate"
  | "fluminense"
  | "penarol";

export type PredictionKey =
  "homeWin" | "awayWin" | "draw" | "bothScore" | "over25" | "under25";

export type DescriptionKey =
  "manCityArsenalDesc" | "realBarcaDesc" | "interMilanDesc";

export type LogicKey = "form" | "h2h" | "injuries" | "motivation" | "defense";

export type ForecastCardData = {
  id: string;
  countryFlag: string;
  leagueKey: LeagueKey;
  date: string;
  time: string;
  teamHome: { nameKey: TeamKey; logo: string };
  teamAway: { nameKey: TeamKey; logo: string };
  predictionKey: PredictionKey;
  coefficient: number;
  descriptionKey: DescriptionKey;
  expertRating: number;
  logicKeys: readonly LogicKey[];
};
