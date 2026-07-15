import { customToast } from '@/Common/Components/ShowToast';
import { getDashboardRecords } from '@/Redux/Dashboard/Slice';
import { useAppDispatch } from '@/Redux/Hooks';
import { getPaymentManagementList, getPaymentStats } from '@/Redux/Payments/Slice';
import { removeToken } from '@/Services/JwtService';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export const useHomeActionManager = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const dispatch = useAppDispatch();

  //get team members list
  const handleGetDashboardRecords = (filters: { filter?: string | null; startDate?: Date | null; endDate?: Date | null }) => {
    dispatch(getDashboardRecords(filters))
      .unwrap()
      .then((res: any) => {})
      .catch((err: any) => {
        if (err == 'Session Timeout') {
          removeToken();
          window.location.href = '/auth/login';
        }

        customToast.error(err || 'Failed to fetch payment list');
      });
  };

  return {
    loading,
    handleGetDashboardRecords,
  };
};
