import { Calendar, MapPin } from 'lucide-react';
import {
  DATE_RANGE_OPTIONS,
  ZONE_FILTER_OPTIONS,
  type DateRangeKey,
  type ZoneFilter,
} from '../../data/dashboardData';

interface WelcomeSectionProps {
  dateRange: DateRangeKey;
  onDateRangeChange: (range: DateRangeKey) => void;
  zoneFilter: ZoneFilter;
  onZoneFilterChange: (zone: ZoneFilter) => void;
}

export function WelcomeSection({
  dateRange,
  onDateRangeChange,
  zoneFilter,
  onZoneFilterChange,
}: WelcomeSectionProps) {
  return (
    <section
      aria-label="Dashboard overview header"
      className="flex flex-col gap-4 rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
    >
      <div>
        <div className="flex items-center gap-2.5">
          <h2 className="text-[20px] sm:text-[22px] font-semibold tracking-[-0.025em] text-white">
            Welcome back, Alex
          </h2>
          <span className="inline-flex items-center rounded-full border border-white/[0.1] bg-[#121215] px-2.5 py-0.5 text-[11px] font-medium text-[#C4C4CE]">
            Q4 Operations
          </span>
        </div>
        <p className="mt-1 text-[13.5px] text-[#8E8E98] leading-relaxed">
          Real-time food delivery order volume, gross merchandise value, and courier SLA performance.
        </p>
      </div>

      {/* Controls: Zone filter + Date range selector */}
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Zone filter */}
        <div className="relative">
          <MapPin
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7B7B86]"
          />
          <select
            aria-label="Filter by delivery zone"
            value={zoneFilter}
            onChange={(e) => onZoneFilterChange(e.target.value as ZoneFilter)}
            className="h-9 appearance-none rounded-[10px] border border-white/[0.08] bg-[#121215] pl-8 pr-8 text-[12.5px] font-medium text-white transition-colors hover:border-white/20 focus:border-white/30 focus:outline-none cursor-pointer"
          >
            {ZONE_FILTER_OPTIONS.map((option) => (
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

        {/* Date range selector */}
        <div
          role="group"
          aria-label="Date range selector"
          className="inline-flex items-center rounded-[10px] border border-white/[0.08] bg-[#121215] p-1"
        >
          <Calendar
            aria-hidden="true"
            className="ml-2 mr-1.5 hidden h-3.5 w-3.5 text-[#7B7B86] sm:block"
          />
          {DATE_RANGE_OPTIONS.map((option) => {
            const active = dateRange === option.key;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => onDateRangeChange(option.key)}
                aria-pressed={active}
                className={`rounded-[7px] px-2.5 py-1 text-[12px] font-medium transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-white text-[#0A0A0A] shadow-xs'
                    : 'text-[#8E8E98] hover:text-white'
                }`}
              >
                <span className="sm:hidden">{option.shortLabel}</span>
                <span className="hidden sm:inline">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
