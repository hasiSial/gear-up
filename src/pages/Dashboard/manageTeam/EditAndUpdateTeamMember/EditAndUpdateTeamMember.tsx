import GymManagementForm from '@/components/features/GymManagement/GymManagementForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { usePage } from '@/Providers/PageProvider';
import { useAppDispatch, useAppSelector } from '@/Redux/Hooks';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeftLong } from 'react-icons/fa6';
import TeamManagementForm from '@/components/features/TeamManagement/TeamManagementForm';
import { useTeamActionManager } from '../TeamActionManager';

const BackButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button className="w-[40px] h-[40px] bg-text-700 hover:bg-text-800 border border-text-500 text-textLight-25 rounded-xl" onClick={onClick}>
      <FaArrowLeftLong size={20} />
    </Button>
  );
};

const EditAndUpdateTeamMember = () => {
  const { pageInfo, setPageInfo } = usePage();
  const navigate = useNavigate();
  const { handleDeleteTeamMember } = useTeamActionManager();

  const { editTeamMemberRecord } = useAppSelector((state) => state.teamManagementRecords);

  useEffect(() => {
    setPageInfo({
      title: 'Edit Team Member',
      description: 'Here’s you have to update details of team member.',
      withBackButton: true,
      withDescription: true,
      backButton: <BackButton onClick={() => navigate(-1)} />,
    });
  }, []);
  return (
    <div className="">
      <TeamManagementForm teamRecord={editTeamMemberRecord} onDelete={handleDeleteTeamMember} />
    </div>
  );
};

export default EditAndUpdateTeamMember;
