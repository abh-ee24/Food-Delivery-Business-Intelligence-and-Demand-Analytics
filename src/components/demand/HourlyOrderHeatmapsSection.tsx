import { useMemo, useState } from 'react';
import { Flame, Lightbulb, TrendingUp } from 'lucide-react';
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
import {
  HEATMAP_DAYS,
  HEATMAP_HOURS,
  type HeatmapCell,
  type WeekdayWeekendDatum,
} from '../../data/demandAnalyticsData';

type HeatmapViewMode = 'heatmap' | 'chart';

interface HourlyOrderHeatmapsSectionProps {
  heatmap: HeatmapCell[];
  weekdayWeekend: WeekdayWeekendDatum[];
}

function getHeatmapCellColor(intensity: number): string {
  if (intensity >= 0.85) return '#1d4ed8'; // deep peak blue
  if (intensity >= 0.7) return '#2563eb';
  if (intensity >= 0.55) return '#3b82f6';
  if (intensity >= 0.4) return '#0284c7';
  if (intensity >= 0.25) return '#0369a1';
  if (intensity >= 0.14) return '#1e3a5f';
  return '#141c2b';
}

interface BarTooltipPayloadItem {
  value?: number;
  payload?: { label?: string; hour?: string; orders?: number };
}

function SimpleBarTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: BarTooltipPayloadItem[];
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

