import { useState, useMemo, type FC } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpDown, ListFilter } from "lucide-react";

import { useLanguage } from "@/features/languageSwitcher";

import { useDictionary } from "@/shared/lib";
import { Select } from "@/shared/ui";
import { ROUTES } from "@/shared/config";

import { MOCK_DATA } from "./MatchResults.constants";

import type { LeagueKey, SortDirection, SortKey } from "./MatchResults.types";

import {
  SectionWrapper,
  Header,
  TitleWrapper,
  MainTitle,
  Subtitle,
  ViewAllButton,
  FilterRow,
  FilterText,
  FilterButton,
  FilterPanel,
  FilterActions,
  TableWrapper,
  Table,
  TableBody,
  Th,
  ThSortable,
  Td,
  DateCell,
  TournamentCell,
  MatchCell,
  TeamLogo,
  ScoreCell,
  FlexWrapper,
  MobileFooterRow,
  TableRow,
} from "./MatchResults.styled";

export const MatchResults: FC = () => {
  const router = useRouter();

  const { currentLocale } = useLanguage();

  const { matchResults: dict } = useDictionary();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedLeague, setSelectedLeague] = useState<LeagueKey | "all">(
    "all",
  );

  const [sortConfig, setSortConfig] = useState<{
    key: SortKey;
    direction: SortDirection;
  }>({
    key: "date",
    direction: "desc",
  });

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(currentLocale, {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    [currentLocale],
  );

  const formatDate = (iso: string) => dateFormatter.format(new Date(iso));

  const leagueOptions = useMemo(() => {
    const uniqueLeagues = Array.from(
      new Set(MOCK_DATA.map((item) => item.leagueKey)),
    );
    return [
      { value: "all", label: dict.leagueFilter.all },
      ...uniqueLeagues.map((key) => ({
        value: key,
        label: dict.leagues[key],
      })),
    ];
  }, [dict]);

  const handleSort = (key: SortKey) => {
    let direction: SortDirection = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const handleResetFilters = () => {
    setSelectedLeague("all");
    setSortConfig({ key: "date", direction: "desc" });
  };

  const filteredAndSortedData = useMemo(() => {
    let result = MOCK_DATA;
    if (selectedLeague !== "all") {
      result = result.filter((item) => item.leagueKey === selectedLeague);
    }
    return [...result].sort((a, b) => {
      if (sortConfig.key === "date") {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortConfig.direction === "asc" ? dateA - dateB : dateB - dateA;
      }
      if (sortConfig.key === "league") {
        const nameA = dict.leagues[a.leagueKey];
        const nameB = dict.leagues[b.leagueKey];
        return sortConfig.direction === "asc"
          ? nameA.localeCompare(nameB)
          : nameB.localeCompare(nameA);
      }
      return 0;
    });
  }, [sortConfig, selectedLeague, dict]);

  return (
    <SectionWrapper>
      <Header>
        <TitleWrapper>
          <MainTitle>{dict.results.title}</MainTitle>
          <Subtitle>{dict.results.subtitle}</Subtitle>
        </TitleWrapper>
        <ViewAllButton onClick={() => router.push(ROUTES.STATISTICS)}>
          {dict.results.matchCenter}
        </ViewAllButton>
      </Header>

      <FilterRow>
        <FilterText>{dict.results.filterText}</FilterText>
        <FilterButton
          onClick={() => setIsFilterOpen((prev) => !prev)}
          $isActive={isFilterOpen}
        >
          <ListFilter size={16} />
          {dict.results.filterBtn}
        </FilterButton>
      </FilterRow>

      {isFilterOpen && (
        <FilterPanel>
          <Select
            options={leagueOptions}
            value={selectedLeague}
            onValueChange={(v) => setSelectedLeague(v as LeagueKey | "all")}
            placeholder={dict.leagueFilter.placeholder}
          />
          <FilterActions>
            <button type="button" onClick={handleResetFilters}>
              {dict.leagueFilter.reset}
            </button>
          </FilterActions>
        </FilterPanel>
      )}

      <TableWrapper>
        <Table>
          <thead>
            <tr>
              <ThSortable
                onClick={() => handleSort("date")}
                $active={sortConfig.key === "date"}
              >
                {dict.results.table.date} <ArrowUpDown size={14} />
              </ThSortable>
              <ThSortable
                onClick={() => handleSort("league")}
                $active={sortConfig.key === "league"}
              >
                {dict.results.table.tournament} <ArrowUpDown size={14} />
              </ThSortable>
              <Th>{dict.results.table.match}</Th>
              <Th style={{ textAlign: "right" }}>{dict.results.table.score}</Th>
            </tr>
          </thead>
          <TableBody>
            {filteredAndSortedData.map((item) => (
              <TableRow key={item.id}>
                <TournamentCell>
                  <FlexWrapper>
                    <span className="flag">{item.countryCode}</span>
                    <span>
                      {dict.countries[item.countryKey]},{" "}
                      {dict.leagues[item.leagueKey]}
                    </span>
                  </FlexWrapper>
                </TournamentCell>
                <DateCell>{formatDate(item.date)}</DateCell>

                <MatchCell>
                  <FlexWrapper className="desktop-only">
                    <TeamLogo
                      src={item.teamHome.logo}
                      alt={dict.teams[item.teamHome.nameKey]}
                    />
                    <span>{dict.teams[item.teamHome.nameKey]}</span>
                    <span className="dash">—</span>
                    <TeamLogo
                      src={item.teamAway.logo}
                      alt={dict.teams[item.teamAway.nameKey]}
                    />
                    <span>{dict.teams[item.teamAway.nameKey]}</span>
                  </FlexWrapper>

                  <div className="mobile-only">
                    <div className="team">
                      <TeamLogo
                        src={item.teamHome.logo}
                        alt={dict.teams[item.teamHome.nameKey]}
                      />
                      <span>{dict.teams[item.teamHome.nameKey]}</span>
                    </div>
                    <ScoreCell>{item.score}</ScoreCell>
                    <div className="team away">
                      <span>{dict.teams[item.teamAway.nameKey]}</span>
                      <TeamLogo
                        src={item.teamAway.logo}
                        alt={dict.teams[item.teamAway.nameKey]}
                      />
                    </div>
                  </div>
                </MatchCell>

                <Td
                  className="desktop-only"
                  style={{
                    textAlign: "right",
                    color: "theme.colors.orange.primary",
                    fontWeight: 700,
                  }}
                >
                  {item.score}
                </Td>

                <MobileFooterRow>
                  <span className="result-label">
                    {dict.results.mobileResultLabel}
                  </span>
                  <button
                    className="details-btn"
                    onClick={() => router.push(`/match/${item.id}`)}
                  >
                    {dict.results.detailsBtn}
                  </button>
                </MobileFooterRow>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableWrapper>
    </SectionWrapper>
  );
};
