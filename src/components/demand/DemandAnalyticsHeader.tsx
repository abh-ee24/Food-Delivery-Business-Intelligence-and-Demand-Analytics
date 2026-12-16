import { BarChart3, Calendar } from 'lucide-react';
import {
  DEMAND_DATE_RANGE_OPTIONS,
  type DemandDateRange,
} from '../../data/demandAnalyticsData';

interface DemandAnalyticsHeaderProps {
  dateRange: DemandDateRange;
  onDateRangeChange: (range: DemandDateRange) => void;
}

export function DemandAnalyticsHeader({
  dateRange,
  onDateRangeChange,
}: DemandAnalyticsHeaderProps) {
  return (
    <section
      aria-label="Demand Analytics header"
      className="flex flex-col gap-4 rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex items-start gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-white/[0.1] bg-[#121215] text-white">
          <BarChart3 className="h-5 w-5" strokeWidth={1.85} />
        </div>

        <div>
          <h2 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.025em] text-white">
            Demand Analytics
          </h2>
          <p className="mt-1 text-[13.5px] text-[#8E8E98] leading-relaxed">
            Granular order heatmaps, daypart elasticity, and promo-driven demand spikes across delivery zones.
          </p>
        </div>
      </div>

      {/* Date-range selector */}
      <div className="relative self-start lg:self-auto">
        <Calendar
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7B7B86]"
        />
        <select
          aria-label="Select date range"
          value={dateRange}
          onChange={(e) => onDateRangeChange(e.target.value as DemandDateRange)}
          className="h-9 appearance-none rounded-[10px] border border-white/[0.08] bg-[#121215] pl-8.5 pr-8 text-[12.5px] font-medium text-white transition-colors hover:border-white/20 focus:border-white/30 focus:outline-none cursor-pointer"
        >
          {DEMAND_DATE_RANGE_OPTIONS.map((option) => (
            <option
              key={option.key}
              value={option.key}
              className="bg-[#0F0F12] text-white"
            >
              {option.label}
            </option>
          ))}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-[#7B7B86]"
        >
          ▾
        </span>
      </div>
    </section>
  );
}
