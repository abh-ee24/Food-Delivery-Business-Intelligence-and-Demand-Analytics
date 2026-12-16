import { ArrowUpRight, Tag } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  CampaignRow,
  PromoComparisonDatum,
} from '../../data/demandAnalyticsData';

interface PromoConversionLiftSectionProps {
  promoComparison: PromoComparisonDatum[];
  campaigns: CampaignRow[];
}

interface PromoTooltipPayload {
  value?: number;
  payload?: PromoComparisonDatum;
}

function PromoBarTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: PromoTooltipPayload[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="rounded-[10px] border border-white/[0.12] bg-[#0F0F12] px-3 py-2 shadow-xl">
      <p className="text-[11.5px] font-medium text-[#8E8E98]">{item.label}</p>
      <p className="mt-0.5 text-[12.5px] font-semibold text-white tabular-nums">
        {item.rate.toFixed(1)}% conversion rate
      </p>
    </div>
  );
}

export function PromoConversionLiftSection({
  promoComparison,
  campaigns,
}: PromoConversionLiftSectionProps) {
  return (
    <section
      aria-label="Promo Conversion Lift"
      className="flex flex-col justify-between rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5"
    >
      <div>
        {/* Header */}
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#121215] text-purple-400">
            <Tag className="h-4 w-4" strokeWidth={1.9} />
          </div>
          <div>
            <h3 className="text-[15.5px] font-semibold tracking-[-0.015em] text-white">
              3. Promo Conversion Lift
            </h3>
            <p className="mt-0.5 text-[12.5px] text-[#8E8E98]">
              Measure the impact of promotions on order conversion.
            </p>
          </div>
        </div>

        {/* Two parts */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* A. Conversion Comparison Bar Chart */}
          <div className="md:col-span-5 rounded-[12px] border border-white/[0.06] bg-[#0E0E11] p-3.5 flex flex-col justify-between">
            <div className="flex items-center justify-center gap-4 text-[11.5px] text-[#C4C4CE]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]" />
                No Promo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3b82f6]" />
                With Promo
              </span>
            </div>

            <div className="mt-2 h-[195px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={promoComparison}
                  margin={{ top: 22, right: 8, left: -16, bottom: 0 }}
                >
                  <CartesianGrid
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    stroke="#6B6B75"
                    fontSize={11.5}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#6B6B75"
                    fontSize={11.5}
                    tickLine={false}
                    axisLine={false}
                    domain={[0, 22]}
                    tickFormatter={(v: number) => `${v}%`}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                    content={<PromoBarTooltip />}
                  />
                  <Bar dataKey="rate" radius={[6, 6, 0, 0]} maxBarSize={52}>
                    {promoComparison.map((entry) => (
                      <Cell key={entry.label} fill={entry.fill} />
                    ))}
                    <LabelList
                      dataKey="rate"
                      position="top"
                      fill="#ffffff"
                      fontSize={12}
                      fontWeight={600}
                      formatter={(val: unknown) =>
                        typeof val === 'number' ? `${val.toFixed(1)}%` : String(val ?? '')
                      }
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <p className="mt-1 text-center text-[11.5px] text-[#7B7B86]">
              Conversion Rate
            </p>
          </div>

          {/* B. Campaign Performance Table */}
          <div className="md:col-span-7 rounded-[12px] border border-white/[0.06] bg-[#0E0E11] p-3.5">
            <div className="flex items-center justify-between">
              <h4 className="text-[13px] font-semibold text-white">
                Campaign Performance
              </h4>
              <span className="text-[11px] text-[#7B7B86]">Active cohorts</span>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.06] text-[11px] font-medium uppercase tracking-[0.06em] text-[#6B6B75]">
                    <th className="pb-2.5 pr-3">Campaign</th>
                    <th className="pb-2.5 pr-3 text-right">Orders</th>
                    <th className="pb-2.5 text-right">Conversion Lift</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05] text-[13px]">
                  {campaigns.map((row) => (
                    <tr
                      key={row.id}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="py-3 pr-3 font-medium text-white">
                        {row.campaign}
                      </td>
                      <td className="py-3 pr-3 text-right text-[#D4D4DC] tabular-nums">
                        {row.orders.toLocaleString('en-US')}
                      </td>
                      <td className="py-3 text-right">
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[11.5px] font-semibold text-emerald-400 tabular-nums">
                          <ArrowUpRight className="h-3 w-3" />
                          {row.conversionLift}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-[10px] border border-white/[0.06] bg-[#121215] px-3.5 py-2.5 text-[12px] text-[#8E8E98]">
        <span>Promotional orders convert +4.0 pts higher on average</span>
        <span className="font-semibold text-emerald-400 tabular-nums">+28.6% rel.</span>
      </div>
    </section>
  );
}
