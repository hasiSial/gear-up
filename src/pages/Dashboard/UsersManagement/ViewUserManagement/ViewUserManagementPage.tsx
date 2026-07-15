import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch } from '@/Redux/Hooks';
import ClassManagementForm from '@/components/features/ClassManagement/ClassManagementForm';
import { usePage } from '@/Providers/PageProvider';
import { Button } from '@/components/ui/button';
import { FaArrowLeftLong } from 'react-icons/fa6';
import ViewUMPageComponent from '@/components/features/UsersManagement/ViewUMPageComponent';
import { useCustomAlert } from '@/Common/Components/CustomAlert';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { UMActionManager } from '../UMActionManager';
import type { RootState } from '@/Redux/Store';
import { useSelector } from 'react-redux';
import { useMessageActionManager } from '../../Messages/useMessageActionManager';

const BackButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button className="w-[40px] h-[40px] bg-text-700 hover:bg-text-800 border border-text-500 text-textLight-25 rounded-xl" onClick={onClick}>
      <FaArrowLeftLong size={20} />
    </Button>
  );
};

const ViewUserManagementPage = () => {
  const showAlert = useCustomAlert();
  const { pageInfo, setPageInfo } = usePage();
  const navigate = useNavigate();

  const { handleGetSingleUMDetail, handleUpdateUserStatus, singleUser } = UMActionManager();

  const gymDisciplines = [
    { label: 'Ji Sitsu', value: 'Ji Sitsu', icon: '/images/shirt.png' },
    { label: 'Boxing', value: 'Boxing', icon: '/images/boxing.png' },
    { label: 'May Thai', value: 'May Thai', icon: '/images/may-thai.png' },
    { label: 'MMA', value: 'MMA', icon: '/images/mma.png' },
  ];

  const chatsData = [
    { id: '1', name: 'Muay Thai - Beginners', avatar: '/gym/gym-5.svg', lastMessage: 'Thursday - 06:00PM - 07:00PM' },
    { id: '2', name: 'Muay Thai - Beginners', avatar: '/gym/gym-6.svg', lastMessage: 'Thursday - 06:00PM - 07:00PM' },
    { id: '3', name: 'Muay Thai - Beginners', avatar: '/gym/gym-7.svg', lastMessage: 'Thursday - 06:00PM - 07:00PM' },
    { id: '4', name: 'Muay Thai - Beginners', avatar: '/gym/gym-3.svg', lastMessage: 'Thursday - 06:00PM - 07:00PM' },
  ];

  // const bookingHistory = [
  //   { gymName: 'Gladiator Gym', user: 'Muay Thai - Beginners', classTime: '06:00PM - 07:00PM', classDate: 'Apr 26, 2025 - Mon', status: 'upcoming' },
  //   { gymName: 'Alpha Martial Arts', user: 'Maxine Monahan - Expert', classTime: '08:00PM - 10:00PM', classDate: 'Apr 26, 2025 - Mon', status: 'upcoming' },

  //   { gymName: 'Gladiator Gym', user: 'Muay Thai - Beginners', classTime: '06:00PM - 07:00PM', classDate: 'Apr 26, 2025 - Mon', status: 'past' },
  //   { gymName: 'Alpha Martial Arts', user: 'Maxine Monahan - Expert', classTime: '08:00PM - 10:00PM', classDate: 'Apr 26, 2025 - Mon', status: 'past' },
  //   { gymName: 'Gladiator Gym', user: 'Ellis Von - Beginners', classTime: '06:00PM - 07:00PM', classDate: 'Apr 26, 2025 - Mon', status: 'past' },
  // ];

  const userData = {
    id: '1',
    name: 'Tracy Predovic',
    avatar: '/gym/gym-3.svg',
    email: 'Brannon_Schuster55@gmail.com',
    status: 'Active',
  };

  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const classStatusUpdate = (user: any) => {
    showAlert({
      title: user.status == 'active' ? 'Block User' : 'Unblock User',
      description: `Are you sure you want to ${user.status == 'active' ? 'block' : 'unblock'} this user?\n ${
        user?.status == 'active' ? 'Blocked users will no longer be able to book classes, join chats, or receive gym announcements.' : ''
      }`,
      confirmText: 'Yes',
      cancelText: 'No',
      customLogo: <Icon icon="/icons/user-block.svg" fill={true} className={`${user.status == 'Active' ? 'text-success-500' : 'text-error-25'}`} />,
      logoClasses: user.status == 'Active' ? 'bg-success-100 text-error' : 'bg-error-100 text-error',
      onConfirm: () => {
        // handleUpdateUserStatus?.(user?.userId!);
      },
      classNames: {
        confirmButton: 'customAlterConfirmButton',
        cancelButton: 'customAlterCancelButton',
      },
    });
  };

  useEffect(() => {
    if (id) {
      handleGetSingleUMDetail(Number(id));
    }
  }, [id]);

  useEffect(() => {
    setPageInfo({
      title: 'Users Management',
      description: 'Here’s total number of user you have listed till now.',
      withBackButton: true,
      withDescription: true,
      backButton: <BackButton onClick={() => navigate(-1)} />,
    });
  }, []);

  const [selectedClass, setSelectedClass] = useState<any>(null);
  const [messages, setMessages] = useState<any>();
  const [currentText, setCurrentText] = useState<string>();
  const { userId, name, role, avatar } = useSelector((state: RootState) => state.authReducer);
  const userInfo = {
    userId,
    UserName: name,
    userRole: role,
    userAvatar: avatar,
  };

  const { userClasses, handleTogglePin, handleDeleteChat, handleToggleMute, sendMessage } = useMessageActionManager({
    selectedClass,
    setSelectedClass,
    messages,
    setMessages,
    currentText,
    setCurrentText,
    userInfo,
  });

  return (
    <div className="">
      <ViewUMPageComponent
        disciplines={gymDisciplines ?? []}
        chatsData={chatsData ?? []}
        bookingHistory={singleUser?.bookingHistory ?? []}
        userRecord={singleUser ?? null}
        onUpdate={classStatusUpdate}
      />
    </div>
  );
};

export default ViewUserManagementPage;
