import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Lightbulb,
  Sparkles,
  Store,
  TrendingUp,
} from 'lucide-react';
import type {
  ActivityItem,
  BusinessInsight,
  RestaurantSummary,
  ZoneFilter,
} from '../../data/dashboardData';

interface AdditionalSectionsProps {
  restaurants: RestaurantSummary[];
  activities: ActivityItem[];
  insights: BusinessInsight[];
  searchQuery: string;
  zoneFilter: ZoneFilter;
}

const ACTIVITY_ICONS: Record<ActivityItem['category'], typeof Clock> = {
  alert: AlertTriangle,
  report: FileSpreadsheet,
  partner: Store,
  order: TrendingUp,
};

export function AdditionalSections({
  restaurants,
  activities,
  insights,
  searchQuery,
  zoneFilter,
}: AdditionalSectionsProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredRestaurants = restaurants.filter((rest) => {
    const matchesZone =
      zoneFilter === 'all' ||
      rest.zone.toLowerCase().replace(' ', '-') === zoneFilter;
    const matchesSearch =
      !normalizedQuery ||
      rest.name.toLowerCase().includes(normalizedQuery) ||
      rest.cuisine.toLowerCase().includes(normalizedQuery) ||
      rest.zone.toLowerCase().includes(normalizedQuery);
    return matchesZone && matchesSearch;
  });

  const filteredInsights = insights.filter((item) => {
    if (!normalizedQuery) return true;
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.summary.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <section aria-label="Operational summaries and insights" className="space-y-4">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Top Performing Restaurants (Performance Summary) */}
        <div className="xl:col-span-7 rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-white">
                Partner Performance Summary
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#8E8E98]">
                Top merchants by fulfilled order volume and prep efficiency
              </p>
            </div>
            <span className="text-[12px] text-[#7B7B86] tabular-nums">
              {filteredRestaurants.length} partners
            </span>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.06] text-[11.5px] font-medium uppercase tracking-[0.06em] text-[#6B6B75]">
                  <th className="pb-2.5 pr-4">Restaurant</th>
                  <th className="pb-2.5 pr-4">Zone</th>
                  <th className="pb-2.5 pr-4 text-right">Orders</th>
                  <th className="pb-2.5 pr-4 text-right">Revenue</th>
                  <th className="pb-2.5 pr-4 text-right">Prep</th>
                  <th className="pb-2.5 text-right">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05] text-[13px]">
                {filteredRestaurants.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-8 text-center text-[13px] text-[#7B7B86]"
                    >
                      No restaurant partners match the current filter.
                    </td>
                  </tr>
                ) : (
                  filteredRestaurants.map((rest) => (
                    <tr
                      key={rest.id}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="py-3 pr-4">
                        <p className="font-medium text-white">{rest.name}</p>
                        <p className="text-[11.5px] text-[#7B7B86]">
                          {rest.cuisine}
                        </p>
                      </td>
                      <td className="py-3 pr-4 text-[#C4C4CE]">{rest.zone}</td>
                      <td className="py-3 pr-4 text-right text-white tabular-nums">
                        {rest.orders.toLocaleString('en-US')}
                      </td>
                      <td className="py-3 pr-4 text-right text-white tabular-nums">
                        ${rest.revenue.toLocaleString('en-US')}
                      </td>
                      <td className="py-3 pr-4 text-right text-[#C4C4CE] tabular-nums">
                        {rest.avgPrepMins}m
                      </td>
                      <td className="py-3 text-right font-medium text-emerald-400 tabular-nums">
                        {rest.growth}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="xl:col-span-5 rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5">
          <div>
            <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-white">
              Recent Activity
            </h3>
            <p className="mt-0.5 text-[12.5px] text-[#8E8E98]">
              Latest dispatch events, settlements, and partner updates
            </p>
          </div>

          <ul className="mt-4 space-y-3">
            {activities.map((item) => {
              const Icon = ACTIVITY_ICONS[item.category];
              return (
                <li
                  key={item.id}
                  className="flex items-start gap-3 rounded-[10px] border border-white/[0.06] bg-[#121215] p-3 transition-colors hover:border-white/[0.12]"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] border border-white/[0.08] bg-[#1B1B1F] text-[#D4D4DC]">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[13px] font-medium text-white">
                        {item.title}
                      </p>
                      <span className="shrink-0 text-[11px] text-[#6B6B75]">
                        {item.timestamp}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#8E8E98] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Business Insights */}
      <div className="rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-[#D4D4DC]" />
            <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-white">
              Actionable Business Insights
            </h3>
          </div>
          <span className="text-[11.5px] text-[#7B7B86]">
            Derived from current period telemetry
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {filteredInsights.map((insight) => (
            <article
              key={insight.id}
              className="rounded-[12px] border border-white/[0.07] bg-[#121215] p-4 transition-colors hover:border-white/[0.15]"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    insight.tone === 'positive'
                      ? 'bg-emerald-500/12 text-emerald-400'
                      : insight.tone === 'warning'
                      ? 'bg-amber-500/12 text-amber-400'
                      : 'bg-white/[0.08] text-[#D4D4DC]'
                  }`}
                >
                  {insight.tone === 'positive' ? (
                    <CheckCircle2 className="h-3 w-3" />
                  ) : insight.tone === 'warning' ? (
                    <AlertTriangle className="h-3 w-3" />
                  ) : (
                    <Sparkles className="h-3 w-3" />
                  )}
                  {insight.impact}
                </span>
              </div>
              <h4 className="mt-2.5 text-[13.5px] font-semibold text-white leading-snug">
                {insight.title}
              </h4>
              <p className="mt-1.5 text-[12.5px] text-[#8E8E98] leading-relaxed">
                {insight.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
