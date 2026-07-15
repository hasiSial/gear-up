import { customToast } from '@/Common/Components/ShowToast';
import { Button } from '@/components/ui/button';
import Loader from '@/components/ui/loader/Loader';
import PasswordInput from '@/components/ui/password_input/password-input';
import Icon from '@/components/ui/svg_icon/SvgIcon';
import type { ResetPasswordFormTypes } from '@/Forms/ResetPassword';
import { resetPassword, setForgetPasswordEmail } from '@/Redux/Auth/Slice';
import { useAppDispatch, useAppSelector } from '@/Redux/Hooks';
import React, { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

const ResetPasswordForm: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const { forgetPasswordEmail } = useAppSelector((state) => state.authReducer);
  const dispatch = useAppDispatch();

  const resetPasswordForm = useForm<ResetPasswordFormTypes>();

  // const onSubmit = (data: ResetPasswordFormTypes) => {
  //   navigate('/auth/login');
  //   // Call your reset password API here
  // };
  const onSubmit = (data: ResetPasswordFormTypes) => {
    setIsSubmitting(true);
    const payload = {
      email: forgetPasswordEmail as string,
      newPassword: data.newPassword,
    };
    dispatch(resetPassword(payload))
      .unwrap()
      .then((res: any) => {
        customToast.success(res.message);
        dispatch(setForgetPasswordEmail({ email: '' }));
        navigate('/');
        resetPasswordForm.reset();
      })
      .catch((err: any) => {
        customToast.error(err || 'Something went wrong');
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <FormProvider {...resetPasswordForm}>
      {isSubmitting && <Loader />}
      <form onSubmit={resetPasswordForm.handleSubmit(onSubmit)} className="space-y-4">
        <div className="mb-6">
          <PasswordInput
            type="password"
            name="newPassword"
            placeholder="Create password"
            label="Password"
            classNames="w-full h-[56px] border-text-25"
            icon={<Icon icon="/icons/lock-white.svg" stroke={true} />}
            iconPosition="left"
            allowAsterisk={true}
            // rules={{
            //   required: 'Password is required',
            // }}
            rules={{
              required: 'Password must be at least 8 characters long, including one capital letter.',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters long, including one capital letter.',
              },
              pattern: {
                value: /^(?=.*[A-Z]).{8,}$/, // at least 1 uppercase & min 8 chars
                message: 'Password must be at least 8 characters long, including one capital letter.',
              },
            }}
          />
        </div>

        <div className="mb-6">
          <PasswordInput
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            label="Confirm Password"
            classNames="w-full h-[56px] border-text-25"
            icon={<Icon icon="/icons/lock-white.svg" stroke={true} />}
            iconPosition="left"
            allowAsterisk={true}
            rules={{
              required: 'Confirm Password must be at least 8 characters long, including one capital letter.',
              validate: (value: string) => value === resetPasswordForm.getValues('newPassword') || 'Passwords do not match',
            }}
          />
        </div>
        <Button
          onClick={resetPasswordForm.handleSubmit(onSubmit)}
          type="button"
          className="w-full h-[54px] rounded-full bg-primary hover:bg-primary-600 text-center font-semibold text-[14px] 2xl:text-[18px] text-text-950"
        >
          Confirm
        </Button>
      </form>
    </FormProvider>
  );
};

export default ResetPasswordForm;
