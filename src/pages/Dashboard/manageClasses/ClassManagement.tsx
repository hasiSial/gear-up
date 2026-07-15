import { useEffect, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { useAppDispatch, useAppSelector } from '@/Redux/Hooks';
import GymManagementFilters from '@/components/features/GymManagement/GymManagementFilters';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { classesFilterStatuses } from './Utils';
import ClassManagementTable from '@/components/features/ClassManagement/ClassManagementTable';
import { useClassActionManager } from './ClassActionManager';
import ClassManagementFilters from '@/components/features/ClassManagement/ClassManagementFilters';

const ClassManagement = () => {
  const { handleGetClassesList } = useClassActionManager();
  const { classes, loading, pagination } = useAppSelector((state) => state.classManagementRecords);
  const [filters, setFilters] = useState({
    status: 'all',
    search: '',
  });

  useEffect(() => {
    handleGetClassesList({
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

  const handleStatusChange = (status: string) => {
    setFilters((prev) => ({ ...prev, status }));
  };

  return (
    <div className="space-y-4">
      <ClassManagementFilters onChange={(filters) => onFiltersChange(filters)} />

      {/* Table */}
      <ClassManagementTable loading={loading} records={classes ?? []} pagination={pagination} />
    </div>
  );
};

export default ClassManagement;
