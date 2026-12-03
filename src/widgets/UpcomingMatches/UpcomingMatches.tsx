import { useState, useMemo, type FC, Fragment } from "react";
import { useRouter, useParams } from "next/navigation";
import { Play, LayoutGrid, Trophy, ChevronRight } from "lucide-react";

import { ROUTES } from "@/shared/config";
import { useDictionary } from "@/shared/lib/localization";
import { Pagination } from "@/shared/ui";

import {
  WidgetContainer,
  TopFilters,
  FilterPill,
  FilterPillActive,
  WidgetGrid,
  MainCard,
  SideCard,
  CardHeader,
  CardTitleGroup,
  CardTitle,
  CardSubtitle,
  ActionButton,
  DesktopTable,
  TableHeader,
  TableRow,
  DateCell,
  MatchCell,
  TeamInfo,
  LeagueCell,
  LeagueInfo,
  LeagueName,
  CountryName,
  PaginationRow,
  PaginationText,
  LeagueList,
  LeagueListItem,
  LeagueItemInfo,
  LeagueItemMeta,
  MatchesBadge,
  NoteText,
  MobileMatchCard,
  MobileHeader,
  MobileTeams,
  MobileTeam,
  Divider,
  LogoImage,
  FlagImage,
  LeagueFlagImage,
  BroadcastBtnWrapper,
} from "./UpcomingMatches.styled";

import {
  FILTERS,
  MATCHES,
  POPULAR_LEAGUES,
  type TeamKey,
  type FilterKey,
} from "./UpcomingMatches.constants";

