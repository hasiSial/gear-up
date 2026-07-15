import api from '../Api';

export const getDasboardDataHandler = async (filter?: string | null, startDate?: Date | null, endDate?: Date | null) => {
  return api.get('/admin/dashboard/full-dashboard', {
    params: {
      filter,
      startDate,
      endDate,
    },
  });
};
