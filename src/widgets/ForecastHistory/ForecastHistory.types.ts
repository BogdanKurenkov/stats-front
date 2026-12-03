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
  | "homeWin"
  | "awayWin"
  | "draw"
  | "bothScore"
  | "over25"
  | "over35"
  | "under25";

export type ResultKey = "win" | "lose" | "return";

export type SortKey = "date" | "coef" | "result" | "income";
export type SortDirection = "asc" | "desc";

export interface HistoryItem {
  id: string;
  date: string;
  teamHome: { nameKey: TeamKey; logo: string };
  teamAway: { nameKey: TeamKey; logo: string };
  predictionKey: PredictionKey;
  coef: number;
  result: ResultKey;
  income: number;
}
