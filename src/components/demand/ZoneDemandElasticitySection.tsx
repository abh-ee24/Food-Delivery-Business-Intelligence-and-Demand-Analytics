import { useState } from 'react';
import { Info, MapPin } from 'lucide-react';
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
  DeliveryZoneFilter,
  ZoneComparisonDatum,
  ZoneMapRegion,
} from '../../data/demandAnalyticsData';

interface ZoneDemandElasticitySectionProps {
  zones: ZoneMapRegion[];
  zoneComparison: ZoneComparisonDatum[];
}

interface ZoneTooltipPayload {
  value?: number;
  payload?: ZoneComparisonDatum;
}

function ZoneBarTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: ZoneTooltipPayload[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="rounded-[10px] border border-white/[0.12] bg-[#0F0F12] px-3 py-2 shadow-xl">
      <p className="text-[11.5px] font-medium text-[#8E8E98]">{item.zone}</p>
      <p className="mt-0.5 text-[12.5px] font-semibold text-white tabular-nums">
        {item.orders.toLocaleString('en-US')} orders ({item.displayValue})
      </p>
    </div>
  );
}

function getZoneFill(intensity: number, isSelected: boolean): string {
  if (isSelected) return '#2563eb';
  if (intensity >= 0.85) return '#1d4ed8';
  if (intensity >= 0.7) return '#0284c7';
  if (intensity >= 0.5) return '#0369a1';
  return '#1e3a5f';
}

