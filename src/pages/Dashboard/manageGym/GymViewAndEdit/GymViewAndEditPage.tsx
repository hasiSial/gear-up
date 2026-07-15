import GymManagementForm from '@/components/features/GymManagement/GymManagementForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { usePage } from '@/Providers/PageProvider';
import { useAppDispatch, useAppSelector } from '@/Redux/Hooks';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeftLong } from 'react-icons/fa6';
import type { SettingDiscipline } from '../../Settings/Types';
import { customToast } from '@/Common/Components/ShowToast';
import { useGymActionManager } from '../GymActionManager';
import Loader from '@/components/ui/loader/Loader';
import type { Discipline } from '../Types';
import { setEditInstructor, setInstructorRecord } from '@/Redux/GymManagement/Slice';
import { getDisciplinesList } from '@/Redux/Settings/Slice';
import { useClassActionManager } from '../../manageClasses/ClassActionManager';

const BackButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button className="w-[40px] h-[40px] bg-text-700 hover:bg-text-800 border border-text-500 text-textLight-25 rounded-xl" onClick={onClick}>
      <FaArrowLeftLong size={20} />
    </Button>
  );
};

const GymViewAndEditPage = () => {
  const dispatch = useAppDispatch();
  const {
    handleUpdateGymStatus,
    handleGetInstructorByGymId,
    handleUploadGymCover,
    handleDeleteGym,
    handleGetSingleGymDetail,
    handleUpdateSingleGym,
    handleDeleteGymCover,
    gymDetail,
    loading,
  } = useGymActionManager();
  const { handleGetClassesList, classLoading, classPagination, classes } = useClassActionManager();
  const { id } = useParams<{ id: string }>();
  const { pageInfo, setPageInfo } = usePage();
  const navigate = useNavigate();
  const [disciplines, setDisciplines] = useState<Discipline[]>([]);
  const { gymInstructors, pagination, gymInstructorLoading } = useAppSelector((state) => state.gymManagement);

  const handleGetDiscipline = () => {
    dispatch(getDisciplinesList())
      .unwrap()
      .then((res: Discipline[]) => {
        setDisciplines(res);
      })
      .catch((err) => {
        customToast.error(err);
      })
      .finally(() => {});
  };

  useEffect(() => {
    if (id) {
      handleGetSingleGymDetail(Number(id));
      handleGetDiscipline();
      handleGetInstructorByGymId(Number(id), { page: 1, limit: 10 });
      setPageInfo({
        title: 'Edit Gyms',
        description: 'Here’s you have to fill details to edit gym.',
        withBackButton: true,
        withDescription: true,
        backButton: <BackButton onClick={() => navigate(-1)} />,
      });

      dispatch(setEditInstructor(false));
      dispatch(setInstructorRecord(null));
      handleGetClassesList({ page: 1, limit: 10, gymId: Number(id) });
    }
  }, [id, dispatch]);

  return (
    <div className="">
      {loading && <Loader />}
      <GymManagementForm
        gymInstructors={gymInstructors ?? []}
        instructorTableLoading={gymInstructorLoading}
        instructorTablePagination={pagination}
        getInstructor={handleGetInstructorByGymId}
        gymClasses={classes}
        classTableLoading={classLoading}
        classTablePagination={classPagination}
        gymDetail={gymDetail}
        disciplines={disciplines ?? []}
        onDelete={handleDeleteGym}
        onUpdate={handleUpdateSingleGym}
        onCoverImageDelete={handleDeleteGymCover}
        onCoverImageUpload={handleUploadGymCover}
        onStatusChange={handleUpdateGymStatus}
      />
    </div>
  );
};

export default GymViewAndEditPage;
