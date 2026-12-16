export type NavSectionId =
  | 'dashboard'
  | 'demand'
  | 'customers'
  | 'restaurants'
  | 'delivery'
  | 'forecasting'
  | 'reports'
  | 'settings';

export type DateRangeKey = '7d' | '30d' | '90d' | 'ytd';

export type ZoneFilter = 'all' | 'downtown' | 'midtown' | 'eastside' | 'west-end';

export interface KpiMetric {
  id: 'orders' | 'revenue' | 'aov' | 'cancellation';
  label: string;
  value: string;
  delta: string;
  deltaLabel: string;
  trend: 'up' | 'down';
  isPositive: boolean;
  subtitle: string;
}

export interface TrendPoint {
  label: string;
  revenue: number;
  orders: number;
  prevRevenue: number;
}

export interface DistributionItem {
  name: string;
  orders: number;
  share: number;
  color: string;
}

export interface HourlyDemandPoint {
  hour: string;
  orders: number;
  onTimeRate: number;
}

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  category: 'order' | 'alert' | 'partner' | 'report';
}

export interface RestaurantSummary {
  id: string;
  name: string;
  cuisine: string;
  zone: string;
  orders: number;
  revenue: number;
  avgPrepMins: number;
  rating: number;
  growth: string;
}

export interface BusinessInsight {
  id: string;
  title: string;
  summary: string;
  impact: string;
  tone: 'positive' | 'warning' | 'neutral';
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
}

export const DATE_RANGE_OPTIONS: { key: DateRangeKey; label: string; shortLabel: string }[] = [
  { key: '7d', label: 'Last 7 days', shortLabel: '7D' },
  { key: '30d', label: 'Last 30 days', shortLabel: '30D' },
  { key: '90d', label: 'Last 90 days', shortLabel: '90D' },
  { key: 'ytd', label: 'Year to date', shortLabel: 'YTD' },
];

export const ZONE_FILTER_OPTIONS: { key: ZoneFilter; label: string }[] = [
  { key: 'all', label: 'All Zones' },
  { key: 'downtown', label: 'Downtown' },
  { key: 'midtown', label: 'Midtown' },
  { key: 'eastside', label: 'Eastside' },
  { key: 'west-end', label: 'West End' },
];

const ZONE_MULTIPLIERS: Record<ZoneFilter, number> = {
  all: 1,
  downtown: 0.34,
  midtown: 0.27,
  eastside: 0.21,
  'west-end': 0.18,
};

const RANGE_BASE: Record<
  DateRangeKey,
  {
    orders: number;
    ordersDelta: string;
    revenue: number;
    revenueDelta: string;
    aov: number;
    aovDelta: string;
    cancellation: number;
    cancellationDelta: string;
    deltaLabel: string;
    trends: TrendPoint[];
  }
> = {
  '7d': {
    orders: 12480,
    ordersDelta: '+8.2%',
    revenue: 368420,
    revenueDelta: '+10.6%',
    aov: 29.52,
    aovDelta: '+2.2%',
    cancellation: 2.1,
    cancellationDelta: '-0.4%',
    deltaLabel: 'vs prior 7 days',
    trends: [
      { label: 'Mon', revenue: 44200, orders: 1510, prevRevenue: 40800 },
      { label: 'Tue', revenue: 46800, orders: 1605, prevRevenue: 43100 },
      { label: 'Wed', revenue: 49500, orders: 1690, prevRevenue: 45200 },
      { label: 'Thu', revenue: 52100, orders: 1765, prevRevenue: 47800 },
      { label: 'Fri', revenue: 61400, orders: 2040, prevRevenue: 54900 },
      { label: 'Sat', revenue: 64220, orders: 2140, prevRevenue: 57600 },
      { label: 'Sun', revenue: 50200, orders: 1730, prevRevenue: 46100 },
    ],
  },
  '30d': {
    orders: 48920,
    ordersDelta: '+12.4%',
    revenue: 1428650,
    revenueDelta: '+15.8%',
    aov: 29.2,
    aovDelta: '+3.1%',
    cancellation: 2.4,
    cancellationDelta: '-0.6%',
    deltaLabel: 'vs prior 30 days',
    trends: [
      { label: 'Wk 1', revenue: 312400, orders: 10840, prevRevenue: 274000 },
      { label: 'Wk 2', revenue: 338900, orders: 11650, prevRevenue: 291200 },
      { label: 'Wk 3', revenue: 364250, orders: 12420, prevRevenue: 314500 },
      { label: 'Wk 4', revenue: 413100, orders: 14010, prevRevenue: 353800 },
    ],
  },
  '90d': {
    orders: 141350,
    ordersDelta: '+14.9%',
    revenue: 4096800,
    revenueDelta: '+18.2%',
    aov: 28.98,
    aovDelta: '+2.9%',
    cancellation: 2.6,
    cancellationDelta: '-0.5%',
    deltaLabel: 'vs prior 90 days',
    trends: [
      { label: 'Month 1', revenue: 1218000, orders: 42300, prevRevenue: 1042000 },
      { label: 'Month 2', revenue: 1354200, orders: 46850, prevRevenue: 1148000 },
      { label: 'Month 3', revenue: 1524600, orders: 52200, prevRevenue: 1276000 },
    ],
  },
  ytd: {
    orders: 518400,
    ordersDelta: '+21.3%',
    revenue: 15189120,
    revenueDelta: '+24.7%',
    aov: 29.3,
    aovDelta: '+2.8%',
    cancellation: 2.5,
    cancellationDelta: '-0.8%',
    deltaLabel: 'vs same period last year',
    trends: [
      { label: 'Jan', revenue: 1080000, orders: 37400, prevRevenue: 880000 },
      { label: 'Feb', revenue: 1125000, orders: 38600, prevRevenue: 912000 },
      { label: 'Mar', revenue: 1240000, orders: 42500, prevRevenue: 995000 },
      { label: 'Apr', revenue: 1218000, orders: 41700, prevRevenue: 984000 },
      { label: 'May', revenue: 1312000, orders: 44800, prevRevenue: 1052000 },
      { label: 'Jun', revenue: 1348000, orders: 46000, prevRevenue: 1089000 },
      { label: 'Jul', revenue: 1295000, orders: 44100, prevRevenue: 1044000 },
      { label: 'Aug', revenue: 1364000, orders: 46500, prevRevenue: 1098000 },
      { label: 'Sep', revenue: 1410000, orders: 48100, prevRevenue: 1135000 },
      { label: 'Oct', revenue: 1458000, orders: 49600, prevRevenue: 1172000 },
      { label: 'Nov', revenue: 1624000, orders: 55100, prevRevenue: 1298000 },
      { label: 'Dec', revenue: 1715120, orders: 58000, prevRevenue: 1362000 },
    ],
  },
};

