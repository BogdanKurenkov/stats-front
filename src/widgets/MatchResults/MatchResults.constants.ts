import type { MatchItem } from "./MatchResults.types";

export const MOCK_DATA: MatchItem[] = [
  {
    id: "1",
    date: "2024-01-12",
    countryCode: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    countryKey: "england",
    leagueKey: "epl",
    teamHome: {
      nameKey: "liverpool",
      logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",
    },
    teamAway: {
      nameKey: "chelsea",
      logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
    },
    score: "2:1",
  },
  {
    id: "2",
    date: "2024-01-11",
    countryCode: "🇪🇸",
    countryKey: "spain",
    leagueKey: "laliga",
    teamHome: {
      nameKey: "atletico",
      logo: "https://upload.wikimedia.org/wikipedia/en/f/f4/Atletico_Madrid_2017_logo.svg",
    },
    teamAway: {
      nameKey: "sevilla",
      logo: "https://upload.wikimedia.org/wikipedia/en/3/3b/Sevilla_FC_logo.svg",
    },
    score: "1:0",
  },
  {
    id: "3",
    date: "2024-01-10",
    countryCode: "🇮🇹",
    countryKey: "italy",
    leagueKey: "seriea",
    teamHome: {
      nameKey: "juventus",
      logo: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Juventus_FC_2017_icon_%28black%29.svg",
    },
    teamAway: {
      nameKey: "bologna",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Bologna_F.C._1909_logo.svg",
    },
    score: "3:1",
  },
  {
    id: "4",
    date: "2024-01-09",
    countryCode: "🇩🇪",
    countryKey: "germany",
    leagueKey: "bundesliga",
    teamHome: {
      nameKey: "leipzig",
      logo: "https://upload.wikimedia.org/wikipedia/en/0/04/RB_Leipzig_2014_logo.svg",
    },
    teamAway: {
      nameKey: "dortmund",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg",
    },
    score: "2:0",
  },
  {
    id: "5",
    date: "2024-01-08",
    countryCode: "🇫🇷",
    countryKey: "france",
    leagueKey: "ligue1",
    teamHome: {
      nameKey: "psg",
      logo: "https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg",
    },
    teamAway: {
      nameKey: "lyon",
      logo: "https://upload.wikimedia.org/wikipedia/en/c/c0/Olympique_Lyonnais_logo.svg",
    },
    score: "2:0",
  },
];