export function HourlyOrderHeatmapsSection({
  heatmap,
  weekdayWeekend,
}: HourlyOrderHeatmapsSectionProps) {
  const [viewMode, setViewMode] = useState<HeatmapViewMode>('heatmap');
  const [hoveredCell, setHoveredCell] = useState<HeatmapCell | null>(null);

  const cellMap = useMemo(() => {
    const map = new Map<string, HeatmapCell>();
    for (const cell of heatmap) {
      map.set(`${cell.day}-${cell.hour}`, cell);
    }
    return map;
  }, [heatmap]);

  const hourlyAggregated = useMemo(() => {
    return HEATMAP_HOURS.map((hour) => {
      const total = HEATMAP_DAYS.reduce((sum, day) => {
        const cell = cellMap.get(`${day}-${hour}`);
        return sum + (cell ? cell.orders : 0);
      }, 0);
      return {
        hour,
        orders: Math.round(total / HEATMAP_DAYS.length),
      };
    });
  }, [cellMap]);

  return (
    <section
      aria-label="Hourly Order Heatmaps"
      className="rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5"
    >
      {/* Card Header + Toggle */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#121215] text-emerald-400">
            <Flame className="h-4 w-4" strokeWidth={1.9} />
          </div>
          <div>
            <h3 className="text-[15.5px] font-semibold tracking-[-0.015em] text-white">
              1. Hourly Order Heatmaps
            </h3>
            <p className="mt-0.5 text-[12.5px] text-[#8E8E98]">
              Identify when and where demand peaks throughout the week.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Heatmap visualization mode"
          className="inline-flex self-start rounded-[10px] border border-white/[0.08] bg-[#121215] p-1"
        >
          {(
            [
              { id: 'heatmap', label: 'Heatmap' },
              { id: 'chart', label: 'Chart' },
            ] as { id: HeatmapViewMode; label: string }[]
          ).map((tab) => {
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setViewMode(tab.id)}
                className={`rounded-[7px] px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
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

      {/* Body: 3-part layout */}
      <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Part A: Hourly Heatmap or Hourly Chart */}
        <div className="xl:col-span-6 rounded-[12px] border border-white/[0.06] bg-[#0E0E11] p-4">
          {viewMode === 'heatmap' ? (
            <div>
              <div className="overflow-x-auto">
                <div className="min-w-[440px]">
                  {/* Column headers */}
                  <div className="mb-2 grid grid-cols-[44px_repeat(8,minmax(0,1fr))] gap-1.5">
                    <div />
                    {HEATMAP_HOURS.map((hour) => (
                      <div
                        key={hour}
                        className="text-center text-[11px] font-medium text-[#7B7B86]"
                      >
                        {hour}
                      </div>
                    ))}
                  </div>

                  {/* Rows */}
                  <div className="space-y-1.5">
                    {HEATMAP_DAYS.map((day) => (
                      <div
                        key={day}
                        className="grid grid-cols-[44px_repeat(8,minmax(0,1fr))] items-center gap-1.5"
                      >
                        <span className="text-[11.5px] font-medium text-[#8E8E98]">
                          {day}
                        </span>
                        {HEATMAP_HOURS.map((hour) => {
                          const cell = cellMap.get(`${day}-${hour}`);
                          if (!cell) return null;
                          const isHovered =
                            hoveredCell?.day === cell.day &&
                            hoveredCell?.hour === cell.hour;

                          return (
                            <button
                              key={`${day}-${hour}`}
                              type="button"
                              onMouseEnter={() => setHoveredCell(cell)}
                              onMouseLeave={() => setHoveredCell(null)}
                              onFocus={() => setHoveredCell(cell)}
                              onBlur={() => setHoveredCell(null)}
                              aria-label={`${cell.day} ${cell.hour}: ${cell.orders.toLocaleString('en-US')} orders`}
                              className={`h-7 w-full rounded-[5px] transition-transform duration-100 focus:outline-none cursor-pointer ${
                                isHovered
                                  ? 'ring-2 ring-white/80 scale-[1.04]'
                                  : 'hover:ring-1 hover:ring-white/40'
                              }`}
                              style={{
                                backgroundColor: getHeatmapCellColor(cell.intensity),
                              }}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Legend + Interactive Readout */}
              <div className="mt-4 flex flex-col gap-2 border-t border-white/[0.06] pt-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-[11px] text-[#7B7B86]">
                  <span>Low Demand</span>
                  <div
                    aria-hidden="true"
                    className="h-2.5 w-32 rounded-full bg-gradient-to-r from-[#141c2b] via-[#0284c7] to-[#1d4ed8]"
                  />
                  <span>High Demand</span>
                </div>

                <p className="text-[11.5px] text-[#C4C4CE] tabular-nums min-h-[18px]">
                  {hoveredCell ? (
                    <>
                      <span className="font-semibold text-white">
                        {hoveredCell.day} · {hoveredCell.hour}
                      </span>{' '}
                      — {hoveredCell.orders.toLocaleString('en-US')} orders
                    </>
                  ) : (
                    <span className="text-[#7B7B86]">
                      Hover any cell to inspect order volume
                    </span>
                  )}
                </p>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[12px] font-medium text-[#8E8E98]">
                  Average Hourly Order Cadence
                </span>
                <span className="text-[11.5px] font-medium text-blue-400">
                  Peak: 6 PM – 9 PM
                </span>
              </div>
              <div className="h-[238px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={hourlyAggregated}
                    margin={{ top: 10, right: 8, left: -14, bottom: 0 }}
                  >
                    <CartesianGrid
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="hour"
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
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                      content={<SimpleBarTooltip />}
                    />
                    <Bar dataKey="orders" radius={[6, 6, 0, 0]} maxBarSize={36}>
                      {hourlyAggregated.map((entry) => (
                        <Cell
                          key={entry.hour}
                          fill={
                            entry.hour === '6 PM' || entry.hour === '9 PM'
                              ? '#2563eb'
                              : '#1e3a5f'
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>

        {/* Part B: Key Insights Panel */}
        <div className="xl:col-span-3 rounded-[12px] border border-white/[0.06] bg-[#0E0E11] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-[8px] border border-amber-500/20 bg-amber-500/10 text-amber-400">
                <Lightbulb className="h-3.5 w-3.5" />
              </div>
              <h4 className="text-[13.5px] font-semibold text-white">
                Key Insights
              </h4>
            </div>

            <ul className="mt-4 space-y-3.5 text-[12.5px] leading-relaxed text-[#C4C4CE]">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                <span>
                  Peak demand occurs between{' '}
                  <strong className="font-semibold text-white">7 PM – 10 PM</strong>,
                  especially on <strong className="font-semibold text-white">Fri &amp; Sat</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>
                  Order volume is{' '}
                  <strong className="font-semibold text-white">35% higher</strong>{' '}
                  during weekends.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                <span>
                  Midday demand is{' '}
                  <strong className="font-semibold text-white">moderate</strong>{' '}
                  across most days.
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-[9px] border border-white/[0.06] bg-[#141418] px-3 py-2 text-[11.5px] text-[#8E8E98]">
            <TrendingUp className="h-3.5 w-3.5 shrink-0 text-blue-400" />
            <span>Courier staging recommended by 6:30 PM</span>
          </div>
        </div>

        {/* Part C: Weekday vs Weekend Chart */}
        <div className="xl:col-span-3 rounded-[12px] border border-white/[0.06] bg-[#0E0E11] p-4 flex flex-col justify-between">
          <div>
            <h4 className="text-[13.5px] font-semibold text-white">
              Weekday vs Weekend
            </h4>
            <p className="mt-0.5 text-[11.5px] text-[#7B7B86]">
              Average daily order volume
            </p>
          </div>

          <div className="mt-3 h-[215px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={weekdayWeekend}
                margin={{ top: 20, right: 8, left: -16, bottom: 0 }}
              >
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
                  stroke="#6B6B75"
                  fontSize={11.5}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                  content={<SimpleBarTooltip />}
                />
                <Bar dataKey="orders" radius={[6, 6, 0, 0]} maxBarSize={54}>
                  {weekdayWeekend.map((entry) => (
                    <Cell key={entry.label} fill={entry.fill} />
                  ))}
                  <LabelList
                    dataKey="orders"
                    position="top"
                    fill="#ffffff"
                    fontSize={12}
                    fontWeight={600}
                    formatter={(val: unknown) =>
                      typeof val === 'number' ? val.toLocaleString('en-US') : String(val ?? '')
                    }
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
