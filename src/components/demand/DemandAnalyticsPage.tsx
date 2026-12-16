import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import {
  DEFAULT_DEMAND_FILTERS,
  getDemandAnalyticsData,
  type DemandDateRange,
  type DemandFiltersState,
} from '../../data/demandAnalyticsData';
import { DemandAnalyticsFilters } from './DemandAnalyticsFilters';
import { DemandAnalyticsHeader } from './DemandAnalyticsHeader';
import { DemandAnalyticsKPICards } from './DemandAnalyticsKPICards';
import { DemandBreakdownSection } from './DemandBreakdownSection';
import { HistoricalDemandTrendsSection } from './HistoricalDemandTrendsSection';
import { HourlyOrderHeatmapsSection } from './HourlyOrderHeatmapsSection';
import { KeyDemandInsightsSection } from './KeyDemandInsightsSection';
import { PromoConversionLiftSection } from './PromoConversionLiftSection';
import { ZoneDemandElasticitySection } from './ZoneDemandElasticitySection';

export function DemandAnalyticsPage() {
  const [draftFilters, setDraftFilters] = useState<DemandFiltersState>(
    DEFAULT_DEMAND_FILTERS
  );
  const [appliedFilters, setAppliedFilters] = useState<DemandFiltersState>(
    DEFAULT_DEMAND_FILTERS
  );

  const bundle = useMemo(
    () => getDemandAnalyticsData(appliedFilters),
    [appliedFilters]
  );

  const hasPendingChanges =
    draftFilters.zone !== appliedFilters.zone ||
    draftFilters.restaurant !== appliedFilters.restaurant ||
    draftFilters.category !== appliedFilters.category ||
    draftFilters.dayType !== appliedFilters.dayType ||
    draftFilters.promotion !== appliedFilters.promotion;

  const handleDateRangeChange = (range: DemandDateRange) => {
    setDraftFilters((prev) => ({ ...prev, dateRange: range }));
    setAppliedFilters((prev) => ({ ...prev, dateRange: range }));
  };

  const handleFilterChange = <K extends keyof DemandFiltersState>(
    key: K,
    value: DemandFiltersState[K]
  ) => {
    setDraftFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setDraftFilters(DEFAULT_DEMAND_FILTERS);
    setAppliedFilters(DEFAULT_DEMAND_FILTERS);
  };

  const handleApply = () => {
    setAppliedFilters(draftFilters);
  };

  return (
    <div className="space-y-5">
      {/* 1. Page header + date selector */}
      <DemandAnalyticsHeader
        dateRange={appliedFilters.dateRange}
        onDateRangeChange={handleDateRangeChange}
      />

      {/* 2. Global filters */}
      <DemandAnalyticsFilters
        draftFilters={draftFilters}
        hasPendingChanges={hasPendingChanges}
        onChangeFilter={handleFilterChange}
        onReset={handleReset}
        onApply={handleApply}
      />

      {/* 3. Four KPI cards */}
      <DemandAnalyticsKPICards kpis={bundle.kpis} />

      {/* 4. Hourly Order Heatmaps — full-width section */}
      <HourlyOrderHeatmapsSection
        heatmap={bundle.heatmap}
        weekdayWeekend={bundle.weekdayWeekend}
      />

      {/* 5. Zone Demand Elasticity + Promo Conversion Lift — two-column section */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-6">
          <ZoneDemandElasticitySection
            zones={bundle.zones}
            zoneComparison={bundle.zoneComparison}
          />
        </div>
        <div className="xl:col-span-6">
          <PromoConversionLiftSection
            promoComparison={bundle.promoComparison}
            campaigns={bundle.campaigns}
          />
        </div>
      </div>

      {/* 6. Historical Trends, Demand Breakdown, and Key Demand Insights — three-column section */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <HistoricalDemandTrendsSection
            historicalTrends={bundle.historicalTrends}
          />
        </div>
        <div className="xl:col-span-4">
          <DemandBreakdownSection breakdown={bundle.categoryBreakdown} />
        </div>
        <div className="md:col-span-2 xl:col-span-4">
          <KeyDemandInsightsSection />
        </div>
      </div>

      {/* 7. Footer note & last-updated timestamp */}
      <footer className="flex flex-col gap-2 border-t border-white/[0.06] pt-4 text-[11.5px] text-[#7B7B86] sm:flex-row sm:items-center sm:justify-between">
        <p className="inline-flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5 shrink-0 text-[#6B6B75]" />
          <span>
            All figures are demonstration data based on historical order patterns and may vary from real-time performance.
          </span>
        </p>
        <p className="shrink-0 tabular-nums">
          Last updated: Dec 16, 2026 · 7:15 PM
        </p>
      </footer>
    </div>
  );
}
