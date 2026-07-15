import { useEffect, useState, type ReactNode } from 'react';
import { useAppSelector } from '@/Redux/Hooks';
import UserManagementTable from '@/components/features/UsersManagement/UserManagementTable';
import { demoUMRecords } from './Utils';
import UMTableFilters from '@/components/features/UsersManagement/UMTableFilters';
import { UMActionManager } from './UMActionManager';

const UserManagement = () => {
  const { handleGetUMList, handleUpdateUserStatus } = UMActionManager();
  const [filters, setFilters] = useState({ status: null, search: '' });
  const { users, loading, pagination } = useAppSelector((state) => state.userManagement);

  useEffect(() => {
    handleGetUMList({
      page: 1,
      limit: 10,
      query: filters.search || undefined,
      status: filters.status === 'all' ? undefined : filters.status,
    });
  }, [filters]);

  const onFiltersChange = (updatedFilters: any) => {
    setFilters((prev) => ({
      ...prev,
      ...updatedFilters,
    }));
  };

  return (
    <div className="space-y-4">
      <UMTableFilters onChange={(filters) => onFiltersChange(filters)} />
      <UserManagementTable loading={loading} users={users ?? []} pagination={pagination} onStatusUpdate={handleUpdateUserStatus} />
    </div>
  );
};

export default UserManagement;
