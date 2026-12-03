export type LeagueKey =
  | "epl"
  | "laliga"
  | "seriea"
  | "bundesliga"
  | "ligue1"
  | "brazil"
  | "argentina"
  | "libertadores";

export type CountryKey =
  | "england"
  | "spain"
  | "italy"
  | "germany"
  | "france"
  | "brazil"
  | "argentina"
  | "southAmerica";

export type TeamKey =
  | "liverpool"
  | "chelsea"
  | "atletico"
  | "sevilla"
  | "juventus"
  | "bologna"
  | "leipzig"
  | "dortmund"
  | "psg"
  | "lyon";

export interface MatchItem {
  id: string;
  date: string;
  countryCode: string;
  countryKey: CountryKey;
  leagueKey: LeagueKey;
  teamHome: { nameKey: TeamKey; logo: string };
  teamAway: { nameKey: TeamKey; logo: string };
  score: string;
}

export type SortKey = "date" | "league";
export type SortDirection = "asc" | "desc";
