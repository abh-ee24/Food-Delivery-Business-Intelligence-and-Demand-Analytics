import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  DistributionItem,
  HourlyDemandPoint,
  TrendPoint,
} from '../../data/dashboardData';

type TrendTab = 'revenue' | 'orders' | 'combined';

interface AnalyticsChartsProps {
  trends: TrendPoint[];
  distribution: DistributionItem[];
  hourlyDemand: HourlyDemandPoint[];
}

interface CustomTooltipPayloadItem {
  name?: string;
  value?: number;
  color?: string;
  dataKey?: string;
}

function TrendTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: CustomTooltipPayloadItem[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-[10px] border border-white/[0.12] bg-[#0F0F12] px-3 py-2.5 shadow-xl">
      <p className="text-[11.5px] font-medium text-[#8E8E98] mb-1.5">{label}</p>
      <div className="space-y-1">
        {payload.map((entry) => {
          const isRevenue =
            entry.dataKey === 'revenue' || entry.dataKey === 'prevRevenue';
          const formatted =
            typeof entry.value === 'number'
              ? isRevenue
                ? `$${entry.value.toLocaleString('en-US')}`
                : entry.value.toLocaleString('en-US')
              : entry.value;
          const displayLabel =
            entry.dataKey === 'revenue'
              ? 'Revenue'
              : entry.dataKey === 'prevRevenue'
              ? 'Prior Period'
              : 'Orders';

          return (
            <div
              key={entry.dataKey}
              className="flex items-center justify-between gap-4 text-[12px]"
            >
              <span className="flex items-center gap-1.5 text-[#D4D4DC]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: entry.color || '#ffffff' }}
                />
                {displayLabel}
              </span>
              <span className="font-semibold text-white tabular-nums">
                {formatted}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HourlyTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: CustomTooltipPayloadItem[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const orderEntry = payload.find((p) => p.dataKey === 'orders');

  return (
    <div className="rounded-[10px] border border-white/[0.12] bg-[#0F0F12] px-3 py-2 shadow-xl">
      <p className="text-[11.5px] font-medium text-[#8E8E98]">{label}</p>
      <p className="mt-1 text-[12.5px] font-semibold text-white tabular-nums">
        {typeof orderEntry?.value === 'number'
          ? `${orderEntry.value.toLocaleString('en-US')} orders`
          : ''}
      </p>
    </div>
  );
}

export function AnalyticsCharts({
  trends,
  distribution,
  hourlyDemand,
}: AnalyticsChartsProps) {
  const [trendTab, setTrendTab] = useState<TrendTab>('revenue');

  const totalDistOrders = distribution.reduce((acc, item) => acc + item.orders, 0);

  return (
    <section aria-label="Analytics visualizations" className="space-y-4">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Main Revenue & Order Trends Chart */}
        <div className="xl:col-span-8 rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-white">
                Revenue &amp; Order Trends
              </h3>
              <p className="mt-0.5 text-[12.5px] text-[#8E8E98]">
                Period-over-period gross order value and fulfillment volume
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Chart metric view"
              className="inline-flex self-start rounded-[10px] border border-white/[0.08] bg-[#121215] p-1"
            >
              {(
                [
                  { id: 'revenue', label: 'Revenue' },
                  { id: 'orders', label: 'Orders' },
                  { id: 'combined', label: 'Combined' },
                ] as { id: TrendTab; label: string }[]
              ).map((tab) => {
                const active = trendTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTrendTab(tab.id)}
                    className={`rounded-[7px] px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-[#0A0A0A]'
                        : 'text-[#8E8E98] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trends}
                margin={{ top: 8, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffffff" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="ordGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.24} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  stroke="#6B6B75"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  yAxisId="left"
                  stroke="#6B6B75"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value: number) =>
                    trendTab === 'orders'
                      ? value >= 1000
                        ? `${(value / 1000).toFixed(0)}k`
                        : `${value}`
                      : value >= 1000000
                      ? `$${(value / 1000000).toFixed(1)}M`
                      : `$${(value / 1000).toFixed(0)}k`
                  }
                />
                {trendTab === 'combined' && (
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="#6B6B75"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value: number) =>
                      value >= 1000 ? `${(value / 1000).toFixed(0)}k` : `${value}`
                    }
                  />
                )}
                <Tooltip content={<TrendTooltip />} />

                {(trendTab === 'revenue' || trendTab === 'combined') && (
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#ffffff"
                    strokeWidth={2}
                    fill="url(#revGrad)"
                    activeDot={{ r: 4, fill: '#ffffff', stroke: '#0A0A0A' }}
                  />
                )}

                {trendTab === 'revenue' && (
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="prevRevenue"
                    stroke="#6B6B75"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    fill="transparent"
                  />
                )}

                {trendTab === 'orders' && (
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="orders"
                    stroke="#10b981"
                    strokeWidth={2}
                    fill="url(#ordGrad)"
                    activeDot={{ r: 4, fill: '#10b981', stroke: '#0A0A0A' }}
                  />
                )}

                {trendTab === 'combined' && (
                  <Area
                    yAxisId="right"
                    type="monotone"
                    dataKey="orders"
                    stroke="#10b981"
                    strokeWidth={2}
                    fill="url(#ordGrad)"
                    activeDot={{ r: 4, fill: '#10b981', stroke: '#0A0A0A' }}
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Distribution Donut Chart */}
        <div className="xl:col-span-4 rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-white">
              Order Distribution
            </h3>
            <p className="mt-0.5 text-[12.5px] text-[#8E8E98]">
              Share by cuisine category
            </p>
          </div>

          <div className="relative my-3 h-[195px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distribution}
                  dataKey="orders"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={56}
                  outerRadius={80}
                  paddingAngle={3}
                  stroke="none"
                >
                  {distribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[11px] uppercase tracking-[0.06em] text-[#7B7B86]">
                Total
              </span>
              <span className="text-[18px] font-semibold text-white tabular-nums">
                {totalDistOrders.toLocaleString('en-US')}
              </span>
            </div>
          </div>

          <ul className="space-y-2 border-t border-white/[0.06] pt-3">
            {distribution.map((item) => (
              <li
                key={item.name}
                className="flex items-center justify-between text-[12.5px]"
              >
                <span className="flex items-center gap-2 text-[#D4D4DC] truncate">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate">{item.name}</span>
                </span>
                <span className="font-medium text-white tabular-nums shrink-0">
                  {item.share}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Hourly Peak Demand Bar Chart */}
      <div className="rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-white">
              Hourly Demand Cadence
            </h3>
            <p className="mt-0.5 text-[12.5px] text-[#8E8E98]">
              Order dispatch concentration across key dayparts
            </p>
          </div>
          <span className="text-[12px] font-medium text-emerald-400">
            Peak window: 18:00 – 21:00
          </span>
        </div>

        <div className="mt-4 h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={hourlyDemand}
              margin={{ top: 6, right: 8, left: -12, bottom: 0 }}
            >
              <CartesianGrid
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="hour"
                stroke="#6B6B75"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#6B6B75"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                content={<HourlyTooltip />}
              />
              <Bar
                dataKey="orders"
                radius={[6, 6, 0, 0]}
                maxBarSize={42}
              >
                {hourlyDemand.map((entry) => (
                  <Cell
                    key={entry.hour}
                    fill={
                      entry.hour === '18:00' || entry.hour === '20:00'
                        ? '#ffffff'
                        : '#27272a'
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
