import type { CreateTeamMember } from '@/pages/Dashboard/manageTeam/Types';

export const TeamMemberFormDefaultValues: CreateTeamMember = {
  avatar: null,
  firstName: '',
  lastName: '',
  email: '',
};

export const SetTeamMemberFormDefaultValues = (data: CreateTeamMember) => {
  return {
    avatar: data.avatar,
    name: data.firstName,
    lastName: '',
    email: data.email || '',
    userId: data?.userId || null,
  };
};
