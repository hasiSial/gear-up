export const EmergencyAlertModalTabs = [
  {
    name: 'Today',
    value: 'today',
  },
  {
    name: 'Last Week',
    value: 'last_week',
  },
  {
    name: 'Last Month',
    value: 'last_month',
  },
  {
    name: 'Last Year',
    value: 'last_year',
  },
];

export enum EmergencyAlertModalTabsTypes {
  Today = 'today',
  LastWeek = 'last_week',
  LastMonth = 'last_month',
  LastYear = 'last_year',
}

export const topPerformanceGym = [
  {
    avatar: '/gym/gym-1.svg',
    name: 'Warriors Club',
    location: 'Plano, TX',
    status: 'Active',
  },
  {
    avatar: '/gym/gym-2.svg',
    name: 'Warriors Club',
    location: 'Plano, TX',
    status: 'Inactive',
  },
  {
    avatar: '/gym/gym-3.svg',
    name: 'Warriors Club',
    location: 'Plano, TX',
    status: 'Active',
  },
  {
    avatar: '/gym/gym-4.svg',
    name: 'Warriors Club',
    location: 'Plano, TX',
    status: 'Active',
  },
];

export const topPerformanceUsers = [
  {
    avatar: '/images/user.svg',
    name: 'Tracy Predovic',
    totalSpend: 'Spent Till Date: $1500',
    status: 'Active',
  },
  {
    avatar: '/images/user.svg',
    name: 'Tracy Predovic',
    totalSpend: 'Spent Till Date: $1500',
    status: 'Inactive',
  },
  {
    avatar: '/images/user.svg',
    name: 'Tracy Predovic',
    totalSpend: 'Spent Till Date: $1500',
    status: 'Active',
  },
  {
    avatar: '/images/user.svg',
    name: 'Tracy Predovic',
    totalSpend: 'Spent Till Date: $1500',
    status: 'Active',
  },
];

export const getStatusBadge = (isActive: boolean) => {
  const statusMap: Record<string, string> = {
    Active: 'flex item-center justify-center rounded-full h-[24px] w-fit bg-success-500/15 text-success-500 hover:bg-success-500/15',
    Inactive: 'flex item-center justify-center rounded-full h-[24px] w-fit bg-error-500/15 text-error-500 hover:bg-error-500/15',
  };
  const statusClass = statusMap[isActive ? 'Active' : 'Inactive'] || 'bg-gray-25 text-gray-800 hover:bg-gray-50';
  return statusClass;
};

export const homePageDemeData = {
  todayBooking: '1020',
  activeGyms: '1020',
  totalClassListed: '120',
  totalRevenue: '21,020',

  topPerformanceGym: [
    {
      gymId: 1,
      avatar: '/gym/gym-1.svg',
      name: 'Warriors Club',
      location: 'Plano, TX',
      status: 'Active',
    },
    {
      gymId: 2,
      avatar: '/gym/gym-2.svg',
      name: 'Warriors Club',
      location: 'Plano, TX',
      status: 'Inactive',
    },
    {
      gymId: 3,
      avatar: '/gym/gym-3.svg',
      name: 'Warriors Club',
      location: 'Plano, TX',
      status: 'Active',
    },
    {
      gymId: 4,
      avatar: '/gym/gym-4.svg',
      name: 'Warriors Club',
      location: 'Plano, TX',
      status: 'Active',
    },
    {
      gymId: 5,
      avatar: '/gym/gym-4.svg',
      name: 'Warriors Club',
      location: 'Plano, TX',
      status: 'Active',
    },
  ],
  topPerformanceUsers: [
    {
      userId: 1,
      avatar: '/images/user.svg',
      name: 'Tracy Predovic',
      totalSpend: 'Spent Till Date: $1500',
      status: 'Active',
    },
    {
      userId: 2,
      avatar: '/images/user.svg',
      name: 'Tracy Predovic',
      totalSpend: 'Spent Till Date: $1500',
      status: 'Inactive',
    },
    {
      userId: 3,
      avatar: '/images/user.svg',
      name: 'Tracy Predovic',
      totalSpend: 'Spent Till Date: $1500',
      status: 'Active',
    },
    {
      userId: 4,
      avatar: '/images/user.svg',
      name: 'Tracy Predovic',
      totalSpend: 'Spent Till Date: $1500',
      status: 'Active',
    },
    {
      userId: 5,
      avatar: '/images/user.svg',
      name: 'Tracy Predovic',
      totalSpend: 'Spent Till Date: $1500',
      status: 'Active',
    },
  ],
  bookingOverTime: [
    { name: 'Jan', value: 12 },
    { name: 'Feb', value: 28 },
    { name: 'Mar', value: 25 },
    { name: 'Apr', value: 33 },
    { name: 'May', value: 31 },
    { name: 'Jun', value: 68 },
    { name: 'Jul', value: 12 },
    { name: 'Aug', value: 21 },
    { name: 'Sep', value: 19 },
    { name: 'Oct', value: 14 },
    { name: 'Nov', value: 65 },
    { name: 'Dec', value: 49 },
  ],
  revenueByGym: [
    { name: 'Jan', value: 11 },
    { name: 'Feb', value: 20 },
    { name: 'Mar', value: 25 },
    { name: 'Apr', value: 23 },
    { name: 'May', value: 30 },
    { name: 'Jun', value: 55 },
    { name: 'Jul', value: 12 },
    { name: 'Aug', value: 21 },
    { name: 'Sep', value: 12 },
    { name: 'Oct', value: 68 },
    { name: 'Nov', value: 65 },
    { name: 'Dec', value: 49 },
  ],
  topDisciplines: [
    { name: 'Discipline A', value: 400, color: '#E1CD86' },
    { name: 'Discipline B', value: 300, color: '#7F56F8' },
    { name: 'Discipline C', value: 300, color: '#B8413D' },
  ],
  userGrowth: [
    { name: 'Jan', value: 20 },
    { name: 'Feb', value: 40 },
    { name: 'Mar', value: 60 },
    { name: 'Apr', value: 55 },
    { name: 'May', value: 70 },
    { name: 'Jun', value: 68 },
    { name: 'Jul', value: 12 },
    { name: 'Aug', value: 21 },
    { name: 'Sep', value: 12 },
    { name: 'Oct', value: 68 },
    { name: 'Nov', value: 65 },
    { name: 'Dec', value: 49 },
  ],
};

export const dashboardPageStats = (data: any) => {
  return [
    {
      icon: '/icons/active_calendar.svg',
      title: 'Total Bookings Today',
      value: data?.todayBooking ?? 0,
    },
    {
      icon: '/icons/manage-classes-outline.svg',
      title: 'Total Classes Listed',
      value: data?.totalClassListed ?? 0,
    },
    {
      icon: '/icons/active_guidance_gym.svg',
      title: 'Active Gyms',
      value: data?.activeGyms ?? 0,
    },
    {
      icon: '/icons/wallet-outline.svg',
      title: 'Total Revenue',
      value: data?.totalRevenue ?? 0,
    },
  ];
};
