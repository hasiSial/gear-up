import { customToast } from '@/Common/Components/ShowToast';
import Input from '@/components/ui/input/input';
import { useEffect, useState, type FC } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { Card, CardContent } from '@/components/ui/card';
import { SetSettingsFormDefaultValues, SettingsFormDefaultValues } from '@/Forms/Settings';
import { Button } from '@/components/ui/button';
import type { BasicSettingsResponse } from '@/pages/Dashboard/Settings/Types';
import { useAppDispatch } from '@/Redux/Hooks';
import { updateAdminBasicSettings } from '@/Redux/Settings/Slice';
import Loader from '@/components/ui/loader/Loader';
import ProfileUpload from '@/components/ui/profileUpload';
import { BASE_URL } from '@/Utils/Helpers';
import { setUserInfo } from '@/Redux/Auth/Slice';

interface Props {
  userRecord: BasicSettingsResponse | undefined;
}

const UserInfoChangeForm: FC<Props> = ({ userRecord }) => {
  const [profileImage, setProfileImage] = useState<{ url: string | null; fullPath: string | null } | null>(null);
  const dispatch = useAppDispatch();

  const userInfoForm = useForm<any>({
    defaultValues: SettingsFormDefaultValues,
    mode: 'onChange',
  });
  const {
    formState: { isSubmitting },
  } = userInfoForm;

  const onSubmit = async (data: any) => {
    const [firstName = '', lastName = ''] = data?.userName?.trim()?.split(' ') ?? [];

    const payload = {
      firstName,
      lastName,
      avatar: profileImage?.url ?? null,
    };

    try {
      const res: { message: string; data: any } = await dispatch(updateAdminBasicSettings(payload)).unwrap();
      customToast.success(res.message || 'Profile updated successfully');
    } catch (err: any) {
      // err can be string or object
      const errorMessage = err?.message || err || 'Failed to update profile';
      customToast.error(errorMessage);
    }
  };

  useEffect(() => {
    if (userRecord) userInfoForm.reset(SetSettingsFormDefaultValues(userRecord));
    setProfileImage({ url: userRecord?.avatar ? userRecord?.avatar.replace(BASE_URL, '') : '', fullPath: userRecord?.avatar ?? '' });
  }, [userRecord]);

  return (
    <div>
      {isSubmitting && <Loader />}
      <FormProvider {...userInfoForm}>
        <form onSubmit={userInfoForm.handleSubmit(onSubmit)}>
          {/* basic detail */}
          <Card className="bg-text-950 p-4 border border-text-500">
            <CardContent className="p-0">
              <div className="flex justify-center">
                <ProfileUpload onChange={(data) => setProfileImage(data)} value={profileImage} />
              </div>
              <div className="space-y-6 mt-8">
                <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                  <Input
                    type="text"
                    name="userName"
                    label="Name"
                    placeholder="Enter name"
                    icon={<Icon icon="/icons/user-gray.svg" className="w-6 h-6" stroke={true} />}
                    iconPosition="left"
                    classNames="border border-text-500 placeholder:text-text-25"
                    labelClassName="bg-text-950"
                  />
                  <Input
                    type="email"
                    name="email"
                    label="Email"
                    placeholder="Enter email"
                    icon={<Icon icon="/icons/gmail-gray.svg" className="w-6 h-6" stroke={true} />}
                    iconPosition="left"
                    classNames="border border-text-500 placeholder:text-text-25"
                    labelClassName="bg-text-950"
                    readOnly
                  />
                </div>
                <Input
                  type="text"
                  name="role"
                  label="Role"
                  placeholder="Enter role"
                  icon={<Icon icon="/icons/user-gray.svg" className="w-6 h-6" stroke={true} />}
                  iconPosition="left"
                  classNames="border border-text-500 placeholder:text-text-25"
                  labelClassName="bg-text-950"
                  readOnly
                />
                {/* <Dropdown
                  name="role"
                  label="Role"
                  placeholder="Select Role"
                  iconPosition="left"
                  data={USER_ROLES.map((data: any) => ({ name: data?.name, value: data?.roleId }))}
                  classNames="border border-text-25 placeholder:text-text-50 text-text-25"
                  labelClassName="bg-text-950"
                  disabled={true}
                /> */}
                <Button
                  onClick={userInfoForm.handleSubmit(onSubmit)}
                  type="button"
                  className="bg-primary-800/15 hover:bg-primary-800/10 w-full h-[54px] text-center font-medium text-base text-primary-800 rounded-full"
                >
                  Apply Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </FormProvider>
    </div>
  );
};

export default UserInfoChangeForm;
