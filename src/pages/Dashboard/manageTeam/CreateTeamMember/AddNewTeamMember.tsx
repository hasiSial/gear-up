import { Button } from '@/components/ui/button';
import { usePage } from '@/Providers/PageProvider';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeftLong } from 'react-icons/fa6';
import TeamManagementForm from '@/components/features/TeamManagement/TeamManagementForm';

const BackButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button className="w-[40px] h-[40px] bg-text-700 hover:bg-text-800 border border-text-500 text-textLight-25 rounded-xl" onClick={onClick}>
      <FaArrowLeftLong size={20} />
    </Button>
  );
};

const AddNewTeamMember = () => {
  const { pageInfo, setPageInfo } = usePage();
  const navigate = useNavigate();

  useEffect(() => {
    setPageInfo({
      title: 'Add Admin',
      description: 'Here’s you have to fill details to add new admin.',
      withBackButton: true,
      withDescription: true,
      backButton: <BackButton onClick={() => navigate(-1)} />,
    });
  }, []);
  return (
    <div className="">
      <TeamManagementForm />
    </div>
  );
};

export default AddNewTeamMember;
