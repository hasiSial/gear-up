import { Button } from '@/components/ui/button';
import { usePage } from '@/Providers/PageProvider';
import { useAppDispatch, useAppSelector } from '@/Redux/Hooks';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeftLong } from 'react-icons/fa6';
import ClassManagementForm from '@/components/features/ClassManagement/ClassManagementForm';
import { useClassActionManager } from '../ClassActionManager';
import type { classGymDetailDisciplinesResponse, classGymDetailInstructorsResponse } from '../Types';

const BackButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button className="w-[40px] h-[40px] bg-text-700 hover:bg-text-800 border border-text-500 text-textLight-25 rounded-xl" onClick={onClick}>
      <FaArrowLeftLong size={20} />
    </Button>
  );
};

const CreateClassPage = () => {
  const [classGymInstructors, setClassGymInstructors] = useState<classGymDetailInstructorsResponse[]>([]);
  const [classGymDisciplines, setClassGymDisciplines] = useState<classGymDetailDisciplinesResponse[]>([]);
  const { classGyms, classGymDetail, handleGetClassGymList, handleGetClassGymDetail } = useClassActionManager();
  const { pageInfo, setPageInfo } = usePage();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  useEffect(() => {
    handleGetClassGymList();
  }, []);

  useEffect(() => {
    if (classGymDetail) {
      setClassGymInstructors(classGymDetail?.instructors);
      setClassGymDisciplines(classGymDetail?.disciplines);
    }
  }, [classGymDetail]);

  useEffect(() => {
    setPageInfo({
      title: 'Add Class',
      description: 'Here’s you have to fill details to add new class.',
      withBackButton: true,
      withDescription: true,
      backButton: <BackButton onClick={() => navigate(-1)} />,
    });
  }, []);

  return (
    <div className="">
      <ClassManagementForm
        gyms={classGyms ?? []}
        getClassGymDetail={handleGetClassGymDetail}
        // classGymDetailRecord={classGymDetail}
        gymInstructors={classGymInstructors}
        gymDisciplines={classGymDisciplines}
      />
    </div>
  );
};

export default CreateClassPage;