export const UpcomingMatches: FC = () => {
  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) ?? "pt";

  const { upcomingMatches: t } = useDictionary();

  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "short",
      }),
    [locale],
  );

  const formatDate = (iso: string) => dateFormatter.format(new Date(iso));
  const teamName = (key: TeamKey) => t.teams[key];

  const filteredMatches = useMemo(() => {
    if (activeFilter === "all") return MATCHES;
    return MATCHES.filter((m) => m.leagueKey === activeFilter);
  }, [activeFilter]);

  const totalPages = Math.ceil(filteredMatches.length / itemsPerPage);
  const currentMatches = filteredMatches.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleFilterChange = (id: FilterKey) => {
    setActiveFilter(id);
    setCurrentPage(1);
  };

  const formatPagination = (shown: number, total: number) =>
    t.pagination
      .replace("{shown}", String(shown))
      .replace("{total}", String(total));

  const formatMatchesCount = (count: number) =>
    t.matchesCount.replace("{count}", String(count));

  return (
    <WidgetContainer>
      <TopFilters>
        {FILTERS.map((f) => {
          const isActive = activeFilter === f.key;
          const Component = isActive ? FilterPillActive : FilterPill;
          const label = t.filters[f.key];
          return (
            <Component
              key={f.key}
              onClick={() => handleFilterChange(f.key as FilterKey)}
            >
              {f.flag && (
                <FlagImage src={f.flag} alt={label} width={18} height={12} />
              )}
              {label}
            </Component>
          );
        })}
      </TopFilters>

      <WidgetGrid>
        <MainCard>
          <CardHeader>
            <CardTitleGroup>
              <LayoutGrid size={20} color="#F97316" />
              <div>
                <CardTitle>{t.mainCard.title}</CardTitle>
                <CardSubtitle>{t.mainCard.subtitle}</CardSubtitle>
              </div>
            </CardTitleGroup>
            <ActionButton onClick={() => router.push(ROUTES.BROADCASTS)}>
              {t.mainCard.action}
            </ActionButton>
          </CardHeader>

          <DesktopTable>
            <TableHeader>
              <div>{t.table.date}</div>
              <div>{t.table.match}</div>
              <div>{t.table.leagueCountry}</div>
              <div>{t.table.broadcast}</div>
            </TableHeader>
            {currentMatches.map((match) => (
              <TableRow key={match.id}>
                <DateCell>
                  <span className="date">{formatDate(match.date)}</span>
                  <span className="time">{match.time}</span>
                </DateCell>
                <MatchCell>
                  <TeamInfo>
                    <LogoImage
                      src={match.home.logo}
                      alt={teamName(match.home.nameKey)}
                      width={20}
                      height={20}
                    />
                    <span>{teamName(match.home.nameKey)}</span>
                  </TeamInfo>
                  <span className="dash">—</span>
                  <TeamInfo>
                    <LogoImage
                      src={match.away.logo}
                      alt={teamName(match.away.nameKey)}
                      width={20}
                      height={20}
                    />
                    <span>{teamName(match.away.nameKey)}</span>
                  </TeamInfo>
                </MatchCell>
                <LeagueCell>
                  <FlagImage
                    src={match.flag}
                    alt={t.countries[match.countryKey]}
                    width={24}
                    height={16}
                  />
                  <LeagueInfo>
                    <LeagueName>{t.leagues[match.leagueKey]}</LeagueName>
                    <CountryName>{t.countries[match.countryKey]}</CountryName>
                  </LeagueInfo>
                </LeagueCell>
                <BroadcastBtnWrapper>
                  <ActionButton
                    className="outline"
                    onClick={() => router.push(ROUTES.BROADCASTS)}
                  >
                    <Play size={14} fill="currentColor" />
                    {t.watch}
                  </ActionButton>
                </BroadcastBtnWrapper>
              </TableRow>
            ))}
          </DesktopTable>

          <div className="mobile-cards">
            {currentMatches.map((match) => (
              <MobileMatchCard key={match.id}>
                <MobileHeader>
                  <span className="league">
                    <FlagImage
                      src={match.flag}
                      alt={t.countries[match.countryKey]}
                      width={18}
                      height={12}
                    />{" "}
                    {t.leagues[match.leagueKey]} ·{" "}
                    {t.countries[match.countryKey]}
                  </span>
                  <span className="date">
                    {formatDate(match.date)} · {match.time}
                  </span>
                </MobileHeader>
                <MobileTeams>
                  <MobileTeam>
                    <LogoImage
                      src={match.home.logo}
                      alt={teamName(match.home.nameKey)}
                      width={32}
                      height={32}
                    />
                    <span>{teamName(match.home.nameKey)}</span>
                  </MobileTeam>
                  <span className="vs">VS</span>
                  <MobileTeam>
                    <LogoImage
                      src={match.away.logo}
                      alt={teamName(match.away.nameKey)}
                      width={32}
                      height={32}
                    />
                    <span>{teamName(match.away.nameKey)}</span>
                  </MobileTeam>
                </MobileTeams>
                <ActionButton
                  className="outline full-width"
                  onClick={() => router.push(ROUTES.BROADCASTS)}
                >
                  <Play size={14} fill="currentColor" />
                  {t.watch}
                </ActionButton>
              </MobileMatchCard>
            ))}
          </div>

          <PaginationRow>
            <PaginationText>
              {formatPagination(currentMatches.length, filteredMatches.length)}
            </PaginationText>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </PaginationRow>
        </MainCard>

        <SideCard>
          <CardHeader>
            <CardTitleGroup>
              <Trophy size={20} color="#F97316" />
              <div>
                <CardTitle>{t.sideCard.title}</CardTitle>
                <CardSubtitle>{t.sideCard.subtitle}</CardSubtitle>
              </div>
            </CardTitleGroup>
          </CardHeader>

          <LeagueList>
            {POPULAR_LEAGUES.map((league, index) => (
              <Fragment key={league.id}>
                <LeagueListItem
                  onClick={() => handleFilterChange(league.leagueKey)}
                >
                  <LeagueFlagImage
                    src={league.flag}
                    alt={t.countries[league.countryKey]}
                    width={28}
                    height={20}
                  />
                  <LeagueItemInfo>
                    <LeagueName>{t.leagues[league.leagueKey]}</LeagueName>
                    <CountryName>{t.countries[league.countryKey]}</CountryName>
                  </LeagueItemInfo>
                  <LeagueItemMeta>
                    <MatchesBadge>
                      {formatMatchesCount(league.count)}
                    </MatchesBadge>
                    <ChevronRight size={16} color="#A3A3A3" />
                  </LeagueItemMeta>
                </LeagueListItem>
                {index < POPULAR_LEAGUES.length - 1 && <Divider />}
              </Fragment>
            ))}
          </LeagueList>
        </SideCard>
      </WidgetGrid>

      <NoteText>{t.note}</NoteText>
    </WidgetContainer>
  );
};
