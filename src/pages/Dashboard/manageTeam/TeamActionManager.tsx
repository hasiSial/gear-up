import { customToast } from '@/Common/Components/ShowToast';
import { DeleteClass, getClassGymDetail, getClassGymList, getClassManagementList } from '@/Redux/ClassManagement/Slice';
import { useAppDispatch } from '@/Redux/Hooks';
import { deleteTeamMember, getTeamMembersList } from '@/Redux/TeamManagement/Slice';
import { ManageTeam } from '@/routes/Index';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useTeamActionManager = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const dispatch = useAppDispatch();

  //get team members list
  const handleGetTeamMemberList = (filters: { page: number; limit: number; query?: string }) => {
    dispatch(getTeamMembersList(filters))
      .unwrap()
      .then((res: any) => {})
      .catch((err: any) => {
        customToast.error(err || 'Failed to fetch team list');
      });
  };

  //delete team member
  const handleDeleteTeamMember = (id: number) => {
    setLoading(true);

    dispatch(deleteTeamMember(id))
      .unwrap()
      .then((res: any) => {
        customToast.success(res?.message || 'Team member deleted successfully');
        dispatch(getTeamMembersList({ page: 1, limit: 10 }));
        navigate(ManageTeam());
      })
      .catch((err: any) => {
        customToast.error(err || 'Failed to delete team member');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return {
    loading,
    handleGetTeamMemberList,
    handleDeleteTeamMember,
  };
};
