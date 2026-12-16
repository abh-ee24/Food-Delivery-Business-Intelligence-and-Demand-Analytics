export type DemandDateRange = '7d' | '30d' | '90d' | 'ytd';

export type DeliveryZoneFilter = 'all' | 'zone-a' | 'zone-b' | 'zone-c' | 'zone-d';
export type RestaurantFilter =
  | 'all'
  | 'nori-grain'
  | 'ember-pizza'
  | 'mercer-burgers'
  | 'saffron-bistro'
  | 'katsu-co';
export type FoodCategoryFilter = 'all' | 'burgers' | 'pizza' | 'asian' | 'others';
export type DayTypeFilter = 'all' | 'weekdays' | 'weekends';
export type PromotionFilter = 'all' | 'no-promo' | 'with-promo';

export interface DemandFiltersState {
  dateRange: DemandDateRange;
  zone: DeliveryZoneFilter;
  restaurant: RestaurantFilter;
  category: FoodCategoryFilter;
  dayType: DayTypeFilter;
  promotion: PromotionFilter;
}

export const DEFAULT_DEMAND_FILTERS: DemandFiltersState = {
  dateRange: '30d',
  zone: 'all',
  restaurant: 'all',
  category: 'all',
  dayType: 'all',
  promotion: 'all',
};

export const DEMAND_DATE_RANGE_OPTIONS: { key: DemandDateRange; label: string }[] = [
  { key: '7d', label: 'Last 7 days' },
  { key: '30d', label: 'Last 30 days' },
  { key: '90d', label: 'Last 90 days' },
  { key: 'ytd', label: 'Year to date' },
];

export const DELIVERY_ZONE_OPTIONS: { key: DeliveryZoneFilter; label: string }[] = [
  { key: 'all', label: 'All Zones' },
  { key: 'zone-a', label: 'Zone A' },
  { key: 'zone-b', label: 'Zone B' },
  { key: 'zone-c', label: 'Zone C' },
  { key: 'zone-d', label: 'Zone D' },
];

export const RESTAURANT_OPTIONS: { key: RestaurantFilter; label: string }[] = [
  { key: 'all', label: 'All Restaurants' },
  { key: 'nori-grain', label: 'Nori & Grain Kitchen' },
  { key: 'ember-pizza', label: 'Ember Woodfire Pizza' },
  { key: 'mercer-burgers', label: 'Mercer Smash Burgers' },
  { key: 'saffron-bistro', label: 'Saffron House Bistro' },
  { key: 'katsu-co', label: 'Katsu & Co.' },
];

export const FOOD_CATEGORY_OPTIONS: { key: FoodCategoryFilter; label: string }[] = [
  { key: 'all', label: 'All Categories' },
  { key: 'burgers', label: 'Burgers' },
  { key: 'pizza', label: 'Pizza' },
  { key: 'asian', label: 'Asian' },
  { key: 'others', label: 'Others' },
];

export const DAY_TYPE_OPTIONS: { key: DayTypeFilter; label: string }[] = [
  { key: 'all', label: 'All Days' },
  { key: 'weekdays', label: 'Weekdays' },
  { key: 'weekends', label: 'Weekends' },
];

export const PROMOTION_OPTIONS: { key: PromotionFilter; label: string }[] = [
  { key: 'all', label: 'All Promotions' },
  { key: 'no-promo', label: 'No Promotion' },
  { key: 'with-promo', label: 'With Promotion' },
];

export interface DemandKpiCardData {
  id: 'total-orders' | 'peak-period' | 'top-zone' | 'promo-lift';
  title: string;
  value: string;
  growth: string;
  comparisonLabel: string;
  accentColor: string;
  sparkline: { idx: number; value: number }[];
}

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export const HEATMAP_DAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const HEATMAP_HOURS: string[] = [
  '12 AM',
  '3 AM',
  '6 AM',
  '9 AM',
  '12 PM',
  '3 PM',
  '6 PM',
  '9 PM',
];

