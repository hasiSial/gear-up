import { Badge } from '@/components/ui/badge';
import * as ColumnFormatters from './ColumnFormatters/ColumnFormatters';
import Table from '@/components/ui/table/Table';
import type { FC } from 'react';
import type { UserManagementUser } from '@/pages/Dashboard/UsersManagement/Types';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { useNavigate, useParams } from 'react-router-dom';
import type { Pagination } from '@/Utils/Types';
import { useAppDispatch } from '@/Redux/Hooks';
import { getUserManagementList, getUserManagementPaginatedList } from '@/Redux/UserManagement/Slice';
import { getUMStatusBadge } from '@/pages/Dashboard/UsersManagement/Utils';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { useCustomAlert } from '@/Common/Components/CustomAlert';
import { toUpper } from 'lodash';
import { capitalizeFirstLetter } from '@/Utils/Helpers';

const UserManagementTable: FC<{ loading: boolean; users: UserManagementUser[]; pagination: Pagination; onStatusUpdate: (id: number) => void }> = ({
  users,
  pagination,
  loading,
  onStatusUpdate,
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const showAlert = useCustomAlert();

  const updateUserStatus = (user: any) => {
    showAlert({
      title: user.status == 'active' ? 'Block User' : 'Unblock User',
      description: `Are you sure you want to ${user.status == 'active' ? 'block' : 'unblock'} this user?\n ${
        user?.status == 'active' ? 'Blocked users will no longer be able to book classes, join chats, or receive gym announcements.' : ''
      }`,
      confirmText: 'Yes',
      cancelText: 'No',
      customLogo: <Icon icon="/icons/user-block.svg" fill={true} className={`${user.status == 'Active' ? 'text-success-500' : 'text-error-25'}`} />,
      logoClasses: user.status == 'Active' ? 'bg-success-100 text-error' : 'bg-error-100 text-error',
      onConfirm: () => {
        onStatusUpdate?.(user?.userId!);
      },
      classNames: {
        confirmButton: 'customAlterConfirmButton',
        cancelButton: 'customAlterCancelButton',
      },
    });
  };

  const userManagementListColumns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: any, b: any) => {
        const nameA = a?.name?.toLowerCase() || '';
        const nameB = b?.name?.toLowerCase() || '';
        return nameA.localeCompare(nameB);
      },
      render: (_: any, record: UserManagementUser) => ColumnFormatters.NameFormatter(record),
    },

    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      sorter: (a: UserManagementUser, b: UserManagementUser) => (a.email || '').localeCompare(b.email || ''),
      render: (_: any, record: UserManagementUser) => <span className="text-table whitespace-nowrap">{record.email}</span>,
    },

    {
      title: 'Classes Booked',
      dataIndex: 'classBooked',
      key: 'classBooked',
      sorter: (a: UserManagementUser, b: UserManagementUser) => Number(a.classBooked) - Number(b.classBooked),
      render: (_: any, record: UserManagementUser) => <span className="text-table whitespace-nowrap">{record.classBooked}</span>,
    },

    {
      title: 'Last Booking Date',
      dataIndex: 'lastBookingDate',
      key: 'lastBookingDate',
      sorter: (a: UserManagementUser, b: UserManagementUser) => new Date(a.lastBookingDate!).getTime() - new Date(b.lastBookingDate!).getTime(),
      render: (_: any, record: UserManagementUser) => (
        <span className="text-table whitespace-nowrap">{record.lastBookingDate ? format(new Date(record.lastBookingDate), 'MMM dd, yyyy') : '---'}</span>
      ),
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
      render: (_: any, record: UserManagementUser) => (
        <Badge className={`text-center shadow-none rounded-full ${getUMStatusBadge(record.status)}`}>{capitalizeFirstLetter(record.status)}</Badge>
      ),
    },

    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',

      render: (_: any, record: UserManagementUser) => (
        <div className="flex gap-2">
          <Button
            onClick={() => {
              navigate(`/dashboard/user-management/${record.userId}`);
            }}
            variant={'link'}
            className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-primary-500/15 font-semibold"
          >
            <Icon icon="/icons/eye-outline.svg" stroke={true} />
          </Button>
          <Button
            onClick={() => updateUserStatus(record)}
            type="button"
            variant="link"
            className={`${record.status == 'active' ? 'bg-brightTeal-500/15' : 'bg-error-500/15'} w-[32px] h-[32px] rounded-full flex items-center justify-center font-semibold`}
          >
            <Icon
              icon={`${record.status == 'active' ? '/icons/user-add-outline.svg' : '/icons/user-block-outline.svg'}`}
              className={`${record.status == 'active' ? 'text-brightTeal-500' : 'text-error-500'}`}
              stroke={true}
            />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Table
        // loading={loading}
        columns={userManagementListColumns}
        dataSource={users}
        rowKey="id"
        headerStyle=""
        pagination={{
          totalItems: +pagination.total,
          totalPages: +pagination.totalPages,
          itemCount: users.length,
          itemsPerPage: +pagination.limit,
          currentPage: +pagination.page,
          setitemsPerPage: (val: number) => {
            dispatch(getUserManagementList({ page: 1, limit: val }));
          },
          onPageChange: (page: number) => {
            dispatch(getUserManagementList({ page, limit: pagination.limit }));
          },
        }}
      />
    </div>
  );
};

export default UserManagementTable;
