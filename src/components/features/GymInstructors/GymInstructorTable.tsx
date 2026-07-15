import { Badge } from '@/components/ui/badge';
import * as ColumnFormatters from './ColumnFormatters/ColumnFormatters';
import Table from '@/components/ui/table/Table';
import { useState, type FC } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate, useParams } from 'react-router-dom';
import type { Pagination } from '@/Utils/Types';
import { useAppDispatch } from '@/Redux/Hooks';
import { getUserManagementPaginatedList } from '@/Redux/UserManagement/Slice';
import type { GymInstructorResponse, gymManagement } from '@/pages/Dashboard/manageGym/Types';
import { getGymInstructorStatusBadge, getGymManagementStatusBadge } from '@/pages/Dashboard/manageGym/Utils';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { useCustomAlert } from '@/Common/Components/CustomAlert';
import { capitalizeFirstLetter } from '@/Utils/Helpers';
import { useGymActionManager } from '@/pages/Dashboard/manageGym/GymActionManager';
import { setEditInstructor, setInstructorRecord } from '@/Redux/GymManagement/Slice';

const GymInstructorTable: FC<{ loading: boolean; records: GymInstructorResponse[]; pagination: Pagination }> = ({ records, pagination, loading }) => {
  const navigate = useNavigate();
  const { handleDeleteInstructor } = useGymActionManager();
  const dispatch = useAppDispatch();
  const { id } = useParams<{ id: string }>();

  const showAlert = useCustomAlert();

  const deleteInstructor = (instructorId: number) => {
    showAlert({
      title: 'Delete Selected Instructor',
      description: 'Are you sure you want to delete selected instructor permanently?',
      confirmText: 'Yes',
      cancelText: 'No',
      customLogo: <Icon icon="/icons/trash-2.svg" fill={true} className="text-error-25" />,
      logoClasses: 'bg-error-100 text-error',
      onConfirm: () => {
        handleDeleteInstructor({ gymId: Number(id), instructorId });
      },
      classNames: {
        confirmButton: 'customAlterConfirmButton',
        cancelButton: 'customAlterCancelButton',
      },
    });
  };

  const gymInstructorListColumns = [
    {
      title: 'Instructor Name',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: any, b: any) => {
        const nameA = a?.name?.toLowerCase() || '';
        const nameB = b?.name?.toLowerCase() || '';
        return nameA.localeCompare(nameB);
      },
      render: (_: any, record: GymInstructorResponse) => ColumnFormatters.NameFormatter(record),
    },
    {
      title: 'Level',
      dataIndex: 'level',
      key: 'level',
      sorter: (a: any, b: any) => {
        const levelA = a?.level?.toLowerCase() || '';
        const levelB = b?.level?.toLowerCase() || '';
        return levelA.localeCompare(levelB);
      },
      render: (_: any, record: GymInstructorResponse) => <span className="text-table whitespace-nowrap">{record.level}</span>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      sorter: (a: any, b: any) => {
        const statusA = a?.status?.toLowerCase?.() || '';
        const statusB = b?.status?.toLowerCase?.() || '';
        return statusA.localeCompare(statusB);
      },
      render: (_: any, record: GymInstructorResponse) => (
        <Badge className={`text-center shadow-none rounded-full ${getGymInstructorStatusBadge(record.status)}`}>{capitalizeFirstLetter(record.status)}</Badge>
      ),
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
      render: (_: any, record: GymInstructorResponse) => (
        <div className="flex gap-2">
          <Button
            type="button"
            onClick={() => {
              dispatch(setEditInstructor(true));
              dispatch(setInstructorRecord(record));
            }}
            variant="link"
            className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-primary-500/15 font-semibold"
          >
            <Icon icon="/icons/pencil-outline.svg" stroke />
          </Button>

          <Button
            type="button"
            onClick={() => deleteInstructor(record.gymInstructorId!)}
            variant="link"
            className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-error-500/15 font-semibold"
          >
            <Icon icon="/icons/trash.svg" className="text-error-500" stroke />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="">
      <Table
        loading={loading}
        // loading={false}
        columns={gymInstructorListColumns}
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
            dispatch(getUserManagementPaginatedList({ page: 1, limit: val }));
          },
          onPageChange: (page: number) => {
            dispatch(getUserManagementPaginatedList({ page, limit: pagination.limit }));
          },
        }}
      />
    </div>
  );
};

export default GymInstructorTable;
