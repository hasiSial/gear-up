import type { Pagination } from '@/Utils/Types';

export interface UserManagementResponse {
  freeUsersCount: string;
  trialUsersCount: number;
  waitingUsersCount: string;
  paidUsersCount: number;
  careGiverCount: number;
  users: UserManagementUser[];
  meta: Pagination;
}

export interface UserManagementUser {
  userId: string;
  name: string;
  profile: string;
  status: string;
  classBooked: string;
  email: string;
  lastBookingDate: Date | null;
}
