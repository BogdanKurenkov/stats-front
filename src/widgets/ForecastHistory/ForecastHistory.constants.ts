import type { HistoryItem } from "./ForecastHistory.types";

export const MOCK_DATA: HistoryItem[] = [
  {
    id: "1",
    date: "2024-01-12",
    teamHome: {
      nameKey: "manCity",
      logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
    },
    teamAway: {
      nameKey: "arsenal",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
    },
    predictionKey: "homeWin",
    coef: 1.72,
    result: "win",
    income: 72,
  },
  {
    id: "2",
    date: "2024-01-10",
    teamHome: {
      nameKey: "realMadrid",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg",
    },
    teamAway: {
      nameKey: "barcelona",
      logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
    },
    predictionKey: "over25",
    coef: 1.85,
    result: "win",
    income: 85,
  },
  {
    id: "3",
    date: "2024-01-08",
    teamHome: {
      nameKey: "inter",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg",
    },
    teamAway: {
      nameKey: "milan",
      logo: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg",
    },
    predictionKey: "bothScore",
    coef: 1.79,
    result: "lose",
    income: -100,
  },
  {
    id: "4",
    date: "2024-01-06",
    teamHome: {
      nameKey: "bayern",
      logo: "https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg",
    },
    teamAway: {
      nameKey: "dortmund",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg",
    },
    predictionKey: "over35",
    coef: 1.92,
    result: "lose",
    income: -100,
  },
  {
    id: "5",
    date: "2024-01-04",
    teamHome: {
      nameKey: "liverpool",
      logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",
    },
    teamAway: {
      nameKey: "chelsea",
      logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
    },
    predictionKey: "homeWin",
    coef: 1.68,
    result: "win",
    income: 68,
  },
];
