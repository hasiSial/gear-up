import { Badge } from '@/components/ui/badge';
import * as ColumnFormatters from './ColumnFormatters/ColumnFormatters';
import Table from '@/components/ui/table/Table';
import { useState, type FC } from 'react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import type { Pagination } from '@/Utils/Types';
import { useAppDispatch } from '@/Redux/Hooks';
import type { gymManagement } from '@/pages/Dashboard/manageGym/Types';
import { getGymManagementStatusBadge } from '@/pages/Dashboard/manageGym/Utils';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { useCustomAlert } from '@/Common/Components/CustomAlert';
import { capitalizeFirstLetter } from '@/Utils/Helpers';
import { useGymActionManager } from '@/pages/Dashboard/manageGym/GymActionManager';
import { getGymManagementList } from '@/Redux/GymManagement/Slice';

const GymManagementTable: FC<{ loading: boolean; records: gymManagement[]; pagination: Pagination }> = ({ records, pagination, loading }) => {
  const navigate = useNavigate();
  const { handleDeleteGym } = useGymActionManager();
  const dispatch = useAppDispatch();
  const [selectedRows, setSelectedRows] = useState<any[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const showAlert = useCustomAlert();

  console.log('selectedRowKeys:', selectedRowKeys);

  const deleteGym = (gymId: number) => {
    showAlert({
      title: 'Delete Selected Gyms',
      description: 'Are you sure you want to delete selected gym permanently?',
      confirmText: 'Yes',
      cancelText: 'No',
      customLogo: <Icon icon="/icons/trash-2.svg" fill={true} className="text-error-25" />,
      logoClasses: 'bg-error-100 text-error',
      onConfirm: () => {
        handleDeleteGym({ id: gymId, isNavigate: false });
      },
      classNames: {
        confirmButton: 'customAlterConfirmButton',
        cancelButton: 'customAlterCancelButton',
      },
    });
  };

  console.log('selectedRows:', selectedRows);

  const gymManagementListColumns = [
    {
      title: 'Gym Name',
      dataIndex: 'gymName',
      key: 'name',
      sorter: (a: any, b: any) => {
        const nameA = a?.gymName?.toLowerCase() || '';
        const nameB = b?.gymName?.toLowerCase() || '';
        return nameA.localeCompare(nameB);
      },
      render: (_: any, record: gymManagement) => ColumnFormatters.NameFormatter(record),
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
      render: (_: any, record: gymManagement) => <span className="text-table whitespace-nowrap">{record.email}</span>,
    },

    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
      sorter: (a: any, b: any) => {
        const nameA = a?.name?.toLowerCase() || '';
        const nameB = b?.name?.toLowerCase() || '';
        return nameA.localeCompare(nameB);
      },
      render: (_: any, record: gymManagement) => <span className="text-table whitespace-nowrap">{record.address}</span>,
    },

    {
      title: 'Phone Number',
      dataIndex: 'phone',
      key: 'phone',
      sorter: (a: any, b: any) => {
        const nameA = a?.name?.toLowerCase() || '';
        const nameB = b?.name?.toLowerCase() || '';
        return nameA.localeCompare(nameB);
      },
      render: (_: any, record: gymManagement) => <span className="text-table whitespace-nowrap">{record.phoneNumber}</span>,
    },

    {
      title: 'Classes Listed',
      dataIndex: 'classList',
      key: 'classList',
      sorter: (a: any, b: any) => {
        const nameA = a?.name?.toLowerCase() || '';
        const nameB = b?.name?.toLowerCase() || '';
        return nameA.localeCompare(nameB);
      },
      render: (_: any, record: gymManagement) => <span className="text-table whitespace-nowrap">{record.classListed}</span>,
    },

    {
      title: 'Date Added',
      dataIndex: 'addedDate',
      key: 'addedDate',
      sorter: (a: any, b: any) => {
        // last active is timestamp
        const lastActiveA = a?.lastActive || 0;
        const lastActiveB = b?.lastActive || 0;
        return lastActiveA - lastActiveB;
      },
      render: (_: any, record: gymManagement) => <span className="text-table whitespace-nowrap">{record.dateAdded ? format(record.dateAdded, 'MMM dd, yyyy') : '---'}</span>,
    },

    {
      title: 'Price Range',
      dataIndex: 'priceRange',
      key: 'priceRange',
      sorter: (a: any, b: any) => {
        const nameA = a?.name?.toLowerCase() || '';
        const nameB = b?.name?.toLowerCase() || '';
        return nameA.localeCompare(nameB);
      },
      render: (_: any, record: gymManagement) => <span className="text-table whitespace-nowrap">{record.priceRange}</span>,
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
      render: (_: any, record: gymManagement) => (
        <Badge className={`text-center shadow-none rounded-full ${getGymManagementStatusBadge(record.status)}`}>{capitalizeFirstLetter(record.status)}</Badge>
      ),
    },

    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',

      render: (_: any, record: gymManagement) => (
        <div className="flex gap-2">
          <Button
            onClick={() => {
              navigate(`/dashboard/manage-gym/${record.gymId}`);
            }}
            variant={'link'}
            className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-primary-500/15 font-semibold"
          >
            <Icon icon="/icons/pencil-outline.svg" stroke={true} />
          </Button>
          <Button
            type="button"
            onClick={() => deleteGym(record.gymId)}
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
        columns={gymManagementListColumns}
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
            dispatch(getGymManagementList({ page: 1, limit: val }));
          },
          onPageChange: (page: number) => {
            dispatch(getGymManagementList({ page, limit: pagination.limit }));
          },
        }}
        // rowSelection={{
        //   selectedRowKeys,
        //   onChange: (keys: React.Key[], rows: any[]) => {
        //     setSelectedRowKeys(keys);
        //     setSelectedRows(rows);
        //   },
        // }}
        // selectedRows={selectedRows}
      />
    </div>
  );
};

export default GymManagementTable;
