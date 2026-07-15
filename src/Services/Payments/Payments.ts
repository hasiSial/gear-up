import api from '../Api';

export const getPaymentStatsDataHandler = async () => {
  return api.get('/admin/payment/dashboard');
};

export const getPaymentsDataHandler = async (page: number, limit: number, search?: string, status?: string | null, gymId?: number, startDate?: Date, endDate?: Date) => {
  return api.get('/admin/payment', {
    params: {
      page,
      limit,
      search,
      status,
      gymId,
      startDate,
      endDate,
    },
  });
};

export const getSinglePaymentDataHandler = async (id: number) => {
  return api.get(`/admin/payment/${id}`);
};

export const exportPaymentsDataHandler = async (search?: string, status?: string | null, gymId?: number, startDate?: Date, endDate?: Date) => {
  return api.get('/admin/payment/export', {
    params: {
      search,
      status,
      gymId,
      startDate,
      endDate,
    },
  });
};