export function getDashboardKpis(range: DateRangeKey, zone: ZoneFilter): KpiMetric[] {
  const base = RANGE_BASE[range];
  const factor = ZONE_MULTIPLIERS[zone];
  const orders = Math.round(base.orders * factor);
  const revenue = Math.round(base.revenue * factor);
  const zoneAovOffset =
    zone === 'downtown' ? 1.45 : zone === 'midtown' ? 0.65 : zone === 'eastside' ? -0.9 : zone === 'west-end' ? -0.4 : 0;
  const aov = Number((base.aov + zoneAovOffset).toFixed(2));
  const cancelOffset =
    zone === 'downtown' ? 0.2 : zone === 'eastside' ? -0.3 : zone === 'west-end' ? -0.1 : 0;
  const cancellation = Number((base.cancellation + cancelOffset).toFixed(1));

  return [
    {
      id: 'orders',
      label: 'Total Orders',
      value: orders.toLocaleString('en-US'),
      delta: base.ordersDelta,
      deltaLabel: base.deltaLabel,
      trend: 'up',
      isPositive: true,
      subtitle: 'Completed & in-transit deliveries',
    },
    {
      id: 'revenue',
      label: 'Total Revenue',
      value: `$${revenue.toLocaleString('en-US')}`,
      delta: base.revenueDelta,
      deltaLabel: base.deltaLabel,
      trend: 'up',
      isPositive: true,
      subtitle: 'Gross merchandise order value',
    },
    {
      id: 'aov',
      label: 'Average Order Value',
      value: `$${aov.toFixed(2)}`,
      delta: base.aovDelta,
      deltaLabel: base.deltaLabel,
      trend: 'up',
      isPositive: true,
      subtitle: 'Net basket size before tips',
    },
    {
      id: 'cancellation',
      label: 'Cancellation Rate',
      value: `${cancellation.toFixed(1)}%`,
      delta: base.cancellationDelta,
      deltaLabel: base.deltaLabel,
      trend: 'down',
      isPositive: true,
      subtitle: 'Merchant & courier-side cancels',
    },
  ];
}

export function getTrendSeries(range: DateRangeKey, zone: ZoneFilter): TrendPoint[] {
  const factor = ZONE_MULTIPLIERS[zone];
  return RANGE_BASE[range].trends.map((point) => ({
    label: point.label,
    revenue: Math.round(point.revenue * factor),
    orders: Math.round(point.orders * factor),
    prevRevenue: Math.round(point.prevRevenue * factor),
  }));
}

export function getCategoryDistribution(zone: ZoneFilter): DistributionItem[] {
  const factor = ZONE_MULTIPLIERS[zone];
  const base: DistributionItem[] = [
    { name: 'Fast Casual & Bowls', orders: 15654, share: 32, color: '#ffffff' },
    { name: 'Burgers & Grill', orders: 11740, share: 24, color: '#10b981' },
    { name: 'Pizza & Italian', orders: 9295, share: 19, color: '#38bdf8' },
    { name: 'Asian & Ramen', orders: 7338, share: 15, color: '#f59e0b' },
    { name: 'Bakery & Coffee', orders: 4893, share: 10, color: '#71717a' },
  ];

  return base.map((item) => ({
    ...item,
    orders: Math.round(item.orders * factor),
  }));
}