export interface HeatmapCell {
  day: DayOfWeek;
  hour: string;
  orders: number;
  intensity: number; // 0..1
}

export interface WeekdayWeekendDatum {
  label: string;
  orders: number;
  fill: string;
}

export interface ZoneMapRegion {
  id: Exclude<DeliveryZoneFilter, 'all'>;
  name: string;
  subtitle: string;
  orders: number;
  share: number;
  elasticity: string;
  avgEtaMins: number;
  intensity: number; // 0..1
}

export interface ZoneComparisonDatum {
  id: Exclude<DeliveryZoneFilter, 'all'>;
  zone: string;
  orders: number;
  displayValue: string;
}

export interface PromoComparisonDatum {
  label: string;
  rate: number;
  fill: string;
}

export interface CampaignRow {
  id: string;
  campaign: string;
  orders: number;
  conversionLift: string;
}

export type HistoricalPeriod = 'daily' | 'weekly' | 'monthly';

export interface HistoricalTrendPoint {
  label: string;
  orders: number;
}

export interface CategoryBreakdownItem {
  key: Exclude<FoodCategoryFilter, 'all'>;
  name: string;
  share: number;
  orders: number;
  color: string;
}

export interface DemandAnalyticsBundle {
  kpis: DemandKpiCardData[];
  heatmap: HeatmapCell[];
  weekdayWeekend: WeekdayWeekendDatum[];
  zones: ZoneMapRegion[];
  zoneComparison: ZoneComparisonDatum[];
  promoComparison: PromoComparisonDatum[];
  campaigns: CampaignRow[];
  historicalTrends: Record<HistoricalPeriod, HistoricalTrendPoint[]>;
  categoryBreakdown: CategoryBreakdownItem[];
}

const DATE_RANGE_SCALE: Record<DemandDateRange, number> = {
  '7d': 0.28,
  '30d': 1,
  '90d': 2.85,
  ytd: 4.1,
};

const ZONE_SCALE: Record<DeliveryZoneFilter, number> = {
  all: 1,
  'zone-a': 0.34,
  'zone-b': 0.27,
  'zone-c': 0.22,
  'zone-d': 0.17,
};

const RESTAURANT_SCALE: Record<RestaurantFilter, number> = {
  all: 1,
  'nori-grain': 0.26,
  'ember-pizza': 0.22,
  'mercer-burgers': 0.21,
  'saffron-bistro': 0.17,
  'katsu-co': 0.14,
};

const CATEGORY_SCALE: Record<FoodCategoryFilter, number> = {
  all: 1,
  burgers: 0.325,
  pizza: 0.281,
  asian: 0.227,
  others: 0.167,
};

const DAY_TYPE_SCALE: Record<DayTypeFilter, number> = {
  all: 1,
  weekdays: 0.64,
  weekends: 0.36,
};

const PROMOTION_SCALE: Record<PromotionFilter, number> = {
  all: 1,
  'no-promo': 0.54,
  'with-promo': 0.46,
};

// Base 7x8 matrix (Mon..Sun x 12AM..9PM) designed so 6PM-9PM and Fri/Sat peak clearly.
const BASE_HEATMAP_MATRIX: Record<DayOfWeek, number[]> = {
  Mon: [95, 45, 70, 195, 420, 310, 670, 560],
  Tue: [90, 42, 75, 210, 445, 330, 700, 595],
  Wed: [105, 48, 82, 225, 470, 360, 745, 650],
  Thu: [120, 55, 88, 240, 510, 395, 820, 735],
  Fri: [155, 68, 95, 275, 590, 480, 995, 960],
  Sat: [215, 92, 110, 315, 680, 565, 1085, 1045],
  Sun: [185, 80, 102, 290, 635, 520, 940, 860],
};

function formatCompactOrders(orders: number): string {
  if (orders >= 1000) {
    return `${(orders / 1000).toFixed(1)}K`;
  }
  return orders.toLocaleString('en-US');
}

