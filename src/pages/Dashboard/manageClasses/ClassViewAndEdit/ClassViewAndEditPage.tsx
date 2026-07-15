import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch } from '@/Redux/Hooks';
import ClassManagementForm from '@/components/features/ClassManagement/ClassManagementForm';
import { usePage } from '@/Providers/PageProvider';
import { Button } from '@/components/ui/button';
import { FaArrowLeftLong } from 'react-icons/fa6';
import { useClassActionManager } from '../ClassActionManager';
import type { classGymDetailDisciplinesResponse, classGymDetailInstructorsResponse, ClassGymResponse } from '../Types';

const BackButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button className="w-[40px] h-[40px] bg-text-700 hover:bg-text-800 border border-text-500 text-textLight-25 rounded-xl" onClick={onClick}>
      <FaArrowLeftLong size={20} />
    </Button>
  );
};

const ClassViewAndEditPage = () => {
  const { pageInfo, setPageInfo } = usePage();
  const navigate = useNavigate();
  const [classGyms, setClassGyms] = useState<ClassGymResponse[]>([]);
  const [classGymInstructors, setClassGymInstructors] = useState<classGymDetailInstructorsResponse[]>([]);
  const [classGymDisciplines, setClassGymDisciplines] = useState<classGymDetailDisciplinesResponse[]>([]);
  const { singleClass, classGymDetail, handleGetClassGymList, handleGetClassGymDetail, handleGetSingleClassDetail, handleDeleteClass, handleUpdateClassStatus } =
    useClassActionManager();

  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (id) {
      handleGetSingleClassDetail(Number(id));
      // handleGetClassGymList();
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (singleClass) {
      setClassGymDisciplines(singleClass?.disciplines ?? []);
      setClassGymInstructors(singleClass?.instructors ?? []);
    }
  });

  useEffect(() => {
    setPageInfo({
      title: 'Edit Class',
      description: 'Here’s you have to fill details to edit new class.',
      withBackButton: true,
      withDescription: true,
      backButton: <BackButton onClick={() => navigate(-1)} />,
    });
  }, []);

  return (
    <div className="">
      <ClassManagementForm
        gyms={singleClass?.gyms ?? []}
        getClassGymDetail={handleGetClassGymDetail}
        // classGymDetailRecord={classGymDetail}
        gymInstructors={classGymInstructors}
        gymDisciplines={classGymDisciplines}
        classDetail={singleClass}
        onDelete={handleDeleteClass}
        onStatusChange={handleUpdateClassStatus}
      />
    </div>
  );
};

export default ClassViewAndEditPage;
