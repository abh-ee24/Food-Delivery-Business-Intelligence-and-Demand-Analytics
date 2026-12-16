import { ArrowUpRight, Clock, MapPin, ShoppingBag, Tag } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import type { DemandKpiCardData } from '../../data/demandAnalyticsData';

const DEMAND_KPI_ICONS: Record<DemandKpiCardData['id'], typeof ShoppingBag> = {
  'total-orders': ShoppingBag,
  'peak-period': Clock,
  'top-zone': MapPin,
  'promo-lift': Tag,
};

interface DemandAnalyticsKPICardsProps {
  kpis: DemandKpiCardData[];
}

export function DemandAnalyticsKPICards({ kpis }: DemandAnalyticsKPICardsProps) {
  return (
    <section
      aria-label="Demand analytics key performance indicators"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {kpis.map((card) => {
        const Icon = DEMAND_KPI_ICONS[card.id];
        const gradId = `spark-${card.id}`;

        return (
          <article
            key={card.id}
            className="group rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-[#0D0D10]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[12.5px] font-medium text-[#8E8E98]">
                  {card.title}
                </p>
                <p className="mt-2 text-[25px] sm:text-[27px] font-semibold tracking-[-0.03em] text-white tabular-nums leading-none">
                  {card.value}
                </p>
              </div>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#121215] text-[#D4D4DC] transition-colors group-hover:border-white/20 group-hover:text-white">
                <Icon className="h-4 w-4" strokeWidth={1.9} />
              </div>
            </div>

            <div className="mt-3.5 flex items-end justify-between gap-3 border-t border-white/[0.06] pt-3">
              <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[11.5px] font-medium text-emerald-400 tabular-nums">
                  <ArrowUpRight className="h-3 w-3" />
                  {card.growth}
                </span>
                <span className="text-[11.5px] text-[#7B7B86] truncate">
                  {card.comparisonLabel}
                </span>
              </div>

              <div className="h-9 w-[86px] shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={card.sparkline}
                    margin={{ top: 2, right: 2, left: 2, bottom: 2 }}
                  >
                    <defs>
                      <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor={card.accentColor}
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor={card.accentColor}
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={card.accentColor}
                      strokeWidth={1.85}
                      fill={`url(#${gradId})`}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
