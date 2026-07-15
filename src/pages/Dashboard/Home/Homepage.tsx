import ColoredBarChart from '@/components/Charts/ColoredBarChart';
import AnalyticsCard from '@/components/features/Dashboard/AnalyticsCard';
import StatChartCard from '@/components/features/Dashboard/StatChartCard';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { dashboardFilters } from '@/Utils/Data';
import { dashboardPageStats, getStatusBadge } from './Utils';
import { useEffect, useState, type FC } from 'react';
import ColoredAreaChart from '@/components/Charts/ColoredAreaChart';
import ColoredLineChart from '@/components/Charts/ColoredLineChart';
import ColoredPieChart from '@/components/Charts/ColoredPieChart';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { getDateRangeFilter } from '@/Utils/Helpers';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/Redux/Hooks';
import { useHomeActionManager } from './HomeActionManager';
import { useSelector } from 'react-redux';
import type { RootState } from '@/Redux/Store';
import type { TopPerformanceCardProps } from './Types';
import DateRangePicker from '@/components/ui/dateRangePicker';
import { format } from 'date-fns';
import Loader from '@/components/ui/loader/Loader';

const TopPerformanceCard: FC<TopPerformanceCardProps> = ({ avatar, title, subTitle, status }) => {
  return (
    <div className="flex items-center justify-between">
      {/* Left: Avatar + user info */}
      <div className="flex items-center gap-3">
        <Avatar className="rounded-lg">
          {avatar ? (
            <AvatarImage src={avatar} alt={title} className="object-cover" />
          ) : (
            <AvatarFallback>
              {title
                .split(' ')
                .map((word) => word[0])
                .join('')
                .toUpperCase()}
            </AvatarFallback>
          )}
        </Avatar>
        <div className="flex flex-col">
          <h6 className="text-base font-bold text-textLight-25">{title}</h6>
          <span className="text-xs font-bold text-text-25">{subTitle}</span>
        </div>
      </div>

      {/* Right: Status */}
      <span className={`text-xs font-medium px-2 py-1 rounded ${getStatusBadge(status === 'Active')}`}>{status}</span>
    </div>
  );
};

const Homepage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { handleGetDashboardRecords } = useHomeActionManager();
  const [selectedFilter, setSelectedFilter] = useState('today');
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [customDate, setCustomDate] = useState<any>({
    start: null,
    end: null,
  });

  const { stats, topPerformanceGym, topPerformanceUsers, bookingOverTime, revenueByGym, topDisciplines, userGrowth, loading } = useSelector(
    (state: RootState) => state.dashboardRecords,
  );

  const handleFilterChange = (value: string) => {
    setSelectedFilter(value);

    if (value === 'customRange') {
      setShowDatePicker(true);
    } else {
      setShowDatePicker(false);
      handleGetDashboardRecords({ filter: value, startDate: customDate.start, endDate: customDate.end });
    }
  };

  const handleDateChange = (start: Date | null, end: Date | null) => {
    const formattedStart = start ? format(start, 'yyyy-MM-dd') : null;
    const formattedEnd = end ? format(end, 'yyyy-MM-dd') : null;

    setCustomDate({ start: formattedStart, end: formattedEnd });

    if (formattedStart && formattedEnd) {
      handleGetDashboardRecords({ filter: selectedFilter, startDate: start, endDate: end });
    }
  };

  useEffect(() => {
    handleGetDashboardRecords({
      filter: dashboardFilters[1].value ?? null,
      startDate: null,
      endDate: null,
    });
  }, [dispatch]);
  return (
    <div className="space-y-4">
      {loading && <Loader />}
      {/* date filter tabs */}
      <Tabs defaultValue={dashboardFilters[1].value} className="w-full flex justify-start md:justify-end bg-transparent shadow-none">
        <TabsList className="bg-transparent shadow-none border-b border-text-25 xl:min-w-[290px] flex items-center">
          {dashboardFilters.map((item) => (
            <TabsTrigger
              key={item.value}
              value={item.value ?? ''}
              className={cn(
                'bg-transparent text-text-25 font-medium text-sm rounded-none px-3 py-2 transition-colors',
                'border-b-2 border-transparent',
                'data-[state=active]:text-primary data-[state=active]:border-primary data-[state=active]:bg-transparent',
              )}
              onClick={() => handleFilterChange(item.value)}
            >
              {item.label}
            </TabsTrigger>
          ))}

          {showDatePicker && (
            <div className="ml-4 h-full flex items-center">
              <DateRangePicker position="right" label="" className="h-full min-w-[220px] max-w-auto" onDateChange={handleDateChange} />
            </div>
          )}
        </TabsList>
      </Tabs>

      {/* Analytics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
        {dashboardPageStats(stats).map((item: any, index: any) => (
          <AnalyticsCard key={index} icon={item.icon} title={item.title} value={item.value} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* top performance gym Card */}
        <StatChartCard
          actions={
            <Button
              onClick={() => navigate(`/dashboard/manage-gym`)}
              className="text-sm font-normal bg-transparent text-primary-800 border border-dashed border-primary-800 hover:bg-text-800 rounded-full h-[44px]"
            >
              View All
            </Button>
          }
          icon="/icons/active_guidance_gym.svg"
          title="Top Performance Gyms"
        >
          <div className="space-y-4 mt-8">
            {topPerformanceGym.map((data: any, index: number) => (
              <TopPerformanceCard key={index} avatar={data?.avatar ?? ''} title={data?.name ?? ''} subTitle={data?.location ?? ''} status={data?.status ?? ''} />
            ))}
          </div>
        </StatChartCard>
        {/* top active users Card */}
        <StatChartCard
          actions={
            <Button
              onClick={() => navigate(`/dashboard/user-management`)}
              className="text-sm font-normal bg-transparent text-primary-800 border border-dashed border-primary-800 hover:bg-text-800 rounded-full h-[44px]"
            >
              View All
            </Button>
          }
          icon="/icons/single-user-outline.svg"
          title="Top Active Users"
        >
          <div className="space-y-4 mt-8">
            {topPerformanceUsers.map((data: any, index: number) => (
              <TopPerformanceCard key={index} avatar={data?.avatar ?? ''} title={data?.name ?? ''} subTitle={data?.totalSpend ?? ''} status={data?.status ?? ''} />
            ))}
          </div>
        </StatChartCard>
        {/* Booking Over Time */}
        <StatChartCard icon="/icons/active_calendar.svg" title="Booking Over Time">
          <div className="space-y-4 mt-8">
            <ColoredLineChart data={bookingOverTime} height={346} />
          </div>
        </StatChartCard>
        {/* Revenue by Gym */}
        <StatChartCard icon="/icons/wallet-outline.svg" title="Revenue by Gym">
          <div className="space-y-4 mt-8">
            <ColoredAreaChart data={revenueByGym} height={346} showGrid showTooltip />
          </div>
        </StatChartCard>

        {/* Top Discipline */}
        <StatChartCard icon="/icons/triangle-outline.svg" title="Top Discipline">
          <div className="space-y-4 mt-8">
            <ColoredPieChart data={topDisciplines} height={346} innerRadius={0} outerRadius={100} />
          </div>
        </StatChartCard>
        {/* User Growth */}
        <StatChartCard icon="/icons/users-manager-outline.svg" title="User Growth">
          <div className="space-y-4 mt-8">
            <ColoredBarChart data={userGrowth} dataKey="value" color="hsl(var(--primary))" height={346} yTicks={[5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]} />{' '}
          </div>
        </StatChartCard>
      </div>
    </div>
  );
};

export default Homepage;
