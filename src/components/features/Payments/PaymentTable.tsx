import { Badge } from '@/components/ui/badge';
import * as ColumnFormatters from './ColumnFormatters/ColumnFormatters';
import Table from '@/components/ui/table/Table';
import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Pagination } from '@/Utils/Types';
import { useAppDispatch } from '@/Redux/Hooks';
import type { GetPaymentTypes } from '@/pages/Dashboard/Payments/Types';
import { getPaymentStatusBadge } from '@/pages/Dashboard/Payments/Utils';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { formatSeparate } from '@/Utils/Helpers';

const PaymentTable: FC<{ loading: boolean; payments: GetPaymentTypes[]; pagination: Pagination }> = ({ payments, pagination, loading }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const paymentListColumns = [
    {
      title: 'User Name',
      dataIndex: 'user',
      key: 'name',
      sorter: (a: GetPaymentTypes, b: GetPaymentTypes) => {
        const nameA = a.user?.username?.toLowerCase() || '';
        const nameB = b.user?.username?.toLowerCase() || '';
        return nameA.localeCompare(nameB);
      },

      render: (_: any, record: GetPaymentTypes) => (record?.user ? ColumnFormatters.NameFormatter(record.user) : 'N/A'),
    },

    {
      title: 'Transaction ID',
      dataIndex: 'transactionId',
      key: 'transactionId',
      sorter: (a: GetPaymentTypes, b: GetPaymentTypes) => a.transactionId.localeCompare(b.transactionId),
      render: (_: any, record: GetPaymentTypes) => <span className="text-table">{record.transactionId ?? 'N/A'}</span>,
    },

    {
      title: 'Class Name',
      dataIndex: 'className',
      key: 'className',
      sorter: (a: GetPaymentTypes, b: GetPaymentTypes) => a.className.localeCompare(b.className),
      render: (_: any, record: GetPaymentTypes) => <span className="text-table">{record.className ?? 'N/A'}</span>,
    },

    {
      title: 'Gym Name',
      dataIndex: 'gymName',
      key: 'gymName',
      sorter: (a: GetPaymentTypes, b: GetPaymentTypes) => a.gymName.localeCompare(b.gymName),
      render: (_: any, record: GetPaymentTypes) => <span className="text-table">{record.gymName ?? 'N/A'}</span>,
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      sorter: (a: GetPaymentTypes, b: GetPaymentTypes) => Number(a.amount || 0) - Number(b.amount || 0),
      render: (_: any, record: GetPaymentTypes) => <span className="text-table !text-primary">${record.amount ? Number(record.amount).toLocaleString() : 'N/A'}</span>,
    },

    {
      title: 'Date',
      dataIndex: 'paymentDate',
      key: 'paymentDate',
      sorter: (a: GetPaymentTypes, b: GetPaymentTypes) => new Date(a.date).getTime() - new Date(b.date).getTime(),
      render: (_: any, record: GetPaymentTypes) => <span className="text-table whitespace-nowrap">{record.date ? format(new Date(record.date), 'MMM dd, yyyy') : '---'}</span>,
    },

    {
      title: 'Status',
      dataIndex: 'paymentStatus',
      key: 'paymentStatus',
      sorter: (a: GetPaymentTypes, b: GetPaymentTypes) => a.status.localeCompare(b.status),
      render: (_: any, record: GetPaymentTypes) => (
        <Badge className={`text-center shadow-none rounded-full ${getPaymentStatusBadge(record.status)}`}>{formatSeparate(record.status)}</Badge>
      ),
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',

      render: (_: any, record: GetPaymentTypes) => (
        <div className="flex gap-2">
          <Button
            onClick={() => {
              navigate(`/dashboard/payments/${record.paymentId}`);
            }}
            variant={'link'}
            className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-primary-500/15 font-semibold"
          >
            <Icon icon="/icons/eye-outline.svg" stroke={true} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Table
        loading={loading}
        columns={paymentListColumns}
        dataSource={payments}
        rowKey="id"
        headerStyle="bg-neutral-400 rounded-xl"
        pagination={{
          totalItems: +pagination.total,
          totalPages: +pagination.totalPages,
          itemCount: payments.length,
          itemsPerPage: +pagination.limit,
          currentPage: +pagination.page,
          setitemsPerPage: (val: number) => {
            // dispatch(getPaymentsPaginatedList({ page: pagination.page, limit: val }));
          },
          onPageChange: (page: number) => {
            // dispatch(getPaymentsPaginatedList({ page, limit: pagination.limit }));
          },
        }}
      />
    </div>
  );
};

export default PaymentTable;
