import api from '../Api';

export const getUserManagementDataHandler = async (page: number, limit: number, search?: string, statusFilter?: string | null) => {
  return api.get('admin/users', {
    params: {
      page,
      limit,
      searchQuery: search,
      statusFilter,
    },
  });
};

export const getSingleUserDataHandler = async (id: number) => {
  return api.get(`admin/users/${id}/details`);
};

export const getUpdateUserDataHandler = async (id: number) => {
  return api.patch(`admin/users/${id}/status-update`);
};

export const getPaginatedUserManagementDataHandler = async (page: number, limit: number) => {
  return api.get('admin/user-management/paginated', { params: { page, limit } });
};
