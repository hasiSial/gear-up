import { customToast } from '@/Common/Components/ShowToast';
import { useAppDispatch } from '@/Redux/Hooks';
import { getSingleUser, getUserManagementList, updateUserStatus } from '@/Redux/UserManagement/Slice';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const UMActionManager = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [singleUser, setSingleUser] = useState<any>();
  const [loading, setLoading] = useState(false);
  const [userClasses, setUserClasses] = useState<any[]>([]);

  //get user list
  const handleGetUMList = (filters: { page: number; limit: number; query?: string; status?: string | null }) => {
    dispatch(getUserManagementList(filters))
      .unwrap()
      .then((res: any) => {})
      .catch((err: any) => {
        customToast.error(err || 'Failed to fetch users list');
      });
  };

  //get single user
  const handleGetSingleUMDetail = (id: number) => {
    setLoading(true);
    dispatch(getSingleUser(id))
      .unwrap()
      .then((res: any) => {
        setSingleUser(res);
      })
      .catch((err: any) => {
        customToast.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  //update user status
  const handleUpdateUserStatus = (id: number) => {
    setLoading(true);
    dispatch(updateUserStatus(id))
      .unwrap()
      .then((res: any) => {
        handleGetUMList({ page: 1, limit: 10 });
        customToast.success(res?.message);
      })
      .catch((err: any) => {
        customToast.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return {
    loading,
    singleUser,
    handleGetUMList,
    handleGetSingleUMDetail,
    handleUpdateUserStatus,
  };
};
