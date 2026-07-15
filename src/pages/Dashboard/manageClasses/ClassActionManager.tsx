import { customToast } from '@/Common/Components/ShowToast';
import { DeleteClass, getClassGymDetail, getClassGymList, getClassManagementList, getSingleClassDetail, updateClassStatus } from '@/Redux/ClassManagement/Slice';
import { useAppDispatch } from '@/Redux/Hooks';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { classGymDetailResponse, ClassGymResponse, ClassManagementTypes, ClassStatus } from './Types';
import { ManageClass } from '@/routes/Index';
import type { Pagination } from '@/Utils/Types';

export const useClassActionManager = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [classLoading, setClassLoading] = useState(false);
  const [classPagination, setClassPagination] = useState<Pagination>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });
  const [classGyms, setClassGyms] = useState<ClassGymResponse[]>([]);
  const [classGymDetail, setClassGymDetail] = useState<classGymDetailResponse | null>(null);
  const [singleClass, setSingleClass] = useState<any>();
  const [classes, setClasses] = useState<ClassManagementTypes[]>([]);

  const dispatch = useAppDispatch();

  //get classes list
  const handleGetClassesList = (filters: { page: number; limit: number; query?: string; status?: string; gymId?: number }) => {
    setClassLoading(true);

    return dispatch(getClassManagementList(filters))
      .unwrap()
      .then((res: any) => {
        setClasses(res?.data);
        setClassPagination(res?.pagination);
      })
      .catch(() => {})
      .finally(() => {
        setClassLoading(false);
      });
  };

  // const handleGetClassesList = (filters: { page: number; limit: number; query?: string; status?: string; gymId?: number }) => {
  //   dispatch(getClassManagementList(filters))
  //     .unwrap()
  //     .then((res: any) => {
  //       setClasses(res?.data);
  //       setClassPagination(res?.pagination);
  //     });
  // };

  //get class gyms
  const handleGetClassGymList = () => {
    dispatch(getClassGymList())
      .unwrap()
      .then((res: any) => {
        setClassGyms(res);
      });
  };

  //get single class
  const handleGetSingleClassDetail = (id: number) => {
    dispatch(getSingleClassDetail(id))
      .unwrap()
      .then((res: any) => {
        setSingleClass(res);
      });
  };

  //update single class
  // const handleUpdateSingleClassDataHandler = (id:number,data:cre)

  //update class status
  const handleUpdateClassStatus = (data: { id: number; status: ClassStatus }) => {
    dispatch(updateClassStatus(data))
      .unwrap()
      .then((res: any) => {
        customToast.success(res?.message || 'Class status update successfully');
        handleGetSingleClassDetail(data?.id);
      });
  };

  //get instruct and disciplines by gymId
  const handleGetClassGymDetail = (gymId: number) => {
    dispatch(getClassGymDetail(gymId))
      .unwrap()
      .then((res: any) => {
        setClassGymDetail(res);
      });
  };

  // Delete class
  const handleDeleteClass = (id: number) => {
    setLoading(true);

    dispatch(DeleteClass(id))
      .unwrap()
      .then((res: any) => {
        customToast.success(res?.message || 'Class deleted successfully');
        handleGetClassesList({ page: 1, limit: 10 });
        navigate(ManageClass());
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return {
    loading,
    classGyms,
    classGymDetail,
    singleClass,
    classLoading,
    classPagination,
    classes,
    handleGetClassesList,
    handleGetClassGymList,
    handleGetClassGymDetail,
    handleGetSingleClassDetail,
    handleDeleteClass,
    handleUpdateClassStatus,
  };
};
