import { useEffect, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { useAppSelector } from '@/Redux/Hooks';
import { useNavigate } from 'react-router-dom';
import TeamManagementTable from '@/components/features/TeamManagement/TeamManagementTable';
import { useTeamActionManager } from './TeamActionManager';
import TeamManagementFilters from '@/components/features/TeamManagement/TeamManagementFilters';
import { AddTeam } from '@/routes/Index';

const TeamManagement = () => {
  const navigate = useNavigate();
  const { handleGetTeamMemberList } = useTeamActionManager();

  const { teamMembers, loading, pagination } = useAppSelector((state) => state.teamManagementRecords);

  const [filters, setFilters] = useState({
    search: '',
  });

  useEffect(() => {
    handleGetTeamMemberList({
      page: 1,
      limit: 10,
      query: filters.search || undefined,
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
      <div className="w-full flex flex-wrap items-center justify-between space-y-3">
        <h2 className="text-2xl font-bold">All Team</h2>
        <div className="flex flex-col lg:flex-row xl:items-center gap-3 w-full xl:w-auto">
          <TeamManagementFilters onChange={(filters) => onFiltersChange(filters)} />
          <Button onClick={() => navigate(AddTeam())} className="bg-primary hover:bg-primary-800 text-text-950 text-base font-medium rounded-full h-[54px] px-5 py-5" type="button">
            <Icon icon="/icons/add-circle.svg" className="" />
            Add Team Member
          </Button>
        </div>
      </div>
      <TeamManagementTable loading={loading} records={teamMembers ?? []} pagination={pagination} />
    </div>
  );
};

export default TeamManagement;
