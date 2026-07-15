import { Badge } from '@/components/ui/badge';
import * as ColumnFormatters from './ColumnFormatters/ColumnFormatters';
import Table from '@/components/ui/table/Table';
import type { FC } from 'react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import type { Pagination } from '@/Utils/Types';
import { useAppDispatch } from '@/Redux/Hooks';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import type { ClassManagementTypes } from '@/pages/Dashboard/manageClasses/Types';
import { getClassBookingStatusBadge, getClassesStatusBadge } from '@/pages/Dashboard/manageClasses/Utils';
import { useCustomAlert } from '@/Common/Components/CustomAlert';
import { useClassActionManager } from '@/pages/Dashboard/manageClasses/ClassActionManager';
import { getUserManagementPaginatedList } from '@/Redux/UserManagement/Slice';
import { getClassManagementList } from '@/Redux/ClassManagement/Slice';

const ClassManagementTable: FC<{ loading: boolean; records: ClassManagementTypes[]; pagination: Pagination; isAllColumnShow?: boolean }> = ({
  records,
  pagination,
  loading,
  isAllColumnShow = true,
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { handleDeleteClass } = useClassActionManager();

  const showAlert = useCustomAlert();

  const deleteClass = (classId: number) => {
    showAlert({
      title: 'Delete Class',
      description: 'Are you sure you want to delete this class? This will notify all booked users immediately.',
      confirmText: 'Yes',
      cancelText: 'No',
      customLogo: <Icon icon="/icons/trash-2.svg" fill={true} className="text-error-25" />,
      logoClasses: 'bg-error-100 text-error',
      onConfirm: () => {
        handleDeleteClass(classId!);
        // onDelete?.(classDetail?.id!);
      },
      classNames: {
        confirmButton: 'customAlterConfirmButton',
        cancelButton: 'customAlterCancelButton',
      },
    });
  };

  const classesManagementListColumns = [
    {
      title: 'Class Title',
      dataIndex: 'title',
      key: 'title',
      sorter: (a: ClassManagementTypes, b: ClassManagementTypes) => a.classTitle.localeCompare(b.classTitle),
      render: (_: any, record: ClassManagementTypes) => ColumnFormatters.ClassesManagementNameFormatter(record),
    },
    {
      title: 'Gym Associated',
      dataIndex: 'associated',
      key: 'gymAssociation',
      sorter: (a: ClassManagementTypes, b: ClassManagementTypes) => (a.gymAssociation || '').localeCompare(b.gymAssociation || ''),
      render: (_: any, record: ClassManagementTypes) => <span className="text-table whitespace-nowrap">{record.gymAssociation}</span>,
    },
    {
      title: 'Date & Time',
      dataIndex: 'date',
      key: 'dateTime',
      sorter: (a: ClassManagementTypes, b: ClassManagementTypes) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime(),
      render: (_: any, record: ClassManagementTypes) => (
        <span className="text-table whitespace-nowrap">{record.dateTime ? format(new Date(record.dateTime), 'MMM dd, yyyy') : '---'}</span>
      ),
    },
    {
      title: 'Total Spots',
      dataIndex: 'totalSpot',
      key: 'totalSpots',
      sorter: (a: ClassManagementTypes, b: ClassManagementTypes) => a.totalSpots - b.totalSpots,
      render: (_: any, record: ClassManagementTypes) => <span className="text-table whitespace-nowrap">{record.totalSpots}</span>,
    },
    {
      title: 'Booked Spots',
      dataIndex: 'bookedSpot',
      key: 'bookedSpots',
      sorter: (a: ClassManagementTypes, b: ClassManagementTypes) => a.bookedSpots - b.bookedSpots,
      render: (_: any, record: ClassManagementTypes) => <span className="text-table whitespace-nowrap">{record.bookedSpots}</span>,
    },
    {
      title: 'Class Price',
      dataIndex: 'price',
      key: 'classPrice',
      sorter: (a: ClassManagementTypes, b: ClassManagementTypes) => a.classPrice! - b.classPrice!,
      render: (_: any, record: ClassManagementTypes) => <span className="text-table whitespace-nowrap">${record.classPrice}</span>,
    },
    {
      title: 'Class Status',
      dataIndex: 'classStatus',
      key: 'classStatus',
      sorter: (a: ClassManagementTypes, b: ClassManagementTypes) => a.classStatus.localeCompare(b.classStatus),
      render: (_: any, record: ClassManagementTypes) => (
        <Badge className={`text-center shadow-none rounded-full ${getClassesStatusBadge(record.classStatus)}`}>{record.classStatus}</Badge>
      ),
    },
    {
      title: 'Booking Status',
      dataIndex: 'bookingStatus',
      key: 'bookingStatus',
      sorter: (a: ClassManagementTypes, b: ClassManagementTypes) => a.bookingStatus.localeCompare(b.bookingStatus),

      render: (_: any, record: ClassManagementTypes) => (
        <Badge className={`text-center shadow-none rounded-full ${getClassBookingStatusBadge(record.bookingStatus)}`}>{record.bookingStatus}</Badge>
      ),
    },

    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
      render: (_: any, record: ClassManagementTypes) => (
        <div className="flex gap-2">
          <Button
            type="button"
            onClick={() => navigate(`/dashboard/manage-classes/${record.classId}`)}
            variant="link"
            className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-primary-500/15 font-semibold"
          >
            <Icon icon="/icons/pencil-outline.svg" stroke={true} />
          </Button>

          <Button
            type="button"
            onClick={() => deleteClass(record?.classId)}
            variant="link"
            className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-error-500/15 font-semibold"
          >
            <Icon icon="/icons/trash.svg" className="text-error-500" stroke={true} />
          </Button>
        </div>
      ),
    },
  ];

  const limitedColumns = classesManagementListColumns.filter((col) => ['title', 'dateTime', 'classPrice', 'classStatus', 'action'].includes(col.key as string));

  const columnsToShow = isAllColumnShow ? classesManagementListColumns : limitedColumns;

  return (
    <div className="">
      <Table
        loading={loading}
        // loading={false}
        columns={columnsToShow}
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
            dispatch(getClassManagementList({ page: 1, limit: val }));
          },
          onPageChange: (page: number) => {
            dispatch(getClassManagementList({ page, limit: pagination.limit }));
          },
        }}
      />
    </div>
  );
};

export default ClassManagementTable;
