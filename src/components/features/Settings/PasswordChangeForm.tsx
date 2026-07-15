import { FormProvider, useForm, type UseFormReturn } from 'react-hook-form';
import { PasswordUpdateFormDefaultValues, type PasswordUpdateFormTypes } from '@/Forms/PasswordUpdate';
import PasswordInput from '@/components/ui/password_input/password-input';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAppDispatch } from '@/Redux/Hooks';
import { updateAdminPassword } from '@/Redux/Settings/Slice';
import { customToast } from '@/Common/Components/ShowToast';
import { useNavigate } from 'react-router-dom';
import { handleLogout } from '@/Utils/authUtils';

const UpdatePasswordForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const passwordUpdateForm = useForm<PasswordUpdateFormTypes>({
    defaultValues: PasswordUpdateFormDefaultValues,
    mode: 'onChange',
  });
  const {
    formState: { isSubmitting },
    setError,
    watch,
  } = passwordUpdateForm;

  const onSubmit = async (data: PasswordUpdateFormTypes) => {
    if (data.newPassword !== data.confirmPassword) {
      setError('confirmPassword', {
        type: 'manual',
        message: 'New password and confirm password must match',
      });
      return;
    }
    try {
      const res: { message: string; data: any } = await dispatch(updateAdminPassword(data)).unwrap();
      if (res) {
        passwordUpdateForm.reset();
        handleLogout(dispatch, navigate);
        localStorage.removeItem('token');
        sessionStorage.clear();
      }
      customToast.success(res.message || 'Password updated successfully');
    } catch (err: any) {
      const errorMessage = err?.message || err || 'Failed to update password';
      customToast.error(errorMessage);
    }
  };
  return (
    <div>
      <FormProvider {...passwordUpdateForm}>
        <form onSubmit={passwordUpdateForm.handleSubmit(onSubmit)}>
          <Card className="bg-text-950 p-4 border border-text-500">
            <CardHeader className="p-0 px-0 flex flex-row gap-2 ">
              <span className="bg-primary/15 w-[44px] h-[44px] rounded-[12px] flex items-center justify-center">
                <Icon icon="/icons/lock-white.svg" className="text-primary" stroke={true} />
              </span>
              <CardTitle className="text-cardHeading">Password Update</CardTitle>
            </CardHeader>
            <CardContent className="mt-8 space-y-6 p-0">
              <PasswordInput
                type="password"
                name="oldPassword"
                placeholder="Current password"
                label="Current Password"
                classNames="w-full h-[56px] border-text-25"
                icon={<Icon icon="/icons/lock-white.svg" stroke={true} />}
                iconPosition="left"
                allowAsterisk={true}
                labelClassName="bg-text-950"
                rules={{
                  required: 'Current Password is required',
                }}
              />
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                <PasswordInput
                  type="password"
                  name="newPassword"
                  placeholder="New password"
                  label="New Password"
                  classNames="w-full h-[56px] border-text-25"
                  icon={<Icon icon="/icons/lock-white.svg" stroke={true} />}
                  iconPosition="left"
                  allowAsterisk={true}
                  labelClassName="bg-text-950"
                  rules={{
                    required: 'New Password is required',
                  }}
                />

                <PasswordInput
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  label="Confirm Password"
                  classNames="w-full h-[56px] border-text-25"
                  icon={<Icon icon="/icons/lock-white.svg" stroke={true} />}
                  iconPosition="left"
                  allowAsterisk={true}
                  labelClassName="bg-text-950"
                  rules={{
                    required: 'Confirm Password is required',
                  }}
                />
              </div>
              <Button
                onClick={passwordUpdateForm.handleSubmit(onSubmit)}
                type="button"
                className="bg-primary-800/15 hover:bg-primary-800/10 w-full h-[54px] text-center font-medium text-base text-primary-800 rounded-full"
              >
                Change Password
              </Button>
            </CardContent>
          </Card>
        </form>
      </FormProvider>
    </div>
  );
};

export default UpdatePasswordForm;
