import type { Pagination } from '@/Utils/Types';

export interface teamManagementResponse {
  users: teamManagementUser[];
  meta: Pagination;
}

export interface teamManagementUser {
  userId: number | null;
  firstName: string;
  lastName: string;
  avatar: string;
  email?: string;
  role: string;
  status: string;
}

export interface CreateTeamMember {
  userId?: number;
  firstName: string;
  lastName?: string;
  email: string;
  avatar?: string | null;
}
