import { useState, useMemo, type FC } from "react";
import { useRouter } from "next/router";
import { ArrowUpDown, ListFilter, ArrowUp } from "lucide-react";

import { useDictionary } from "@/shared/lib";
import { Button } from "@/shared/ui";
import { ROUTES } from "@/shared/config";

import { MOCK_DATA } from "./ForecastHistory.constants";

import type {
  HistoryItem,
  ResultKey,
  SortDirection,
  SortKey,
} from "./ForecastHistory.types";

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
  FilterOption,
  TableWrapper,
  Table,
  TableBody,
  Th,
  ThSortable,
  Td,
  MatchCell,
  TeamLogo,
  ResultBadge,
  IncomeCell,
  BottomBanner,
  BannerIcon,
  BannerContent,
  BannerTitle,
  BannerText,
  BannerAction,
  DateCell,
  PredictionCell,
  CoefCell,
  HistoryMobileHeader,
  HistoryMobileFooter,
  TableRow,
} from "./ForecastHistory.styled";

type ResultFilter = ResultKey | "all";

export const ForecastHistory: FC = () => {
  const router = useRouter();
  const dict = useDictionary().forecasts;
  const locale = router.locale ?? "pt";

  const [sortConfig, setSortConfig] = useState<{
    key: SortKey;
    direction: SortDirection;
  }>({
    key: "date",
    direction: "desc",
  });

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ResultFilter>("all");

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    [locale],
  );

  const formatDate = (iso: string) => dateFormatter.format(new Date(iso));

  const handleSort = (key: SortKey) => {
    let direction: SortDirection = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedData = useMemo(() => {
    let result = MOCK_DATA;
    if (activeFilter !== "all") {
      result = result.filter((item) => item.result === activeFilter);
    }
    return [...result].sort((a, b) => {
      if (sortConfig.key === "date") {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortConfig.direction === "asc" ? dateA - dateB : dateB - dateA;
      }
      if (sortConfig.key === "coef") {
        return sortConfig.direction === "asc"
          ? a.coef - b.coef
          : b.coef - a.coef;
      }
      if (sortConfig.key === "result") {
        return sortConfig.direction === "asc"
          ? a.result.localeCompare(b.result)
          : b.result.localeCompare(a.result);
      }
      if (sortConfig.key === "income") {
        return sortConfig.direction === "asc"
          ? a.income - b.income
          : b.income - a.income;
      }
      return 0;
    });
  }, [sortConfig, activeFilter]);

  const resultLabel = (key: ResultKey) => dict.results[key];
  const teamName = (item: HistoryItem, side: "home" | "away") =>
    dict.teams[side === "home" ? item.teamHome.nameKey : item.teamAway.nameKey];

  return (
    <SectionWrapper>
      <Header>
        <TitleWrapper>
          <MainTitle>{dict.history.title}</MainTitle>
          <Subtitle>{dict.history.subtitle}</Subtitle>
        </TitleWrapper>
        <ViewAllButton onClick={() => router.push(ROUTES.FORECASTS)}>
          {dict.viewAll}
        </ViewAllButton>
      </Header>

      <FilterRow>
        <FilterText>{dict.history.filterText}</FilterText>
        <FilterButton
          onClick={() => setIsFilterOpen((prev) => !prev)}
          $isActive={isFilterOpen}
        >
          <ListFilter size={16} />
          {dict.history.filterBtn}
        </FilterButton>
      </FilterRow>

      {isFilterOpen && (
        <FilterPanel>
          <FilterOption
            $active={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
          >
            {dict.history.filters.all}
          </FilterOption>
          <FilterOption
            $active={activeFilter === "win"}
            onClick={() => setActiveFilter("win")}
          >
            {dict.results.win}
          </FilterOption>
          <FilterOption
            $active={activeFilter === "lose"}
            onClick={() => setActiveFilter("lose")}
          >
            {dict.results.lose}
          </FilterOption>
          <FilterOption
            $active={activeFilter === "return"}
            onClick={() => setActiveFilter("return")}
          >
            {dict.results.return}
          </FilterOption>
          <FilterOption
            $isReset
            onClick={() => {
              setActiveFilter("all");
              setIsFilterOpen(false);
            }}
          >
            {dict.history.filters.reset}
          </FilterOption>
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
                {dict.history.table.date} <ArrowUpDown size={14} />
              </ThSortable>
              <Th>{dict.history.table.match}</Th>
              <Th>{dict.history.table.prediction}</Th>
              <ThSortable
                onClick={() => handleSort("coef")}
                $active={sortConfig.key === "coef"}
              >
                {dict.history.table.coef} <ArrowUpDown size={14} />
              </ThSortable>
              <ThSortable
                onClick={() => handleSort("result")}
                $active={sortConfig.key === "result"}
              >
                {dict.history.table.result} <ArrowUpDown size={14} />
              </ThSortable>
              <ThSortable
                onClick={() => handleSort("income")}
                $active={sortConfig.key === "income"}
              >
                {dict.history.table.income} <ArrowUpDown size={14} />
              </ThSortable>
            </tr>
          </thead>
          <TableBody>
            {filteredAndSortedData.map((item) => (
              <TableRow key={item.id}>
                <DateCell className="desktop-only">
                  {formatDate(item.date)}
                </DateCell>

                <HistoryMobileHeader>
                  <span className="mobile-date">{formatDate(item.date)}</span>
                  <ResultBadge $variant={item.result}>
                    {resultLabel(item.result)}
                  </ResultBadge>
                </HistoryMobileHeader>

                <MatchCell>
                  <div className="teams">
                    <TeamLogo
                      src={item.teamHome.logo}
                      alt={teamName(item, "home")}
                    />
                    <span className="names">
                      {teamName(item, "home")} — {teamName(item, "away")}
                    </span>
                    <TeamLogo
                      src={item.teamAway.logo}
                      alt={teamName(item, "away")}
                    />
                  </div>
                  <span className="mobile-coef">{item.coef.toFixed(2)}</span>
                </MatchCell>

                <PredictionCell>
                  {dict.predictions[item.predictionKey]}
                </PredictionCell>

                <CoefCell className="desktop-only">
                  {item.coef.toFixed(2)}
                </CoefCell>

                <Td className="desktop-only">
                  <ResultBadge $variant={item.result}>
                    {resultLabel(item.result)}
                  </ResultBadge>
                </Td>

                <IncomeCell
                  className="desktop-only"
                  $isWin={item.result === "win"}
                  $isReturn={item.result === "return"}
                >
                  {item.income > 0 ? `+${item.income}%` : `${item.income}%`}
                </IncomeCell>

                <HistoryMobileFooter>
                  <span className="label">
                    {dict.history.mobileIncomeLabel}
                  </span>
                  <span className={`value ${item.result}`}>
                    {item.income > 0 ? `+${item.income}%` : `${item.income}%`}
                  </span>
                </HistoryMobileFooter>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableWrapper>

      <BottomBanner>
        <BannerIcon>
          <ArrowUp size={20} />
        </BannerIcon>
        <BannerContent>
          <BannerTitle>{dict.history.banner.title}</BannerTitle>
          <BannerText>{dict.history.banner.text}</BannerText>
        </BannerContent>
        <BannerAction>
          <Button
            variant="primary"
            onClick={() => router.push(ROUTES.FORECASTS)}
          >
            {dict.history.banner.btn}
          </Button>
        </BannerAction>
      </BottomBanner>
    </SectionWrapper>
  );
};
