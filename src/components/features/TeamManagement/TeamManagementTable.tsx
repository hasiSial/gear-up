import { Badge } from '@/components/ui/badge';
import * as ColumnFormatters from './ColumnFormatters/ColumnFormatters';
import Table from '@/components/ui/table/Table';
import type { FC } from 'react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import type { Pagination } from '@/Utils/Types';
import { useAppDispatch } from '@/Redux/Hooks';
import { getUserManagementPaginatedList } from '@/Redux/UserManagement/Slice';
import { getGymManagementStatusBadge } from '@/pages/Dashboard/manageGym/Utils';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { useCustomAlert } from '@/Common/Components/CustomAlert';
import type { teamManagementUser } from '@/pages/Dashboard/manageTeam/Types';
import { getTeamManagementStatusBadge } from '@/pages/Dashboard/manageTeam/Utils';
import { EditTeam } from '@/routes/Index';
import { getTeamMembersList, setEditTeamMemberRecord, setIsEditTeamMember } from '@/Redux/TeamManagement/Slice';
import { useTeamActionManager } from '@/pages/Dashboard/manageTeam/TeamActionManager';

const TeamManagementTable: FC<{ loading: boolean; records: teamManagementUser[]; pagination: Pagination }> = ({ records, pagination, loading }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { handleDeleteTeamMember } = useTeamActionManager();

  const showAlert = useCustomAlert();

  const deleteTeamMember = (id: number) => {
    showAlert({
      title: 'Delete Selected Team Member',
      description: 'Are you sure you want to delete selected team member permanently?',
      confirmText: 'Yes',
      cancelText: 'No',
      customLogo: <Icon icon="/icons/trash-2.svg" fill={true} className="text-error-25" />,
      logoClasses: 'bg-error-100 text-error',
      onConfirm: () => {
        if (id) {
          handleDeleteTeamMember?.(id);
        }
      },
      classNames: {
        confirmButton: 'customAlterConfirmButton',
        cancelButton: 'customAlterCancelButton',
      },
    });
  };

  const teamManagementListColumns = [
    {
      title: 'User Name',
      dataIndex: 'firstName',
      key: 'firstName',
      sorter: (a: any, b: any) => {
        const nameA = a?.name?.toLowerCase() || '';
        const nameB = b?.name?.toLowerCase() || '';
        return nameA.localeCompare(nameB);
      },
      render: (_: any, record: teamManagementUser) => ColumnFormatters.NameFormatter(record),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      sorter: (a: any, b: any) => {
        const emailA = a?.email?.toLowerCase() || '';
        const emailB = b?.email?.toLowerCase() || '';
        return emailA.localeCompare(emailB);
      },
      render: (_: any, record: teamManagementUser) => <span className="text-table whitespace-nowrap">{record.email}</span>,
    },

    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      sorter: (a: any, b: any) => {
        const nameA = a?.name?.toLowerCase() || '';
        const nameB = b?.name?.toLowerCase() || '';
        return nameA.localeCompare(nameB);
      },
      render: (_: any, record: teamManagementUser) => <span className="text-table whitespace-nowrap">{record?.role ?? ''}</span>,
    },

    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      sorter: (a: any, b: any) => {
        const statusA = a?.status || 0;
        const statusB = b?.status || 0;
        return statusA - statusB;
      },
      render: (_: any, record: teamManagementUser) => (
        <Badge className={`text-center shadow-none rounded-full ${getTeamManagementStatusBadge(record.status)}`}>{record.status}</Badge>
      ),
    },

    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',

      render: (_: any, record: teamManagementUser) => (
        <div className="flex gap-2">
          <Button
            onClick={() => {
              navigate(EditTeam(record.userId!));
              dispatch(setEditTeamMemberRecord(record));
            }}
            variant={'link'}
            className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-primary-500/15 font-semibold"
          >
            <Icon icon="/icons/pencil-outline.svg" stroke={true} />
          </Button>
          <Button
            type="button"
            onClick={() => deleteTeamMember(record?.userId!)}
            variant="link"
            className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-error-500/15 font-semibold"
          >
            <Icon icon="/icons/trash.svg" className="text-error-500" stroke={true} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="">
      <Table
        loading={loading}
        columns={teamManagementListColumns}
        dataSource={records}
        rowKey="id"
        headerStyle=""
        pagination={{
          totalItems: +pagination.total,
          totalPages: +pagination.totalPages,
          itemCount: records.length,
          itemsPerPage: +pagination.limit,
          currentPage: +pagination.page,
          setitemsPerPage: (val: number) => {
            dispatch(getTeamMembersList({ page: 1, limit: val }));
          },
          onPageChange: (page: number) => {
            dispatch(getTeamMembersList({ page, limit: pagination.limit }));
          },
        }}
      />
    </div>
  );
};

export default TeamManagementTable;