export function ZoneDemandElasticitySection({
  zones,
  zoneComparison,
}: ZoneDemandElasticitySectionProps) {
  const [selectedZoneId, setSelectedZoneId] =
    useState<Exclude<DeliveryZoneFilter, 'all'>>('zone-a');

  const selectedZone =
    zones.find((z) => z.id === selectedZoneId) ?? zones[0];

  return (
    <section
      aria-label="Zone Demand Elasticity"
      className="flex flex-col justify-between rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-5"
    >
      <div>
        {/* Header */}
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-white/[0.08] bg-[#121215] text-teal-400">
            <MapPin className="h-4 w-4" strokeWidth={1.9} />
          </div>
          <div>
            <h3 className="text-[15.5px] font-semibold tracking-[-0.015em] text-white">
              2. Zone Demand Elasticity
            </h3>
            <p className="mt-0.5 text-[12.5px] text-[#8E8E98]">
              Understand demand across delivery zones and sensitivity to changes.
            </p>
          </div>
        </div>

        {/* Two visualizations */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* A. Illustrative Zone Demand Map */}
          <div className="md:col-span-6 rounded-[12px] border border-white/[0.06] bg-[#0E0E11] p-3.5 flex flex-col justify-between">
            <div className="relative overflow-hidden rounded-[9px] border border-white/[0.06] bg-[#090B10]">
              <svg
                viewBox="0 0 280 190"
                className="h-[172px] w-full select-none"
                role="img"
                aria-label="Illustrative delivery zone demand map"
              >
                {/* Background subtle grid */}
                <defs>
                  <pattern
                    id="zone-grid"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="rgba(255,255,255,0.03)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="280" height="190" fill="url(#zone-grid)" />

                {/* Zone D — West End (left outer) */}
                <g
                  onClick={() => setSelectedZoneId('zone-d')}
                  className="cursor-pointer transition-opacity hover:opacity-95"
                >
                  <polygon
                    points="18,38 92,24 102,88 74,148 22,136"
                    fill={getZoneFill(
                      zones[3]?.intensity ?? 0.4,
                      selectedZoneId === 'zone-d'
                    )}
                    stroke={selectedZoneId === 'zone-d' ? '#ffffff' : '#090B10'}
                    strokeWidth={selectedZoneId === 'zone-d' ? 2 : 1.5}
                  />
                  <text
                    x="56"
                    y="92"
                    textAnchor="middle"
                    fill="#E4E4EC"
                    fontSize="10"
                    fontWeight="600"
                  >
                    Zone D
                  </text>
                </g>

                {/* Zone B — Midtown (top right) */}
                <g
                  onClick={() => setSelectedZoneId('zone-b')}
                  className="cursor-pointer transition-opacity hover:opacity-95"
                >
                  <polygon
                    points="92,24 218,22 248,78 178,94 102,88"
                    fill={getZoneFill(
                      zones[1]?.intensity ?? 0.78,
                      selectedZoneId === 'zone-b'
                    )}
                    stroke={selectedZoneId === 'zone-b' ? '#ffffff' : '#090B10'}
                    strokeWidth={selectedZoneId === 'zone-b' ? 2 : 1.5}
                  />
                  <text
                    x="170"
                    y="58"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="10"
                    fontWeight="600"
                  >
                    Zone B
                  </text>
                </g>

                {/* Zone C — Eastside (bottom right) */}
                <g
                  onClick={() => setSelectedZoneId('zone-c')}
                  className="cursor-pointer transition-opacity hover:opacity-95"
                >
                  <polygon
                    points="178,94 248,78 260,152 168,168 134,132"
                    fill={getZoneFill(
                      zones[2]?.intensity ?? 0.58,
                      selectedZoneId === 'zone-c'
                    )}
                    stroke={selectedZoneId === 'zone-c' ? '#ffffff' : '#090B10'}
                    strokeWidth={selectedZoneId === 'zone-c' ? 2 : 1.5}
                  />
                  <text
                    x="206"
                    y="128"
                    textAnchor="middle"
                    fill="#E4E4EC"
                    fontSize="10"
                    fontWeight="600"
                  >
                    Zone C
                  </text>
                </g>

                {/* Zone A — Downtown Core (central high-demand hub) */}
                <g
                  onClick={() => setSelectedZoneId('zone-a')}
                  className="cursor-pointer transition-opacity hover:opacity-95"
                >
                  <polygon
                    points="102,88 178,94 168,168 74,148"
                    fill={getZoneFill(
                      zones[0]?.intensity ?? 1,
                      selectedZoneId === 'zone-a'
                    )}
                    stroke={selectedZoneId === 'zone-a' ? '#ffffff' : '#93c5fd'}
                    strokeWidth={selectedZoneId === 'zone-a' ? 2.2 : 1.4}
                  />
                  <circle cx="128" cy="122" r="3.5" fill="#ffffff" />
                  <text
                    x="128"
                    y="140"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Zone A
                  </text>
                </g>
              </svg>

              {/* Floating selected zone tooltip/label */}
              {selectedZone && (
                <div className="border-t border-white/[0.06] bg-[#121216] px-3 py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-white truncate">
                      {selectedZone.name} · {selectedZone.subtitle}
                    </p>
                    <p className="text-[11px] text-[#8E8E98] truncate">
                      {selectedZone.elasticity}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[11.5px] font-semibold text-blue-400 tabular-nums">
                    {selectedZone.orders.toLocaleString('en-US')} orders
                  </span>
                </div>
              )}
            </div>

            {/* Quick zone pills for keyboard/touch selection */}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {zones.map((z) => {
                const active = z.id === selectedZoneId;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setSelectedZoneId(z.id)}
                    className={`rounded-[7px] px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-[#0A0A0A]'
                        : 'border border-white/[0.08] bg-[#141418] text-[#8E8E98] hover:text-white'
                    }`}
                  >
                    {z.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* B. Zone Comparison Bar Chart */}
          <div className="md:col-span-6 rounded-[12px] border border-white/[0.06] bg-[#0E0E11] p-3.5 flex flex-col justify-between">
            <div>
              <h4 className="text-[13px] font-semibold text-white">
                Zone Comparison
              </h4>
              <p className="text-[11.5px] text-[#7B7B86]">
                Order volume across delivery zones
              </p>
            </div>

            <div className="mt-2 h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={zoneComparison}
                  margin={{ top: 20, right: 8, left: -16, bottom: 0 }}
                >
                  <CartesianGrid
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="zone"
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
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                    content={<ZoneBarTooltip />}
                  />
                  <Bar
                    dataKey="orders"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={42}
                    onClick={(data) => {
                      const id = (data as unknown as ZoneComparisonDatum)?.id;
                      if (id) setSelectedZoneId(id);
                    }}
                    className="cursor-pointer"
                  >
                    {zoneComparison.map((entry) => (
                      <Cell
                        key={entry.id}
                        fill={
                          entry.id === selectedZoneId ? '#2563eb' : '#38bdf8'
                        }
                      />
                    ))}
                    <LabelList
                      dataKey="displayValue"
                      position="top"
                      fill="#ffffff"
                      fontSize={11.5}
                      fontWeight={600}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom information callout */}
      <div className="mt-4 flex items-center gap-2.5 rounded-[10px] border border-blue-500/20 bg-blue-500/10 px-3.5 py-2.5 text-[12.5px] text-[#D4D4DC]">
        <Info className="h-4 w-4 shrink-0 text-blue-400" />
        <span>
          Demand in <strong className="font-semibold text-white">Zone A</strong> shows high sensitivity to delivery fee changes (+18%).
        </span>
      </div>
    </section>
  );
}
