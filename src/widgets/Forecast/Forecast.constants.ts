import type { LeagueKey, TeamKey, PredictionKey } from "./Forecast.types";

export const MOCK_DATA = [
  {
    id: "1",
    countryFlag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    leagueKey: "epl" as LeagueKey,
    date: "2025-11-11",
    time: "22:00",
    teamHome: {
      nameKey: "manCity" as TeamKey,
      logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
    },
    teamAway: {
      nameKey: "arsenal" as TeamKey,
      logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
    },
    predictionKey: "homeWin" as PredictionKey,
    coefficient: 1.85,
    descriptionKey: "manCityArsenalDesc",
    expertRating: 4,
    logicKeys: ["form", "h2h", "injuries"] as const,
  },
  {
    id: "2",
    countryFlag: "🇪🇸",
    leagueKey: "laliga" as LeagueKey,
    date: "2025-11-12",
    time: "21:00",
    teamHome: {
      nameKey: "realMadrid" as TeamKey,
      logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg",
    },
    teamAway: {
      nameKey: "barcelona" as TeamKey,
      logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
    },
    predictionKey: "bothScore" as PredictionKey,
    coefficient: 1.65,
    descriptionKey: "realBarcaDesc",
    expertRating: 5,
    logicKeys: ["form", "motivation", "h2h"] as const,
  },
  {
    id: "3",
    countryFlag: "🇮🇹",
    leagueKey: "seriea" as LeagueKey,
    date: "2025-11-13",
    time: "20:00",
    teamHome: {
      nameKey: "inter" as TeamKey,
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg",
    },
    teamAway: {
      nameKey: "milan" as TeamKey,
      logo: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg",
    },
    predictionKey: "draw" as PredictionKey,
    coefficient: 3.2,
    descriptionKey: "interMilanDesc",
    expertRating: 3,
    logicKeys: ["defense", "h2h", "motivation"] as const,
  },
  {
    id: "4",
    countryFlag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    leagueKey: "epl" as LeagueKey,
    date: "2025-11-11",
    time: "22:00",
    teamHome: {
      nameKey: "manCity" as TeamKey,
      logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
    },
    teamAway: {
      nameKey: "arsenal" as TeamKey,
      logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
    },
    predictionKey: "homeWin" as PredictionKey,
    coefficient: 1.85,
    descriptionKey: "manCityArsenalDesc",
    expertRating: 4,
    logicKeys: ["form", "h2h", "injuries"] as const,
  },
] as const;
