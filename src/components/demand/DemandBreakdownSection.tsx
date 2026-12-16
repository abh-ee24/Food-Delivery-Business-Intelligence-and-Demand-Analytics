import { PieChart as PieChartIcon } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { CategoryBreakdownItem } from '../../data/demandAnalyticsData';

interface DemandBreakdownSectionProps {
  breakdown: CategoryBreakdownItem[];
}

interface PieTooltipPayload {
  payload?: CategoryBreakdownItem;
}

function BreakdownTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: PieTooltipPayload[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="rounded-[10px] border border-white/[0.12] bg-[#0F0F12] px-3 py-2 shadow-xl">
      <p className="text-[11.5px] font-medium text-[#8E8E98]">{item.name}</p>
      <p className="mt-0.5 text-[12.5px] font-semibold text-white tabular-nums">
        {item.share.toFixed(1)}% ({item.orders.toLocaleString('en-US')} orders)
      </p>
    </div>
  );
}

export function DemandBreakdownSection({
  breakdown,
}: DemandBreakdownSectionProps) {
  return (
    <section
      aria-label="Demand Breakdown"
      className="flex flex-col justify-between rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5"
    >
      <div className="flex items-start gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] border border-white/[0.08] bg-[#121215] text-emerald-400">
          <PieChartIcon className="h-4 w-4" strokeWidth={1.9} />
        </div>
        <div>
          <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-white">
            5. Demand Breakdown
          </h3>
          <p className="mt-0.5 text-[12px] text-[#8E8E98]">
            Order share by food category
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
        <div className="h-[185px] w-[185px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={breakdown}
                dataKey="share"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={44}
                outerRadius={76}
                paddingAngle={3}
                stroke="none"
              >
                {breakdown.map((item) => (
                  <Cell key={item.key} fill={item.color} />
                ))}
              </Pie>
              <Tooltip content={<BreakdownTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <ul className="w-full flex-1 space-y-2.5">
          {breakdown.map((item) => (
            <li
              key={item.key}
              className="flex items-center justify-between gap-2 rounded-[8px] border border-white/[0.05] bg-[#101014] px-3 py-2 text-[12.5px]"
            >
              <span className="flex items-center gap-2 text-[#D4D4DC] truncate">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate font-medium">{item.name}</span>
              </span>
              <span className="font-semibold text-white tabular-nums shrink-0">
                {item.share.toFixed(1)}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
