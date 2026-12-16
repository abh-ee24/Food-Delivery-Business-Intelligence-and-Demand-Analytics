import { useMemo, useState } from 'react';
import {
  BUSINESS_INSIGHTS,
  INITIAL_NOTIFICATIONS,
  RECENT_ACTIVITY,
  TOP_RESTAURANTS,
  getCategoryDistribution,
  getDashboardKpis,
  getHourlyDemand,
  getTrendSeries,
  type DateRangeKey,
  type NavSectionId,
  type NotificationItem,
  type ZoneFilter,
} from '../../data/dashboardData';
import { AdditionalSections } from './AdditionalSections';
import { AnalyticsCharts } from './AnalyticsCharts';
import { DashboardLayout } from './DashboardLayout';
import { KPICard } from './KPICard';
import { ModulePlaceholder } from './ModulePlaceholder';
import { WelcomeSection } from './WelcomeSection';
import { DemandAnalyticsPage } from '../demand/DemandAnalyticsPage';

interface DashboardPageProps {
  activeSection?: NavSectionId;
  onSectionChange?: (section: NavSectionId) => void;
  onSignOut: () => void;
}

export default function DashboardPage({
  activeSection: controlledSection,
  onSectionChange,
  onSignOut,
}: DashboardPageProps) {
  const [internalSection, setInternalSection] =
    useState<NavSectionId>('dashboard');
  const activeSection = controlledSection ?? internalSection;
  const setActiveSection = (section: NavSectionId) => {
    setInternalSection(section);
    onSectionChange?.(section);
  };
  const [dateRange, setDateRange] = useState<DateRangeKey>('30d');
  const [zoneFilter, setZoneFilter] = useState<ZoneFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );

  const kpis = useMemo(
    () => getDashboardKpis(dateRange, zoneFilter),
    [dateRange, zoneFilter]
  );

  const trends = useMemo(
    () => getTrendSeries(dateRange, zoneFilter),
    [dateRange, zoneFilter]
  );

  const distribution = useMemo(
    () => getCategoryDistribution(zoneFilter),
    [zoneFilter]
  );

  const hourlyDemand = useMemo(
    () => getHourlyDemand(zoneFilter),
    [zoneFilter]
  );

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <DashboardLayout
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      notifications={notifications}
      onMarkAllRead={handleMarkAllRead}
      onSignOut={onSignOut}
    >
      {activeSection === 'dashboard' ? (
        <div className="space-y-5">
          <WelcomeSection
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            zoneFilter={zoneFilter}
            onZoneFilterChange={setZoneFilter}
          />

          {/* KPI Cards Grid */}
          <section
            aria-label="Key performance indicators"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {kpis.map((metric) => (
              <KPICard key={metric.id} metric={metric} />
            ))}
          </section>

          <AnalyticsCharts
            trends={trends}
            distribution={distribution}
            hourlyDemand={hourlyDemand}
          />

          <AdditionalSections
            restaurants={TOP_RESTAURANTS}
            activities={RECENT_ACTIVITY}
            insights={BUSINESS_INSIGHTS}
            searchQuery={searchQuery}
            zoneFilter={zoneFilter}
          />
        </div>
      ) : activeSection === 'demand' ? (
        <DemandAnalyticsPage />
      ) : (
        <ModulePlaceholder
          section={activeSection}
          onBackToDashboard={() => setActiveSection('dashboard')}
        />
      )}
    </DashboardLayout>
  );
}
