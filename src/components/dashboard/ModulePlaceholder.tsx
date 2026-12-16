import { ArrowLeft, Layers } from 'lucide-react';
import type { NavSectionId } from '../../data/dashboardData';

const MODULE_DESCRIPTIONS: Record<
  Exclude<NavSectionId, 'dashboard'>,
  { title: string; summary: string; metrics: string[] }
> = {
  demand: {
    title: 'Demand Analytics',
    summary:
      'Granular order-heatmaps, daypart elasticity, and promo-driven demand spikes across delivery zones.',
    metrics: ['Hourly order heatmaps', 'Zone demand elasticity', 'Promo conversion lift'],
  },
  customers: {
    title: 'Customer Analytics',
    summary:
      'Cohort retention curves, subscriber vs. guest repeat frequency, and lifetime value segmentation.',
    metrics: ['30/60/90-day retention', 'Churn risk cohorts', 'Basket frequency tiers'],
  },
  restaurants: {
    title: 'Restaurant Analytics',
    summary:
      'Merchant prep-time SLA adherence, menu item velocity, and kitchen bottleneck diagnostics.',
    metrics: ['Prep-time distribution', 'Top SKU margin mix', 'Merchant SLA scorecards'],
  },
  delivery: {
    title: 'Delivery Analytics',
    summary:
      'Courier dispatch latency, batching efficiency, and last-mile on-time arrival performance.',
    metrics: ['Dispatch-to-pickup time', 'Courier utilization', 'Zone SLA compliance'],
  },
  forecasting: {
    title: 'Demand Forecasting',
    summary:
      '7-day and 30-day predictive order volume models for courier shift planning and partner staffing.',
    metrics: ['Weekend surge projections', 'Weather impact factors', 'Zone capacity alerts'],
  },
  reports: {
    title: 'Reports',
    summary:
      'Scheduled executive summaries, merchant settlement ledgers, and exportable CSV/PDF packs.',
    metrics: ['Weekly GMV ledger', 'Partner payout statements', 'SLA audit exports'],
  },
  settings: {
    title: 'Settings',
    summary:
      'Workspace preferences, alert thresholds, delivery zone definitions, and team access controls.',
    metrics: ['SLA alert thresholds', 'Zone boundary rules', 'Notification preferences'],
  },
};

interface ModulePlaceholderProps {
  section: Exclude<NavSectionId, 'dashboard'>;
  onBackToDashboard: () => void;
}

export function ModulePlaceholder({
  section,
  onBackToDashboard,
}: ModulePlaceholderProps) {
  const info = MODULE_DESCRIPTIONS[section];

  return (
    <section className="rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] p-6 sm:p-8">
      <div className="max-w-[600px]">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/[0.1] bg-[#121215] text-white">
          <Layers className="h-5 w-5" />
        </div>

        <p className="mt-4 text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#7B7B86]">
          Module Foundation Ready
        </p>
        <h2 className="mt-1 text-[22px] font-semibold tracking-[-0.025em] text-white">
          {info.title}
        </h2>
        <p className="mt-2 text-[14px] text-[#8E8E98] leading-relaxed">
          {info.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {info.metrics.map((metric) => (
            <span
              key={metric}
              className="rounded-full border border-white/[0.08] bg-[#121215] px-3 py-1 text-[12px] text-[#D4D4DC]"
            >
              {metric}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onBackToDashboard}
          className="mt-6 inline-flex h-10 items-center gap-2 rounded-[10px] bg-white px-4 text-[13px] font-semibold text-[#0A0A0A] transition-colors hover:bg-[#EAEAEF] active:scale-[0.99] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Dashboard Overview
        </button>
      </div>
    </section>
  );
}
