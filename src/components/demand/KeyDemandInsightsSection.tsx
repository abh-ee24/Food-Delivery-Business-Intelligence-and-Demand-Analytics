import { CheckCircle2, Clock, Lightbulb, MapPin, Tag, TrendingUp } from 'lucide-react';

const KEY_DEMAND_INSIGHTS = [
  {
    id: 'evening-hours',
    icon: Clock,
    text: (
      <>
        <strong className="font-semibold text-white">Evening hours (7–10 PM)</strong>{' '}
        drive the highest demand across most zones.
      </>
    ),
  },
  {
    id: 'zone-a',
    icon: MapPin,
    text: (
      <>
        <strong className="font-semibold text-white">Zone A consistently</strong>{' '}
        shows strong order volume.
      </>
    ),
  },
  {
    id: 'promotions',
    icon: Tag,
    text: (
      <>
        Promotions can increase conversion by{' '}
        <strong className="font-semibold text-white">up to 21%</strong>.
      </>
    ),
  },
  {
    id: 'weekend-demand',
    icon: TrendingUp,
    text: (
      <>
        Weekend demand is{' '}
        <strong className="font-semibold text-white">~50% higher</strong> than
        weekday demand.
      </>
    ),
  },
];

export function KeyDemandInsightsSection() {
  return (
    <section
      aria-label="Key Demand Insights"
      className="flex flex-col justify-between rounded-[14px] border border-amber-500/25 bg-gradient-to-br from-[#17130A] via-[#0E0D0B] to-[#0A0A0A] p-5"
    >
      <div>
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] border border-amber-500/30 bg-amber-500/15 text-amber-400">
            <Lightbulb className="h-4 w-4" strokeWidth={1.9} />
          </div>
          <div>
            <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-white">
              Key Demand Insights
            </h3>
            <p className="text-[11.5px] text-amber-200/70">
              Actionable demand takeaways
            </p>
          </div>
        </div>

        <ul className="mt-4 space-y-3">
          {KEY_DEMAND_INSIGHTS.map((insight) => (
            <li
              key={insight.id}
              className="flex items-start gap-2.5 rounded-[10px] border border-white/[0.06] bg-black/30 px-3 py-2.5 text-[12.5px] leading-relaxed text-[#D4D4DC]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>{insight.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
