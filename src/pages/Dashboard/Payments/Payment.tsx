import AnalyticsCard from '@/components/features/Dashboard/AnalyticsCard';
import { useEffect, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/Redux/Hooks';
import PaymentTable from '@/components/features/Payments/PaymentTable';
import PaymentTableFilters from '@/components/features/Payments/PaymentTableFilters';
import { PaymentPageStats } from './Utils';
import { useNavigate } from 'react-router-dom';
import { usePaymentActionManager } from './PaymentActionManager';
import { useClassActionManager } from '../manageClasses/ClassActionManager';

const PaymentPage = () => {
  const { payments, loading, pagination, stats } = useAppSelector((state) => state.paymentRecords);
  const [paymentPlans, setPaymentPlans] = useState<any>([]);
  const { handleGetPaymentStats, handleGetPaymentList, handleExportPaymentRecords } = usePaymentActionManager();
  const { classGyms, handleGetClassGymList } = useClassActionManager();
  const [filters, setFilters] = useState<any>({ status: null, search: '', gymId: null, startDate: null, endDate: null });

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const onFiltersChange = (filters: { gymId: number; status: string | null; search: string; startDate?: Date; endDate?: Date }) => {
    setFilters(filters);
    handleGetPaymentList({
      page: 1,
      limit: pagination.limit,
      query: filters.search,
      status: filters.status,
      gymId: filters?.gymId,
      startDate: filters?.startDate,
      endDate: filters?.endDate,
    });
  };

  useEffect(() => {
    handleGetPaymentStats();
    handleGetClassGymList();
    // handleGetPaymentList({ page: 1, limit: pagination.limit });
  }, [dispatch]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
        {PaymentPageStats(stats).map((item: any, index: any) => (
          <AnalyticsCard key={index} icon={item.icon} title={item.title} value={item.value} />
        ))}
      </div>
      <div className="flex flex-col lg:flex-row xl:items-center gap-3 w-full xl:w-auto">
        <PaymentTableFilters paymentPlans={paymentPlans} onChange={onFiltersChange} gyms={classGyms} />
        <Button
          onClick={() =>
            handleExportPaymentRecords({ query: filters.search, status: filters.status, gymId: filters?.gymId, startDate: filters?.startDate, endDate: filters?.endDate })
          }
          className="mt-2 bg-primary hover:bg-primary-800 rounded-full w-full lg:w-fit h-[56px] px-5 py-5 flex items-center justify-center gap-2"
          type="button"
        >
          <span className="text-text-950 text-base font-medium">Export All Data</span>
        </Button>
      </div>
      <div className="">
        <PaymentTable loading={loading} payments={payments ?? []} pagination={pagination} />
      </div>
    </div>
  );
};

export default PaymentPage;
