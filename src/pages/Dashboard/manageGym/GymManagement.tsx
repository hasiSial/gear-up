import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/Redux/Hooks';
import GymManagementTable from '@/components/features/GymManagement/GymManagementTable';
import GymManagementFilters from '@/components/features/GymManagement/GymManagementFilters';
import { useGymActionManager } from './GymActionManager';

const GymManagement = () => {
  const dispatch = useAppDispatch();
  const { handleGetGymList } = useGymActionManager();
  const { gyms, pagination, loading } = useAppSelector((state) => state.gymManagement);
  const [filters, setFilters] = useState<{ status: string | null; search: string }>({ status: null, search: '' });

  const onFiltersChange = (filters: { status: string | null; search: string }) => {
    setFilters(filters);
    handleGetGymList({ page: 1, limit: pagination.limit, query: filters.search, status: filters.status! });
  };

  useEffect(() => {
    handleGetGymList({ page: 1, limit: 10, query: '', status: '' });
  }, [dispatch]);

  return (
    <div className="space-y-4">
      <GymManagementFilters onChange={(filters) => onFiltersChange(filters)} />

      <GymManagementTable loading={loading} records={gyms ?? []} pagination={pagination} />
    </div>
  );
};

export default GymManagement;
