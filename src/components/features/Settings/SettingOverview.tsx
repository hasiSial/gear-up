import { Button } from '@/components/ui/button';
import { useAppDispatch } from '@/Redux/Hooks';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserInfoChangeForm from './UserInfoChangeForm';
import UpdatePasswordForm from './PasswordChangeForm';
import { usePage } from '@/Providers/PageProvider';
import { FaArrowLeftLong } from 'react-icons/fa6';
import DisciplinesForm from './DisciplinesForm';
import type { MetaSettingResponse } from '@/pages/Dashboard/Settings/Types';
import FireBaseDefaultMessage from './FireBaseDefaultMessage';

const BackButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <Button className="w-[40px] h-[40px] bg-text-700 hover:bg-text-800 border border-text-500 text-textLight-25 rounded-xl" onClick={onClick}>
      <FaArrowLeftLong size={20} />
    </Button>
  );
};

const SettingOverview = ({ settingRecord }: { settingRecord: MetaSettingResponse | null }) => {
  const { pageInfo, setPageInfo } = usePage();

  useEffect(() => {
    setPageInfo({
      title: 'Settings',
      description: 'Here you can see all of the settings of platform.',
      withBackButton: false,
      withDescription: true,
    });
  }, []);

  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 lg:col-span-1 space-y-4">
          {/* user info*/}
          <UserInfoChangeForm userRecord={settingRecord?.user} />
          {/*  changes password */}
          <UpdatePasswordForm />
        </div>
        <div className="col-span-2 lg:col-span-1 space-y-4">
          {/* disciplines */}
          <DisciplinesForm
            disciplines={Array.isArray(settingRecord?.disciplines) ? settingRecord.disciplines : settingRecord?.disciplines ? [settingRecord.disciplines] : undefined}
          />
          <FireBaseDefaultMessage />
        </div>
      </div>
    </div>
  );
};

export default SettingOverview;