export function getHourlyDemand(zone: ZoneFilter): HourlyDemandPoint[] {
  const factor = ZONE_MULTIPLIERS[zone];
  const base: HourlyDemandPoint[] = [
    { hour: '08:00', orders: 420, onTimeRate: 97 },
    { hour: '10:00', orders: 680, onTimeRate: 96 },
    { hour: '12:00', orders: 2140, onTimeRate: 92 },
    { hour: '14:00', orders: 1380, onTimeRate: 95 },
    { hour: '16:00', orders: 990, onTimeRate: 96 },
    { hour: '18:00', orders: 2490, onTimeRate: 91 },
    { hour: '20:00', orders: 2780, onTimeRate: 89 },
    { hour: '22:00', orders: 1240, onTimeRate: 94 },
  ];
  return base.map((point) => ({
    ...point,
    orders: Math.round(point.orders * factor),
  }));
}

export const RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: 'act-1',
    title: 'Dinner peak SLA threshold reached',
    detail: 'Downtown courier utilization hit 94% between 19:30 and 20:15.',
    timestamp: '12 mins ago',
    category: 'alert',
  },
  {
    id: 'act-2',
    title: 'Weekly settlement batch completed',
    detail: '142 restaurant partners settled ($284,910 total payout).',
    timestamp: '48 mins ago',
    category: 'report',
  },
  {
    id: 'act-3',
    title: 'New flagship partner onboarded',
    detail: 'Katsu & Co. (Midtown) went live with 18-min prep SLA.',
    timestamp: '2 hours ago',
    category: 'partner',
  },
  {
    id: 'act-4',
    title: 'Bundle promo lifted AOV',
    detail: 'Family dinner combo campaign drove +$4.10 basket uplift.',
    timestamp: '5 hours ago',
    category: 'order',
  },
];

export const TOP_RESTAURANTS: RestaurantSummary[] = [
  {
    id: 'rest-1',
    name: 'Nori & Grain Kitchen',
    cuisine: 'Japanese Bowls',
    zone: 'Downtown',
    orders: 3420,
    revenue: 112860,
    avgPrepMins: 14,
    rating: 4.9,
    growth: '+18.4%',
  },
  {
    id: 'rest-2',
    name: 'Ember Woodfire Pizza',
    cuisine: 'Artisan Pizza',
    zone: 'Midtown',
    orders: 2985,
    revenue: 98505,
    avgPrepMins: 17,
    rating: 4.8,
    growth: '+14.1%',
  },
  {
    id: 'rest-3',
    name: 'Mercer Smash Burgers',
    cuisine: 'American Grill',
    zone: 'Downtown',
    orders: 2710,
    revenue: 78590,
    avgPrepMins: 11,
    rating: 4.7,
    growth: '+11.2%',
  },
  {
    id: 'rest-4',
    name: 'Saffron House Bistro',
    cuisine: 'Mediterranean',
    zone: 'Eastside',
    orders: 2190,
    revenue: 74460,
    avgPrepMins: 19,
    rating: 4.9,
    growth: '+9.6%',
  },
  {
    id: 'rest-5',
    name: 'Boulangerie North',
    cuisine: 'Bakery & Coffee',
    zone: 'West End',
    orders: 1940,
    revenue: 42680,
    avgPrepMins: 8,
    rating: 4.8,
    growth: '+7.3%',
  },
];

export const BUSINESS_INSIGHTS: BusinessInsight[] = [
  {
    id: 'ins-1',
    title: 'Evening dinner window drives 41% of daily GMV',
    summary: 'Orders between 18:00 and 21:00 grew 16.4% MoM, led by Downtown and Midtown.',
    impact: '+$148K monthly run-rate',
    tone: 'positive',
  },
  {
    id: 'ins-2',
    title: 'Prep-time delays account for 62% of cancellations',
    summary: 'Merchants exceeding 22 minutes prep time see 3.4x higher buyer-initiated cancels.',
    impact: '0.6% recoverable rate',
    tone: 'warning',
  },
  {
    id: 'ins-3',
    title: 'Repeat customer AOV outpaces first-time orders',
    summary: 'Returning subscribers average $32.40 per basket compared to $24.80 for new users.',
    impact: '+$7.60 AOV spread',
    tone: 'neutral',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Courier surge active in Downtown',
    description: 'Dynamic dispatch fee (+1.2x) enabled for 19:00–21:00 window.',
    time: '8m ago',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Monthly BI export ready',
    description: 'November Executive Summary PDF & CSV are ready for download.',
    time: '1h ago',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'SLA target met in West End',
    description: 'On-time delivery rate reached 96.4% over the last 24 hours.',
    time: '4h ago',
    unread: false,
  },
];
