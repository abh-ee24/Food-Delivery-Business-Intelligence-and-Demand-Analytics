import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import {
  DAY_TYPE_OPTIONS,
  DELIVERY_ZONE_OPTIONS,
  FOOD_CATEGORY_OPTIONS,
  PROMOTION_OPTIONS,
  RESTAURANT_OPTIONS,
  type DayTypeFilter,
  type DeliveryZoneFilter,
  type DemandFiltersState,
  type FoodCategoryFilter,
  type PromotionFilter,
  type RestaurantFilter,
} from '../../data/demandAnalyticsData';

interface DemandAnalyticsFiltersProps {
  draftFilters: DemandFiltersState;
  hasPendingChanges: boolean;
  onChangeFilter: <K extends keyof DemandFiltersState>(
    key: K,
    value: DemandFiltersState[K]
  ) => void;
  onReset: () => void;
  onApply: () => void;
}

interface FilterSelectProps {
  id: string;
  label: string;
  value: string;
  options: { key: string; label: string }[];
  onChange: (value: string) => void;
}

function FilterSelect({
  id,
  label,
  value,
  options,
  onChange,
}: FilterSelectProps) {
  return (
    <div className="min-w-0 flex-1">
      <label
        htmlFor={id}
        className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.06em] text-[#7B7B86]"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-full appearance-none rounded-[10px] border border-white/[0.08] bg-[#121215] pl-3 pr-7 text-[12.5px] font-medium text-white transition-colors hover:border-white/20 focus:border-white/30 focus:outline-none cursor-pointer"
        >
          {options.map((opt) => (
            <option
              key={opt.key}
              value={opt.key}
              className="bg-[#0F0F12] text-white"
            >
              {opt.label}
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
    </div>
  );
}

export function DemandAnalyticsFilters({
  draftFilters,
  hasPendingChanges,
  onChangeFilter,
  onReset,
  onApply,
}: DemandAnalyticsFiltersProps) {
  return (
    <section
      aria-label="Global analytics filters"
      className="rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3.5 lg:flex-row lg:items-end lg:gap-3">
        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          <FilterSelect
            id="filter-delivery-zone"
            label="Delivery Zone"
            value={draftFilters.zone}
            options={DELIVERY_ZONE_OPTIONS}
            onChange={(val) => onChangeFilter('zone', val as DeliveryZoneFilter)}
          />
          <FilterSelect
            id="filter-restaurant"
            label="Restaurant"
            value={draftFilters.restaurant}
            options={RESTAURANT_OPTIONS}
            onChange={(val) => onChangeFilter('restaurant', val as RestaurantFilter)}
          />
          <FilterSelect
            id="filter-food-category"
            label="Food Category"
            value={draftFilters.category}
            options={FOOD_CATEGORY_OPTIONS}
            onChange={(val) => onChangeFilter('category', val as FoodCategoryFilter)}
          />
          <FilterSelect
            id="filter-day-type"
            label="Day Type"
            value={draftFilters.dayType}
            options={DAY_TYPE_OPTIONS}
            onChange={(val) => onChangeFilter('dayType', val as DayTypeFilter)}
          />
          <FilterSelect
            id="filter-promotion"
            label="Promotion"
            value={draftFilters.promotion}
            options={PROMOTION_OPTIONS}
            onChange={(val) => onChangeFilter('promotion', val as PromotionFilter)}
          />
        </div>

        <div className="flex items-center gap-2 pt-1 lg:pt-0 shrink-0">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-white/[0.08] bg-[#121215] px-3.5 text-[12.5px] font-medium text-[#D4D4DC] transition-colors hover:border-white/20 hover:bg-[#1B1B1F] hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>

          <button
            type="button"
            onClick={onApply}
            className={`inline-flex h-9 items-center gap-1.5 rounded-[10px] px-4 text-[12.5px] font-semibold transition-all duration-150 cursor-pointer ${
              hasPendingChanges
                ? 'bg-white text-[#0A0A0A] shadow-xs hover:bg-[#EAEAEF]'
                : 'bg-white/90 text-[#0A0A0A] hover:bg-white'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Apply Filters
          </button>
        </div>
      </div>
    </section>
  );
}
