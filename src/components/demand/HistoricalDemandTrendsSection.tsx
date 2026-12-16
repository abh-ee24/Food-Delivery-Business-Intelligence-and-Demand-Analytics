import { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  HistoricalPeriod,
  HistoricalTrendPoint,
} from '../../data/demandAnalyticsData';

interface HistoricalDemandTrendsSectionProps {
  historicalTrends: Record<HistoricalPeriod, HistoricalTrendPoint[]>;
}

interface TrendTooltipPayload {
  value?: number;
}

function HistoricalTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TrendTooltipPayload[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const val = payload[0]?.value;

  return (
    <div className="rounded-[10px] border border-white/[0.12] bg-[#0F0F12] px-3 py-2 shadow-xl">
      <p className="text-[11.5px] font-medium text-[#8E8E98]">{label}</p>
      <p className="mt-0.5 text-[12.5px] font-semibold text-white tabular-nums">
        {typeof val === 'number' ? `${val.toLocaleString('en-US')} orders` : ''}
      </p>
    </div>
  );
}

export function HistoricalDemandTrendsSection({
  historicalTrends,
}: HistoricalDemandTrendsSectionProps) {
  const [period, setPeriod] = useState<HistoricalPeriod>('daily');
  const data = historicalTrends[period];

  return (
    <section
      aria-label="Historical Demand Trends"
      className="flex flex-col justify-between rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] border border-white/[0.08] bg-[#121215] text-blue-400">
            <TrendingUp className="h-4 w-4" strokeWidth={1.9} />
          </div>
          <div>
            <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-white">
              4. Historical Demand Trends
            </h3>
            <p className="mt-0.5 text-[12px] text-[#8E8E98]">
              Explore long-term demand patterns.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Historical trend period"
          className="inline-flex self-start rounded-[9px] border border-white/[0.08] bg-[#121215] p-1"
        >
          {(
            [
              { id: 'daily', label: 'Daily' },
              { id: 'weekly', label: 'Weekly' },
              { id: 'monthly', label: 'Monthly' },
            ] as { id: HistoricalPeriod; label: string }[]
          ).map((tab) => {
            const active = period === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPeriod(tab.id)}
                className={`rounded-[6px] px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#0A0A0A] shadow-xs'
                    : 'text-[#8E8E98] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 h-[210px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 12, left: -14, bottom: 0 }}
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
              tickFormatter={(v: number) =>
                v >= 1000 ? `${(v / 1000).toFixed(1)}K` : `${v}`
              }
            />
            <Tooltip content={<HistoricalTooltip />} />
            <Line
              type="monotone"
              dataKey="orders"
              stroke="#3b82f6"
              strokeWidth={2.2}
              dot={{ r: 3.5, fill: '#3b82f6', stroke: '#0A0A0A', strokeWidth: 1.5 }}
              activeDot={{ r: 5, fill: '#ffffff', stroke: '#3b82f6', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