export function getDemandAnalyticsData(filters: DemandFiltersState): DemandAnalyticsBundle {
  const scale =
    DATE_RANGE_SCALE[filters.dateRange] *
    ZONE_SCALE[filters.zone] *
    RESTAURANT_SCALE[filters.restaurant] *
    CATEGORY_SCALE[filters.category] *
    DAY_TYPE_SCALE[filters.dayType] *
    PROMOTION_SCALE[filters.promotion];

  const isDefault =
    filters.dateRange === '30d' &&
    filters.zone === 'all' &&
    filters.restaurant === 'all' &&
    filters.category === 'all' &&
    filters.dayType === 'all' &&
    filters.promotion === 'all';

  const totalOrders = isDefault ? 24850 : Math.max(420, Math.round(24850 * scale));

  const topZoneName =
    filters.zone === 'zone-a'
      ? 'Zone A'
      : filters.zone === 'zone-b'
      ? 'Zone B'
      : filters.zone === 'zone-c'
      ? 'Zone C'
      : filters.zone === 'zone-d'
      ? 'Zone D'
      : 'Zone A';

  const peakWindow =
    filters.dayType === 'weekdays'
      ? '7 – 9 PM'
      : filters.category === 'asian'
      ? '7 – 10 PM'
      : '8 – 10 PM';

  const promoLiftValue =
    filters.promotion === 'no-promo'
      ? '+0.0%'
      : filters.promotion === 'with-promo'
      ? '+18.4%'
      : '+12.5%';

  const kpis: DemandKpiCardData[] = [
    {
      id: 'total-orders',
      title: 'Total Orders',
      value: totalOrders.toLocaleString('en-US'),
      growth: '+8.2%',
      comparisonLabel: 'vs previous period',
      accentColor: '#3b82f6',
      sparkline: [
        { idx: 1, value: 42 },
        { idx: 2, value: 48 },
        { idx: 3, value: 45 },
        { idx: 4, value: 57 },
        { idx: 5, value: 64 },
        { idx: 6, value: 71 },
        { idx: 7, value: 78 },
      ],
    },
    {
      id: 'peak-period',
      title: 'Peak Demand Period',
      value: peakWindow,
      growth: '+12.5%',
      comparisonLabel: 'vs previous period',
      accentColor: '#a855f7',
      sparkline: [
        { idx: 1, value: 28 },
        { idx: 2, value: 36 },
        { idx: 3, value: 44 },
        { idx: 4, value: 51 },
        { idx: 5, value: 69 },
        { idx: 6, value: 84 },
        { idx: 7, value: 76 },
      ],
    },
    {
      id: 'top-zone',
      title: 'Top Demand Zone',
      value: topZoneName,
      growth: '+10.1%',
      comparisonLabel: 'vs previous period',
      accentColor: '#14b8a6',
      sparkline: [
        { idx: 1, value: 50 },
        { idx: 2, value: 54 },
        { idx: 3, value: 59 },
        { idx: 4, value: 63 },
        { idx: 5, value: 68 },
        { idx: 6, value: 74 },
        { idx: 7, value: 82 },
      ],
    },
    {
      id: 'promo-lift',
      title: 'Promo Conversion Lift',
      value: promoLiftValue,
      growth: '+2.3%',
      comparisonLabel: 'vs previous period',
      accentColor: '#f59e0b',
      sparkline: [
        { idx: 1, value: 32 },
        { idx: 2, value: 38 },
        { idx: 3, value: 43 },
        { idx: 4, value: 41 },
        { idx: 5, value: 56 },
        { idx: 6, value: 63 },
        { idx: 7, value: 72 },
      ],
    },
  ];

  // Heatmap cells
  const rawCells: { day: DayOfWeek; hour: string; orders: number }[] = [];
  let maxCellOrders = 1;
  for (const day of HEATMAP_DAYS) {
    const isWeekend = day === 'Sat' || day === 'Sun';
    const dayFilterFactor =
      filters.dayType === 'weekdays' && isWeekend
        ? 0.25
        : filters.dayType === 'weekends' && !isWeekend
        ? 0.25
        : 1;

    HEATMAP_HOURS.forEach((hour, colIdx) => {
      const orders = Math.max(
        12,
        Math.round(BASE_HEATMAP_MATRIX[day][colIdx] * scale * dayFilterFactor)
      );
      if (orders > maxCellOrders) maxCellOrders = orders;
      rawCells.push({ day, hour, orders });
    });
  }

  const heatmap: HeatmapCell[] = rawCells.map((cell) => ({
    ...cell,
    intensity: Math.min(1, Math.max(0.06, cell.orders / maxCellOrders)),
  }));

  const weekdayWeekendFactor =
    DATE_RANGE_SCALE[filters.dateRange] *
    ZONE_SCALE[filters.zone] *
    RESTAURANT_SCALE[filters.restaurant] *
    CATEGORY_SCALE[filters.category] *
    PROMOTION_SCALE[filters.promotion];

  const weekdayOrders = isDefault
    ? 680
    : filters.dayType === 'weekends'
    ? 0
    : Math.max(85, Math.round(680 * weekdayWeekendFactor));

  const weekendOrders = isDefault
    ? 1020
    : filters.dayType === 'weekdays'
    ? 0
    : Math.max(120, Math.round(1020 * weekdayWeekendFactor));

  const weekdayWeekend: WeekdayWeekendDatum[] = [
    { label: 'Weekdays', orders: weekdayOrders, fill: '#38bdf8' },
    { label: 'Weekends', orders: weekendOrders, fill: '#3b82f6' },
  ];

  const zoneFactor =
    DATE_RANGE_SCALE[filters.dateRange] *
    RESTAURANT_SCALE[filters.restaurant] *
    CATEGORY_SCALE[filters.category] *
    DAY_TYPE_SCALE[filters.dayType] *
    PROMOTION_SCALE[filters.promotion];

  const baseZones: {
    id: Exclude<DeliveryZoneFilter, 'all'>;
    name: string;
    subtitle: string;
    baseOrders: number;
    share: number;
    elasticity: string;
    avgEtaMins: number;
    intensity: number;
  }[] = [
    {
      id: 'zone-a',
      name: 'Zone A',
      subtitle: 'Downtown Core',
      baseOrders: 1900,
      share: 34,
      elasticity: 'High (+18% fee sensitivity)',
      avgEtaMins: 22,
      intensity: 1,
    },
    {
      id: 'zone-b',
      name: 'Zone B',
      subtitle: 'Midtown District',
      baseOrders: 1600,
      share: 27,
      elasticity: 'Moderate (+11% fee sensitivity)',
      avgEtaMins: 25,
      intensity: 0.78,
    },
    {
      id: 'zone-c',
      name: 'Zone C',
      subtitle: 'Eastside Quarter',
      baseOrders: 1300,
      share: 22,
      elasticity: 'Low (+6% fee sensitivity)',
      avgEtaMins: 28,
      intensity: 0.58,
    },
    {
      id: 'zone-d',
      name: 'Zone D',
      subtitle: 'West End',
      baseOrders: 1100,
      share: 17,
      elasticity: 'Low (+4% fee sensitivity)',
      avgEtaMins: 31,
      intensity: 0.42,
    },
  ];

  const zones: ZoneMapRegion[] = baseZones.map((z) => {
    const orders = isDefault
      ? z.baseOrders
      : Math.max(120, Math.round(z.baseOrders * zoneFactor));
    return {
      id: z.id,
      name: z.name,
      subtitle: z.subtitle,
      orders,
      share: z.share,
      elasticity: z.elasticity,
      avgEtaMins: z.avgEtaMins,
      intensity:
        filters.zone !== 'all' && filters.zone !== z.id ? z.intensity * 0.45 : z.intensity,
    };
  });

  const zoneComparison: ZoneComparisonDatum[] = zones.map((z) => ({
    id: z.id,
    zone: z.name,
    orders: z.orders,
    displayValue: formatCompactOrders(z.orders),
  }));

  const promoComparison: PromoComparisonDatum[] = [
    {
      label: 'No Promo',
      rate: filters.promotion === 'with-promo' ? 12.2 : 14.0,
      fill: '#38bdf8',
    },
    {
      label: 'With Promo',
      rate: filters.promotion === 'no-promo' ? 14.8 : 18.0,
      fill: '#3b82f6',
    },
  ];

  const campaignScale =
    DATE_RANGE_SCALE[filters.dateRange] *
    ZONE_SCALE[filters.zone] *
    RESTAURANT_SCALE[filters.restaurant] *
    CATEGORY_SCALE[filters.category] *
    DAY_TYPE_SCALE[filters.dayType];

  const campaigns: CampaignRow[] = [
    {
      id: 'camp-summer',
      campaign: 'Summer Deal',
      orders: isDefault ? 7250 : Math.max(180, Math.round(7250 * campaignScale)),
      conversionLift: '+21.4%',
    },
    {
      id: 'camp-free-delivery',
      campaign: 'Free Delivery',
      orders: isDefault ? 5120 : Math.max(140, Math.round(5120 * campaignScale)),
      conversionLift: '+15.8%',
    },
    {
      id: 'camp-20-off',
      campaign: '20% Off',
      orders: isDefault ? 4870 : Math.max(120, Math.round(4870 * campaignScale)),
      conversionLift: '+12.1%',
    },
  ];

  const historicalTrends: Record<HistoricalPeriod, HistoricalTrendPoint[]> = {
    daily: [
      { label: 'Mon', orders: Math.round(620 * scale) },
      { label: 'Tue', orders: Math.round(640 * scale) },
      { label: 'Wed', orders: Math.round(760 * scale) },
      { label: 'Thu', orders: Math.round(1010 * scale) },
      { label: 'Fri', orders: Math.round(1260 * scale) },
      { label: 'Sat', orders: Math.round(1290 * scale) },
      { label: 'Sun', orders: Math.round(1180 * scale) },
    ],
    weekly: [
      { label: 'Wk 1', orders: Math.round(5420 * scale) },
      { label: 'Wk 2', orders: Math.round(5890 * scale) },
      { label: 'Wk 3', orders: Math.round(6410 * scale) },
      { label: 'Wk 4', orders: Math.round(7130 * scale) },
    ],
    monthly: [
      { label: 'Jul', orders: Math.round(18900 * scale) },
      { label: 'Aug', orders: Math.round(20400 * scale) },
      { label: 'Sep', orders: Math.round(21800 * scale) },
      { label: 'Oct', orders: Math.round(23150 * scale) },
      { label: 'Nov', orders: Math.round(24850 * scale) },
    ],
  };

  const categoryBreakdown: CategoryBreakdownItem[] = [
    {
      key: 'burgers',
      name: 'Burgers',
      share: 32.5,
      orders: Math.round(totalOrders * 0.325),
      color: '#3b82f6',
    },
    {
      key: 'pizza',
      name: 'Pizza',
      share: 28.1,
      orders: Math.round(totalOrders * 0.281),
      color: '#f59e0b',
    },
    {
      key: 'asian',
      name: 'Asian',
      share: 22.7,
      orders: Math.round(totalOrders * 0.227),
      color: '#8b5cf6',
    },
    {
      key: 'others',
      name: 'Others',
      share: 16.7,
      orders: Math.round(totalOrders * 0.167),
      color: '#10b981',
    },
  ];

  return {
    kpis,
    heatmap,
    weekdayWeekend,
    zones,
    zoneComparison,
    promoComparison,
    campaigns,
    historicalTrends,
    categoryBreakdown,
  };
}
