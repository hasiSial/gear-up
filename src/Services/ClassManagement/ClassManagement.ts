import type { ClassStatus, CreateClassManagementTypes } from '@/pages/Dashboard/manageClasses/Types';
import api from '../Api';

export const getClassManagementDataHandler = async (page: number, limit: number, search?: string, status?: string, gymId?: number) => {
  return api.get('/admin/class', {
    params: {
      page,
      limit,
      search,
      status,
      gymId,
    },
  });
};

export const createNewClassHandler = async (data: CreateClassManagementTypes) => {
  return api.post('/admin/class', data);
};

export const getClassGymDataHandler = async () => {
  return api.get('/admin/class/gyms');
};

export const getSingleClassDataHandler = async (id: number) => {
  return api.get(`/admin/class/${id}`);
};

export const updateSingleClassDataHandler = async (id: number, data: CreateClassManagementTypes) => {
  return api.patch(`/admin/class/${id}`, data);
};

export const updateClassStatusDataHandler = async (id: number, status: ClassStatus) => {
  return api.patch(`/admin/class/${id}/status`, { status });
};

export const getClassGymDetailDataHandler = async (gymId: number) => {
  return api.get(`/admin/class/gym-details/${gymId}`);
};

export const deleteClassHandler = async (classId: number) => {
  return api.delete(`/admin/class/${classId}`);
};
