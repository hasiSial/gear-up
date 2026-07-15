import GymManagementForm from '@/components/features/GymManagement/GymManagementForm';
import { Button } from '@/components/ui/button';
import { usePage } from '@/Providers/PageProvider';
import { useAppDispatch } from '@/Redux/Hooks';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeftLong } from 'react-icons/fa6';
import type { SettingDiscipline } from '../../Settings/Types';
// import { getDisciplinesList } from '@/Redux/SettingDiscipline/Slice';
import { customToast } from '@/Common/Components/ShowToast';
import { getDisciplinesList } from '@/Redux/Settings/Slice';

const BackButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button className="w-[40px] h-[40px] bg-text-700 hover:bg-text-800 border border-text-500 text-textLight-25 rounded-xl" onClick={onClick}>
      <FaArrowLeftLong size={20} />
    </Button>
  );
};

const CreateGymPage = () => {
  const { pageInfo, setPageInfo } = usePage();
  const navigate = useNavigate();

  const [disciplines, setDisciplines] = useState<SettingDiscipline[]>([]);
  const dispatch = useAppDispatch();
  const handleGetDiscipline = () => {
    dispatch(getDisciplinesList())
      .unwrap()
      .then((res: SettingDiscipline[]) => {
        setDisciplines(res);
      })
      .catch((err) => {
        customToast.error(err);
      })
      .finally(() => {});
  };

  useEffect(() => {
    handleGetDiscipline();
  }, [dispatch]);

  useEffect(() => {
    setPageInfo({
      title: 'Add Gym',
      description: 'Here’s you have to fill details to add new gym.',
      withBackButton: true,
      withDescription: true,
      backButton: <BackButton onClick={() => navigate(-1)} />,
    });
  }, []);
  return (
    <div className="">
      <GymManagementForm disciplines={disciplines ?? []} />
    </div>
  );
};

export default CreateGymPage;
