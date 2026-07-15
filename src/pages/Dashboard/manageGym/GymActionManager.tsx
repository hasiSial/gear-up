import { customToast } from '@/Common/Components/ShowToast';
import {
  createNewInstructor,
  DeleteGym,
  deleteGymCoverImage,
  deleteInstructor,
  getGymManagementList,
  getInstructorByGymId,
  getSingleGymDetail,
  updateGymStatus,
  updateSingleGym,
  updateSingleInstructor,
  uploadGymCover,
} from '@/Redux/GymManagement/Slice';
import { useAppDispatch } from '@/Redux/Hooks';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CreateGymInstructorFormTypes, SingleGymResponse } from './Types';

export const useGymActionManager = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [gymDetail, setGymDetail] = useState<SingleGymResponse>();

  const dispatch = useAppDispatch();

  //get gym list
  const handleGetGymList = (filters: { page: number; limit: number; query?: string; status?: string }) => {
    dispatch(getGymManagementList(filters))
      .unwrap()
      .then((res: any) => {})
      .catch((err: any) => {
        customToast.error(err || 'Failed to fetch gym list');
      });
  };

  //get single gym
  const handleGetSingleGymDetail = (id: number) => {
    setLoading(true);
    dispatch(getSingleGymDetail(id))
      .unwrap()
      .then((res: SingleGymResponse) => {
        setGymDetail(res);
      })
      .catch((err) => {
        customToast.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  //update single gym
  const handleUpdateSingleGym = (id: number, payload: any) => {
    setLoading(true);
    dispatch(updateSingleGym({ id, payload }))
      .unwrap()
      .then((res) => {
        customToast.success(res.message || 'Gym updated successfully');
        handleGetSingleGymDetail(res.data?.gymId!);
      })
      .catch((err) => {
        customToast.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // Delete gym
  const handleDeleteGym = ({ id, isNavigate }: { id: number; isNavigate?: boolean }) => {
    setLoading(true);

    dispatch(DeleteGym(id))
      .unwrap()
      .then((res: any) => {
        customToast.success(res?.message || 'Gym deleted successfully');

        if (isNavigate) {
          navigate('/dashboard/manage-gym');
        } else {
          dispatch(getGymManagementList({ page: 1, limit: 10 }));
        }
      })
      .catch((err: any) => {
        customToast.error(err || 'Failed to delete gym');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  //upload gym cover
  const handleUploadGymCover = (params: { gymId: number; coverImagePath: string }) => {
    const { gymId, coverImagePath } = params;
    if (!gymId || !coverImagePath) return;

    // setLoading(true);

    dispatch(uploadGymCover({ gymId, coverImagePath }))
      .unwrap()
      .then((res: any) => {
        // customToast.success(res?.message || 'Cover image uploaded successfully');
        // handleGetSingleGymDetail(gymId);
      })
      .catch((err: any) => {
        customToast.error(err || 'Failed to upload gym cover');
      })
      .finally(() => {
        // setLoading(false);
      });
  };

  //delete gym cover image
  const handleDeleteGymCover = (params: { gymId: number; coverId?: number }) => {
    const { gymId, coverId } = params;
    if (!gymId || !coverId) return;

    // setLoading(true);

    dispatch(deleteGymCoverImage({ gymId, coverId }))
      .unwrap()
      .then((res: any) => {
        customToast.success(res?.message || 'Gym deleted successfully');
        handleGetSingleGymDetail(gymId);
      })
      .catch((err: any) => {
        customToast.error(err || 'Failed to delete gym cover');
      })
      .finally(() => {
        // setLoading(false);
      });
  };

  //get instructors list
  const handleGetInstructorList = (filters: { page: number; limit: number; search?: string; statusFilter?: string }) => {
    dispatch(getGymManagementList(filters))
      .unwrap()
      .then((res: any) => {})
      .catch((err: any) => {
        customToast.error(err || 'Failed to fetch gym list');
      });
  };

  //get instructor by gym id
  const handleGetInstructorByGymId = (gymId: number, filters: { page: number; limit: number; search?: string; statusFilter?: string }) => {
    dispatch(getInstructorByGymId({ gymId, ...filters }))
      .unwrap()
      .then((res: any) => {})
      .catch((err: any) => {
        customToast.error(err || 'Failed to fetch instructors');
      });
  };

  //create new instructor
  const handleCreateNewInstructor = (data: CreateGymInstructorFormTypes, filters: { page: number; limit: number; search?: string; statusFilter?: string }) => {
    dispatch(createNewInstructor(data))
      .unwrap()
      .then((res: any) => {
        customToast.success('Instructor created successfully');

        dispatch(getInstructorByGymId({ gymId: data?.gymId, ...filters }))
          .unwrap()
          .then((res: any) => {
            console.log('Updated instructor list:', res);
          })
          .catch((err: any) => {
            customToast.error(err || 'Failed to fetch instructors');
          });
      })
      .catch((err: any) => {
        customToast.error(err || 'Failed to create instructor');
      });
  };

  //get single instructor
  const handleUpdateSingleInstructor = (id: number, payload: any) => {
    dispatch(updateSingleInstructor({ id, payload }))
      .unwrap()
      .then((res: any) => {
        // handleGetInstructorList({ page: 1, limit: 10 });
      })
      .catch((err) => {
        customToast.error(err);
      })
      .finally(() => {
        // setLoading(false);
      });
  };

  //delete instructor
  const handleDeleteInstructor = ({ gymId, instructorId }: { gymId: number; instructorId: number }) => {
    setLoading(true);

    dispatch(deleteInstructor(instructorId))
      .unwrap()
      .then((res: any) => {
        customToast.success(res?.message || 'Instructor deleted successfully');

        handleGetInstructorByGymId(gymId, { page: 1, limit: 10 });
      })
      .catch((err: any) => {
        customToast.error(err || 'Failed to delete instructor');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  //update status
  const handleUpdateGymStatus = (data: { id: number; status: string }) => {
    dispatch(updateGymStatus(data))
      .unwrap()
      .then((res: any) => {
        customToast.success(res?.message || 'Gym status update successfully');
        handleGetSingleGymDetail(data?.id);
      });
  };

  return {
    gymDetail,
    loading,
    handleGetGymList,
    handleCreateNewInstructor,
    handleGetSingleGymDetail,
    handleUpdateSingleGym,
    handleDeleteGym,
    handleDeleteGymCover,
    handleUploadGymCover,
    handleGetInstructorList,
    handleGetInstructorByGymId,
    handleDeleteInstructor,
    handleUpdateSingleInstructor,
    handleUpdateGymStatus,
  };
};
