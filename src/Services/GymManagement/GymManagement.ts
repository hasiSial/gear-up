import type { createGym, CreateGymInstructorFormTypes } from '@/pages/Dashboard/manageGym/Types';
import api from '../Api';

export const getGymManagementDataHandler = async (page: number, limit: number, searchQuery?: string, statusFilter?: string) => {
  return api.get('/admin/gyms', {
    params: {
      page,
      limit,
      searchQuery,
      statusFilter,
    },
  });
};

export const createNewGymHandler = async (data: createGym) => {
  return api.post('/admin/gyms', data);
};

export const getSingleGymDetailHandler = async (id: number) => {
  return api.get(`/admin/gyms/${id}`);
};

export const updateSingleGymHandler = async (id: number, data: any) => {
  return api.patch(`/admin/gyms/${id}`, data);
};

export const deleteGymHandler = async (gymId: number) => {
  return api.delete(`/admin/gyms/${gymId}`);
};

export const uploadSingleGymCoverOnUpdateHandler = async (gymId: number, coverImagePath: string) => {
  const payload = {
    gymId,
    coverImagePath,
  };

  return api.post('admin/gyms/cover-image', payload);
};

export const deleteGymCoverImageHandler = async (gymId: number, coverId: number) => {
  return api.delete(`/admin/gyms/${gymId}/cover-image/${coverId}`);
};

export const getGymInstructorDataHandler = async (page: number, limit: number, search?: string, statusFilter?: string) => {
  return api.get('/admin/instructors/list', {
    params: {
      page,
      limit,
      search,
      statusFilter,
    },
  });
};

export const getInstructorByGymIdDataHandler = async (gymId: number, page: number, limit: number, search?: string, statusFilter?: string) => {
  return api.get(`/admin/instructors/gym/${gymId}`, {
    params: {
      page,
      limit,
      search,
      statusFilter,
    },
  });
};

export const updateSingleInstructorHandler = async (id: number, data: any) => {
  return api.patch(`/admin/instructors/${id}`, data);
};

export const createNewGymInstructorHandler = async (data: CreateGymInstructorFormTypes) => {
  return api.post('/admin/instructors/invite', data);
};

export const updateGymStatusDataHandler = async (id: number, status: string) => {
  return api.patch(`/admin/gyms/${id}/status`, { status });
};

export const getSingleInstructorDataHandler = async (gymId: number, page: number, limit: number, search?: string, statusFilter?: string) => {
  return api.get(`/admin/instructors/gym/${gymId}`, {
    params: {
      page,
      limit,
      search,
      statusFilter,
    },
  });
};

export const deleteInstructorHandler = async (gymId: number) => {
  return api.delete(`/admin/instructors/${gymId}`);
};
