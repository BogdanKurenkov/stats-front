export const FILTERS = [
  { key: "all", flag: null },
  { key: "epl", flag: "/images/leagues/uk.png" },
  { key: "laliga", flag: "/images/leagues/es.png" },
  { key: "seriea", flag: "/images/leagues/it.png" },
  { key: "bundesliga", flag: "/images/leagues/gr.png" },
  { key: "ligue1", flag: "/images/leagues/fr.png" },
  { key: "brazil", flag: "/images/leagues/br.png" },
  { key: "argentina", flag: "/images/leagues/arg.png" },
  { key: "libertadores", flag: "/images/leagues/lib.png" },
] as const;

export type LeagueKey =
  | "epl"
  | "laliga"
  | "seriea"
  | "bundesliga"
  | "ligue1"
  | "brazil"
  | "argentina"
  | "libertadores";

export type FilterKey = "all" | LeagueKey;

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

export type MatchItem = {
  id: string;
  date: string;
  time: string;
  home: { nameKey: TeamKey; logo: string };
  away: { nameKey: TeamKey; logo: string };
  leagueKey: LeagueKey;
  countryKey: CountryKey;
  flag: string;
};

export const MATCHES: MatchItem[] = [
  {
    id: "1",
    date: "2025-11-11",
    time: "22:00",
    home: {
      nameKey: "manCity",
      logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
    },
    away: {
      nameKey: "arsenal",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
    },
    leagueKey: "epl",
    countryKey: "england",
    flag: "/images/leagues/uk.png",
  },
  {
    id: "2",
    date: "2025-11-11",
    time: "20:00",
    home: {
      nameKey: "chelsea",
      logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
    },
    away: {
      nameKey: "everton",
      logo: "https://upload.wikimedia.org/wikipedia/en/7/7c/Everton_FC_logo.svg",
    },
    leagueKey: "epl",
    countryKey: "england",
    flag: "/images/leagues/uk.png",
  },
  {
    id: "3",
    date: "2025-11-11",
    time: "19:15",
    home: {
      nameKey: "chelsea",
      logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
    },
    away: {
      nameKey: "tottenham",
      logo: "https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg",
    },
    leagueKey: "epl",
    countryKey: "england",
    flag: "/images/leagues/uk.png",
  },
  {
    id: "4",
    date: "2025-11-10",
    time: "23:15",
    home: {
      nameKey: "astonVilla",
      logo: "https://upload.wikimedia.org/wikipedia/en/9/9a/Aston_Villa_FC_new_crest.svg",
    },
    away: {
      nameKey: "liverpool",
      logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",
    },
    leagueKey: "epl",
    countryKey: "england",
    flag: "/images/leagues/uk.png",
  },
  {
    id: "5",
    date: "2025-11-10",
    time: "22:30",
    home: {
      nameKey: "astonVilla",
      logo: "https://upload.wikimedia.org/wikipedia/en/9/9a/Aston_Villa_FC_new_crest.svg",
    },
    away: {
      nameKey: "brighton",
      logo: "https://upload.wikimedia.org/wikipedia/en/f/fd/Brighton_%26_Hove_Albion_logo.svg",
    },
    leagueKey: "epl",
    countryKey: "england",
    flag: "/images/leagues/uk.png",
  },
  {
    id: "6",
    date: "2025-11-12",
    time: "21:00",
    home: {
      nameKey: "realMadrid",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg",
    },
    away: {
      nameKey: "barcelona",
      logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
    },
    leagueKey: "laliga",
    countryKey: "spain",
    flag: "/images/leagues/es.png",
  },
  {
    id: "7",
    date: "2025-11-12",
    time: "19:30",
    home: {
      nameKey: "atletico",
      logo: "https://upload.wikimedia.org/wikipedia/en/f/f4/Atletico_Madrid_2017_logo.svg",
    },
    away: {
      nameKey: "sevilla",
      logo: "https://upload.wikimedia.org/wikipedia/en/3/3b/Sevilla_FC_logo.svg",
    },
    leagueKey: "laliga",
    countryKey: "spain",
    flag: "/images/leagues/es.png",
  },
  {
    id: "8",
    date: "2025-11-11",
    time: "23:00",
    home: {
      nameKey: "villarreal",
      logo: "https://upload.wikimedia.org/wikipedia/en/7/70/Villarreal_CF_logo.svg",
    },
    away: {
      nameKey: "valencia",
      logo: "https://upload.wikimedia.org/wikipedia/en/c/ce/Valenciacf.svg",
    },
    leagueKey: "laliga",
    countryKey: "spain",
    flag: "/images/leagues/es.png",
  },
  {
    id: "9",
    date: "2025-11-13",
    time: "20:00",
    home: {
      nameKey: "inter",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg",
    },
    away: {
      nameKey: "milan",
      logo: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg",
    },
    leagueKey: "seriea",
    countryKey: "italy",
    flag: "/images/leagues/it.png",
  },
  {
    id: "10",
    date: "2025-11-12",
    time: "22:45",
    home: {
      nameKey: "juventus",
      logo: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Juventus_FC_2017_icon_%28black%29.svg",
    },
    away: {
      nameKey: "napoli",
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/2d/SSC_Neapel.svg",
    },
    leagueKey: "seriea",
    countryKey: "italy",
    flag: "/images/leagues/it.png",
  },
  {
    id: "11",
    date: "2025-11-11",
    time: "19:00",
    home: {
      nameKey: "roma",
      logo: "https://upload.wikimedia.org/wikipedia/en/f/f7/AS_Roma_logo_%282017%29.svg",
    },
    away: {
      nameKey: "lazio",
      logo: "https://upload.wikimedia.org/wikipedia/en/0/03/S.S._Lazio_logo_%282018%29.svg",
    },
    leagueKey: "seriea",
    countryKey: "italy",
    flag: "/images/leagues/it.png",
  },
  {
    id: "12",
    date: "2025-11-12",
    time: "19:30",
    home: {
      nameKey: "bayern",
      logo: "https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg",
    },
    away: {
      nameKey: "dortmund",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg",
    },
    leagueKey: "bundesliga",
    countryKey: "germany",
    flag: "/images/leagues/gr.png",
  },
  {
    id: "13",
    date: "2025-11-11",
    time: "21:30",
    home: {
      nameKey: "leipzig",
      logo: "https://upload.wikimedia.org/wikipedia/en/0/04/RB_Leipzig_2014_logo.svg",
    },
    away: {
      nameKey: "leverkusen",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/59/Bayer_04_Leverkusen_logo.svg",
    },
    leagueKey: "bundesliga",
    countryKey: "germany",
    flag: "/images/leagues/gr.png",
  },
  {
    id: "14",
    date: "2025-11-10",
    time: "20:30",
    home: {
      nameKey: "stuttgart",
      logo: "https://upload.wikimedia.org/wikipedia/commons/e/e3/VfB_Stuttgart_1893_Logo.svg",
    },
    away: {
      nameKey: "frankfurt",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/04/Eintracht_Frankfurt_Logo.svg",
    },
    leagueKey: "bundesliga",
    countryKey: "germany",
    flag: "/images/leagues/gr.png",
  },
  {
    id: "15",
    date: "2025-11-12",
    time: "22:00",
    home: {
      nameKey: "psg",
      logo: "https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg",
    },
    away: {
      nameKey: "marseille",
      logo: "https://upload.wikimedia.org/wikipedia/en/a/a5/Olympique_de_Marseille_2017_logo.svg",
    },
    leagueKey: "ligue1",
    countryKey: "france",
    flag: "/images/leagues/fr.png",
  },
  {
    id: "16",
    date: "2025-11-11",
    time: "18:00",
    home: {
      nameKey: "lyon",
      logo: "https://upload.wikimedia.org/wikipedia/en/c/c0/Olympique_Lyonnais_logo.svg",
    },
    away: {
      nameKey: "monaco",
      logo: "https://upload.wikimedia.org/wikipedia/en/7/7b/AS_Monaco_FC_logo.svg",
    },
    leagueKey: "ligue1",
    countryKey: "france",
    flag: "/images/leagues/fr.png",
  },
  {
    id: "17",
    date: "2025-11-13",
    time: "01:00",
    home: {
      nameKey: "flamengo",
      logo: "https://upload.wikimedia.org/wikipedia/en/2/2e/Clube_de_Regatas_do_Flamengo_logo.svg",
    },
    away: {
      nameKey: "palmeiras",
      logo: "https://upload.wikimedia.org/wikipedia/en/1/10/Sociedade_Esportiva_Palmeiras_logo.svg",
    },
    leagueKey: "brazil",
    countryKey: "brazil",
    flag: "/images/leagues/br.png",
  },
  {
    id: "18",
    date: "2025-11-12",
    time: "23:30",
    home: {
      nameKey: "corinthians",
      logo: "https://upload.wikimedia.org/wikipedia/en/6/6b/Sport_Club_Corinthians_Paulista_logo.svg",
    },
    away: {
      nameKey: "saoPaulo",
      logo: "https://upload.wikimedia.org/wikipedia/en/4/4d/S%C3%A3o_Paulo_FC_logo.svg",
    },
    leagueKey: "brazil",
    countryKey: "brazil",
    flag: "/images/leagues/br.png",
  },
  {
    id: "19",
    date: "2025-11-13",
    time: "02:00",
    home: {
      nameKey: "bocaJuniors",
      logo: "https://upload.wikimedia.org/wikipedia/en/1/1b/CA_Boca_Juniors_logo.svg",
    },
    away: {
      nameKey: "riverPlate",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/5d/Club_Atl%C3%A9tico_River_Plate_logo.svg",
    },
    leagueKey: "argentina",
    countryKey: "argentina",
    flag: "/images/leagues/arg.png",
  },
  {
    id: "20",
    date: "2025-11-14",
    time: "03:00",
    home: {
      nameKey: "fluminense",
      logo: "https://upload.wikimedia.org/wikipedia/en/0/05/Fluminense_FC_logo.svg",
    },
    away: {
      nameKey: "penarol",
      logo: "https://upload.wikimedia.org/wikipedia/en/1/1b/Club_Atl%C3%A9tico_Pe%C3%B1arol_logo.svg",
    },
    leagueKey: "libertadores",
    countryKey: "southAmerica",
    flag: "/images/leagues/lib.png",
  },
];

export const POPULAR_LEAGUES = [
  {
    id: "1",
    leagueKey: "epl",
    countryKey: "england",
    flag: "/images/leagues/uk.png",
    count: 7,
  },
  {
    id: "2",
    leagueKey: "laliga",
    countryKey: "spain",
    flag: "/images/leagues/es.png",
    count: 4,
  },
  {
    id: "3",
    leagueKey: "seriea",
    countryKey: "italy",
    flag: "/images/leagues/it.png",
    count: 3,
  },
  {
    id: "4",
    leagueKey: "bundesliga",
    countryKey: "germany",
    flag: "/images/leagues/gr.png",
    count: 3,
  },
  {
    id: "5",
    leagueKey: "ligue1",
    countryKey: "france",
    flag: "/images/leagues/fr.png",
    count: 2,
  },
] as const;
