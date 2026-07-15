import api from '../Api';
import type { CreateTeamMember } from '@/pages/Dashboard/manageTeam/Types';

export const getTeamMemberDataHandler = async (page: number, limit: number, searchQuery?: string) => {
  return api.get('/admin/team', {
    params: {
      page,
      limit,
      searchQuery,
    },
  });
};

export const createNewTeamMemberHandler = async (data: CreateTeamMember) => {
  return api.post('/admin/team', data);
};

export const updateTeamMemberHandler = async (id: number, data: any) => {
  return api.patch(`/admin/team/${id}`, data);
};

export const deleteTeamMemberHandler = async (classId: number) => {
  return api.delete(`/admin/team/${classId}`);
};
