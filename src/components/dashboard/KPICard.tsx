import {
  ArrowDownRight,
  ArrowUpRight,
  Ban,
  DollarSign,
  Receipt,
  ShoppingBag,
} from 'lucide-react';
import type { KpiMetric } from '../../data/dashboardData';

const KPI_ICONS: Record<KpiMetric['id'], typeof ShoppingBag> = {
  orders: ShoppingBag,
  revenue: DollarSign,
  aov: Receipt,
  cancellation: Ban,
};

interface KPICardProps {
  metric: KpiMetric;
}

export function KPICard({ metric }: KPICardProps) {
  const Icon = KPI_ICONS[metric.id];
  const TrendIcon = metric.trend === 'up' ? ArrowUpRight : ArrowDownRight;

  return (
    <article className="group rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-[#0D0D10]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[12.5px] font-medium text-[#8E8E98]">
            {metric.label}
          </p>
          <p className="mt-2 text-[26px] sm:text-[28px] font-semibold tracking-[-0.03em] text-white tabular-nums leading-none">
            {metric.value}
          </p>
        </div>

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#121215] text-[#D4D4DC] transition-colors group-hover:border-white/20 group-hover:text-white">
          <Icon className="h-4 w-4" strokeWidth={1.9} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
        <div className="flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11.5px] font-medium tabular-nums ${
              metric.isPositive
                ? 'bg-emerald-500/12 text-emerald-400'
                : 'bg-red-500/12 text-red-400'
            }`}
          >
            <TrendIcon className="h-3 w-3" />
            {metric.delta}
          </span>
          <span className="text-[11.5px] text-[#7B7B86]">
            {metric.deltaLabel}
          </span>
        </div>
      </div>
    </article>
  );
}
