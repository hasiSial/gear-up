import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/Redux/Hooks';
import { customToast } from '@/Common/Components/ShowToast';
import Loader from '@/components/ui/loader/Loader';
import SettingOverview from '@/components/features/Settings/SettingOverview';
import { getAdminSettingProfileMeta } from '@/Redux/Settings/Slice';

const SettingsPage = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const { adminSettingMeta } = useAppSelector((state) => state.settingRecords);

  const dispatch = useAppDispatch();

  const handleGetSettings = () => {
    setLoading(true);
    dispatch(getAdminSettingProfileMeta())
      .catch((err) => {
        customToast.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    handleGetSettings();
  }, [dispatch]);

  return (
    <div>
      {loading && <Loader />}
      <SettingOverview settingRecord={adminSettingMeta} />
    </div>
  );
};

export default SettingsPage;
