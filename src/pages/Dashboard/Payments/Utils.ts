import type { GetPaymentTypes } from './Types';

export const getPaymentStatusBadge = (status: 'Paid' | 'Failed' | 'In Progress' | 'Refunded') => {
  const statusMap: Record<string, string> = {
    Paid: 'bg-success-500/15 text-success-500 hover:bg-success-500/15',
    Failed: 'bg-error-500/15 text-error-500 hover:bg-error-500/15',
    InProgress: 'bg-warning-500/15 text-warning-500 hover:bg-warning-600/15',
    Refunded: 'bg-brightTeal-500/15 text-brightTeal-500 hover:bg-brightTeal-600/15',
  };
  return statusMap[status] || 'bg-white text-gray-800 hover:bg-gray-50';
};

export const userInfo = [
  { label: 'Name', value: 'David Smith', withBorder: true },
  { label: 'Email', value: 'davidsmith01@gmail.com', withBorder: true },
  { label: 'Number', value: '0900 78601', withBorder: true },
  { label: 'Start Date', value: 'Jul 01, 2025' },
  { label: 'End Date', value: 'Aug 01, 2025' },
  { label: 'Country', value: 'United Arab Emirate' },
];

export const subscriptionInfo = [
  { label: 'Plan Name', value: 'Premium' },
  { label: 'Payment Gateway', value: 'Stripe' },
];

export const transactionInfo = [
  { label: 'Transaction ID', value: 'IIDD015466464512', withBorder: true },
  { label: 'Date & Time', value: 'Jul 01, 2025 - 10:00 AM', withBorder: true },
  { label: 'Amount Paid', value: '$9.99', withBorder: true },
  { label: 'Currency', value: 'USD' },
  { label: 'Payment Status', value: 'Paid' },
  { label: 'System Error', value: 'Null' },
];

export const PaymentPageStats = (data: any) => {
  return [
    {
      icon: '/icons/wallet-outline.svg',
      title: 'Total Revenue',
      value: data?.totalRevenue ?? 0,
    },
    {
      icon: '/icons/fastTime.svg',
      title: 'In Progress',
      value: data?.inProgressAmount ?? 0,
    },
    {
      icon: '/icons/reload.svg',
      title: 'Refunded Amount',
      value: data?.refundedAmount ?? 0,
    },
    {
      icon: '/icons/receipt.svg',
      title: 'Average Booking',
      value: data?.averageBooking ?? 0,
    },
  ];
};

export const paymentStatuses = [
  { label: 'Paid', value: 'Paid' },
  { label: 'Failed', value: 'Failed' },
  { label: 'Refunded', value: 'Refunded' },
  { label: 'In Progress', value: 'In Progress' },
];

export const paymentDetailInfo = (data: any) => {
  return [
    { label: 'User Name:', value: data?.fullName },
    { label: 'Class Name:', value: data?.className },
    { label: 'Email:', value: data?.email ?? '' },
    { label: 'Date & Time:', value: data?.dateTime ?? '' },
    { label: 'Coach Name:', value: data?.instructorName ?? '' },
    { label: 'Gym Name:', value: data?.gymName },
    {
      label: 'Booking Status:',
      value: data?.bookingStatus,
      valueColor: data?.bookingStatus == 'Complete' || data?.bookingStatus == 'Confirmed' ? 'text-success-500' : 'text-error-500',
    },
  ];
};
