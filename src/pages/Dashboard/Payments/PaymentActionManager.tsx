import { customToast } from '@/Common/Components/ShowToast';
import { useAppDispatch } from '@/Redux/Hooks';
import { exportPaymentRecords, getPaymentManagementList, getPaymentStats, getSinglePaymentDetail } from '@/Redux/Payments/Slice';
import { downloadBase64CSV } from '@/Utils/Helpers';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const usePaymentActionManager = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [singlePaymentRecord, setSinglePaymentRecord] = useState<any>();
  const dispatch = useAppDispatch();

  //get payments stats
  const handleGetPaymentStats = () => {
    dispatch(getPaymentStats());
  };

  //get payment list
  const handleGetPaymentList = (filters: { page: number; limit: number; query?: string; status?: string | null; gymId?: number; startDate?: Date; endDate?: Date }) => {
    dispatch(getPaymentManagementList(filters))
      .unwrap()
      .then((res: any) => {})
      .catch((err: any) => {
        customToast.error(err || 'Failed to fetch payment list');
      });
  };
  //get single payment record
  const handleGetSinglePayment = (id: number) => {
    setLoading(true);
    dispatch(getSinglePaymentDetail(id))
      .unwrap()
      .then((res: any) => {
        setSinglePaymentRecord(res);
      })
      .catch((err: any) => {
        customToast.error(err || 'Failed to fetch payment list');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  //export payment reocrds
  const handleExportPaymentRecords = (filters: { query?: string; status?: string | null; gymId?: number; startDate?: Date; endDate?: Date }) => {
    dispatch(exportPaymentRecords(filters))
      .unwrap()
      .then((res: any) => {
        const { filename, data } = res;

        downloadBase64CSV(data, filename);
      })
      .catch((err: any) => {
        customToast.error(err || 'Failed to fetch payment list');
      });
  };

  return {
    loading,
    handleGetPaymentStats,
    handleGetPaymentList,
    handleGetSinglePayment,
    singlePaymentRecord,
    handleExportPaymentRecords,
  };
};
